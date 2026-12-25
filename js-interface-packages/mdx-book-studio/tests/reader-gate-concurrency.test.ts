// G4 của docs/reviews/2026-12-02-reading-speed.md: `catalog` hỏi quyền đọc các bài khóa SONG SONG (tối đa 8 cùng lúc), không nối tiếp.
// Điều phải đúng: (1) kết quả `locked` và `access` giống hệt cách hỏi nối tiếp (tính lại bằng từng cuộc gọi `canRead` riêng);
// (2) số cuộc gọi cùng lúc không vượt 8; (3) hỏi xong nhanh hơn rõ rệt so với nối tiếp; (4) một bài báo lỗi chỉ làm bài đó bị khóa.
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { compileBook, type CompiledBook } from "../src/lib/book/compiler/parser/read-book";
import { createReaderGate, localStore, publishBook, type CanRead } from "../src/server/index";

const BOOK = "calculus-models";
const DELAY_MS = 50;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let work: string;
let compiled: CompiledBook;
let store: ReturnType<typeof localStore>;

beforeAll(async () => {
  work = mkdtempSync(path.join(tmpdir(), "mdx-books-gate-par-"));
  compiled = compileBook(`examples/books/${BOOK}`);
  store = localStore(path.join(work, "store"));
  await publishBook(store, {
    book: compiled.book,
    lessons: compiled.lessons,
    assets: compiled.assets,
    preview: compiled.preview,
  });
}, 120_000);
afterAll(() => rmSync(work, { recursive: true, force: true }));

describe("cổng đọc hỏi quyền song song", () => {
  it("kết quả giống hệt hỏi từng bài một, số cuộc gọi cùng lúc không quá 8, và nhanh hơn nối tiếp", async () => {
    let running = 0;
    let peak = 0;
    const asked: string[] = [];
    const canRead: CanRead<string> = async ({ lessonId, user }) => {
      running++;
      peak = Math.max(peak, running);
      asked.push(lessonId);
      await sleep(DELAY_MS);
      running--;
      // Người mua chỉ đọc được các bài có số thứ tự id chẵn theo độ dài tên: quy tắc tùy ý, tính lại độc lập bên dưới.
      return user === "buyer" && lessonId.length % 2 === 0;
    };
    const gate = createReaderGate<string>({ store, canRead });

    const start = performance.now();
    const result = await gate.catalog(BOOK, "buyer");
    const elapsed = performance.now() - start;
    expect(result.status).toBe("ok");
    if (result.status !== "ok") return;

    // Đáp án độc lập: tính lại từng bài bằng chính quy tắc ở trên, theo thứ tự các bài trong sách.
    const nonFree = Object.entries(result.access).filter(([, access]) => access !== "free").map(([id]) => id);
    expect(nonFree.length).toBeGreaterThanOrEqual(13);
    const expectedLocked = Object.keys(result.access).filter((id) => result.access[id] !== "free" && id.length % 2 !== 0);
    expect([...result.locked].sort()).toEqual([...expectedLocked].sort());
    // Bài miễn phí không bao giờ phải hỏi `canRead`.
    expect(asked.sort()).toEqual([...nonFree].sort());

    expect(peak).toBeLessThanOrEqual(8);
    expect(peak).toBeGreaterThan(1);
    // Nối tiếp tối thiểu nonFree.length * 50 ms (trên 650 ms); song song tối đa 8 cùng lúc thì chừng 2 đợt (100 đến 200 ms).
    expect(elapsed).toBeLessThan((nonFree.length * DELAY_MS) / 2);
  });

  it("thứ tự bài khóa giữ nguyên thứ tự trong sách", async () => {
    const gate = createReaderGate<string>({ store, canRead: async () => { await sleep(5); return false; } });
    const result = await gate.catalog(BOOK, "guest");
    if (result.status !== "ok") throw new Error("catalog lỗi");
    const order = Object.keys(result.access);
    expect(result.locked).toEqual(order.filter((id) => result.access[id] !== "free"));
  });

  it("một bài báo lỗi chỉ làm bài đó bị khóa, các bài khác vẫn hỏi bình thường", async () => {
    const errors: unknown[] = [];
    const gate = createReaderGate<string>({
      store,
      canRead: async ({ lessonId }) => {
        await sleep(5);
        if (lessonId === "pendulum") throw new Error("lỗi cơ sở dữ liệu giả lập");
        return true;
      },
      onError: (error) => errors.push(error),
    });
    const result = await gate.catalog(BOOK, "buyer");
    if (result.status !== "ok") throw new Error("catalog lỗi");
    expect(result.locked).toEqual(["pendulum"]);
    expect(errors).toHaveLength(1);
  });
});
