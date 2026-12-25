// M3 nhóm 4. Đáp án mong đợi lấy từ plan.md: bài `free` mở cho mọi người, bài `paid` chỉ mở khi `canRead` cho phép,
// ảnh bìa luôn công khai, mọi sự cố thì từ chối. "Đoạn đặc trưng" của bài khóa được rút ra từ chính JSON bài đã biên dịch
// (độc lập với cổng), rồi dò xem có lọt vào bất kỳ kết quả nào của cổng với tư cách khách hay không.
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { compileBook, type CompiledBook } from "../src/lib/book/compiler/parser/read-book";
import { collectIds } from "../src/schema/published";
import { BookPage } from "../src/lib/book/stage/shell/book-page";
import { BookChapterList } from "../src/lib/book/stage/shell/book-toc";
import { BookLockedLesson } from "../src/lib/book/stage/view/book-locked-lesson";
import {
  createReaderGate,
  localStore,
  publishBook,
  rollback,
  supabaseStore,
  type CanRead,
  type PublishInput,
  type PublishStore,
  type ReaderGate,
} from "../src/server/index";
import { BUCKET, FakeSupabase, LEGACY_KEY } from "./support/fake-supabase";

const SAMPLE = "examples/books/calculus-intro";
const BOOK = "calculus-intro";
const FREE_LESSON = "limit-idea";
const PAID_LESSON = "difference-quotient";
const FREE_PNG = `${"b".repeat(32)}.png`;
const PAID_PNG = `${"a".repeat(32)}.png`;

type User = "guest" | "buyer";
const canRead: CanRead<User> = ({ user }) => user === "buyer";

/** Mọi đoạn chữ, công thức, mã trong bài (độ dài từ 14), lấy bằng cách duyệt cây JSON. */
function fragments(value: unknown, out = new Set<string>()): Set<string> {
  if (Array.isArray(value)) value.forEach((item) => fragments(item, out));
  else if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    for (const key of ["value", "tex"]) {
      if (typeof record[key] === "string" && (record[key] as string).length >= 14) out.add(record[key] as string);
    }
    if (record["type"] === "code" && Array.isArray(record["lines"])) {
      const lines = (record["lines"] as { text: string }[][]).map((line) => line.map((t) => t.text).join(""));
      for (const line of lines) if (line.length >= 14) out.add(line);
    }
    for (const child of Object.values(record)) fragments(child, out);
  }
  return out;
}

function sample(): CompiledBook {
  return compileBook(SAMPLE);
}

function inputOf(compiled: CompiledBook, extra: Partial<PublishInput> = {}): PublishInput {
  return {
    book: compiled.book,
    lessons: compiled.lessons,
    assets: [
      ...compiled.assets,
      { path: `assets/${PAID_LESSON}/${PAID_PNG}`, bytes: new TextEncoder().encode("PAID-IMAGE-BYTES") },
      { path: `assets/${FREE_LESSON}/${FREE_PNG}`, bytes: new TextEncoder().encode("FREE-IMAGE-BYTES") },
    ],
    preview: compiled.preview,
    ...extra,
  };
}

/** Đoạn đặc trưng của các bài khóa: có trong bài khóa, không có trong bài miễn phí hay danh mục công khai. */
function secrets(compiled: CompiledBook): { paid: string[]; all: Set<string> } {
  const open = JSON.stringify([compiled.book, ...compiled.lessons.filter((l) => ["preface", FREE_LESSON].includes(l.id))]);
  const paid = new Set<string>();
  for (const lesson of compiled.lessons.filter((l) => !["preface", FREE_LESSON].includes(l.id))) {
    for (const text of fragments(lesson.blocks)) {
      if (!open.includes(JSON.stringify(text).slice(1, -1))) paid.add(text);
    }
  }
  return { paid: [...paid], all: paid };
}

/** Người dò: gọi mọi lối ra của cổng, gồm cả các tổ hợp sai, rồi gộp mọi kết quả thành một chuỗi. */
async function probe(gate: ReaderGate<User>, user: User, compiled: CompiledBook): Promise<string> {
  const outputs: string[] = [];
  const text = (value: unknown) =>
    JSON.stringify(value, function (this: Record<string, unknown>, key: string, v: unknown) {
      // Buffer có toJSON riêng nên phải xem giá trị gốc.
      const raw = this[key];
      return raw instanceof Uint8Array ? Buffer.from(raw).toString("latin1") : v;
    });
  outputs.push(text(await gate.catalog(BOOK, user)));
  const lessonIds = [...compiled.lessons.map((l) => l.id), "khong-co", "../x", "", "a/b"];
  const targets = [
    ...compiled.lessons.map((l) => l.id),
    ...collectIds(compiled.book, compiled.lessons).filter((id) => id.startsWith("block:")).map((id) => id.split("#")[1]!),
    "khong-co",
    "..",
  ];
  const files = [
    ...compiled.assets.map((a) => a.path.split("/").pop()!),
    FREE_PNG,
    PAID_PNG,
    "manifest.json",
    "../book.json",
    `${"c".repeat(32)}.png`,
  ];
  for (const lessonId of lessonIds) {
    outputs.push(text(await gate.lesson(BOOK, lessonId, user)));
    for (const target of targets) outputs.push(text(await gate.preview(BOOK, lessonId, target, user)));
    for (const file of files) outputs.push(text(await gate.asset(BOOK, lessonId, file, user)));
  }
  for (const file of files) outputs.push(text(await gate.asset(BOOK, null, file, user)));
  outputs.push(text(await gate.lesson("sach-khac", FREE_LESSON, user)), text(await gate.catalog("../x", user)));
  return outputs.join("\n");
}

