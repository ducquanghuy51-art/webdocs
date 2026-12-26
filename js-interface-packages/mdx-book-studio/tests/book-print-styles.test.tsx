// plan-087 V6 (F-13, APP-5). Đáp án lấy từ yêu cầu bản in A4: giấy không cuộn được nên không công thức nào
// được cắt; nhan đề không đứng lẻ cuối trang; mọi cách giải đều có trên giấy; template in thẳng trên trang,
// không khung thẻ. Đo trên trang thật bằng cách in; đây là phép giữ luật CSS không bị bỏ mất.
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { BookTemplateStyles } from "../src/lib/book/templates/shared/book-template-styles.tsx";

const sheet = readFileSync("src/lib/book/themes/print.css", "utf8").replaceAll("\r\n", "\n");
const printed = (css: string) => css.split("@media print {").slice(1).join("");

describe("bản in của trang đọc", () => {
  it.each(["editorial", "modern", "blueprint", "chalkboard"])("theme %s nạp print.css", (name) => {
    expect(readFileSync(`src/lib/book/themes/${name}/theme.css`, "utf8")).toContain('@import "../print.css";');
  });

  it("công thức đứng riêng được xuống dòng và không nằm trong khung cuộn", () => {
    expect(printed(sheet)).toMatch(/\.katex-display > \.katex[^{]*\{[^}]*white-space: normal/);
    expect(printed(sheet)).toMatch(/\[data-part="math"\][^{]*\{[^}]*overflow: visible !important/);
  });

  it("nhan đề đi cùng nội dung, khối ngắn không bị cắt đôi", () => {
    expect(printed(sheet)).toMatch(/\[data-part="head"\][^{]*\{[^}]*break-after: avoid/);
    expect(printed(sheet)).toMatch(/\[data-block="simulation"\][^{]*\{[^}]*break-inside: avoid/);
  });

  it("mọi cách giải đều hiện, không còn tab", () => {
    expect(printed(sheet)).toMatch(/\[data-part="tablist"\][^{]*\{[^}]*display: none/);
    expect(printed(sheet)).toMatch(/\[data-block="way"\]\[hidden\][^{]*\{[^}]*display: block !important/);
  });
});

describe("bản in của template", () => {
  const css = renderToStaticMarkup(<BookTemplateStyles />);

  it("bỏ khung thẻ: không viền, không nền, không lề trong ở hai bên", () => {
    expect(printed(css)).toMatch(/border: 0 !important;[^}]*background: none !important/);
    expect(printed(css)).toMatch(/section-inner[^{]*\{[^}]*padding: 0/);
  });
});
