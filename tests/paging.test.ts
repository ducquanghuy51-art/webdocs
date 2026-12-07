// M10 nhóm 1: lật trang. Đáp án mong đợi tính tay theo công thức trong plan.md, không lấy từ mã.
import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { clampPage, keyToPageStep, pageCount, pageOfOffset, pageStep, swipeToPageStep } from "../src/reader/paging";
import { PageTurner } from "../src/reader/page-turner";
import { READER_PREFERENCES_SCRIPT, READER_VIEWS, isReaderViewId } from "../src/reader/preferences";
import { ReaderOptions } from "../src/reader/reader-options";

const themes = path.join("src/reader/themes");
const css = (file: string) => readFileSync(path.join(themes, file), "utf8");

describe("chia trang", () => {
  it("bước nhảy là bề rộng trang cộng khe cột", () => {
    expect(pageStep(600, 48)).toBe(648);
    expect(pageStep(0, 0)).toBe(1);
  });

  it("số trang: n trang rộng n*600 + (n-1)*48", () => {
    expect(pageCount(600, 600, 48)).toBe(1);
    expect(pageCount(1248, 600, 48)).toBe(2); // 2*600 + 48
    expect(pageCount(1896, 600, 48)).toBe(3); // 3*600 + 2*48
    expect(pageCount(0, 600, 48)).toBe(1); // bài rỗng vẫn có một trang
  });

  it("điểm nằm ở trang nào", () => {
    expect(pageOfOffset(0, 648, 3)).toBe(0);
    expect(pageOfOffset(647, 648, 3)).toBe(0);
    expect(pageOfOffset(648, 648, 3)).toBe(1);
    expect(pageOfOffset(1296, 648, 3)).toBe(2);
    expect(pageOfOffset(99999, 648, 3)).toBe(2); // vượt quá thì dồn về trang cuối
    expect(pageOfOffset(-5, 648, 3)).toBe(0);
  });

  it("kẹp số trang trong khoảng hợp lệ", () => {
    expect(clampPage(-1, 4)).toBe(0);
    expect(clampPage(9, 4)).toBe(3);
    expect(clampPage(2, 4)).toBe(2);
    expect(clampPage(0, 0)).toBe(0);
  });
});

describe("phím và vuốt", () => {
  it("mũi tên và Page Up/Down lật trang", () => {
    expect(keyToPageStep({ key: "ArrowRight" })).toBe(1);
    expect(keyToPageStep({ key: "PageDown" })).toBe(1);
    expect(keyToPageStep({ key: "ArrowLeft" })).toBe(-1);
    expect(keyToPageStep({ key: "PageUp" })).toBe(-1);
    expect(keyToPageStep({ key: "ArrowDown" })).toBe(0);
    expect(keyToPageStep({ key: "a" })).toBe(0);
  });

  it("phím tắt của trình duyệt (Alt+←, Ctrl+→) không bị chiếm", () => {
    expect(keyToPageStep({ key: "ArrowLeft", altKey: true })).toBe(0);
    expect(keyToPageStep({ key: "ArrowRight", ctrlKey: true })).toBe(0);
    expect(keyToPageStep({ key: "ArrowRight", metaKey: true })).toBe(0);
  });

  it("vuốt sang trái là trang sau, sang phải là trang trước", () => {
    expect(swipeToPageStep(-120, 10)).toBe(1);
    expect(swipeToPageStep(120, -10)).toBe(-1);
  });

  it("vuốt ngắn hoặc nghiêng dọc thì bỏ qua", () => {
    expect(swipeToPageStep(-20, 0)).toBe(0);
    expect(swipeToPageStep(-100, 90)).toBe(0); // chủ yếu là cuộn dọc
    expect(swipeToPageStep(0, 200)).toBe(0);
  });
});

describe("tùy chọn cách đọc", () => {
  it("có hai cách: cuộn và lật trang", () => {
    expect(READER_VIEWS.map((v) => v.label)).toEqual(["Cuộn", "Lật trang"]);
    expect(isReaderViewId("paged")).toBe(true);
    expect(isReaderViewId("flip")).toBe(false);
  });

  function run(stored: Record<string, string>) {
    const attributes: Record<string, string> = {};
    const document = { documentElement: { setAttribute: (n: string, v: string) => (attributes[n] = v) } };
    const localStorage = { getItem: (key: string) => stored[key] ?? null };
    new Function("document", "localStorage", READER_PREFERENCES_SCRIPT)(document, localStorage);
    return attributes;
  }

  it("đoạn mã chạy trước khi vẽ đặt đúng cách đọc đã lưu", () => {
    expect(run({ "mdx-books.view": "paged" })).toEqual({ "data-reader-view": "paged" });
    expect(run({ "mdx-books.view": "scroll", "mdx-books.theme": "night" })).toEqual({
      "data-reader-view": "scroll",
      "data-reader-theme": "night",
    });
  });

  it("bỏ qua giá trị lạ", () => {
    expect(run({ "mdx-books.view": "3d-flip" })).toEqual({});
  });

  it("khi mã chưa chạy trên trình duyệt: không hiện nút lật trang và thanh lật trang", () => {
    expect(renderToStaticMarkup(createElement(PageTurner))).toBe("");
    expect(renderToStaticMarkup(createElement(ReaderOptions, {}))).toBe("");
  });
});

describe("CSS lật trang", () => {
  it.each(["classic", "modern", "notebook"])("theme %s nạp paged.css", (name) => {
    expect(css(`${name}/theme.css`)).toContain('@import "../paged.css";');
  });

  it("các khối không cắt đôi đều được khai", () => {
    const paged = css("paged.css");
    for (const block of ["figure", "table", "equation", "simulation", "audio", "video", "exercise"]) {
      expect(paged).toContain(`[data-block="${block}"]`);
    }
    expect(paged).toContain("break-inside: avoid");
  });

  it("chỉ có tác dụng khi chọn lật trang; không đụng chế độ cuộn", () => {
    const paged = css("paged.css");
    // Mọi luật ở phần bài đều nằm sau bộ chọn của chế độ lật trang.
    const lessonRules = paged.split("}").filter((rule) => rule.includes('[data-part="lesson"]'));
    expect(lessonRules.length).toBeGreaterThan(0);
    for (const rule of lessonRules) expect(rule).toContain(':root[data-reader-view="paged"]');
  });

  it("không ghi cứng màu hay phông", () => {
    expect(css("paged.css")).not.toMatch(/#[0-9a-f]{3,8}\b|rgb\(|font-family:(?!\s*var\()/i);
  });
});
