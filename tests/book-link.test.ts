// Đáp án mong đợi lấy từ kế hoạch sửa F1 (docs/reviews/2026-12-01-m2-overall.md).
import { createElement, type ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { readingOrder, type BookDocument } from "../src/core/document";
import { BookToc } from "../src/reader/book-toc";
import { LessonNav } from "../src/reader/lesson-nav";

const book = (lessons: string[], extra: Partial<BookDocument> = {}): BookDocument => ({
  formatVersion: 9,
  id: "b",
  title: "Tên cuốn sách",
  chapters: [{ id: "c", title: "Chương", number: 1, lessons: lessons.map((id) => ({ id, title: id })) }],
  ...extra,
});

const FULL = book(["bai-mot", "bai-hai"], {
  front: [{ id: "dau", title: "dau" }],
  back: [{ id: "cuoi", title: "cuoi" }],
});
const lessonHref = (id: string) => `/doc/${id}`;
const bookHref = "/sach-nay";
/** Thành phần liên kết giả của web, để biết thư viện có dùng nó không. */
const WebLink = (props: ComponentProps<"a">) => createElement("web-link", props);

const nav = (value: BookDocument, lessonId: string, props: { bookHref?: string; linkComponent?: typeof WebLink } = {}) =>
  renderToStaticMarkup(createElement(LessonNav, { book: value, lessonId, lessonHref, ...props }));
const toc = (props: { bookHref?: string; linkComponent?: typeof WebLink } = {}) =>
  renderToStaticMarkup(createElement(BookToc, { book: FULL, lessonHref, ...props }));
const hrefs = (markup: string) => [...markup.matchAll(/href="([^"]*)"/g)].map((m) => m[1]);
const toBook = (markup: string) => hrefs(markup).filter((href) => href === bookHref).length;

describe("không đưa địa chỉ trang sách", () => {
  it("mục lục không thêm gì", () => {
    expect(toc()).not.toMatch(/book-link|book-line|Trang sách/);
  });

  it("trang cuối chỉ còn Bài trước", () => {
    const markup = nav(FULL, "cuoi");
    expect(hrefs(markup)).toEqual(["/doc/bai-hai"]);
    expect(markup).not.toContain("Về trang sách");
  });

  it("sách một trang không có thanh chuyển bài", () => {
    expect(nav(book(["mot"]), "mot")).toBe("");
  });
});

describe("có địa chỉ trang sách", () => {
  it("trang cuối cuốn: chỗ của Bài sau dẫn về trang sách", () => {
    const markup = nav(FULL, "cuoi", { bookHref });
    expect(hrefs(markup)).toEqual(["/doc/bai-hai", bookHref]);
    expect(markup).toMatch(/<a href="\/sach-nay" data-part="book-end">.*Hết sách.*Về trang sách.*<\/a>/);
  });

  it("chỉ trang cuối theo thứ tự đọc mới có, kể cả trang phụ", () => {
    for (const page of readingOrder(FULL).slice(0, -1)) {
      expect(toBook(nav(FULL, page.id, { bookHref }))).toBe(0);
    }
  });

  it("sách một trang cũng có đường về", () => {
    expect(hrefs(nav(book(["mot"]), "mot", { bookHref }))).toEqual([bookHref]);
  });

  it("mã trang không có trong sách thì không hiện gì", () => {
    expect(nav(FULL, "khong-co", { bookHref })).toBe("");
  });

  it("mục lục: một liên kết ở hàng đầu và một ở dòng đầu trong mục lục, chữ đúng như kế hoạch", () => {
    const markup = toc({ bookHref });
    expect(toBook(markup)).toBe(2);
    expect(markup).toMatch(/data-block="book-link"[^>]*><a href="\/sach-nay">Trang sách<\/a>/);
    expect(markup).toMatch(/<summary[^>]*>Mục lục<\/summary><p data-part="book-line"><a href="\/sach-nay">Tên cuốn sách<\/a>/);
  });

  it("dùng thành phần liên kết web đưa vào", () => {
    const markup = nav(FULL, "cuoi", { bookHref, linkComponent: WebLink }) + toc({ bookHref, linkComponent: WebLink });
    expect(markup.match(/<web-link href="\/sach-nay"/g)).toHaveLength(3);
    expect(markup).not.toContain('<a href="/sach-nay"');
  });
});
