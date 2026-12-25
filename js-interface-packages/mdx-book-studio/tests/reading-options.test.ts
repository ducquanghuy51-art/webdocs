// Đáp án mong đợi lấy từ plan.md (M2 nhóm 2).
import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import { BookToc } from "../src/lib/book/stage/shell/book-toc";
import { READER_PREFERENCES_SCRIPT, TEXT_SIZES } from "../src/lib/core/preferences/preferences";
import { BookLessonDone } from "../src/lib/book/navigation/progress/book-progress-widgets";
import { progressState } from "../src/lib/core/state/progress-state";
import { browserProgressStore, type ProgressStore } from "../src/lib/core/progress/progress-store";
import { BookReaderOptions } from "../src/lib/book/navigation/controls/book-reader-options";

const css = (name: string) => readFileSync(path.join("src/lib/book/themes/editorial", name), "utf8");

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("bốn cỡ chữ", () => {
  it("đúng bảng đã duyệt", () => {
    expect(TEXT_SIZES.map(({ label }) => label)).toEqual(["Nhỏ", "Vừa", "Lớn", "Rất lớn"]);
  });

  it.each([
    ["small", 18],
    ["large", 24],
    ["x-large", 27],
  ])("theme đặt cỡ %s là %ipx", (id, px) => {
    expect(css("theme.css")).toContain(
      `:root[data-reader-size="${id}"] [data-style="editorial"] {\n  --font-size: ${px}px;`,
    );
  });

  it("bố cục rộng tính theo cỡ chữ, không còn mốc cố định", () => {
    for (const file of ["layout.css", "navigation.css"]) {
      expect(css(file)).not.toContain("(min-width: 960px)");
      expect(css(file)).toContain("@container mdx-reader (min-width: calc(29em + 332px))");
    }
    // Ở cỡ mặc định, mốc không vượt cửa sổ 960px đã trừ thanh cuộn 15px.
    expect(29 * 21 + 332).toBeLessThanOrEqual(960 - 15);
  });
});

describe("đoạn mã chạy trước khi vẽ", () => {
  function run(stored: Record<string, string>, broken = false) {
    const attributes: Record<string, string> = {};
    const document = { documentElement: { setAttribute: (n: string, v: string) => (attributes[n] = v) } };
    const localStorage = {
      getItem: (key: string) => {
        if (broken) throw new Error("bị chặn");
        return stored[key] ?? null;
      },
    };
    new Function("document", "localStorage", READER_PREFERENCES_SCRIPT)(document, localStorage);
    return attributes;
  }

  it("đặt đúng chủ đề và cỡ chữ đã lưu", () => {
    expect(run({ "mdx-books.theme": "night", "mdx-books.text-size": "x-large" })).toEqual({
      "data-reader-theme": "night",
      "data-reader-size": "x-large",
    });
  });

  it.each(["screen", "paper", "sepia", "night"])("nhận kiểu đọc %s", (mode) => {
    expect(run({ "mdx-books.theme": mode })).toEqual({ "data-reader-theme": mode });
  });

  it("bỏ qua giá trị lạ, kho trống hoặc bị chặn, không ném lỗi", () => {
    expect(run({ "mdx-books.theme": '"><script>', "mdx-books.text-size": "huge" })).toEqual({});
    expect(run({})).toEqual({});
    expect(run({}, true)).toEqual({});
  });

  it("không chứa dấu đóng thẻ script", () => {
    expect(READER_PREFERENCES_SCRIPT).not.toContain("</");
  });
});

describe("khi mã chưa chạy trên trình duyệt", () => {
  it("không hiện nút tùy chọn, nút đánh dấu, dấu ✓ hay số đếm", () => {
    expect(renderToStaticMarkup(createElement(BookReaderOptions, {}))).toBe("");
    expect(renderToStaticMarkup(createElement(BookLessonDone, { bookId: "b", lessonId: "a" }))).toBe("");
    const { book } = compileBook("examples/books/derivative");
    const toc = renderToStaticMarkup(createElement(BookToc, { book, lessonHref: (id) => `/${id}` }));
    expect(toc).not.toContain("done-mark");
    expect(toc).not.toContain("Đã học");
  });
});

