// F1 của docs/reviews/2026-12-02-reading-speed.md: bộ nhớ kết quả biên dịch theo từng cuốn.
// Điều phải đúng: (1) cuốn không đổi được dùng lại (cùng một đối tượng, không biên dịch lại); (2) sửa file của một cuốn thì
// chỉ cuốn đó được dựng lại; (3) kết quả có bộ nhớ giống hệt kết quả không có bộ nhớ; (4) cuốn lỗi không bị nhớ và sửa xong
// thì mở lại được; (5) cuốn bị xóa thì biến mất; (6) lỗi trùng id vẫn được báo.
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { readLibrary, type LibraryCache, type LibraryEntry } from "../src/lib/book/compiler/parser/read-library";
import { fingerprint } from "./support/fingerprint";

// Bản gốc của bài thử, đọc từ sách mẫu (cùng nguồn đã chép vào thư mục tạm), không từ kết quả của bộ nhớ đang kiểm.
const ORIGINAL = readFileSync("examples/books/derivative/chapter-01/01-tangent-line/lesson.mdx", "utf8");

let root: string;
let cache: LibraryCache;

/** Chép một sách mẫu nhỏ vào thư mục tạm dưới tên và `id` mới. */
function addBook(folder: string, id: string): string {
  const target = path.join(root, folder);
  cpSync("examples/books/derivative", target, { recursive: true });
  const yaml = `id: ${id}\ntitle: Sách ${id}\ntheme: editorial\nchapters:\n  - chapter-01\n`;
  writeFileSync(path.join(target, "book.yaml"), yaml);
  writeFileSync(
    path.join(target, "chapter-01", "chapter.yaml"),
    "id: derivative-concept\ntitle: Chương thử\nlessons:\n  - 01-tangent-line\n",
  );
  return target;
}

const lessonFile = (folder: string) => path.join(root, folder, "chapter-01", "01-tangent-line", "lesson.mdx");

function entry(entries: LibraryEntry[], folder: string) {
  const found = entries.find((item) => item.folder === folder);
  if (!found) throw new Error(`Không thấy ${folder}`);
  return found;
}

function compiledOf(entries: LibraryEntry[], folder: string) {
  const found = entry(entries, folder);
  if (!found.ok) throw new Error(`Cuốn ${folder} lỗi: ${found.problem.message}`);
  return found.compiled;
}

beforeEach(() => {
  root = mkdtempSync(path.join(tmpdir(), "mdx-books-cache-"));
  cache = new Map();
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

describe("bộ nhớ biên dịch theo từng cuốn", () => {
  it("cuốn không đổi được dùng lại, không biên dịch lại", () => {
    addBook("a", "book-a");
    addBook("b", "book-b");
    const first = readLibrary(root, cache);
    const second = readLibrary(root, cache);
    expect(compiledOf(second, "a")).toBe(compiledOf(first, "a"));
    expect(compiledOf(second, "b")).toBe(compiledOf(first, "b"));
  });

  it("sửa file của cuốn A thì chỉ cuốn A được dựng lại", () => {
    addBook("a", "book-a");
    addBook("b", "book-b");
    const first = readLibrary(root, cache);
    writeFileSync(lessonFile("a"), `${ORIGINAL}\nMột câu mới thêm vào cuối bài, dài hơn bản cũ.\n`);
    const second = readLibrary(root, cache);
    expect(compiledOf(second, "a")).not.toBe(compiledOf(first, "a"));
    expect(JSON.stringify(compiledOf(second, "a").lessons)).toContain("Một câu mới thêm vào cuối bài");
    expect(compiledOf(second, "b")).toBe(compiledOf(first, "b"));
  });

  it("kết quả có bộ nhớ giống hệt kết quả không có bộ nhớ", () => {
    addBook("a", "book-a");
    addBook("b", "book-b");
    readLibrary(root, cache);
    const remembered = readLibrary(root, cache);
    const fresh = readLibrary(root);
    for (const folder of ["a", "b"]) {
      expect(fingerprint(compiledOf(remembered, folder)).all).toBe(fingerprint(compiledOf(fresh, folder)).all);
    }
  });

  it("cuốn lỗi không bị nhớ: sửa xong là mở lại được, cuốn khác không ảnh hưởng", () => {
    addBook("a", "book-a");
    addBook("b", "book-b");
    const good = readLibrary(root, cache);
    const source = ORIGINAL;
    writeFileSync(lessonFile("a"), `${source}\n<KhongCoThe>hỏng</KhongCoThe>\n`);
    const broken = readLibrary(root, cache);
    expect(entry(broken, "a").ok).toBe(false);
    expect(compiledOf(broken, "b")).toBe(compiledOf(good, "b"));
    writeFileSync(lessonFile("a"), source);
    const fixed = readLibrary(root, cache);
    expect(entry(fixed, "a").ok).toBe(true);
  });

  it("cuốn bị xóa thì biến mất khỏi danh sách và khỏi bộ nhớ", () => {
    addBook("a", "book-a");
    const b = addBook("b", "book-b");
    readLibrary(root, cache);
    rmSync(b, { recursive: true });
    expect(readLibrary(root, cache).map((e) => e.folder)).toEqual(["a"]);
    expect([...cache.keys()]).toEqual(["a"]);
  });

  it("trùng id giữa hai cuốn vẫn được báo, kể cả khi đã có bộ nhớ", () => {
    addBook("a", "same-id");
    addBook("b", "other-id");
    readLibrary(root, cache);
    writeFileSync(path.join(root, "b", "book.yaml"), "id: same-id\ntitle: Trùng\ntheme: editorial\nchapters:\n  - chapter-01\n");
    const entries = readLibrary(root, cache);
    for (const folder of ["a", "b"]) {
      const found = entry(entries, folder);
      expect(found.ok).toBe(false);
      if (!found.ok) expect(found.problem.message).toContain("Trùng id sách");
    }
  });
});