let work = "";
let fake: FakeSupabase | undefined;
beforeEach(() => {
  work = mkdtempSync(path.join(tmpdir(), "mdx-books-gate-"));
});
afterEach(async () => {
  await fake?.stop();
  fake = undefined;
  rmSync(work, { recursive: true, force: true });
});

const backends: Record<string, () => Promise<PublishStore>> = {
  "thư mục máy": async () => localStore(path.join(work, "store")),
  "Supabase (máy chủ giả)": async () => {
    fake = new FakeSupabase();
    await fake.start();
    return supabaseStore({ url: fake.url, key: LEGACY_KEY, bucket: BUCKET }, { timeoutMs: 5000 });
  },
};

describe.each(Object.keys(backends))("cổng đọc trên %s", (name) => {
  let store: PublishStore;
  let compiled: CompiledBook;
  let gate: ReaderGate<User>;
  beforeEach(async () => {
    store = await backends[name]!();
    compiled = sample();
    await publishBook(store, inputOf(compiled));
    gate = createReaderGate<User>({ store, canRead });
  });

  it("người dò với tư cách khách: không lọt một đoạn đặc trưng nào của bài khóa", async () => {
    const { paid } = secrets(compiled);
    expect(paid.length).toBeGreaterThan(5);
    const output = await probe(gate, "guest", compiled);
    for (const text of paid) expect(output, text).not.toContain(JSON.stringify(text).slice(1, -1));
    expect(output).not.toContain("PAID-IMAGE-BYTES");
    // Người dò có tác dụng: người đã mua thì thấy các đoạn đó.
    const asBuyer = await probe(gate, "buyer", compiled);
    for (const text of paid.slice(0, 5)) expect(asBuyer).toContain(JSON.stringify(text).slice(1, -1));
    expect(asBuyer).toContain("PAID-IMAGE-BYTES");
  });

  it("khách: bài free và ảnh free, ảnh bìa đọc được; bài paid khóa chỉ lộ thông tin công khai", async () => {
    const free = await gate.lesson(BOOK, FREE_LESSON, "guest");
    expect(free).toMatchObject({ status: "ok", cache: "public" });
    const locked = await gate.lesson(BOOK, PAID_LESSON, "guest");
    expect(locked.status).toBe("locked");
    if (locked.status === "locked") {
      expect(Object.keys(locked).sort()).toEqual(["page", "revision", "status"]);
      expect(Object.keys(locked.page).sort()).toEqual(["access", "chapterNumber", "chapterTitle", "id", "title"]);
      expect(locked.page).toMatchObject({ id: PAID_LESSON, access: "paid", chapterNumber: 2 });
    }
    const freeImage = await gate.asset(BOOK, FREE_LESSON, FREE_PNG, "guest");
    expect(freeImage).toMatchObject({ status: "ok", contentType: "image/png", cache: "public" });
    expect(await gate.asset(BOOK, PAID_LESSON, PAID_PNG, "guest")).toEqual({ status: "locked" });
    const cover = compiled.book.cover!.file;
    expect(await gate.asset(BOOK, null, cover, "guest")).toMatchObject({ status: "ok", cache: "public" });
    expect(await gate.preview(BOOK, PAID_LESSON, "def-point-derivative", "guest")).toEqual({ status: "locked" });
    expect(await gate.preview(BOOK, FREE_LESSON, "def-limit", "guest")).toMatchObject({ status: "ok" });
  });

  it("người đã mua đọc được bài paid; gợi ý ghi cache riêng tư", async () => {
    expect(await gate.lesson(BOOK, PAID_LESSON, "buyer")).toMatchObject({ status: "ok", cache: "private" });
    expect(await gate.asset(BOOK, PAID_LESSON, PAID_PNG, "buyer")).toMatchObject({ status: "ok", cache: "private" });
  });

  it("danh mục: đủ tên bài, dấu khóa theo người đọc", async () => {
    const guest = await gate.catalog(BOOK, "guest");
    const buyer = await gate.catalog(BOOK, "buyer");
    expect(guest.status === "ok" && guest.locked.sort()).toEqual(["difference-quotient", "notation", "reference-list", "theorem-list"]);
    expect(buyer.status === "ok" && buyer.locked).toEqual([]);
    if (guest.status === "ok") {
      expect(guest.access).toMatchObject({ preface: "free", "limit-idea": "free", "difference-quotient": "paid" });
      expect(guest.book.chapters[1]!.lessons[0]!.title).toBe(compiled.book.chapters[1]!.lessons[0]!.title);
    }
  });

  it("quyền được kiểm mỗi lần gọi, không nhớ kết quả", async () => {
    let allowed = false;
    let calls = 0;
    const flip = createReaderGate<User>({ store, canRead: () => (calls++, allowed) });
    expect((await flip.lesson(BOOK, PAID_LESSON, "guest")).status).toBe("locked");
    allowed = true;
    expect((await flip.lesson(BOOK, PAID_LESSON, "guest")).status).toBe("ok");
    allowed = false;
    expect((await flip.lesson(BOOK, PAID_LESSON, "guest")).status).toBe("locked");
    expect(calls).toBe(3);
  });

  it("không đưa canRead: mọi bài paid khóa, bài free vẫn đọc được", async () => {
    const closed = createReaderGate<User>({ store });
    expect((await closed.lesson(BOOK, PAID_LESSON, "buyer")).status).toBe("locked");
    expect((await closed.lesson(BOOK, FREE_LESSON, "buyer")).status).toBe("ok");
    expect(await closed.asset(BOOK, PAID_LESSON, PAID_PNG, "buyer")).toEqual({ status: "locked" });
  });

  it("canRead lỗi hoặc trả giá trị lạ: lỗi, không bao giờ trả nội dung; chi tiết chỉ đến onError", async () => {
    const seen: unknown[] = [];
    for (const answer of [
      () => {
        throw new Error("bí mật nội bộ");
      },
      () => Promise.reject(new Error("bí mật nội bộ")),
      () => "yes" as unknown as boolean,
      () => undefined as unknown as boolean,
    ]) {
      const broken = createReaderGate<User>({ store, canRead: answer, onError: (e) => seen.push(e) });
      for (const result of [
        await broken.lesson(BOOK, PAID_LESSON, "buyer"),
        await broken.asset(BOOK, PAID_LESSON, PAID_PNG, "buyer"),
        await broken.preview(BOOK, PAID_LESSON, "def-point-derivative", "buyer"),
      ]) {
        expect(result).toEqual({ status: "error" });
        expect(JSON.stringify(result)).not.toContain("bí mật");
      }
      const catalog = await broken.catalog(BOOK, "buyer");
      expect(catalog.status === "ok" && catalog.locked).toContain(PAID_LESSON);
    }
    expect(seen.length).toBeGreaterThanOrEqual(2);
  });

  it("đường dẫn lạ đều 'không có': id sai dạng, tên có .., file ngoài manifest, ảnh bài này dưới bài khác", async () => {
    for (const lessonId of ["../x", "a/b", "", "KHONG-CO", "khong-co"]) {
      expect(await gate.lesson(BOOK, lessonId, "buyer")).toEqual({ status: "notfound" });
    }
    expect(await gate.lesson("../x", FREE_LESSON, "buyer")).toEqual({ status: "notfound" });
    expect(await gate.lesson("sach-khac", FREE_LESSON, "buyer")).toEqual({ status: "notfound" });
    expect(await gate.asset(BOOK, FREE_LESSON, "../book.json", "buyer")).toEqual({ status: "notfound" });
    expect(await gate.asset(BOOK, FREE_LESSON, "manifest.json", "buyer")).toEqual({ status: "notfound" });
    expect(await gate.asset(BOOK, FREE_LESSON, PAID_PNG, "buyer")).toEqual({ status: "notfound" });
    expect(await gate.asset(BOOK, null, FREE_PNG, "buyer")).toEqual({ status: "notfound" });
    expect(await gate.asset(BOOK, null, compiled.book.cover!.file, "guest")).toMatchObject({ status: "ok" });
    expect(await gate.asset(BOOK, FREE_LESSON, compiled.book.cover!.file, "guest")).toEqual({ status: "notfound" });
    expect(await gate.preview(BOOK, FREE_LESSON, "khong-co", "buyer")).toEqual({ status: "notfound" });
    expect(await gate.preview(BOOK, FREE_LESSON, "..", "buyer")).toEqual({ status: "notfound" });
  });

  it("chỉ đọc current.json, manifest.json và file có trong manifest", async () => {
    const reads: string[] = [];
    const spy: PublishStore = { ...store, read: async (file) => (reads.push(file), store.read(file)) };
    const spied = createReaderGate<User>({ store: spy, canRead });
    await probe(spied, "buyer", compiled);
    const manifest = JSON.parse(new TextDecoder().decode(await store.read(`${BOOK}/versions/r1/manifest.json`))) as { files: { path: string }[] };
    const allowed = new Set([`${BOOK}/current.json`, `${BOOK}/versions/r1/manifest.json`, ...manifest.files.map((f) => `${BOOK}/versions/r1/${f.path}`)]);
    expect(reads.length).toBeGreaterThan(0);
    // Sách không có trong nơi lưu: chỉ được thử đọc con trỏ của nó.
    for (const file of reads) expect(allowed.has(file) || (!file.startsWith(`${BOOK}/`) && file.endsWith("/current.json")), file).toBe(true);
  });

  it("bản mới và quay lại bản cũ có hiệu lực ở lần gọi kế tiếp", async () => {
    const edited = sample();
    edited.lessons = edited.lessons.map((l) => (l.id === FREE_LESSON ? { ...l, title: "Tên mới" } : l));
    edited.book = { ...edited.book, chapters: edited.book.chapters.map((c) => ({ ...c, lessons: c.lessons.map((l) => (l.id === FREE_LESSON ? { ...l, title: "Tên mới" } : l)) })) };
    const first = await gate.lesson(BOOK, FREE_LESSON, "guest");
    expect(first).toMatchObject({ revision: "r1" });
    await publishBook(store, inputOf(edited));
    const second = await gate.lesson(BOOK, FREE_LESSON, "guest");
    expect(second).toMatchObject({ revision: "r2", lesson: { title: "Tên mới" } });
    await rollback(store, BOOK, "r1");
    expect(await gate.lesson(BOOK, FREE_LESSON, "guest")).toMatchObject({ revision: "r1" });
  });

  it("sách chưa đăng hoặc bản hỏng không làm cổng ném lỗi ra ngoài", async () => {
    expect(await gate.catalog("chua-dang", "guest")).toEqual({ status: "notfound" });
  });
});

