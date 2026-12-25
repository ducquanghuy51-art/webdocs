// Đáp án mong đợi lấy từ plan.md (M2 nhóm 1) và nội dung các sách thử.
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { compileBook, type CompiledBook } from "../src/lib/book/compiler/parser/read-book";
import { BookToc } from "../src/lib/book/stage/shell/book-toc";
import { BookLessonNav } from "../src/lib/book/stage/view/book-lesson-nav";
import { BookLessonView } from "../src/lib/book/stage/view/book-lesson-view";

const created: string[] = [];
afterEach(() => {
  for (const folder of created.splice(0)) rmSync(folder, { recursive: true, force: true });
});

/** Sách thử: chương 1 gồm bài a, b; chương 2 gồm bài c. */
function book(a: string, b = "B.", c = "C."): CompiledBook {
  const root = mkdtempSync(path.join(tmpdir(), "mdx-books-nav-"));
  created.push(root);
  const file = (rel: string, content: string) => {
    mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    writeFileSync(path.join(root, rel), content);
  };
  const lesson = (id: string, body: string) => `---\nid: ${id}\ntitle: Bài ${id}\n---\n\n${body}\n`;
  file("book.yaml", "id: b\ntitle: Sách\ntheme: editorial\nchapters:\n  - c1\n  - c2\n");
  file("c1/chapter.yaml", "id: one\ntitle: Một\nlessons:\n  - a\n  - b\n");
  file("c2/chapter.yaml", "id: two\ntitle: Hai\nlessons:\n  - c\n");
  file("c1/a/lesson.mdx", lesson("a", a));
  file("c1/b/lesson.mdx", lesson("b", b));
  file("c2/c/lesson.mdx", lesson("c", c));
  return compileBook(root);
}

const href = (id: string) => `/doc/${id}`;
const render = (node: ReactNode) => renderToStaticMarkup(node);
const definition = (id: string) => `<Definition id="${id}">\n\nĐ.\n\n</Definition>`;
const anchors = (markup: string) => [...markup.matchAll(/<a [^>]*href="([^"]*)"/g)].map((m) => m[1]);

describe("dẫn chiếu sang bài khác", () => {
  const compiled = () =>
    book('Xem <Ref to="def-c" />, <Ref to="c" />, <Ref to="def-a" />, <Ref to="a" />.\n\n' + definition("def-a"), "B.", definition("def-c"));

  it("tới đúng bài và đúng khối; dẫn tới cả bài thì không có dấu #", () => {
    const markup = render(createElement(BookLessonView, { lesson: compiled().lessons[0]!, lessonHref: href }));
    // def-a nằm trong bài đang đọc; dẫn chiếu tới chính bài đang đọc chỉ là chữ.
    expect(anchors(markup)).toEqual(["/doc/c#def-c", "/doc/c", "#def-a"]);
  });

  it("không đưa lessonHref thì dẫn chiếu sang bài khác chỉ là chữ, như trước", () => {
    const markup = render(createElement(BookLessonView, { lesson: compiled().lessons[0]! }));
    expect(anchors(markup)).toEqual(["#def-a"]);
    expect(markup).toContain('<span data-part="ref">Định nghĩa');
  });

  it("dùng thành phần liên kết web đưa vào; liên kết trong trang vẫn là thẻ a", () => {
    const Link = ({ href: to, children }: { href: string; children?: ReactNode }) =>
      createElement("x-link", { to }, children);
    const markup = render(
      createElement(BookLessonView, { lesson: compiled().lessons[0]!, lessonHref: href, linkComponent: Link }),
    );
    expect(markup).toContain('<x-link to="/doc/c#def-c">');
    expect(anchors(markup)).toEqual(["#def-a"]);
  });
});

