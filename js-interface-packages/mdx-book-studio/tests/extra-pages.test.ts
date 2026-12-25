// Đáp án mong đợi lấy từ plan.md (M2 nhóm 5), không lấy từ kết quả của đoạn mã đang kiểm.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { CompileError } from "../src/lib/book/compiler/cli/errors";
import { compileBook, type CompiledBook } from "../src/lib/book/compiler/parser/read-book";
import { readingOrder, type LessonDocument } from "../src/schema/document";
import { findPreview } from "../src/schema/preview";
import { BookPage } from "../src/lib/book/stage/shell/book-page";
import { BookToc } from "../src/lib/book/stage/shell/book-toc";
import { BookLessonNav } from "../src/lib/book/stage/view/book-lesson-nav";
import { BookLessonView } from "../src/lib/book/stage/view/book-lesson-view";
import { BookPreviewBody } from "../src/lib/book/navigation/overlays/book-preview-content";

const created: string[] = [];
afterEach(() => {
  for (const folder of created.splice(0)) rmSync(folder, { recursive: true, force: true });
});

const wrap = (tag: string, inner: string, attributes = "") => `<${tag}${attributes}>\n\n${inner}\n\n</${tag}>`;

const LESSON_ONE = [
  wrap("Definition", "PHAT-BIEU-DINH-NGHIA.", ' id="def-a" title="Tên định nghĩa"'),
  wrap("Theorem", "PHAT-BIEU-DINH-LY.", ' id="thm-a" title="Tên $x^2$"'),
  wrap("Example", "PHAT-BIEU-VI-DU.", ' id="ex-a"'),
  'Xem <Ref to="ref-b" /> và <Ref to="ref-a" />, <Ref to="preface" />.',
].join("\n\n");
const LESSON_TWO = [
  wrap("Lemma", "PHAT-BIEU-BO-DE.", ' id="lem-a"'),
  wrap("Corollary", "PHAT-BIEU-HE-QUA."),
  wrap("Method", "PHAT-BIEU-PHUONG-PHAP."),
].join("\n\n");

const REFERENCES = [
  wrap("Reference", "Tài liệu *một*.", ' id="ref-a"'),
  wrap("Reference", "Tài liệu hai.", ' id="ref-b"'),
].join("\n\n");

interface Options {
  yaml?: string;
  /** Đường dẫn phần đầu cuối: nội dung `page.mdx`, khóa dạng "front/preface". */
  pages?: Record<string, { id: string; title?: string; body: string }>;
  one?: string;
  two?: string;
}

const PAGES: NonNullable<Options["pages"]> = {
  "front/preface": { id: "preface", title: "Lời nói đầu", body: 'Đọc <Ref to="bai-mot" /> và <Ref to="thm-a" />.' },
  "front/notation": { id: "notation", title: "Ký hiệu", body: "| A | B |\n|---|---|\n| $x$ | y |\n\n$$\nx\n$$" },
  "back/references": { id: "references-page", title: "Tài liệu", body: REFERENCES },
};
const YAML = "front:\n  - preface\n  - notation\nback:\n  - references\ntheorem-list: true\n";

function compile({ yaml = YAML, pages = PAGES, one = LESSON_ONE, two = LESSON_TWO }: Options = {}): CompiledBook {
  const root = mkdtempSync(path.join(tmpdir(), "mdx-books-pages-"));
  created.push(root);
  const write = (file: string, content: string) => {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    writeFileSync(path.join(root, file), content);
  };
  write("book.yaml", `id: b\ntitle: Sách\ntheme: editorial\nchapters:\n  - c1\n  - c2\n${yaml}`);
  for (const [folder, chapter, lesson, id, body] of [
    ["c1", "chuong-mot", "Chương Một", "bai-mot", one],
    ["c2", "chuong-hai", "Chương Hai", "bai-hai", two],
  ] as const) {
    write(`${folder}/chapter.yaml`, `id: ${chapter}\ntitle: ${lesson}\nlessons:\n  - l\n`);
    write(`${folder}/l/lesson.mdx`, `---\nid: ${id}\ntitle: ${id}\n---\n\n${body}\n`);
  }
  for (const [key, page] of Object.entries(pages)) {
    const [part, name] = key.split("/");
    write(`${part}-matter/${name}/page.mdx`, `---\nid: ${page.id}\ntitle: ${page.title ?? page.id}\n---\n\n${page.body}\n`);
  }
  return compileBook(root);
}