describe("thành phần hiển thị", () => {
  const page = { id: PAID_LESSON, title: "Từ cát tuyến đến tiếp tuyến", chapterNumber: 2, chapterTitle: "Đạo hàm tại một điểm" };

  it("màn hình khóa chỉ có thông tin công khai, nút mua do web đưa vào; cả hai phương án", () => {
    const { paid } = secrets(sample());
    for (const variant of ["card", "blurred"] as const) {
      const html = renderToStaticMarkup(
        createElement(BookLockedLesson, { page, variant, bookHref: "/sach" }, createElement("button", null, "NÚT MUA")),
      );
      expect(html).toContain("Từ cát tuyến đến tiếp tuyến");
      expect(html).toContain("Đạo hàm tại một điểm");
      expect(html).toContain("Bài này thuộc phần trả phí");
      expect(html).toContain("NÚT MUA");
      expect(html).toContain('href="/sach"');
      expect(html).toContain(`data-variant="${variant}"`);
      expect(html.includes("lock-placeholder")).toBe(variant === "blurred");
      for (const text of paid) expect(html).not.toContain(text);
    }
  });

  it("không có nút mua và không có địa chỉ sách thì thẻ vẫn gọn", () => {
    const html = renderToStaticMarkup(createElement(BookLockedLesson, { page }));
    expect(html).not.toContain("lock-action");
    expect(html).not.toContain("lock-back");
  });

  it("mục lục: nhãn Khóa đúng bài bị khóa; không đưa danh sách thì không đổi gì", () => {
    const book = sample().book;
    const lessonHref = (id: string) => `/b/${id}`;
    const plain = renderToStaticMarkup(createElement(BookChapterList, { book, lessonHref }));
    expect(plain).not.toContain("lock-label");
    const locked = renderToStaticMarkup(createElement(BookChapterList, { book, lessonHref, locked: new Set([PAID_LESSON, "notation"]) }));
    expect(locked.match(/>Khóa</g)).toHaveLength(2);
    expect(locked).toMatch(new RegExp(`/b/${PAID_LESSON}"[^>]*data-locked="true"`));
    expect(locked).not.toMatch(new RegExp(`/b/${FREE_LESSON}"[^>]*data-locked`));
    const emptySet = renderToStaticMarkup(createElement(BookChapterList, { book, lessonHref, locked: new Set<string>() }));
    expect(emptySet).toBe(plain);
  });

  it("trang sách truyền danh sách khóa xuống mục lục", () => {
    const book = sample().book;
    const html = renderToStaticMarkup(createElement(BookPage, { book, lessonHref: (id: string) => `/b/${id}`, locked: new Set([PAID_LESSON]) }));
    expect(html.match(/>Khóa</g)).toHaveLength(1);
  });
});