// Nghiệm thu M3 (M3 nhóm 5): một kịch bản liền mạch với máy chủ Supabase giả. Mỗi bước ứng với một điều của
// "Hoàn thành M3 khi": sửa sách không cần deploy lại web; người chưa mua không lấy được bài khóa bằng bất kỳ đường nào.
// Máy chủ giả dựng theo tài liệu Supabase, nên bản này không thay được lần thử thật của chủ dự án.
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { compileBook, type CompiledBook } from "../src/lib/book/compiler/parser/read-book";
import type { BlockNode, InlineNode, LessonDocument } from "../src/schema/document";
import {
  createReaderGate,
  executePrune,
  listVersions,
  planPrune,
  planPublish,
  publishBook,
  readCurrent,
  rollback,
  supabaseStore,
  type PublishInput,
} from "../src/server/index";
import { BUCKET, FakeSupabase, LEGACY_KEY } from "./support/fake-supabase";

const SAMPLE = "examples/books/calculus-intro";
const BOOK = "calculus-intro";
const FREE = "limit-idea";
const PAID = "difference-quotient";
const MARK = " [ĐÃ SỬA LỖI]";

type User = "guest" | "buyer";

let work = "";
let fake: FakeSupabase;
beforeEach(async () => {
  work = mkdtempSync(path.join(tmpdir(), "mdx-books-m3-"));
  fake = new FakeSupabase();
  await fake.start();
});
afterEach(async () => {
  await fake.stop();
  rmSync(work, { recursive: true, force: true });
});

const inputOf = (c: CompiledBook, extra: Partial<PublishInput> = {}): PublishInput => ({
  book: c.book,
  lessons: c.lessons,
  assets: c.assets,
  preview: c.preview,
  ...extra,
});

/** Thêm một dấu vào đoạn chữ đầu tiên dài đủ của bài. */
function fixTypo(lesson: LessonDocument): LessonDocument {
  const copy = structuredClone(lesson);
  let done = false;
  const inline = (nodes: InlineNode[]) => {
    for (const n of nodes) {
      if (!done && n.type === "text" && n.value.length > 20) {
        n.value += MARK;
        done = true;
      }
    }
  };
  const blocks = (nodes: BlockNode[]) => {
    for (const n of nodes) {
      if (n.type === "paragraph") inline(n.children);
      else if (n.type === "block") blocks(n.children);
    }
  };
  blocks(copy.blocks);
  if (!done) throw new Error("không tìm thấy đoạn để sửa");
  return copy;
}