/** localStorage giả. */
function fakeBrowser(broken = false) {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {
    localStorage: {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => {
        if (broken) throw new Error("đầy");
        data.set(key, value);
      },
    },
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  });
  return data;
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("kho tiến độ mặc định (trong trình duyệt)", () => {
  it("đánh dấu, bỏ đánh dấu, không lặp, mỗi cuốn một kho", () => {
    fakeBrowser();
    browserProgressStore.setDone("sach", "a", true);
    browserProgressStore.setDone("sach", "a", true);
    browserProgressStore.setDone("sach", "b", true);
    expect(browserProgressStore.load("sach")).toEqual(["a", "b"]);
    browserProgressStore.setDone("sach", "a", false);
    expect(browserProgressStore.load("sach")).toEqual(["b"]);
    expect(browserProgressStore.load("khac")).toEqual([]);
  });

  it("dữ liệu hỏng thì coi như chưa học bài nào", () => {
    const data = fakeBrowser();
    data.set("mdx-books.done.sach", "{hỏng");
    expect(browserProgressStore.load("sach")).toEqual([]);
    data.set("mdx-books.done.sach", '{"a":1}');
    expect(browserProgressStore.load("sach")).toEqual([]);
  });
});

describe("trạng thái tiến độ dùng chung", () => {
  function memoryStore(fail = false) {
    const calls: string[] = [];
    let list = ["a"];
    let notify: (() => void) | undefined;
    const store: ProgressStore = {
      load: async () => list,
      setDone: async (book, lesson, done) => {
        calls.push(`${book} ${lesson} ${done}`);
        if (fail) throw new Error("mất mạng");
        list = done ? [...list, lesson] : list.filter((id) => id !== lesson);
      },
      subscribe: (_book, onChange) => {
        notify = onChange;
        return () => (notify = undefined);
      },
    };
    return { store, calls, changeElsewhere: (next: string[]) => ((list = next), notify?.()) };
  }

  it("đọc từ kho riêng, ghi vào kho riêng, mọi chỗ nghe đều được báo", async () => {
    const { store, calls } = memoryStore();
    const state = progressState(store, "sach");
    expect(state.snapshot().done).toBeNull();
    let seen = 0;
    state.subscribe(() => (seen += 1));
    state.subscribe(() => undefined);
    await settle();
    expect([...state.snapshot().done!]).toEqual(["a"]);
    await state.setDone("b", true);
    expect([...state.snapshot().done!].sort()).toEqual(["a", "b"]);
    expect(calls).toEqual(["sach b true"]);
    expect(seen).toBeGreaterThanOrEqual(2);
    expect(progressState(store, "sach")).toBe(state);
  });

  it("kho đổi từ nơi khác thì cập nhật theo", async () => {
    const memory = memoryStore();
    const state = progressState(memory.store, "sach");
    state.subscribe(() => undefined);
    await settle();
    memory.changeElsewhere(["c"]);
    await settle();
    expect([...state.snapshot().done!]).toEqual(["c"]);
  });

  it("không lưu được thì trả lại như cũ và báo cho người đọc", async () => {
    const { store } = memoryStore(true);
    const state = progressState(store, "sach");
    state.subscribe(() => undefined);
    await settle();
    await state.setDone("b", true);
    expect([...state.snapshot().done!]).toEqual(["a"]);
    expect(state.snapshot().error).toMatch(/Chưa lưu được/);
    await state.setDone("a", false);
    expect([...state.snapshot().done!]).toEqual(["a"]);
  });
});

describe("phần chạy trên trình duyệt được đánh dấu", () => {
  it.each(["book/navigation/controls/book-reader-options.tsx", "core/preferences/preferences-store.ts", "core/progress/progress-context.tsx", "book/navigation/progress/book-progress-widgets.tsx"])("%s", (name) => {
    expect(readFileSync(path.join("src/lib", name), "utf8").startsWith('"use client";')).toBe(true);
  });

  it("đoạn mã chạy trước nằm ở file thường, để trang máy chủ nạp được", () => {
    expect(readFileSync("src/lib/core/preferences/preferences.ts", "utf8")).not.toContain('"use client"');
  });
});
