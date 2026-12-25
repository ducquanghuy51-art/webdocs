// M10 nhóm 1: lật trang. Đáp án mong đợi tính tay theo công thức trong plan.md, không lấy từ mã.
import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import {
  KEY_OWNER_SELECTOR,
  clampPage,
  keyBelongsToBlock,
  keyToPageStep,
  pageCount,
  pageOfOffset,
  pageStep,
  snapPage,
  swipeToPageStep,
} from "../src/lib/book/navigation/transitions/book-paging";
import { BookPageTurner } from "../src/lib/book/navigation/transitions/book-page-turner";
import { READER_PREFERENCES_SCRIPT, READER_VIEWS, isReaderViewId } from "../src/lib/core/preferences/preferences";
import { BookReaderOptions } from "../src/lib/book/navigation/controls/book-reader-options";

const themes = path.join("src/lib/book/themes");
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
    expect(renderToStaticMarkup(createElement(BookPageTurner))).toBe("");
    expect(renderToStaticMarkup(createElement(BookReaderOptions, {}))).toBe("");
  });
});

describe("CSS lật trang", () => {
  it.each(["editorial", "modern", "blueprint", "chalkboard"])("theme %s nạp paged.css", (name) => {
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

// ---- M10 nhóm 2 ----

describe("trang gần nhất khi trình duyệt tự cuộn", () => {
  it("làm tròn tới ranh giới trang (bước 648, 4 trang)", () => {
    expect(snapPage(0, 648, 4)).toBe(0);
    expect(snapPage(300, 648, 4)).toBe(0); // 300 < 324: gần trang 0
    expect(snapPage(330, 648, 4)).toBe(1); // 330 > 324: gần trang 1
    expect(snapPage(1296, 648, 4)).toBe(2);
    expect(snapPage(99999, 648, 4)).toBe(3);
    expect(snapPage(-40, 648, 4)).toBe(0);
  });
});

describe("phím thuộc về khối khác", () => {
  // Mô phỏng `element.closest(selector)`: phần tử cho biết nó nằm trong những bộ chọn nào.
  const inside = (...selectors: string[]) => ({
    closest: (selector: string) => (selectors.some((s) => selector.split(", ").includes(s)) ? {} : null),
  });

  it.each([
    ["ô nhập", "input"],
    ["hàng tab", "[role='tab']"],
    ["thanh trượt", "[role='slider']"],
    ["video", "[data-block='video']"],
    ["âm thanh", "audio"],
    ["mô phỏng", "[data-block='simulation']"],
    ["khung nhúng", "iframe"],
    ["ô xem nhanh", "[popover]"],
  ])("%s dùng phím mũi tên của riêng nó", (_name, selector) => {
    expect(KEY_OWNER_SELECTOR.split(", ")).toContain(selector);
    expect(keyBelongsToBlock(inside(selector))).toBe(true);
  });

  it("đoạn văn, nút thường và nền trang thì vẫn lật trang", () => {
    expect(keyBelongsToBlock(inside("p"))).toBe(false);
    expect(keyBelongsToBlock(null)).toBe(false);
    expect(keyBelongsToBlock({})).toBe(false);
  });
});

describe("màn hình khóa không bị lật trang", () => {
  it("mọi luật lật trang loại bài khóa (data-locked)", () => {
    const paged = css("paged.css");
    const lessonRules = paged.split("}").filter((rule) => rule.includes('[data-part="lesson"]'));
    expect(lessonRules.length).toBeGreaterThan(0);
    for (const rule of lessonRules) expect(rule).toContain(":not([data-locked])");
  });

  it("khi mã chưa chạy, bài không có thanh lật trang; màn hình khóa không chứa chữ nào của bài", async () => {
    const { compileBook } = await import("../src/lib/book/compiler/parser/read-book");
    const { BookLessonView } = await import("../src/lib/book/stage/view/book-lesson-view");
    const { BookLockedLesson } = await import("../src/lib/book/stage/view/book-locked-lesson");
    const { lessons } = compileBook("examples/books/derivative");
    const lesson = lessons[1]!;
    expect(renderToStaticMarkup(createElement(BookLessonView, { lesson }))).not.toContain('data-part="pager"');
    const locked = renderToStaticMarkup(
      createElement(BookLockedLesson, {
        page: { id: lesson.id, title: lesson.title, chapterNumber: 1, chapterTitle: "Chương" },
      }),
    );
    expect(locked).toContain('data-locked="true"');
    // Mọi đoạn chữ của bài (lấy từ HTML bài mở khóa) đều không có mặt trong màn hình khóa.
    const body = renderToStaticMarkup(createElement(BookLessonView, { lesson }));
    const paragraphs = [...body.matchAll(/<p[^>]*>([^<]{25,})</g)].map((m) => m[1]!);
    expect(paragraphs.length).toBeGreaterThan(0);
    for (const text of paragraphs) expect(locked).not.toContain(text);
  });
});
