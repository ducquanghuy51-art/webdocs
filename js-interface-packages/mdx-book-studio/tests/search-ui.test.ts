// M4 nhóm 2: thành phần tìm kiếm. Đáp án mong đợi viết tay từ yêu cầu trong plan.md.
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { SearchOutcome, SearchResultRow } from "../src/schema/search";
import { BookSearchForm, BookSearchResults, bookSearchResultHref } from "../src/lib/book/navigation/search/book-search";

const row = (extra: Partial<SearchResultRow> = {}): SearchResultRow => ({
  lessonId: "bai-mot",
  lessonTitle: "Khái niệm đạo hàm",
  chapterNumber: 2,
  chapterTitle: "Đạo hàm cơ bản",
  kind: "text",
  target: { kind: "lesson" },
  snippet: { text: "Đạo hàm của tổng bằng tổng các đạo hàm.", ranges: [[0, 3], [4, 7]], truncatedStart: false, truncatedEnd: false },
  ...extra,
});
const ok = (...results: SearchResultRow[]): SearchOutcome => ({ status: "ok", revision: "r1", results });
const href = (r: SearchResultRow) => bookSearchResultHref(r, (id) => `/sach/${id}`);
const render = (outcome: SearchOutcome, extra: Record<string, unknown> = {}) =>
  renderToStaticMarkup(createElement(BookSearchResults, { outcome, query: "dao ham", resultHref: href, ...extra }));

describe("BookSearchForm", () => {
  it("biểu mẫu GET có vai trò tìm kiếm, ô q giữ lại từ khóa, nút Tìm", () => {
    const html = renderToStaticMarkup(createElement(BookSearchForm, { action: "/sach/search", query: 'đạo "hàm"' }));
    expect(html).toContain('role="search"');
    expect(html).toContain('method="get"');
    expect(html).toContain('action="/sach/search"');
    expect(html).toContain('type="search"');
    expect(html).toContain('name="q"');
    expect(html).toContain('maxLength="100"');
    expect(html).toContain('aria-label="Tìm trong sách"');
    expect(html).toContain("value=\"đạo &quot;hàm&quot;\"");
    expect(html).toContain(">Tìm</button>");
  });
});

describe("bookSearchResultHref", () => {
  it("khối có id, mục ##, hoặc đầu bài", () => {
    expect(href(row({ target: { kind: "block", id: "thm-1" } }))).toBe("/sach/bai-mot#thm-1");
    expect(href(row({ target: { kind: "section", index: 3 } }))).toBe("/sach/bai-mot#mdx-section-3");
    expect(href(row({ target: { kind: "lesson" } }))).toBe("/sach/bai-mot");
  });
});

describe("BookSearchResults: tô sáng và an toàn", () => {
  it("chữ khớp nằm trong <mark>, đúng khoảng", () => {
    const html = render(ok(row()));
    expect(html).toContain("<mark>Đạo</mark> <mark>hàm</mark> của tổng");
  });

  it("chữ trong sách không chèn được mã: thẻ được thoát, không có HTML thô", () => {
    const text = '<img src=x onerror="alert(1)"> hàm <script>x()</script>';
    const at = text.indexOf("hàm");
    const evil = row({ snippet: { text, ranges: [[at, at + 3]], truncatedStart: false, truncatedEnd: false } });
    const html = render(ok(evil));
    expect(html).not.toContain("<img");
    expect(html).not.toContain("<script");
    expect(html).toContain("&lt;img");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain("<mark>hàm</mark>");
  });

  it("khoảng tô sáng sai (chồng lên nhau, ngoài chuỗi, rỗng) không làm hỏng trang", () => {
    const odd = row({ snippet: { text: "abcdef", ranges: [[0, 3], [2, 5], [4, 99], [-5, 1], [3, 3]], truncatedStart: false, truncatedEnd: false } });
    const html = render(ok(odd));
    expect(html.replace(/<[^>]+>/g, "")).toContain("abcdef");
  });

  it("đoạn trích bị cắt có dấu …", () => {
    const cut = row({ snippet: { text: "giữa câu", ranges: [], truncatedStart: true, truncatedEnd: true } });
    expect(render(ok(cut))).toContain("… giữa câu …");
  });

  it("mã nguồn thành phần không dùng dangerouslySetInnerHTML", () => {
    expect(readFileSync("src/lib/book/navigation/search/book-search.tsx", "utf8")).not.toContain("dangerouslySetInnerHTML");
  });
});

