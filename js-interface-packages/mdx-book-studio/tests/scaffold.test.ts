// Đáp án mong đợi lấy từ plan.md (M2 nhóm 6) và book-structure.md.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { runNew } from "../src/lib/book/compiler/cli/new-command";
import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import { appendToList, createBook, createChapter, createLesson } from "../src/lib/book/compiler/cli/scaffold";
import { readingOrder } from "../src/schema/document";

let work = "";
beforeEach(() => {
  work = mkdtempSync(path.join(tmpdir(), "mdx-books-new-"));
});
afterEach(() => rmSync(work, { recursive: true, force: true }));

const at = (...parts: string[]) => path.join(work, ...parts);
const read = (...parts: string[]) => readFileSync(at(...parts), "utf8");

/** Mọi file trong thư mục làm việc kèm nội dung, để biết có gì bị đổi hay không. */
function snapshot(folder = work): Record<string, string> {
  const result: Record<string, string> = {};
  for (const name of readdirSync(folder)) {
    const full = path.join(folder, name);
    const key = path.relative(work, full).replaceAll("\\", "/");
    if (statSync(full).isDirectory()) Object.assign(result, { [`${key}/`]: "" }, snapshot(full));
    else result[key] = readFileSync(full, "utf8");
  }
  return result;
}

function run(...args: string[]) {
  const lines: string[] = [];
  const code = runNew(args, { log: (m) => lines.push(m), error: (m) => lines.push(m) });
  return { code, text: lines.join("\n") };
}

const newBook = () => createBook(at("graph-theory"), "Lý thuyết đồ thị");

describe("tạo sách", () => {
  it("đúng ba file, build được ngay, id sách là tên thư mục", () => {
    const result = newBook();
    expect(Object.keys(snapshot()).filter((k) => !k.endsWith("/")).sort()).toEqual([
      "graph-theory/book.yaml",
      "graph-theory/chapter-01/01-introduction/lesson.mdx",
      "graph-theory/chapter-01/chapter.yaml",
    ]);
    const { book, warnings } = compileBook(at("graph-theory"));
    expect(book).toMatchObject({
      id: "graph-theory",
      title: "Lý thuyết đồ thị",
      chapters: [{ id: "graph-theory-part-one", lessons: [{ id: "introduction", title: "Mở đầu" }] }],
    });
    expect(warnings).toEqual([]);
    expect(result.temporaryIds).toEqual(["graph-theory-part-one", "introduction"]);
    expect(read("graph-theory", "chapter-01", "01-introduction", "lesson.mdx")).toContain("Viết nội dung bài ở đây.");
  });

  it("tạo được cả thư mục cha chưa có", () => {
    createBook(at("new-parent", "algebra"), "Đại số");
    expect(compileBook(at("new-parent", "algebra")).book.title).toBe("Đại số");
  });

  it("id sách đã dùng ở thư mục bên cạnh thì dừng", () => {
    newBook();
    mkdirSync(at("copy"));
    writeFileSync(at("copy", "book.yaml"), "id: algebra\ntitle: x\n");
    const before = snapshot();
    expect(() => createBook(at("algebra"), "Đại số")).toThrow(/đã được dùng ở thư mục "copy"/);
    expect(snapshot()).toEqual(before);
  });
});

const HARD_TITLES = [
  "Euler: đường đi & chu trình",
  'Tên có "nháy" và \'nháy đơn\'',
  "# không phải chú thích",
  "- không phải danh sách",
  "[1] {2} | > * !",
  "yes",
  "123",
  "null",
  "Một tên rất dài ".repeat(12).trim(),
];

describe("tên giữ đúng từng ký tự", () => {
  it.each(HARD_TITLES)("%s", (title) => {
    createBook(at("b"), title);
    createChapter(at("b"), "chapter-two", title);
    createLesson(at("b", "chapter-02"), "lesson-two", title);
    const { book } = compileBook(at("b"));
    expect(book.title).toBe(title);
    expect(book.chapters[1]!.title).toBe(title);
    expect(book.chapters[1]!.lessons[1]!.title).toBe(title);
  });
});

