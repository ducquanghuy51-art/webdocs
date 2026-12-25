// Đáp án mong đợi lấy từ syntax.md (mục 5 đến 7) và plan.md (M1 nhóm 4).
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { CompileError } from "../src/lib/book/compiler/cli/errors";
import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import { BLOCKS, PLANNED_TAGS } from "../src/schema/blocks";
import type { BlockNode, ContentBlock, LessonDocument } from "../src/schema/document";
import { BookLessonView } from "../src/lib/book/stage/view/book-lesson-view";

const created: string[] = [];
afterEach(() => {
  for (const folder of created.splice(0)) rmSync(folder, { recursive: true, force: true });
});

function one(body: string): LessonDocument {
  const root = mkdtempSync(path.join(tmpdir(), "mdx-books-support-"));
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
const way = (name: string, inner = "Nội dung.") => wrap("Way", inner, ` title="${name}"`);
const solutions = (...ways: string[]) => wrap("Solutions", ways.join("\n\n"));
const steps = (...inner: string[]) => wrap("Steps", inner.map((s) => wrap("Step", s)).join("\n\n"));
const two = () => solutions(way("A"), way("B"));

const blocksOf = (nodes: BlockNode[]): ContentBlock[] =>
  nodes.flatMap((n) => (n.type === "block" ? [n, ...blocksOf(n.children)] : []));

/** Thẻ và nhãn người đọc thấy, chép từ các tiêu đề ở syntax.md mục 6. */
const LABELS: [string, string][] = [
  ["Intuition", "Trực giác cốt lõi"],
  ["KeyIdea", "Ý tưởng chìa khóa"],
  ["Analysis", "Phân tích tìm hướng giải"],
  ["Note", "Lưu ý"],
  ["Pitfall", "Cạm bẫy"],
  ["EdgeCase", "Trường hợp biên"],
  ["Counterexample", "Phản ví dụ"],
  ["Objectives", "Mục tiêu bài học"],
  ["Method", "Dạng toán và phương pháp"],
  ["Summary", "Tổng kết"],
  ["Lemma", "Bổ đề"],
  ["Corollary", "Hệ quả"],
  ["Remark", "Nhận xét"],
];

describe("thẻ và nhãn", () => {
  it.each(LABELS)("%s hiện nhãn '%s'", (tag, label) => {
    const markup = html(wrap(tag, "Nội dung."));
    expect(markup).toContain(`data-block="${tag.toLowerCase()}"`);
    expect(markup).toContain(`<span data-part="label">${label}`);
  });

  it("mọi thẻ trong syntax.md đều đã hỗ trợ, không còn thẻ nào chờ (từ M1 nhóm 6)", () => {
    const syntax = readFileSync("docs/authoring/syntax.md", "utf8");
    // Tên thẻ được nêu ở đầu các mục: "#### `Tag`: ...".
    const named = [...syntax.matchAll(/^####? `(\w+)`/gm)].map((m) => m[1]!);
    expect(named.length).toBeGreaterThan(15);
    const missing = named.filter((tag) => !Object.hasOwn(BLOCKS, tag) && tag !== "Ref");
    expect(missing).toEqual([]);
    for (const tag of ["Way", "Step"]) expect(Object.hasOwn(BLOCKS, tag)).toBe(true);
    expect(PLANNED_TAGS).toEqual([]);
  });
});

describe("đánh số", () => {
  it("bổ đề, hệ quả, phương pháp chung dãy với định lý; khối khác không có số", () => {
    const tags = ["Theorem", "Lemma", "Remark", "Corollary", "Note", "Method", "Summary", "Example"];
    const body = tags.map((tag) => wrap(tag, "A.")).join("\n\n");
    expect(blocksOf(one(body).blocks).map((b) => `${b.tag} ${b.number ?? "-"}`)).toEqual([
      "Theorem 1.1",
      "Lemma 1.2",
      "Remark -",
      "Corollary 1.3",
      "Note -",
      "Method 1.4",
      "Summary -",
      "Example 1.5",
    ]);
  });
});

describe("lồng khối: cho phép đúng như bảng ở syntax.md mục 5", () => {
  it.each([
    ["Solutions và Steps trong Example", wrap("Example", `${two()}\n\n${steps("A.")}`)],
    ["Steps trong Proof", wrap("Proof", steps("A."))],
    ["Steps trong Method", wrap("Method", steps("A."))],
    ["Steps trong Solution", wrap("Exercise", `Đề.\n\n${wrap("Solution", steps("A."))}`, ' id="e"')],
    ["Steps trong Way", solutions(way("A", steps("A.")), way("B"))],
    ["Solutions đứng ngoài khối", two()],
    ["công thức đánh số trong Way", solutions(way("A", wrap("Equation", "$$\nx\n$$")), way("B"))],
    ["công thức đánh số trong Step", steps(wrap("Equation", "$$\nx\n$$"))],
    ["danh sách trong Step", steps("- một\n- hai")],
  ])("%s", (_name, body) => {
    expect(() => one(body)).not.toThrow();
  });

  it.each([
    ["Theorem trong Note", wrap("Note", wrap("Theorem", "A.")), /Không được đặt/],
    ["Steps trong Theorem", wrap("Theorem", steps("A.")), /Không được đặt/],
    ["Solutions trong Method", wrap("Method", two()), /Không được đặt/],
    ["Solutions trong Exercise", wrap("Exercise", `Đề.\n\n${two()}`, ' id="e"'), /Không được đặt/],
    ["Solutions trong Solution", wrap("Exercise", `Đề.\n\n${wrap("Solution", two())}`, ' id="e"'), /Không được đặt/],
    ["Solutions trong Way", solutions(way("A", two()), way("B")), /Không được đặt/],
    ["Steps trong Step", steps(steps("A.")), /Không được đặt/],
    ["Way ngoài Solutions", way("A"), /chỉ được đặt bên trong <Solutions>/],
    ["Step ngoài Steps", wrap("Step", "A."), /chỉ được đặt bên trong <Steps>/],
    ["Solutions một Way", solutions(way("A")), /ít nhất 2 thẻ <Way>/],
    ["Solutions có đoạn văn", wrap("Solutions", `Chữ.\n\n${way("A")}\n\n${way("B")}`), /chỉ được đặt các thẻ <Way>/],
    ["Steps có đoạn văn", wrap("Steps", `Chữ.\n\n${wrap("Step", "A.")}`), /chỉ được đặt các thẻ <Step>/],
    ["Steps có công thức đánh số", wrap("Steps", wrap("Equation", "$$\nx\n$$")), /chỉ được đặt các thẻ <Step>/],
    ["Steps rỗng", "<Steps>\n</Steps>", /ít nhất 1 thẻ <Step>/],
    ["Way thiếu title", solutions(wrap("Way", "A."), way("B")), /thiếu thuộc tính bắt buộc "title"/],
    ["Solutions có title", wrap("Solutions", `${way("A")}\n\n${way("B")}`, ' title="x"'), /không có thuộc tính "title"/],
    ["Way có id", solutions(wrap("Way", "A.", ' title="A" id="w"'), way("B")), /không có thuộc tính "id"/],
    ["Step có title", wrap("Steps", wrap("Step", "A.", ' title="x"')), /không có thuộc tính "title"/],
  ])("%s thì báo lỗi kèm dòng", (_name, body, message) => {
    const error = errorOf(body);
    expect(error.message).toMatch(message);
    expect(error.line).toBeGreaterThanOrEqual(6);
  });
});

describe("hiển thị", () => {
  it("khi chưa chạy mã trên trình duyệt, mọi cách giải hiện lần lượt kèm tên", () => {
    const markup = html(solutions(way("Cách $A$", "Nội dung một."), way("Cách hai", "Nội dung hai.")));
    expect(markup).toContain("Nội dung một.");
    expect(markup).toContain("Nội dung hai.");
    expect(markup.match(/data-part="way-title"/g)).toHaveLength(2);
    // Chỉ xét thuộc tính hidden; KaTeX có aria-hidden không liên quan.
    expect(markup).not.toContain(' hidden=""');
    expect(markup).not.toContain("tablist");
  });

  it("phần đổi tab được đánh dấu chạy trên trình duyệt", () => {
    const source = readFileSync("src/lib/book/templates/shared/book-solutions-tabs.tsx", "utf8");
    expect(source.startsWith('"use client";')).toBe(true);
  });

  it("thuật toán là danh sách có thứ tự, mỗi bước một mục", () => {
    const markup = html(steps("Một.", "Hai."));
    expect(markup.match(/<ol data-part="body">/g)).toHaveLength(1);
    expect(markup.match(/<li data-block="step">/g)).toHaveLength(2);
    expect(markup).not.toContain('data-part="head"');
  });

  it("tên thuật toán hiện khi có title", () => {
    expect(html(wrap("Steps", wrap("Step", "A."), ' title="Tên"'))).toContain(
      '<div data-part="head"><span data-part="title">Tên</span></div>',
    );
  });

  it("chú thích trong tab và trong bước đánh số theo thứ tự đọc", () => {
    const body = `${solutions(way("A", "Một.[^a]"), way("B", "Hai.[^b]"))}\n\n${steps("Ba.[^c]")}\n\n[^a]: x\n\n[^b]: y\n\n[^c]: z`;
    expect([...html(body).matchAll(/<sup data-part="note-ref">(\d+)<\/sup>/g)].map((m) => m[1])).toEqual([
      "1",
      "2",
      "3",
    ]);
  });
});

describe("kiểu cạm bẫy giống bản mẫu cũ", () => {
  it("vạch đôi và dấu chỉ tay", () => {
    const original = readFileSync("src/app/reference/original-blocks.css", "utf8");
    const css = readFileSync("src/lib/book/themes/editorial/blocks.css", "utf8");
    expect(original).toContain("border-left: 4px double var(--accent)");
    expect(css).toContain("border-left: 4px double var(--theme-accent)");
    expect(original).toContain("☞");
    expect(css).toContain("☞");
  });
});