describe("mục lục", () => {
  const body = "## Mục một\n\nChữ.\n\n### Mục nhỏ $x$[^n]\n\nChữ.\n\n## Mục hai\n\nChữ.\n\n[^n]: Ghi chú trong tiêu đề.";
  const compiled = () => book(body);
  const toc = () => {
    const { book: data, lessons } = compiled();
    return render(createElement(BookToc, { book: data, lesson: lessons[0]!, lessonHref: href }));
  };

  it("liệt kê chương bằng số La Mã, đủ bài theo thứ tự", () => {
    const markup = toc();
    expect([...markup.matchAll(/data-part="chapter">(.*?)<\/span>/g)].map((m) => m[1]!.replace(/<!-- -->/g, ""))).toEqual([
      "Chương I · Một",
      "Chương II · Hai",
    ]);
    expect([...markup.matchAll(/href="(\/doc\/[abc])"/g)].map((m) => m[1])).toEqual(["/doc/a", "/doc/b", "/doc/c"]);
  });

  it("chỉ bài đang đọc được đánh dấu", () => {
    const markup = toc();
    expect(markup.match(/aria-current="page"/g)).toHaveLength(1);
    expect(markup).toMatch(/href="\/doc\/a"[^>]*aria-current="page"/);
  });

  it("mục của bài đang đọc dẫn tới đúng tiêu đề trong bài", () => {
    const { lessons } = compiled();
    const page = render(createElement(BookLessonView, { lesson: lessons[0]! }));
    const ids = [...page.matchAll(/<h[23] id="([^"]+)"/g)].map((m) => m[1]);
    expect(ids).toHaveLength(3);
    expect(anchors(toc()).filter((a) => a!.startsWith("#"))).toEqual(ids.map((id) => `#${id}`));
  });

  it("tên mục chép vào mục lục không kèm chú thích", () => {
    const markup = toc();
    expect(markup).toContain("Mục nhỏ");
    expect(markup).not.toContain("Ghi chú trong tiêu đề");
  });

  // Chủ dự án chọn phương án gập ở đầu bài; phương án trang riêng đã gỡ.
  it("đóng sẵn bằng thẻ details", () => {
    expect(toc()).toContain("<details><summary");
  });
});

describe("chuyển bài", () => {
  const nav = (index: number) => {
    const { book: data, lessons } = book("A.");
    return render(createElement(BookLessonNav, { book: data, lessonId: lessons[index]!.id, lessonHref: href }));
  };

  it.each([
    ["bài đầu chỉ có bài sau", 0, [["next", "/doc/b"]]],
    ["bài giữa có cả hai, bài sau thuộc chương khác", 1, [["prev", "/doc/a"], ["next", "/doc/c"]]],
    ["bài cuối chỉ có bài trước", 2, [["prev", "/doc/b"]]],
  ])("%s", (_name, index, expected) => {
    const found = [...nav(index as number).matchAll(/href="([^"]+)" rel="(prev|next)"/g)].map((m) => [m[2], m[1]]);
    expect(found).toEqual(expected);
  });

  it("sách một bài thì không hiện gì", () => {
    const [only] = compileBook("examples/books/derivative-showcase").lessons;
    const data = compileBook("examples/books/derivative-showcase").book;
    expect(render(createElement(BookLessonNav, { book: data, lessonId: only!.id, lessonHref: href }))).toBe("");
  }, 60_000);
});

describe("đi lại không cần mã chạy trên trình duyệt", () => {
  it.each(["book/stage/shell/book-toc.tsx", "book/stage/view/book-lesson-nav.tsx"])("%s không đánh dấu chạy trên trình duyệt", (name) => {
    const source = readFileSync(path.join("src/lib", name), "utf8");
    expect(source).not.toContain('"use client"');
    expect(source).not.toMatch(/\buse(State|Effect)\b|onClick/);
  });

  it("CSS của phần đi lại được theme nạp", () => {
    expect(readdirSync("src/lib/book/themes/editorial")).toContain("navigation.css");
    expect(readFileSync("src/lib/book/themes/editorial/theme.css", "utf8")).toContain('@import "./navigation.css";');
  });
});

describe("sách mẫu nhiều chương", () => {
  it("dẫn chiếu qua lại giữa hai chương đều tới được", () => {
    const { lessons: all } = compileBook("examples/books/calculus-intro");
    const lessons = all.filter((l) => !l.part);
    expect(lessons.map((l) => [l.id, l.chapterNumber])).toEqual([
      ["limit-idea", 1],
      ["difference-quotient", 2],
    ]);
    const [first, second] = lessons.map((lesson) => render(createElement(BookLessonView, { lesson, lessonHref: href })));
    // Bài gốc có một dẫn chiếu xuôi (chương 1 sang 2) và một dẫn chiếu ngược.
    expect(anchors(first!)).toContain("/doc/difference-quotient#def-point-derivative");
    expect(anchors(second!)).toContain("/doc/limit-idea#def-limit");
    // Mọi đích đều có thật trong đúng trang đích, kể cả trang phụ.
    const pages = new Map(
      all.map((lesson) => [href(lesson.id), render(createElement(BookLessonView, { lesson, lessonHref: href }))]),
    );
    let checked = 0;
    for (const target of [...pages.values()].flatMap(anchors)) {
      const [page, anchor] = target!.split("#");
      if (page === "" || !anchor) continue;
      expect(pages.get(page!), target).toContain(`id="${anchor}"`);
      checked += 1;
    }
    expect(checked).toBeGreaterThanOrEqual(2);
  }, 60_000);
});