describe("thêm chương và bài", () => {
  beforeEach(newBook);

  it("đặt số kế tiếp, vào cuối danh sách, đúng thứ tự đọc, sách vẫn build được", () => {
    createLesson(at("graph-theory", "chapter-01"), "vertex-degree", "Bậc của đỉnh");
    createChapter(at("graph-theory"), "euler-paths", "Đường đi Euler");
    createLesson(at("graph-theory", "chapter-02"), "euler-circuits", "Chu trình Euler");
    const { book, warnings } = compileBook(at("graph-theory"));
    expect(readingOrder(book).map((p) => p.id)).toEqual([
      "introduction",
      "vertex-degree",
      "euler-paths-intro",
      "euler-circuits",
    ]);
    expect(book.chapters.map((c) => c.id)).toEqual(["graph-theory-part-one", "euler-paths"]);
    expect(existsSync(at("graph-theory", "chapter-01", "02-vertex-degree", "lesson.mdx"))).toBe(true);
    expect(existsSync(at("graph-theory", "chapter-02", "01-euler-paths-intro", "lesson.mdx"))).toBe(true);
    expect(warnings).toEqual([]);
  });

  it("số tính theo số lớn nhất, kể cả thư mục chưa liệt kê", () => {
    mkdirSync(at("graph-theory", "chapter-07"));
    mkdirSync(at("graph-theory", "chapter-01", "09-nhap"));
    createLesson(at("graph-theory", "chapter-01"), "a", "A");
    createChapter(at("graph-theory"), "c", "C");
    expect(existsSync(at("graph-theory", "chapter-01", "10-a"))).toBe(true);
    expect(existsSync(at("graph-theory", "chapter-08"))).toBe(true);
  });

  it("file YAML có sẵn chỉ thêm đúng một dòng; chú thích, khoảng trắng giữ nguyên", () => {
    const original = [
      "# Chú thích đầu file",
      "id:    graph-theory-part-one",
      'title: "Chương mở đầu"   # chú thích cạnh',
      "lessons:",
      "    - 01-introduction   # bài đầu",
      "",
      "# chú thích cuối",
      "",
    ].join("\n");
    writeFileSync(at("graph-theory", "chapter-01", "chapter.yaml"), original);
    const book = read("graph-theory", "book.yaml");
    createLesson(at("graph-theory", "chapter-01"), "vertex-degree", "Bậc");
    expect(read("graph-theory", "chapter-01", "chapter.yaml")).toBe(
      original.replace("# bài đầu\n", "# bài đầu\n    - 02-vertex-degree\n"),
    );
    expect(read("graph-theory", "book.yaml")).toBe(book);
  });

  it("file xuống dòng kiểu Windows thì dòng thêm cũng vậy", () => {
    const file = at("graph-theory", "book.yaml");
    const original = read("graph-theory", "book.yaml").replaceAll("\n", "\r\n");
    writeFileSync(file, original);
    createChapter(at("graph-theory"), "c", "C");
    expect(read("graph-theory", "book.yaml")).toBe(`${original}  - chapter-02\r\n`);
  });
});

describe("danh sách không sửa chắc được", () => {
  it.each([
    ["kiểu [a, b]", "chapters: [chapter-01]\n"],
    ["rỗng", "chapters: []\n"],
    ["không phải danh sách", "chapters: x\n"],
    ["không có", "id: a\n"],
  ])("%s", (_name, source) => {
    expect(appendToList(source, "chapters", "chapter-02")).toBeNull();
  });

  it.each([
    ["danh sách ở giữa file", "chapters:\n  - a\ntitle: x\n", "chapters:\n  - a\n  - b\ntitle: x\n"],
    ["không xuống dòng ở cuối", "chapters:\n- a", "chapters:\n- a\n- b"],
    ["mục có dấu nháy", 'chapters:\n  - "a"\n', 'chapters:\n  - "a"\n  - b\n'],
    ["file có dấu BOM", "﻿chapters:\n  - a\n", "﻿chapters:\n  - a\n  - b\n"],
  ])("%s thì vẫn sửa được", (_name, source, expected) => {
    expect(appendToList(source, "chapters", "b")).toBe(expected);
  });

  it("lệnh dừng, không tạo thư mục nào", () => {
    newBook();
    writeFileSync(
      at("graph-theory", "book.yaml"),
      "id: graph-theory\ntitle: x\ntheme: editorial\nchapters: [chapter-01]\n",
    );
    const before = snapshot();
    expect(() => createChapter(at("graph-theory"), "c", "C")).toThrow(/tự thêm tay/);
    expect(snapshot()).toEqual(before);
  });
});

