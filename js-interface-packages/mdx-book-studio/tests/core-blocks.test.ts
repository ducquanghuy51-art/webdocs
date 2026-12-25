// Đáp án mong đợi lấy từ plan.md (M1 nhóm 3), syntax.md và CSS mẫu cũ chép nguyên văn.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { CompileError } from "../src/lib/book/compiler/cli/errors";
import { highlightCode } from "../src/lib/book/compiler/assets/highlight-code";
import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import type { BlockNode, ContentBlock, InlineNode, LessonDocument } from "../src/schema/document";
import { CODE_LANGUAGES } from "../src/schema/languages";
import { BookLessonView } from "../src/lib/book/stage/view/book-lesson-view";

const created: string[] = [];
afterEach(() => {
  for (const folder of created.splice(0)) rmSync(folder, { recursive: true, force: true });
});

function one(body: string): LessonDocument {
  const root = mkdtempSync(path.join(tmpdir(), "mdx-books-blocks-"));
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
const TABLE = "| a | b |\n|---|---|\n| 1 | 2 |";
const MATH = "$$\nx^2\n$$";

const blocksOf = (nodes: BlockNode[]): ContentBlock[] =>
  nodes.flatMap((n) => (n.type === "block" ? [n, ...blocksOf(n.children)] : []));
const refTexts = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.flatMap(refTexts);
  if (typeof value !== "object" || value === null) return [];
  const node = value as InlineNode;
  return [...(node.type === "ref" ? [node.text] : []), ...Object.values(value).flatMap(refTexts)];
};

describe("đánh số", () => {
  const body = [
    wrap("Definition", "A."),
    wrap("Equation", MATH, ' id="eq-a"'),
    wrap("Theorem", "B."),
    wrap("Table", TABLE, ' id="tbl-a"'),
    wrap("Example", `Trong ví dụ.\n\n${wrap("Equation", MATH)}\n\n${wrap("Table", TABLE)}`),
    'Xem <Ref to="eq-a" /> và <Ref to="tbl-a" />.',
  ].join("\n\n");

  it("ví dụ chung dãy với định lý; công thức và bảng đếm riêng", () => {
    expect(blocksOf(one(body).blocks).map((b) => `${b.tag} ${b.number}`)).toEqual([
      "Definition 1.1",
      "Equation 1.1",
      "Theorem 1.2",
      "Table 1.1",
      "Example 1.3",
      "Equation 1.2",
      "Table 1.2",
    ]);
  });

  it("Ref hiện số trong ngoặc cho công thức, 'Bảng 1.1' cho bảng", () => {
    expect(refTexts(one(body).blocks)).toEqual(["(1.1)", "Bảng 1.1"]);
  });
});

describe("hiển thị", () => {
  it("chứng minh là phần thu gọn được, mở sẵn", () => {
    expect(html(wrap("Proof", "Xong."))).toMatch(
      /<details data-block="proof" open=""><summary data-part="summary"><span data-part="label">Chứng minh<\/span><\/summary>/,
    );
  });

  it("công thức đánh số có số riêng ngoài vùng cuộn", () => {
    expect(html(wrap("Equation", MATH, ' id="eq-a"'))).toMatch(
      /<div id="eq-a" data-block="equation"><div data-part="body">[\s\S]*<\/div><span data-part="number">\(1\.1\)<\/span><\/div>/,
    );
  });

  it("bảng: tiêu đề cột, căn cột, vùng cuộn dùng được bằng bàn phím", () => {
    const markup = html("| x | y |\n|:--|--:|\n| 1 | 2 |");
    expect(markup).toContain('data-part="table-scroll" role="region" aria-label="Bảng" tabindex="0"');
    expect(markup).toContain('<th scope="col" style="text-align:left">x</th>');
    expect(markup).toContain('<td style="text-align:right">2</td>');
  });

  it("hàng thiếu ô được chừa trống; hàng thừa ô thì báo lỗi", () => {
    expect(html("| a | b |\n|---|---|\n| 1 |")).toContain("<td>1</td><td></td>");
    expect(errorOf("| a | b |\n|---|---|\n| 1 | 2 | 3 |").message).toMatch(/nhiều ô hơn/);
  });

  it("tên khối không kèm ngoặc trong dữ liệu; ngoặc do theme thêm", () => {
    // Dấu cách phải nằm ngoài phần tên, nếu không ngoặc sẽ hiện thành "( Tên)".
    expect(html(wrap("Definition", "A.", ' title="Tên"'))).toContain(' <span data-part="title">Tên</span>');
  });
});

