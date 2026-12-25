// Nút "Giao diện" của web xem trước: máy chủ phải biết lựa chọn ngay khi dựng trang, nếu không
// trang hiện giao diện của sách rồi mới đổi (đánh giá 2026-12-03-demo-design-flash, F1).
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { TrialArea } from "../src/app/components/theme-choice";
import { designCookie, designFromCookies, parseDesign } from "../src/app/lib/design-choice";

describe("lựa chọn giao diện của web xem trước", () => {
  it.each(["book", "editorial", "modern", "blueprint"])("nhận giá trị %s", (value) => {
    expect(parseDesign(value)).toBe(value);
  });

  it.each([undefined, null, "", "Modern", "so-tay", "modern; x=1"])("giá trị lạ %s coi là theo sách", (value) => {
    expect(parseDesign(value)).toBe("book");
  });

  it("cookie ghi cho cả web, giữ một năm", () => {
    expect(designCookie("modern")).toBe("mdx-demo-design=modern; path=/; max-age=31536000; samesite=lax");
  });

  it("đọc được lựa chọn từ chuỗi cookie của trình duyệt", () => {
    expect(designFromCookies("a=1; mdx-demo-design=modern; b=2")).toBe("modern");
    expect(designFromCookies("mdx-demo-design=editorial")).toBe("editorial");
    expect(designFromCookies("x-mdx-demo-design=modern")).toBeUndefined();
    expect(designFromCookies("mdx-demo-design=la")).toBeUndefined();
    expect(designFromCookies("")).toBeUndefined();
  });
});

describe("trang do máy chủ dựng", () => {
  const html = (book: { theme?: "modern" }, initialDesign?: "book" | "editorial" | "modern") =>
    renderToStaticMarkup(createElement(TrialArea, { book, initialDesign, children: "x" }));

  it("cuốn classic, đã chọn modern: modern ngay từ đầu", () => {
    expect(html({}, "modern")).toContain('data-style="modern"');
    expect(html({}, "modern")).not.toContain('data-style="editorial"');
  });

  it("cuốn modern, đã chọn classic: classic ngay từ đầu", () => {
    expect(html({ theme: "modern" }, "editorial")).toContain('data-style="editorial"');
  });

  it("theo sách hoặc chưa chọn: giữ giao diện cuốn khai", () => {
    expect(html({ theme: "modern" }, "book")).toContain('data-style="modern"');
    expect(html({}, "book")).toContain('data-style="editorial"');
    expect(html({ theme: "modern" })).toContain('data-style="modern"');
  });
});