describe("dừng mà không tạo, không sửa gì", () => {
  beforeEach(() => {
    newBook();
    writeFileSync(
      at("graph-theory", "chapter-01", "01-introduction", "lesson.mdx"),
      '---\nid: introduction\ntitle: Mở đầu\n---\n\n<Theorem id="thm-used">\n\nx\n\n</Theorem>\n',
    );
  });

  const chapter = () => at("graph-theory", "chapter-01");
  const book = () => at("graph-theory");

  it.each([
    ["tạo lại sách đã có", () => ["book", book(), "x"], /không ghi đè/],
    ["id có dấu tiếng Việt", () => ["lesson", chapter(), "bậc-đỉnh", "x"], /sai dạng/],
    ["id có khoảng trắng", () => ["lesson", chapter(), "a b", "x"], /sai dạng/],
    ["id viết hoa", () => ["chapter", book(), "Euler", "x"], /sai dạng/],
    ["id thoát ra ngoài thư mục", () => ["lesson", chapter(), "../a", "x"], /sai dạng/],
    ["thư mục sách sai dạng", () => ["book", at("Sách Mới"), "x"], /sai dạng/],
    ["tên rỗng", () => ["lesson", chapter(), "a", "  "], /không được để trống/],
    ["tên nhiều dòng", () => ["lesson", chapter(), "a", "x\ny"], /một dòng/],
    ["id đã là bài", () => ["lesson", chapter(), "introduction", "x"], /đã được dùng/],
    ["id đã là khối", () => ["lesson", chapter(), "thm-used", "x"], /đã được dùng/],
    ["id đã là chương", () => ["chapter", book(), "graph-theory-part-one", "x"], /đã được dùng/],
    ["không phải thư mục sách", () => ["chapter", chapter(), "a", "x"], /không thấy book\.yaml/],
    ["không phải thư mục chương", () => ["lesson", book(), "a", "x"], /không thấy chapter\.yaml/],
  ])("%s", (_name, args, message) => {
    const before = snapshot();
    const result = run(...args());
    expect(result.code).toBe(1);
    expect(result.text).toMatch(message);
    expect(result.text).toContain("Không tạo và không sửa file nào.");
    expect(snapshot()).toEqual(before);
  });

  it("chạy lại đúng lệnh vừa chạy", () => {
    expect(run("lesson", chapter(), "a", "A").code).toBe(0);
    const before = snapshot();
    const again = run("lesson", chapter(), "a", "A");
    expect(again.code).toBe(1);
    expect(again.text).toMatch(/đã được dùng/);
    expect(snapshot()).toEqual(before);
  });

  it("sách đang lỗi: báo đúng lỗi đó", () => {
    writeFileSync(at("graph-theory", "chapter-01", "01-introduction", "lesson.mdx"), "hỏng\n");
    const before = snapshot();
    const result = run("lesson", chapter(), "a", "A");
    expect(result.code).toBe(1);
    expect(result.text).toMatch(/Sách đang có lỗi.*lesson\.mdx:1:1.*Thiếu phần đầu bài/);
    expect(snapshot()).toEqual(before);
  });

  it("chương chưa được liệt kê", () => {
    mkdirSync(at("graph-theory", "chapter-05"));
    writeFileSync(at("graph-theory", "chapter-05", "chapter.yaml"), "id: x\ntitle: x\nlessons:\n  - a\n");
    const before = snapshot();
    expect(run("lesson", at("graph-theory", "chapter-05"), "b", "B").text).toMatch(/chưa được liệt kê/);
    expect(snapshot()).toEqual(before);
  });
});

describe("dòng lệnh", () => {
  it.each([
    [[]],
    [["trang", "a", "b"]],
    [["toString", "a"]],
    [["book", "a"]],
    [["lesson", "a", "b"]],
    [["book", "--title", "x"]],
  ])("%j: in cách dùng, không tạo gì", (args) => {
    const result = run(...args);
    expect(result.code).toBe(1);
    expect(result.text).toContain("Cách dùng");
    expect(snapshot()).toEqual({});
  });

  it("tên quên đặt trong dấu nháy thì nhắc", () => {
    expect(run("book", at("a"), "Lý", "thuyết").text).toMatch(/dấu nháy kép/);
    expect(snapshot()).toEqual({});
  });

  it("thành công thì liệt kê file đã tạo, dòng đã thêm và id tạm", () => {
    expect(run("book", at("a"), "A").text).toMatch(/Đã tạo[\s\S]*book\.yaml[\s\S]*a-part-one, introduction[\s\S]*TRƯỚC KHI ĐĂNG/);
    const chapter = run("chapter", at("a"), "two", "Hai").text;
    expect(chapter).toMatch(/dòng "- chapter-02" vào .*book\.yaml/);
    expect(chapter).toContain("two-intro");
    expect(run("lesson", at("a", "chapter-02"), "x", "X").text).not.toContain("Lưu ý");
  });
});