function errorOf(options: Options): CompileError {
  try {
    compile(options);
  } catch (error) {
    if (error instanceof CompileError) return error;
    throw error;
  }
  throw new Error("Lẽ ra phải báo lỗi.");
}

const pageOf = (book: CompiledBook, id: string) => book.lessons.find((l) => l.id === id)!;
const href = (id: string) => `/doc/${id}`;
const view = (lesson: LessonDocument) =>
  renderToStaticMarkup(createElement(BookLessonView, { lesson, lessonHref: href }));
/** Địa chỉ của các liên kết, theo thứ tự xuất hiện. */
const links = (markup: string, part: string) =>
  [...markup.matchAll(/<a [^>]*>/g)]
    .map((m) => m[0])
    .filter((tag) => tag.includes(`data-part="${part}"`))
    .map((tag) => /href="([^"]*)"/.exec(tag)![1]);

const ORDER = ["preface", "notation", "bai-mot", "bai-hai", "theorem-list", "references-page"];

describe("trang phụ", () => {
  it("thứ tự đọc: đầu sách, các bài, rồi danh sách định lý đứng đầu phần cuối", () => {
    const book = compile();
    expect(readingOrder(book.book).map((p) => p.id)).toEqual(ORDER);
    expect(book.lessons.map((l) => l.id)).toEqual(ORDER);
    expect(book.lessons.map((l) => l.part)).toEqual(["front", "front", undefined, undefined, "back", "back"]);
  });

  it("không đổi số khối của các chương; bảng và công thức thường vẫn dùng được", () => {
    const book = compile();
    expect(JSON.stringify(pageOf(book, "bai-hai"))).toContain('"number":"2.1"');
    expect(pageOf(book, "notation").blocks.map((b) => b.type)).toEqual(["table", "math"]);
  });

  it("dẫn tới trang phụ hiện tên trang; trang phụ dẫn được tới bài và khối", () => {
    const book = compile();
    expect(view(pageOf(book, "bai-mot"))).toContain('href="/doc/preface"');
    expect(view(pageOf(book, "bai-mot"))).toContain(">Lời nói đầu</a>");
    expect(view(pageOf(book, "preface"))).toContain('href="/doc/bai-mot#thm-a"');
    expect(view(pageOf(book, "preface"))).toContain(">Định lý 1.2</a>");
  });

  it("đầu trang chỉ có tiêu đề, không có dòng chương", () => {
    const markup = view(pageOf(compile(), "preface"));
    expect(markup).toContain('data-variant="page"');
    expect(markup).not.toContain("Chương");
  });

  it("xem nhanh cả trang phụ không hiện dòng chương", () => {
    const content = findPreview(pageOf(compile(), "preface"), "preface")!;
    const markup = renderToStaticMarkup(createElement(BookPreviewBody, { content }));
    expect(markup).toContain("Lời nói đầu");
    expect(markup).not.toContain("Chương");
  });

  it("sách không khai gì thì như cũ", () => {
    const book = compile({ yaml: "", pages: {}, one: "Chữ.", two: "Chữ." });
    expect(book.book).not.toHaveProperty("front");
    expect(book.book).not.toHaveProperty("back");
    expect(book.lessons.map((l) => l.id)).toEqual(["bai-mot", "bai-hai"]);
    expect(book.warnings).toEqual([]);
  });

  it("thư mục trang phụ không được liệt kê thì cảnh báo", () => {
    const book = compile({ yaml: "", pages: { "front/nhap": { id: "nhap", body: "x" } }, one: "x", two: "x" });
    expect(book.warnings.join()).toMatch(/front-matter\/nhap: không được liệt kê/);
  });

  it("preview nhận id trang phụ", () => {
    expect(() => compile({ yaml: `${YAML}preview:\n  - preface\n  - theorem-list\n` })).not.toThrow();
  });

  it.each([
    ["định lý", wrap("Theorem", "x")],
    ["định nghĩa", wrap("Definition", "x")],
    ["ví dụ", wrap("Example", "x")],
    ["bài tập", wrap("Exercise", "x", ' id="e"')],
    ["công thức đánh số", wrap("Equation", "$$\nx\n$$")],
    ["bảng đánh số", wrap("Table", "| A |\n|---|\n| 1 |")],
    ["hình", '<Figure src="./a.fig.ts" alt="x" />'],
  ])("đặt %s vào trang phụ thì dừng, báo tệp:dòng:cột", (_name, body) => {
    const error = errorOf({ yaml: "front:\n  - p\n", pages: { "front/p": { id: "p", body } }, one: "x", two: "x" });
    expect(error.message).toMatch(/Trang phụ không thuộc chương nào/);
    expect(error.file).toContain("front-matter/p/page.mdx");
    expect([error.line, error.column]).toEqual([6, 1]);
  });

  it("đặt Reference vào bài thì dừng, báo tệp:dòng:cột", () => {
    const error = errorOf({ yaml: "", pages: {}, one: wrap("Reference", "x", ' id="r"'), two: "x" });
    expect(error.message).toMatch(/chỉ được đặt trong trang phụ/);
    expect(error.file).toContain("c1/l/lesson.mdx");
    expect([error.line, error.column]).toEqual([6, 1]);
  });

  it.each([
    ["Reference thiếu id", wrap("Reference", "x"), /thiếu thuộc tính bắt buộc "id"/],
    ["Reference rỗng", '<Reference id="r" />', /không có nội dung/],
    ["Reference chứa danh sách", wrap("Reference", "- a", ' id="r"'), /chỉ được viết đoạn văn/],
    ["Reference trong khối khác", wrap("Note", wrap("Reference", "x", ' id="r"')), /Không được đặt <Reference>/],
  ])("%s thì dừng", (_name, body, message) => {
    const error = errorOf({ yaml: "back:\n  - p\n", pages: { "back/p": { id: "p", body } }, one: "x", two: "x" });
    expect(error.message).toMatch(message);
  });

  it.each([
    ["liệt kê trang không có thư mục", { yaml: "front:\n  - khong-co\n", pages: {} }, /Không có thư mục "khong-co"/],
    ["front rỗng", { yaml: "front: []\n", pages: {} }, /"front" phải là danh sách/],
    ["id trang trùng id bài", { yaml: "front:\n  - p\n", pages: { "front/p": { id: "bai-mot", body: "x" } } }, /bị trùng/],
    ["theorem-list sai kiểu", { yaml: "theorem-list: co\n", pages: {} }, /chỉ nhận true hoặc false/],
    [
      "id trùng mã trang danh sách",
      { yaml: "front:\n  - p\ntheorem-list: true\n", pages: { "front/p": { id: "theorem-list", body: "x" } } },
      /bị trùng/,
    ],
  ])("%s thì dừng", (_name, options, message) => {
    const error = errorOf({ ...options, one: wrap("Theorem", "x"), two: "x" });
    expect(error.message).toMatch(message);
  });
});