describe("M3: nghiệm thu từ đầu đến cuối", () => {
  it("đăng, đọc theo quyền, sửa không cần khởi động lại, quay lại, hỏng, mã ổn định, dọn bản cũ", async () => {
    const store = supabaseStore({ url: fake.url, key: LEGACY_KEY, bucket: BUCKET }, { timeoutMs: 5000 });
    // Cổng đọc được tạo MỘT lần và giữ suốt kịch bản: mô phỏng web đang chạy, không khởi động lại.
    const gate = createReaderGate<User>({ store, canRead: ({ user }) => user === "buyer" });
    const v1 = compileBook(SAMPLE);

    // 1. Đăng r1.
    expect((await publishBook(store, inputOf(v1, { label: "1.0.0" }))).revision).toBe("r1");
    expect((await readCurrent(store, BOOK)).revision).toBe("r1");

    // 2. Khách: bài free đọc được, bài khóa không lộ; người đã mua đọc đủ.
    const guestFree = await gate.lesson(BOOK, FREE, "guest");
    expect(guestFree.status).toBe("ok");
    const guestPaid = await gate.lesson(BOOK, PAID, "guest");
    expect(guestPaid.status).toBe("locked");
    expect(JSON.stringify(guestPaid)).not.toContain("cát tuyến đi qua hai điểm");
    const buyerPaid = await gate.lesson(BOOK, PAID, "buyer");
    expect(buyerPaid.status === "ok" && JSON.stringify(buyerPaid.lesson)).toContain("cát tuyến đi qua hai điểm");

    // 3. Sửa một lỗi ở bài free: check và dry-run không ghi gì; đăng r2.
    const v2 = compileBook(SAMPLE);
    v2.lessons = v2.lessons.map((l) => (l.id === FREE ? fixTypo(l) : l));
    const writesBefore = fake.writes().length;
    const plan = await planPublish(store, inputOf(v2));
    expect(plan).toMatchObject({ revision: "r2", baseline: "r1", changedPages: [FREE], problems: [] });
    expect(fake.writes().length).toBe(writesBefore);
    expect((await publishBook(store, inputOf(v2, { label: "1.0.1" }))).revision).toBe("r2");

    // 4. Cùng cổng, không khởi động lại: lần gọi kế tiếp đã thấy bản mới.
    const after = await gate.lesson(BOOK, FREE, "guest");
    expect(after).toMatchObject({ status: "ok", revision: "r2" });
    expect(after.status === "ok" && JSON.stringify(after.lesson)).toContain(MARK);

    // 5. Quay lại r1 có hiệu lực ngay; r2 vẫn còn nguyên.
    await rollback(store, BOOK, "r1");
    const back = await gate.lesson(BOOK, FREE, "guest");
    expect(back.status === "ok" && JSON.stringify(back.lesson)).not.toContain(MARK);
    expect((await listVersions(store, BOOK)).versions.map((v) => v.revision)).toEqual(["r1", "r2"]);
    await rollback(store, BOOK, "r2");

    // 6. File bị hỏng: versions báo, rollback từ chối; sửa lại file sai nội dung thì vẫn báo hỏng.
    fake.objects.delete(`${BOOK}/versions/r1/lessons/${FREE}.json`);
    expect((await listVersions(store, BOOK)).versions[0]!.problems.length).toBe(1);
    await expect(rollback(store, BOOK, "r1")).rejects.toThrow(/hỏng/);
    fake.objects.set(`${BOOK}/versions/r1/lessons/${FREE}.json`, Buffer.from((await store.read(`${BOOK}/versions/r2/lessons/${FREE}.json`))!));
    expect((await listVersions(store, BOOK)).versions[0]!.problems.length).toBe(1); // file khác nội dung: vẫn hỏng

    // 7. Mã ổn định: đổi mã bài bị chặn; có cờ thì qua; mã đã bỏ không dùng lại.
    const renamed = compileBook(SAMPLE);
    renamed.book = {
      ...renamed.book,
      chapters: renamed.book.chapters.map((c) => ({ ...c, lessons: c.lessons.map((l) => (l.id === FREE ? { ...l, id: "limit-idea-2" } : l)) })),
    };
    renamed.lessons = renamed.lessons.map((l) => (l.id === FREE ? { ...l, id: "limit-idea-2" } : l));
    const blocked = await planPublish(store, inputOf(renamed));
    expect(blocked.problems.length).toBeGreaterThan(0);
    await expect(publishBook(store, inputOf(renamed))).rejects.toThrow(/Mất mã/);
    const lost = blocked.comparison!.lost;
    expect((await publishBook(store, inputOf(renamed, { allowRemove: lost }))).revision).toBe("r3");
    const reuse = await planPublish(store, inputOf(compileBook(SAMPLE), { allowRemove: ["page:limit-idea-2"] }));
    expect(reuse.problems.join("\n")).toMatch(/đã bỏ/);

    // 8. Dọn bản cũ: chỉ in; rồi xóa đúng; bản hiện hành giữ nguyên; người đọc không ảnh hưởng.
    const objectsBefore = fake.objects.size;
    const prunePlan = await planPrune(store, BOOK, 1);
    expect(fake.objects.size).toBe(objectsBefore);
    expect(prunePlan.current).toBe("r3");
    await executePrune(store, BOOK, prunePlan);
    expect((await readCurrent(store, BOOK)).revision).toBe("r3");
    expect((await listVersions(store, BOOK)).versions.map((v) => v.revision)).toEqual(["r3"]);
    expect((await gate.lesson(BOOK, "limit-idea-2", "guest")).status).toBe("ok");

    // 9. Cuối cùng khách vẫn không lấy được bài khóa bằng bất kỳ đường nào của cổng.
    const secret = "cát tuyến đi qua hai điểm";
    const outputs: string[] = [];
    for (const lessonId of [FREE, "limit-idea-2", PAID, "notation", "theorem-list", "reference-list", "preface", "../x"]) {
      outputs.push(JSON.stringify(await gate.lesson(BOOK, lessonId, "guest")));
      for (const target of [PAID, "def-point-derivative", "eq-point-derivative", "def-limit"]) {
        outputs.push(JSON.stringify(await gate.preview(BOOK, lessonId, target, "guest")));
      }
    }
    outputs.push(JSON.stringify(await gate.catalog(BOOK, "guest")));
    expect(outputs.join("\n")).not.toContain(secret);
    expect(outputs.join("\n")).not.toContain("Đạo hàm của $f$ tại");
  });
});