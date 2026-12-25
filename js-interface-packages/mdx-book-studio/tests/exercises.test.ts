// Đáp án mong đợi lấy từ syntax.md mục 8, plan.md (M1 nhóm 5) và CSS mẫu cũ.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { CompileError } from "../src/lib/book/compiler/cli/errors";
import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import type { LessonDocument } from "../src/schema/document";
import { BookLessonView } from "../src/lib/book/stage/view/book-lesson-view";

const created: string[] = [];
afterEach(() => {
  for (const folder of created.splice(0)) rmSync(folder, { recursive: true, force: true });
});

function one(body: string): LessonDocument {
  const root = mkdtempSync(path.join(tmpdir(), "mdx-books-exercises-"));
  created.push(root);
  writeFileSync(path.join(root, "book.yaml"), "id: b\ntitle: S\ntheme: editorial\nchapters:\n  - c\n");
  mkdirSync(path.join(root, "c", "l"), { recursive: true });
  writeFileSync(path.join(root, "c", "chapter.yaml"), "id: chap\ntitle: C\nlessons:\n  - l\n");
  writeFileSync(path.join(root, "c", "l", "lesson.mdx"), `---\nid: bai\ntitle: Bài\n---\n\n${body}\n`);
  return compileBook(root).lessons[0]!;
}

const html = (body: string) => renderToStaticMarkup(createElement(BookLessonView, { lesson: one(body) }));

function errorOf(body: string): CompileError {
  try {
    one(body);
  } catch (error) {
    if (error instanceof CompileError) return error;
    throw error;
  }
  throw new Error("Lẽ ra phải báo lỗi.");
}

const wrap = (tag: string, inner: string, attributes = "") =>
  `<${tag}${attributes}>\n\n${inner}\n\n</${tag}>`;
const hint = (text = "Gợi ra.") => wrap("Hint", text);
const solution = (text = "Giải.", title?: string) =>
  wrap("Solution", text, title ? ` title="${title}"` : "");
const exercise = (parts: string[], attributes = "") =>
  wrap("Exercise", ["Đề bài.", ...parts].join("\n\n"), ` id="e"${attributes}`);

/** Chữ trên các dòng đóng mở, theo thứ tự. */
const summaries = (markup: string) =>
  [...markup.matchAll(/<summary data-part="summary">(.*?)<\/summary>/g)].map((m) =>
    m[1]!.replace(/<[^>]+>/g, ""),
  );

describe("thứ tự trong bài tập: đề bài, gợi ý, lời giải", () => {
  it.each([
    ["chỉ có đề bài", exercise([])],
    ["chỉ gợi ý", exercise([hint(), hint()])],
    ["chỉ lời giải", exercise([solution()])],
    ["đủ cả", exercise([hint(), solution(), solution()])],
    ["đề bài gồm công thức và danh sách", wrap("Exercise", `A.\n\n${wrap("Equation", "$$\nx\n$$")}\n\n- b\n\n${hint()}`, ' id="e"')],
    ["lời giải có thuật toán từng bước", exercise([solution(wrap("Steps", wrap("Step", "Một.")))])],
  ])("%s thì build được", (_name, body) => {
    expect(() => one(body)).not.toThrow();
  });

  it.each([
    ["Hint sau Solution", exercise([solution(), hint()]), /sau <Solution> chỉ được có thêm <Solution>/],
    ["đoạn văn sau Hint", exercise([hint(), "Chữ."]), /sau <Hint> chỉ được có thêm/],
    ["đoạn văn sau Solution", exercise([solution(), "Chữ."]), /sau <Solution> chỉ được có thêm/],
    ["Solution trước đề bài", wrap("Exercise", `${solution()}\n\nĐề.`, ' id="e"'), /thiếu đề bài/],
    ["Hint trước đề bài", wrap("Exercise", `${hint()}\n\nĐề.`, ' id="e"'), /thiếu đề bài/],
    ["Hint ngoài Exercise", hint(), /chỉ được đặt bên trong <Exercise>/],
    ["Hint trong danh sách", exercise(["- mục\n\n  <Hint>\n\n  x\n\n  </Hint>"]), /đặt trực tiếp trong <Exercise>/],
    ["Steps trong Hint", exercise([hint(wrap("Steps", wrap("Step", "A.")))]), /Không được đặt/],
    ["Hint có title", exercise([wrap("Hint", "x", ' title="y"')]), /không có thuộc tính "title"/],
    ["Hint rỗng", exercise(["<Hint>\n</Hint>"]), /không có nội dung/],
  ])("%s thì báo lỗi kèm dòng", (_name, body, message) => {
    const error = errorOf(body);
    expect(error.message).toMatch(message);
    expect(error.line).toBeGreaterThanOrEqual(6);
  });

  it("lỗi sai thứ tự chỉ đúng dòng của thẻ đặt sai", () => {
    // Dòng 6: <Exercise>; 8: đề; 10-14: <Solution>; 16: <Hint>.
    expect(errorOf(exercise([solution(), hint()])).line).toBe(16);
  });
});

