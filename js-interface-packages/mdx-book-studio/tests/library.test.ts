// Đáp án mong đợi lấy từ bảng "Bước 3" trong plan.md. Số dòng mong đợi được tính
// trực tiếp từ chữ trong bài, không lấy từ kết quả của compiler.
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { libraryVersion, readLibrary, type LibraryEntry } from "../src/lib/book/compiler/parser/read-library";

const SAMPLE_BOOK = "examples/books/derivative";

function sampleFromDocs(): string {
  const doc = readFileSync("docs/authoring/syntax.md", "utf8").replaceAll("\r\n", "\n");
  const match = doc.split("## 10. Bài mẫu ghép lại")[1]?.match(/```mdx\n([\s\S]*?)\n```/);
  if (!match?.[1]) throw new Error("Không tìm thấy bài mẫu ở mục 10.");
  return `${match[1]}\n`;
}

let root: string;

/**
 * Tạo một cuốn trong thư mục tạm. Chỉ mượn khung thư mục của sách mẫu; nội dung các
 * file được ghi lại, nên việc chủ dự án sửa sách mẫu không làm test đổi.
 */
function addBook(folder: string, id: string, lesson = sampleFromDocs()): string {
  const target = path.join(root, folder);
  cpSync(SAMPLE_BOOK, target, { recursive: true });
  writeFileSync(
    path.join(target, "book.yaml"),
    `id: ${id}\ntitle: Sách ${id}\ntheme: editorial\nchapters:\n  - chapter-01\n`,
  );
  writeFileSync(
    path.join(target, "chapter-01", "chapter.yaml"),
    "id: derivative-concept\ntitle: Chương thử\nlessons:\n  - 01-tangent-line\n",
  );
  writeFileSync(path.join(target, "chapter-01", "01-tangent-line", "lesson.mdx"), lesson);
  return target;
}

const lineOf = (source: string, text: string, from = 0): number => {
  const index = source.indexOf(text, from);
  if (index < 0) throw new Error(`Không thấy "${text}" trong bài thử.`);
  return source.slice(0, index).split("\n").length;
};

function find(entries: LibraryEntry[], folder: string): LibraryEntry {
  const entry = entries.find((item) => item.folder === folder);
  if (!entry) throw new Error(`Không thấy cuốn ${folder}.`);
  return entry;
}

function problemOf(entry: LibraryEntry) {
  if (entry.ok) throw new Error("Lẽ ra phải báo lỗi.");
  return entry.problem;
}