describe("tài liệu tham khảo", () => {
  it("đánh số chung cả cuốn theo thứ tự đọc, kể cả qua nhiều trang", () => {
    const book = compile({
      yaml: "front:\n  - p\nback:\n  - q\n",
      pages: {
        "front/p": { id: "p", body: wrap("Reference", "x", ' id="r1"') },
        "back/q": { id: "q", body: [wrap("Reference", "y", ' id="r2"'), wrap("Reference", "z", ' id="r3"')].join("\n\n") },
      },
      one: 'Xem <Ref to="r3" />, <Ref to="r1" />.',
      two: "x",
    });
    const markup = view(pageOf(book, "bai-mot"));
    expect(markup).toContain(">[3]</a>");
    expect(markup).toContain(">[1]</a>");
    expect(markup).toContain('href="/doc/q#r3"');
  });

  it("trang tài liệu: số trong ngoặc vuông, có mã neo", () => {
    const markup = view(pageOf(compile(), "references-page"));
    expect(markup).toMatch(/<div id="ref-a" data-block="reference"><span data-part="number">\[1\]<\/span>/);
    expect(markup).toContain('<span data-part="number">[2]</span>');
  });

  it("xem nhanh một tài liệu: chỉ tài liệu đó", () => {
    const content = findPreview(pageOf(compile(), "references-page"), "ref-b")!;
    const markup = renderToStaticMarkup(createElement(BookPreviewBody, { content }));
    expect(markup).toContain("[2]");
    expect(markup).toContain("Tài liệu hai.");
    expect(markup).not.toContain("Tài liệu <em>một</em>");
  });
});

