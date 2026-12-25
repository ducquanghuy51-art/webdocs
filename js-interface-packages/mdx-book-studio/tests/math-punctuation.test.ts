// Đáp án mong đợi lấy từ plan.md, "Tiêu chí sửa R2". Việc ngắt dòng thật do trình duyệt
// quyết, nên ở đây chỉ kiểm cấu trúc HTML và CSS; phần ngắt dòng phải xem trên trang.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import { BookLessonView } from "../src/lib/book/stage/view/book-lesson-view";

const created: string[] = [];
afterEach(() => {
  for (const folder of created.splice(0)) rmSync(folder, { recursive: true, force: true });
});

function html(body: string): string {
  const root = mkdtempSync(path.join(tmpdir(), "mdx-books-punct-"));
  created.push(root);
  writeFileSync(path.join(root, "book.yaml"), "id: b\ntitle: S\ntheme: editorial\nchapters:\n  - c\n");
  mkdirSync(path.join(root, "c", "l"), { recursive: true });
  writeFileSync(path.join(root, "c", "chapter.yaml"), "id: chap\ntitle: C\nlessons:\n  - l\n");
  writeFileSync(path.join(root, "c", "l", "lesson.mdx"), `---\nid: bai\ntitle: Bài\n---\n\n${body}\n`);
  return renderToStaticMarkup(createElement(BookLessonView, { lesson: compileBook(root).lessons[0]! }));
}

const GLUE = '<span data-part="math-glue">';
/** Chữ nhìn thấy: bỏ phần MathML và mọi thẻ. */
const visible = (markup: string) =>
  markup.replace(/<span class="katex-mathml">[\s\S]*?<\/math><\/span>/g, "").replace(/<[^>]+>/g, "");
const paragraph = (markup: string) => /<p>([\s\S]*)<\/p>/.exec(markup)![1]!;

describe("dấu câu đi cùng công thức", () => {
  it.each([".", ",", ";", ":", "!", "?", ")", "]", "”", "’", "…", "),"])(
    "dấu %s liền sau công thức nằm trong cùng khung, chữ phía sau ở ngoài",
    (mark) => {
      const markup = paragraph(html(`Bằng $9$${mark} Tiếp theo.`));
      expect(markup).toContain(GLUE);
      expect(markup).toContain(`</span></span></span></span></span>${mark}</span> Tiếp theo.`);
      // Không mất, không lặp chữ nào.
      expect(visible(markup)).toBe(`Bằng 9${mark} Tiếp theo.`);
    },
  );

  it.each([
    ["có khoảng trắng", "Bằng $9$ , rồi."],
    ["là chữ", "Số $n$-giác."],
    ["không có gì", "Bằng $9$"],
    ["là ngoặc mở", "Bằng $9$(xem)"],
  ])("sau công thức %s thì không tạo khung", (_name, body) => {
    expect(html(body)).not.toContain(GLUE);
  });

  it("công thức nhiều phần: đặt chỗ ngắt giữa các phần, không đặt trước phần đầu", () => {
    const markup = paragraph(html("Ta có $a = b + c$."));
    const parts = markup.match(/<span class="katex-base">/g)!.length;
    expect(parts).toBeGreaterThan(1);
    expect(markup.match(/data-part="math-break"/g)).toHaveLength(parts - 1);
    expect(markup.indexOf("katex-base")).toBeLessThan(markup.indexOf("math-break"));
  });

  it("công thức không có dấu câu theo sau thì giữ nguyên HTML của KaTeX", () => {
    expect(html("Ta có $a = b + c$ đúng")).not.toContain("math-break");
  });

  it("áp dụng cả trong chữ đậm và trong chú thích", () => {
    const markup = html("**Với $x$.** Hết.[^a]\n\n[^a]: Xét $y$.");
    expect(markup.match(/data-part="math-glue"/g)).toHaveLength(2);
  });

  it("theme: khung không ngắt dòng, chỗ ngắt bên trong thì được ngắt", () => {
    const css = readFileSync("src/lib/book/themes/editorial/layout.css", "utf8");
    expect(css).toMatch(/\[data-part="math-glue"\] \{\s*white-space: nowrap;/);
    expect(css).toMatch(/\[data-part="math-break"\] \{\s*white-space: normal;/);
  });
});
