import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import * as reader from "../src/reader/index.ts";

// Web bán sách (M6.2) tự vẽ mục lục nên cần dùng riêng dấu ✓ và số đếm "Đã học": phải có ở cổng công khai `mdx-books/reader`.
describe("thành phần tiến độ xuất ra mdx-books/reader", () => {
  it("có LessonDone, DoneMark, DoneCount và ProgressProvider", () => {
    for (const name of ["LessonDone", "DoneMark", "DoneCount", "ProgressProvider"] as const) {
      expect(typeof reader[name]).toBe("function");
    }
  });

  it("khi mã chưa chạy trên trình duyệt thì dấu ✓ và số đếm không hiện gì", () => {
    expect(renderToStaticMarkup(createElement(reader.DoneMark, { bookId: "b", lessonId: "a" }))).toBe("");
    expect(renderToStaticMarkup(createElement(reader.DoneCount, { bookId: "b", lessonIds: ["a", "b"] }))).toBe("");
  });
});