describe("hiển thị", () => {
  it("đầu bài tập: số, tên, mức độ", () => {
    const markup = html(exercise([], ' level="applied" title="Tên bài"'));
    expect(markup).toContain('<span data-part="label">Bài tập 1.1</span>');
    expect(markup).toContain('<span data-part="title">Tên bài</span>');
    expect(markup).toContain('<span data-part="level"> · Vận dụng</span>');
  });

  it("không ghi level thì không có nhãn mức độ", () => {
    expect(html(exercise([]))).not.toContain('data-part="level"');
  });

  it("một gợi ý không đánh số; nhiều gợi ý đánh số; lời giải đứng cuối", () => {
    expect(summaries(html(exercise([hint(), solution()])))).toEqual(["Gợi ý", "Lời giải"]);
    expect(summaries(html(exercise([hint("a"), hint("b"), solution()])))).toEqual([
      "Gợi ý 1",
      "Gợi ý 2",
      "Lời giải",
    ]);
  });

  it("mọi gợi ý, lời giải đóng sẵn; chưa chạy mã thì không dòng nào bị ẩn", () => {
    const markup = html(exercise([hint(), hint(), solution()]));
    expect(markup.match(/<details data-block="(hint|solution)">/g)).toHaveLength(3);
    expect(markup).not.toContain('open=""');
    expect(markup).not.toContain(' hidden=""');
  });

  it("đề bài nằm ngoài phần đóng mở", () => {
    const markup = html(exercise([hint()]));
    expect(markup.indexOf("Đề bài.")).toBeLessThan(markup.indexOf('data-part="reveal"'));
  });

  it("không gợi ý, không lời giải thì không có dòng thừa", () => {
    const markup = html(exercise([]));
    expect(markup).not.toContain("<details");
    expect(markup).not.toContain('data-part="reveal"');
  });

  it("một lời giải: không có tab; tên của nó nằm trên dòng mở", () => {
    const markup = html(exercise([solution("Giải.", "Tên cách")]));
    expect(summaries(markup)).toEqual(["Lời giải Tên cách"]);
    expect(markup).not.toContain('data-block="solutions"');
  });

  it("nhiều lời giải: một dòng mở; bên trong mỗi lời giải một phần, tên mặc định theo thứ tự", () => {
    const markup = html(exercise([solution("Một.", "Riêng"), solution("Hai."), solution("Ba.")]));
    expect(summaries(markup)).toEqual(["Lời giải"]);
    expect(
      [...markup.matchAll(/<div data-part="way-title">(.*?)<\/div>/g)].map((m) => m[1]),
    ).toEqual(["Riêng", "Cách 2", "Cách 3"]);
  });

  it("phần mở lần lượt được đánh dấu chạy trên trình duyệt", () => {
    expect(readFileSync("src/lib/book/templates/shared/book-exercise-reveal.tsx", "utf8").startsWith('"use client";')).toBe(true);
  });
});

describe("kiểu bài tập giống bản mẫu cũ", () => {
  it("hai đường kẻ đôi, không đóng hộp", () => {
    const original = readFileSync("src/app/reference/original-co-dien.css", "utf8");
    const css = readFileSync("src/lib/book/themes/editorial/blocks.css", "utf8");
    for (const line of ["border-top: 3px double var(--control)", "border-bottom: 3px double var(--control)"]) {
      expect(original).toContain(line);
      expect(css).toContain(line.replace("--control", "--theme-border-strong"));
    }
  });
});