beforeEach(() => {
  root = mkdtempSync(path.join(tmpdir(), "mdx-books-library-"));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

describe("nhiều cuốn sách", () => {
  it("liệt kê mọi cuốn, thêm và xóa thì danh sách đổi theo", () => {
    addBook("first", "first");
    expect(readLibrary(root).map((e) => [e.folder, e.ok])).toEqual([["first", true]]);
    const second = addBook("second", "second");
    expect(readLibrary(root).map((e) => e.folder)).toEqual(["first", "second"]);
    rmSync(second, { recursive: true });
    expect(readLibrary(root).map((e) => e.folder)).toEqual(["first"]);
  });

  it("một cuốn thiếu thư mục bài thì cuốn khác vẫn mở được", () => {
    addBook("good", "good");
    const bad = addBook("bad", "bad");
    writeFileSync(
      path.join(bad, "chapter-01", "chapter.yaml"),
      "id: c\ntitle: C\nlessons:\n  - 01-tangent-line\n  - 02-missing\n",
    );
    const entries = readLibrary(root);
    expect(find(entries, "good").ok).toBe(true);
    const problem = problemOf(find(entries, "bad"));
    expect(problem.file).toContain("chapter.yaml");
    expect(problem.message).toContain("02-missing");
  });

  it("hai cuốn trùng id thì cả hai báo lỗi, nêu đủ hai thư mục", () => {
    addBook("first", "same");
    addBook("second", "same");
    addBook("other", "other");
    const entries = readLibrary(root);
    for (const folder of ["first", "second"]) {
      expect(problemOf(find(entries, folder)).message).toMatch(/Trùng id sách "same".*first, second/);
    }
    expect(find(entries, "other").ok).toBe(true);
  });

  it("thư mục không có book.yaml được báo lỗi, không làm hỏng danh sách", () => {
    addBook("good", "good");
    const empty = addBook("empty", "empty");
    rmSync(path.join(empty, "book.yaml"));
    const entries = readLibrary(root);
    expect(find(entries, "good").ok).toBe(true);
    expect(problemOf(find(entries, "empty")).file).toContain("book.yaml");
  });
});

describe("lỗi trong bảng Bước 3 có đúng dòng, cột", () => {
  const sample = sampleFromDocs();
  const afterTheorem = sample.indexOf("<Theorem");

  const cases: { name: string; source: string; line: () => number; message: RegExp }[] = [
    {
      name: "đổi Theorem thành Theorm",
      source: sample.replace("<Theorem", "<Theorm").replace("</Theorem>", "</Theorm>"),
      line: () => lineOf(sample, "<Theorem"),
      message: /<Theorm> không tồn tại/,
    },
    {
      name: "xóa </Proof>",
      source: sample.replace("</Proof>\n", ""),
      line: () => lineOf(sample, "<Proof>"),
      message: /Thiếu thẻ đóng cho <Proof>.*nơi mở thẻ/,
    },
    {
      name: "xóa id của Exercise",
      source: sample.replace(' id="exr-square-at-3"', ""),
      line: () => lineOf(sample, "<Exercise"),
      message: /thiếu thuộc tính bắt buộc "id"/,
    },
    {
      name: "hai khối cùng id",
      source: sample.replace('id="thm-continuity"', 'id="def-derivative"'),
      line: () => lineOf(sample, "<Theorem"),
      message: /bị trùng/,
    },
    {
      name: "Ref trỏ tới id không có",
      source: sample.replace('to="def-derivative"', 'to="missing"'),
      line: () => lineOf(sample, "<Ref"),
      message: /Dẫn chiếu hỏng/,
    },
    {
      name: "công thức sai",
      source: `${sample.slice(0, afterTheorem)}Công thức $\\frac{1}{$ sai.\n\n${sample.slice(afterTheorem)}`,
      line: () => lineOf(sample, "<Theorem"),
      message: /Công thức sai/,
    },
  ];

  it.each(cases)("$name", ({ source, line, message }) => {
    expect(source).not.toBe(sample);
    addBook("book", "book", source);
    const problem = problemOf(find(readLibrary(root), "book"));
    expect(problem.message).toMatch(message);
    expect(problem.file).toMatch(/lesson\.mdx$/);
    expect(problem.line).toBe(line());
    expect(problem.column).toBeGreaterThanOrEqual(1);
  });

  it("cột chỉ đúng nơi bắt đầu của Ref hỏng", () => {
    const source = sample.replace('to="def-derivative"', 'to="missing"');
    addBook("book", "book", source);
    const text = source.split("\n")[lineOf(source, "<Ref") - 1]!;
    expect(problemOf(find(readLibrary(root), "book")).column).toBe(text.indexOf("<Ref") + 1);
  });

  const mdxCases: [string, string, RegExp][] = [
    ["dấu < trong chữ", "Khi a <1 thì đúng.", /gõ \\</],
    ["dấu { chưa đóng", "Chữ { dở.", /chưa được đóng/],
    ["thuộc tính không có nháy", "<Theorem id=a>\n\nChữ.\n\n</Theorem>", /dấu nháy kép/],
    ["thẻ đóng thừa", "Chữ.\n\n</Proof>", /không có thẻ mở/],
    ["đóng nhầm thẻ", "<Theorem>\n\nChữ.\n\n</Theorm>", /chưa được đóng/],
  ];

  it.each(mdxCases)("%s: thông báo tiếng Việt, có dòng", (_name, body, message) => {
    addBook("book", "book", `---\nid: a\ntitle: A\n---\n\n${body}\n`);
    const problem = problemOf(find(readLibrary(root), "book"));
    expect(problem.message).toMatch(message);
    expect(problem.line).toBeGreaterThanOrEqual(6);
  });
});

describe("phát hiện thay đổi", () => {
  it("đổi khi sửa, thêm, xóa file; không đổi khi không làm gì", () => {
    const book = addBook("book", "book");
    const first = libraryVersion(root);
    expect(libraryVersion(root)).toBe(first);

    const lesson = path.join(book, "chapter-01", "01-tangent-line", "lesson.mdx");
    writeFileSync(lesson, `${readFileSync(lesson, "utf8")}\nThêm một dòng.\n`);
    const edited = libraryVersion(root);
    expect(edited).not.toBe(first);

    const extra = path.join(book, "note.txt");
    writeFileSync(extra, "x");
    const added = libraryVersion(root);
    expect(added).not.toBe(edited);

    rmSync(extra);
    expect(libraryVersion(root)).not.toBe(added);
  });
});