describe("danh sách định lý", () => {
  const list = () => pageOf(compile(), "theorem-list");

  it("gồm định lý, bổ đề, hệ quả theo đúng số; không gồm định nghĩa, ví dụ, phương pháp", () => {
    const [node] = list().blocks;
    expect(node!.type).toBe("statements");
    const chapters = node!.type === "statements" ? node!.chapters : [];
    expect(chapters.map((c) => [c.number, c.title, c.items.map((i) => `${i.label} ${i.number}`)])).toEqual([
      [1, "Chương Một", ["Định lý 1.2"]],
      [2, "Chương Hai", ["Bổ đề 2.1", "Hệ quả 2.2"]],
    ]);
  });

  it("không chép phát biểu của bất kỳ khối nào", () => {
    expect(JSON.stringify(list())).not.toContain("PHAT-BIEU");
    expect(view(list())).not.toContain("PHAT-BIEU");
  });

  it("mục có id dẫn tới đúng khối; không có id dẫn tới đầu bài và build cảnh báo", () => {
    expect(links(view(list()), "statement")).toEqual([
      "/doc/bai-mot#thm-a",
      "/doc/bai-hai#lem-a",
      "/doc/bai-hai",
    ]);
    expect(compile().warnings.filter((w) => w.includes("không có id"))).toEqual([
      expect.stringContaining("Hệ quả 2.2"),
    ]);
  });

  it("tên có công thức được dựng, không thành liên kết lồng nhau", () => {
    const markup = view(list());
    expect(markup).toContain("katex");
    expect(markup).not.toMatch(/<a [^>]*>(?:(?!<\/a>).)*<a /s);
  });

  it("mục không phải dẫn chiếu xem nhanh: bấm là đi thẳng", () => {
    expect(view(list())).not.toContain('data-part="ref"');
  });

  it("web không đưa địa chỉ trang: chỉ hiện chữ", () => {
    const markup = renderToStaticMarkup(createElement(BookLessonView, { lesson: list() }));
    expect(markup).toContain("Định lý");
    expect(markup).not.toContain("<a ");
  });

  it("sách chưa có định lý nào: không lập trang, có cảnh báo", () => {
    const book = compile({ yaml: "theorem-list: true\n", pages: {}, one: "x", two: "x" });
    expect(book.lessons.map((l) => l.id)).toEqual(["bai-mot", "bai-hai"]);
    expect(book.warnings.join()).toMatch(/chưa có định lý/);
  });

  it("false thì không lập", () => {
    const book = compile({ yaml: "theorem-list: false\n", pages: {}, one: wrap("Theorem", "x"), two: "x" });
    expect(book.lessons).toHaveLength(2);
  });
});

describe("đi lại", () => {
  it("mục lục: trang đầu sách, chương, trang cuối sách đúng thứ tự", () => {
    const book = compile().book;
    const markup = renderToStaticMarkup(createElement(BookToc, { book, lessonHref: href }));
    expect(links(markup, "lesson-link")).toEqual(ORDER.map(href));
  });

  it("chuyển bài đi qua mọi trang đúng thứ tự", () => {
    const book = compile().book;
    ORDER.forEach((id, index) => {
      const markup = renderToStaticMarkup(createElement(BookLessonNav, { book, lessonId: id, lessonHref: href }));
      expect(links(markup, "prev")).toEqual(index ? [href(ORDER[index - 1]!)] : []);
      expect(links(markup, "next")).toEqual(index < ORDER.length - 1 ? [href(ORDER[index + 1]!)] : []);
    });
  });

  it("trang sách: bắt đầu đọc từ trang đầu tiên", () => {
    const book = compile().book;
    const markup = renderToStaticMarkup(createElement(BookPage, { book, lessonHref: href }));
    expect(links(markup, "start")).toEqual(["/doc/preface"]);
    expect(links(markup, "lesson-link")).toEqual(ORDER.map(href));
  });
});

describe("sách mẫu", () => {
  it("Giải tích nhập môn có đủ trang phụ đã khai và không lỗi", () => {
    const { book, warnings } = compileBook("examples/books/calculus-intro");
    expect(readingOrder(book).map((p) => p.title)).toEqual([
      "Lời nói đầu",
      "Bảng ký hiệu",
      "Khái niệm tiến tới vô cùng nhỏ",
      "Từ cát tuyến đến tiếp tuyến",
      "Danh sách định lý",
      "Tài liệu tham khảo",
    ]);
    expect(warnings).toEqual([]);
  }, 60_000);
});