describe("BookSearchResults: hai phương án", () => {
  const rows = [
    row({ kind: "title", snippet: { text: "Khái niệm đạo hàm", ranges: [[12, 15]], truncatedStart: false, truncatedEnd: false } }),
    row({ target: { kind: "block", id: "thm-1" }, label: "Định lý 1.1" }),
    row({ lessonId: "bai-hai", lessonTitle: "Cực trị", chapterNumber: 3, chapterTitle: "Ứng dụng", kind: "cell" }),
  ];

  it("gộp theo bài: một đầu mục mỗi bài, kết quả của bài nằm dưới nó, nhãn khối hiện ra", () => {
    const html = render(ok(...rows), { variant: "grouped" });
    expect(html).toContain('data-variant="grouped"');
    expect(html.match(/data-part="search-group"/g)).toHaveLength(2);
    expect(html).toContain('<h3 data-part="search-lesson"><a href="/sach/bai-mot">Khái niệm đạo hàm</a></h3>');
    expect(html).toContain("Chương II · Đạo hàm cơ bản");
    expect(html).toContain('href="/sach/bai-mot#thm-1"');
    expect(html).toContain(">Định lý 1.1<");
    expect(html).toContain(">Tên bài<");
    expect(html).toContain(">Bảng<");
    // Mặc định là gộp theo bài.
    expect(render(ok(...rows))).toBe(html);
  });

  it("danh sách phẳng: mỗi kết quả một dòng, tên bài và chương ở phía trên", () => {
    const html = render(ok(...rows), { variant: "flat" });
    expect(html).toContain('data-variant="flat"');
    expect(html.match(/data-part="search-item"/g)).toHaveLength(3);
    expect(html).not.toContain('data-part="search-group"');
    expect(html).toContain("Khái niệm đạo hàm · Chương II · Đạo hàm cơ bản");
    expect(html).toContain("Cực trị · Chương III · Ứng dụng");
  });

  it("trang phụ ghi Đầu sách / Cuối sách thay cho chương", () => {
    const front = row({ lessonId: "loi-noi-dau", lessonTitle: "Lời nói đầu", chapterNumber: 0, chapterTitle: "", part: "front" });
    expect(render(ok(front))).toContain("Đầu sách");
    expect(render(ok({ ...front, part: "back" }))).toContain("Cuối sách");
  });
});

describe("BookSearchResults: số lượng và thông báo", () => {
  it("đếm chỉ số hiện ra; đủ giới hạn thì ghi 'tối đa'; không bao giờ nhắc phần bị ẩn", () => {
    expect(render(ok(row(), row({ lessonId: "b" })))).toContain(">2 kết quả<");
    expect(render(ok(row(), row({ lessonId: "b" })), { limit: 2 })).toContain("Hiển thị tối đa 2 kết quả");
    const html = render(ok(row()));
    for (const word of ["ẩn", "khóa", "bị khóa", "chưa mở"]) expect(html).not.toContain(word);
  });

  it("không có kết quả: nhắc lại từ khóa (đã thoát) và gợi ý viết không dấu", () => {
    const html = renderToStaticMarkup(
      createElement(BookSearchResults, { outcome: ok(), query: '<b>"x"</b>', resultHref: href }),
    );
    expect(html).toContain("Không tìm thấy kết quả cho “&lt;b&gt;&quot;x&quot;&lt;/b&gt;”");
    expect(html).toContain("Thử viết không dấu hoặc bớt từ.");
    expect(html).not.toContain("<b>");
  });

  it("truy vấn sai, chưa có chỉ mục, không có sách, lỗi: mỗi trường hợp một câu, lỗi không kèm chi tiết", () => {
    expect(render({ status: "invalid", reason: "short", message: "Nhập ít nhất 2 ký tự." })).toContain("Nhập ít nhất 2 ký tự.");
    expect(render({ status: "invalid", reason: "short", message: "x" })).toContain('role="alert"');
    expect(render({ status: "noindex" })).toContain("Sách này chưa hỗ trợ tìm kiếm.");
    expect(render({ status: "notfound" })).toContain("Không tìm thấy sách này.");
    const error = render({ status: "error" });
    expect(error).toContain("Chưa tìm được. Thử lại sau.");
    expect(error).toContain('role="alert"');
  });

  it("theme editorial có kiểu cho tô sáng và hai phương án, dùng biến màu, không ghi cứng màu", () => {
    const css = readFileSync("src/lib/book/themes/editorial/book.css", "utf8");
    const part = css.slice(css.indexOf("Tìm kiếm (M4 nhóm 2)"));
    expect(part).toContain("var(--theme-highlight-soft)");
    expect(part).toContain('[data-variant="flat"]');
    expect(part).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(part).toContain("min-height: 44px");
  });
});