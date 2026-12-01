// Đáp án mong đợi lấy từ plan.md ("M1: xem tổng thể") và CSS mẫu cũ chép nguyên văn.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { CompileError } from "../src/compiler/errors";
import { compileBook } from "../src/compiler/read-book";
import type { BlockNode, ContentBlock, LessonDocument } from "../src/core/document";
import { LessonView } from "../src/reader/lesson-view";

const created: string[] = [];
afterEach(() => {
  for (const folder of created.splice(0)) rmSync(folder, { recursive: true, force: true });
});

function one(body: string): LessonDocument {
  const root = mkdtempSync(path.join(tmpdir(), "mdx-books-opening-"));
  created.push(root);
  writeFileSync(path.join(root, "book.yaml"), "id: b\ntitle: S\ntheme: classic\nchapters:\n  - c\n");
  mkdirSync(path.join(root, "c", "l"), { recursive: true });
  writeFileSync(path.join(root, "c", "chapter.yaml"), "id: chap\ntitle: C\nlessons:\n  - l\n");
  writeFileSync(path.join(root, "c", "l", "lesson.mdx"), `---\nid: bai\ntitle: Bài\n---\n\n${body}\n`);
  return compileBook(root).lessons[0]!;
}

const html = (body: string) => renderToStaticMarkup(createElement(LessonView, { lesson: one(body) }));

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
const blocksOf = (nodes: BlockNode[]): ContentBlock[] =>
  nodes.flatMap((n) => (n.type === "block" ? [n, ...blocksOf(n.children)] : []));

describe("lời đề từ và đoạn dẫn nhập", () => {
  it("lời đề từ: nội dung, rồi nguồn; không có nhãn", () => {
    expect(html(wrap("Epigraph", "Câu đề từ.", ' source="Ai đó"'))).toContain(
      '<blockquote data-block="epigraph"><div data-part="body"><p>Câu đề từ.</p></div><p data-part="source">Ai đó</p></blockquote>',
    );
  });

  it("không ghi source thì không có dòng nguồn", () => {
    expect(html(wrap("Epigraph", "Câu."))).not.toContain('data-part="source"');
  });

  it("đoạn dẫn nhập: chỉ có thân, được nhiều đoạn, có chú thích", () => {
    const markup = html(`${wrap("Lead", "Một.[^a]\n\nHai.")}\n\n[^a]: x`);
    expect(markup).toContain('<div data-block="lead"><div data-part="body"><p>Một.');
    expect(markup).toContain('data-part="note"');
    expect(markup).not.toContain('data-part="label"');
  });

  it("không được đánh số, không làm lệch số khối khác", () => {
    const body = [wrap("Epigraph", "a"), wrap("Lead", "b"), wrap("Definition", "c")].join("\n\n");
    expect(blocksOf(one(body).blocks).map((b) => `${b.tag} ${b.number ?? "-"}`)).toEqual([
      "Epigraph -",
      "Lead -",
      "Definition 1.1",
    ]);
  });

  it.each([
    ["Epigraph chứa khối khác", wrap("Epigraph", wrap("Note", "x")), /chỉ được viết đoạn văn/],
    ["Epigraph chứa công thức riêng dòng", wrap("Epigraph", "$$\nx\n$$"), /chỉ được viết đoạn văn/],
    ["Lead chứa danh sách", wrap("Lead", "- x"), /chỉ được viết đoạn văn/],
    ["Lead có title", wrap("Lead", "x", ' title="t"'), /không có thuộc tính "title"/],
    ["Epigraph có id", wrap("Epigraph", "x", ' id="e"'), /không có thuộc tính "id"/],
    ["Lead rỗng", "<Lead>\n</Lead>", /không có nội dung/],
    ["Lead trong khối khác", wrap("Example", wrap("Lead", "x")), /Không được đặt/],
  ])("%s thì báo lỗi kèm dòng", (_name, body, message) => {
    const error = errorOf(body);
    expect(error.message).toMatch(message);
    expect(error.line).toBeGreaterThanOrEqual(6);
  });

  it.each([
    ["đề từ lùi về bên phải", "margin: 0 0 40px 28%", "margin: 0 0 40px 28%"],
    ["chữ đầu đoạn lớn", "font-size: 3.5em; line-height: 0.95", "font-size: 3.5em"],
  ])("kiểu giống bản mẫu cũ: %s", (_name, inOriginal, inTheme) => {
    expect(readFileSync("demo/app/reference/original-co-dien.css", "utf8")).toContain(inOriginal);
    expect(readFileSync("src/reader/themes/classic/blocks.css", "utf8")).toContain(inTheme);
  });
});

describe("chương mẫu", () => {
  it("biên dịch được; đủ các thành phần của bản gốc", () => {
    const [lesson] = compileBook("books/derivative-showcase").lessons;
    expect(blocksOf(lesson!.blocks).map((b) => `${b.tag} ${b.number ?? "-"}`)).toEqual([
      "Epigraph -",
      "Lead -",
      "Figure 1.1",
      "Definition 1.1",
      "Equation 1.1",
      "Theorem 1.2",
      "Proof -",
      "Pitfall -",
      "Exercise 1.1",
      "Hint -",
      "Solution -",
    ]);
    expect(lesson!.blocks.filter((b) => b.type === "heading")).toHaveLength(3);
    expect(lesson!.blocks.filter((b) => b.type === "code")).toHaveLength(1);
    const figure = blocksOf(lesson!.blocks).find((b) => b.tag === "Figure")!;
    for (const label of [">A<", ">B<", ">cát tuyến<", ">tiếp tuyến<", "stroke-dasharray"]) {
      expect(figure.figure!.svg).toContain(label);
    }
    // Chỉ còn hai chấm A và B.
    expect(figure.figure!.svg.match(/<circle/g)).toHaveLength(2);
  }, 60_000);
});
