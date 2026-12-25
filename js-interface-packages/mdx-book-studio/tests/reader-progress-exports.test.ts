import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import * as reader from "../src/lib/index.ts";

// Web bán sách (M6.2, M6.3) tự vẽ mục lục và trang sách nên cần dùng riêng dấu ✓, số đếm "Đã học" và nút đọc tiếp: phải có ở cổng công khai `mdx-books/reader`.
describe("thành phần tiến độ xuất ra mdx-books/reader", () => {
  it("có BookLessonDone, BookDoneMark, BookDoneCount và ProgressProvider", () => {
    for (const name of ["BookLessonDone", "BookDoneMark", "BookDoneCount", "ProgressProvider", "BookStartReading"] as const) {
      expect(typeof reader[name]).toBe("function");
    }
  });

  it("khi mã chưa chạy trên trình duyệt thì dấu ✓ và số đếm không hiện gì", () => {
    expect(renderToStaticMarkup(createElement(reader.BookDoneMark, { bookId: "b", lessonId: "a" }))).toBe("");
    expect(renderToStaticMarkup(createElement(reader.BookDoneCount, { bookId: "b", lessonIds: ["a", "b"] }))).toBe("");
    // Nút đọc ở trang sách: khi mã chưa chạy là "Bắt đầu đọc" (đưa vào qua `start`).
    const html = renderToStaticMarkup(createElement(reader.BookStartReading, { bookId: "b", lessonIds: ["a"], start: "BẮT ĐẦU", resume: ["TIẾP"] }));
    expect(html).toContain("BẮT ĐẦU");
    expect(html).not.toContain("TIẾP");
  });
});