describe("đoạn mã", () => {
  const code = (info: string, text = "x = 1") => `\`\`\`${info}\n${text}\n\`\`\``;

  it("chỉ tô chuỗi, số và tên hàm; không mất ký tự", () => {
    const source = 'def f(a):\n    return g("<b>") + 12  # chú thích';
    const lines = highlightCode(source, "python");
    expect(lines.map((l) => l.map((t) => t.text).join("")).join("\n")).toBe(source);
    const marked = lines.flat().filter((t) => t.kind).map((t) => `${t.kind}:${t.text}`);
    expect(marked).toEqual(["function:f", "function:g", 'string:"<b>"', "number:12"]);
  });

  it.each(CODE_LANGUAGES.map((l) => [l]))("%s giữ nguyên nội dung", (language) => {
    const source = 'a "b" 12 (c); // d\n\n  <e/> # f';
    expect(highlightCode(source, language).map((l) => l.map((t) => t.text).join("")).join("\n")).toBe(source);
  });

  it("mã có thẻ HTML được hiện thành chữ, không chạy", () => {
    const markup = html(code("html", "<script>alert(1)</script>"));
    expect(markup).not.toContain("<script");
    expect(markup).toContain("&lt;");
  });

  it.each([
    ["thiếu tên ngôn ngữ", code(""), /phải ghi tên ngôn ngữ/],
    ["tên lạ", code("pyton"), /"pyton" chưa được hỗ trợ/],
    ["ghi thêm sau tên", code('python title="x"'), /không ghi thêm/],
  ])("%s thì báo lỗi ở đúng dòng", (_name, body, message) => {
    const error = errorOf(body);
    expect(error.message).toMatch(message);
    expect(error.line).toBe(6);
  });
});

describe("thẻ bọc công thức và bảng", () => {
  it.each([
    ["hai công thức", wrap("Equation", `${MATH}\n\n${MATH}`), /đúng một công thức/],
    ["công thức viết liền một dòng", wrap("Equation", "$$x$$"), /đúng một công thức/],
    ["công thức kèm chữ", wrap("Equation", `Chữ.\n\n${MATH}`), /đúng một công thức/],
    ["hai bảng", wrap("Table", `${TABLE}\n\n${TABLE}`), /đúng một bảng/],
    ["bảng kèm chữ", wrap("Table", `${TABLE}\n\nChữ.`), /đúng một bảng/],
    ["khối trong Table", wrap("Table", wrap("Definition", "A.")), /Không được đặt/],
    ["định lý trong ví dụ", wrap("Example", wrap("Theorem", "A.")), /Không được đặt/],
    ["Equation có title", wrap("Equation", MATH, ' title="x"'), /không có thuộc tính "title"/],
  ])("%s thì báo lỗi", (_name, body, message) => {
    expect(errorOf(body).message).toMatch(message);
  });
});

describe("kiểu dáng giống bản mẫu cũ", () => {
  const original = readFileSync("src/app/reference/original-blocks.css", "utf8");
  const css = readFileSync("src/lib/book/themes/editorial/blocks.css", "utf8");

  it.each([
    ["nhãn: cỡ", "font-size: 0.8em", "font-size: 0.8em"],
    ["nhãn: giãn chữ", "letter-spacing: 0.07em", "letter-spacing: 0.07em"],
    ["vạch mảnh", "border-left: 1px solid var(--accent); padding-left: 1em", "border-left: 1px solid var(--theme-accent)"],
    ["vạch đậm", "border-left-width: 4px", "border-left-width: 4px"],
    ["ví dụ lùi vào", "margin-left: 1.6em; font-size: 0.92em", "margin-left: 1.6em"],
    ["dấu kết thúc chứng minh", "content: '∎' / 'Hết chứng minh'", 'content: "∎" / "Hết chứng minh"'],
    ["gạch đầu dòng", "list-style-type: '– '", 'list-style-type: "– "'],
    ["cỡ chữ bảng", "font-size: 0.9em", "font-size: 0.9em"],
    ["đường kẻ bảng", "border-top: 1.5px solid var(--text)", "border-top: 1.5px solid var(--theme-text-primary)"],
    ["tiêu đề cột", "font-weight: 400; font-style: italic", "font-weight: 400"],
  ])("%s", (_name, inOriginal, inTheme) => {
    expect(original).toContain(inOriginal);
    expect(css).toContain(inTheme);
  });
});
