// M7 nhóm 2. Đáp án mong đợi lấy từ plan.md ("Nhóm 2: nền, theme modern dùng được", T4-A);
// công thức tương phản lấy từ chuẩn WCAG 2.1, viết lại ở đây.
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { CompileError } from "../src/lib/book/compiler/cli/errors";
import { compileBook, type CompiledBook } from "../src/lib/book/compiler/parser/read-book";
import { FORMAT_VERSION } from "../src/schema/document";
import type { PublishedManifest } from "../src/schema/published";
import { BookTheme } from "../src/lib/book/themes/book-theme";
import { createReaderGate, localStore, publishBook } from "../src/server/index";

const MODERN = "examples/books/modern-sample";
const CLASSIC = "examples/books/calculus-intro";

let work = "";
beforeEach(() => {
  work = mkdtempSync(path.join(tmpdir(), "mdx-books-modern-"));
});
afterEach(() => rmSync(work, { recursive: true, force: true }));

async function publish(compiled: CompiledBook) {
  const store = localStore(path.join(work, "store"));
  const { book, lessons, assets, preview } = compiled;
  await publishBook(store, { book, lessons, assets, preview });
  const folder = path.join(work, "store", book.id, "versions", "r1");
  const json = <T>(name: string) => JSON.parse(readFileSync(path.join(folder, name), "utf8")) as T;
  const gate = createReaderGate<null>({ store, canRead: () => false });
  return { json, catalog: await gate.catalog(book.id, null) };
}

describe("theme trong book.yaml", () => {
  it("nhận modern và ghi vào dữ liệu sách; định dạng vẫn là 11", () => {
    const { book } = compileBook(MODERN);
    expect(book.theme).toBe("modern");
    expect(FORMAT_VERSION).toBe(11);
    expect(book.formatVersion).toBe(11);
  });

  it("sách classic không có thêm trường theme", () => {
    expect(Object.keys(compileBook(CLASSIC).book)).not.toContain("theme");
  });

  it("giá trị khác bị từ chối, báo đúng file", () => {
    const copy = path.join(work, "book");
    cpSync(MODERN, copy, { recursive: true });
    const file = path.join(copy, "book.yaml");
    writeFileSync(file, readFileSync(file, "utf8").replace("theme: modern", "theme: abc"));
    let error: unknown;
    try {
      compileBook(copy);
    } catch (caught) {
      error = caught;
    }
    expect(error).toBeInstanceOf(CompileError);
    expect((error as CompileError).format()).toMatch(/book\.yaml\s+theme chỉ nhận/);
  });
});

describe("bản đăng và cổng đọc", () => {
  it("sách modern: manifest, book.json và cổng đọc đều cho biết theme", async () => {
    const { json, catalog } = await publish(compileBook(MODERN));
    expect(json<PublishedManifest>("manifest.json").theme).toBe("modern");
    expect(json<{ theme?: string }>("book.json").theme).toBe("modern");
    expect(catalog.status === "ok" && catalog.book.theme).toBe("modern");
  });

  it("sách classic: không file nào có trường theme", async () => {
    const { json } = await publish(compileBook(CLASSIC));
    expect(Object.keys(json<object>("manifest.json"))).not.toContain("theme");
    expect(Object.keys(json<object>("book.json"))).not.toContain("theme");
  });
});

describe("vùng giao diện", () => {
  it.each([
    [{ theme: "modern" as const }, "modern"],
    [{}, "editorial"],
    // Dữ liệu do bản mới hơn tạo ra: dùng classic.
    [{ theme: "so-tay" as unknown as "modern" }, "editorial"],
  ])("%j dùng giao diện %s", (book, style) => {
    const html = renderToStaticMarkup(createElement(BookTheme, { book, theme: "night", children: "x" }));
    expect(html).toBe(`<div data-style="${style}" data-theme="night">x</div>`);
  });
});

const css = (name: string) => readFileSync(path.join("src/lib/book/themes/modern", name), "utf8").replaceAll("\r\n", "\n");

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(first: string, second: string): number {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

describe("theme modern", () => {
  it("công thức tương phản khớp các giá trị đã biết", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contrast("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
  });

  it.each(["paper", "sepia", "night"])("chế độ %s: mọi màu chữ đạt từ 4,5:1 trên mọi nền", (mode) => {
    const selector = `[data-style="modern"][data-theme="${mode}"] {`;
    const theme = css("theme.css");
    const start = theme.indexOf(selector);
    expect(start).toBeGreaterThan(0);
    // Chế độ người đọc chọn dùng chung đúng khối màu này.
    expect(theme).toContain(`:root[data-reader-theme="${mode}"] [data-style="modern"],\n${selector}`);
    const body = theme.slice(start + selector.length, theme.indexOf("}", start));
    const colors = new Map([...body.matchAll(/(--[a-z0-9-]+):\s*(#[0-9a-f]{6});/g)].map((m) => [m[1]!, m[2]!]));
    const failures: string[] = [];
    for (const text of ["--text", "--muted", "--accent", "--accent-2", "--accent-3", "--warn"]) {
      for (const background of ["--bg", "--surface", "--code-bg"]) {
        const front = colors.get(text);
        const back = colors.get(background);
        if (!front || !back) failures.push(`thiếu ${front ? background : text}`);
        else if (contrast(front, back) < 4.5) failures.push(`${text} trên ${background}: ${contrast(front, back).toFixed(2)}`);
      }
    }
    expect(failures).toEqual([]);
  });

  it.each([
    ["small", 16],
    ["medium", 18],
    ["large", 21],
    ["x-large", 24],
  ])("cỡ chữ %s là %ipx", (id, px) => {
    expect(css("theme.css")).toContain(`:root[data-reader-size="${id}"] [data-style="modern"] {\n  --font-size: ${px}px;`);
  });

  it("không tải phông từ dịch vụ ngoài; mọi gói phông là phụ thuộc của thư viện", () => {
    const all = ["theme.css", "fonts.css", "layout.css", "blocks.css", "navigation.css", "book.css"].map(css).join("\n");
    expect(all).not.toMatch(/https?:\/\//);
    const used = new Set([...css("fonts.css").matchAll(/@fontsource\/[a-z0-9-]+/g)].map((m) => m[0]));
    expect(used).toContain("@fontsource/inter");
    const manifest = JSON.parse(readFileSync("package.json", "utf8")) as { dependencies: Record<string, string> };
    for (const name of used) expect(Object.keys(manifest.dependencies)).toContain(name);
  });

  it("mọi quy tắc chỉ áp trong vùng modern, không đụng classic", () => {
    const all = ["theme.css", "fonts.css", "layout.css", "blocks.css", "navigation.css", "book.css"].map(css).join("\n");
    expect(all).not.toContain('data-style="editorial"');
  });
});

// M7 nhóm 3. Danh sách khối chép tay từ docs/authoring/syntax.md; mô phỏng, âm thanh, video
// thuộc nhóm 4 (plan.md, "Nhóm 3: khối, bài tập, lời giải").
describe("khối của theme modern", () => {
  const blocks = () => css("blocks.css");

  it.each([
    "epigraph", "lead", "objectives",
    "definition", "theorem", "lemma", "corollary", "proof", "example",
    "intuition", "keyidea", "analysis", "note", "pitfall", "edgecase", "counterexample", "method", "summary", "remark",
    "equation", "solutions", "way", "steps", "step",
    "exercise", "hint", "solution",
    "table", "figure", "reference", "code", "ref-preview",
  ])("khối %s có kiểu", (name) => {
    expect(blocks()).toContain(`[data-block="${name}"]`);
  });

  it.each(["tablist", "tab", "way-title", "summary", "reveal", "level", "table-scroll", "ref", "source", "actions", "notice"])(
    "phần %s có kiểu",
    (name) => {
      expect(blocks()).toContain(`[data-part="${name}"]`);
    },
  );

  it.each(["string", "number", "function"])("đoạn mã tô màu loại %s", (kind) => {
    expect(blocks()).toContain(`[data-tok="${kind}"]`);
  });

  it("danh sách trong bài có kiểu; tab và dòng đóng mở cao đủ để chạm; tiêu điểm nhìn thấy được", () => {
    expect(blocks()).toMatch(/\[data-part="lesson"\] :is\(ol, ul\)/);
    expect(blocks().match(/min-height: 44px/g)?.length ?? 0).toBeGreaterThanOrEqual(3);
    expect(blocks()).toContain(":focus-visible");
  });
});

// M7 nhóm 4. Danh sách phần chép tay từ các thành phần của trình đọc (trang sách, mục lục, chuyển bài,
// tùy chọn đọc, tiến độ, tìm kiếm, màn hình khóa, danh sách định lý, mô phỏng, âm thanh, video).
describe("đi lại, trang sách và khối tương tác của theme modern", () => {
  const rest = () => `${css("navigation.css")}
${css("book.css")}`;

  it("theme.css nạp cả hai file mới", () => {
    expect(css("theme.css")).toContain('@import "./navigation.css";');
    expect(css("theme.css")).toContain('@import "./book.css";');
  });

  it.each([
    "book-link", "toc", "reader-options", "lesson-nav", "lesson-done", "book-page", "book-cover",
    "search-form", "search-results", "simulation", "audio", "video",
  ])("khối %s có kiểu", (name) => {
    expect(rest()).toContain(`[data-block="${name}"]`);
  });

  it.each([
    "nav-shell", "toolbar-row", "chapters", "chapter", "lessons", "sections", "lesson-link", "lock-label",
    "done-mark", "done-count", "panel", "choices", "summary", "status", "next", "book-end", "direction", "name",
    "book-shell", "book-intro", "book-info", "book-title", "subtitle", "authors", "start", "description", "contents",
    "cover-title", "cover-subtitle", "cover-ornament", "cover-authors", "image", "missing-image",
    "statements", "statement", "lock-card", "lock-title", "lock-text", "lock-action", "lock-back",
    "lock-placeholder", "lock-line", "search-shell", "search-count", "search-message", "search-list",
    "search-group", "search-item", "search-lesson", "search-where", "search-hits", "search-hit", "search-source",
    "search-snippet", "frame", "unavailable", "caption", "player", "transcript", "action", "watch", "needs-script",
  ])("phần %s có kiểu", (name) => {
    expect(rest()).toContain(`[data-part="${name}"]`);
  });

  // 18px là khoảng đệm theme classic dành cho mục lục đứng riêng (xem tổng thể M7, F3).
  it("mục lục đứng riêng, không nằm trong thanh công cụ, có khoảng đệm trên", () => {
    expect(css("navigation.css")).toMatch(/\[data-style="modern"\] \[data-nav="toc"\] \{\s*padding-top: 18px;\s*\}/);
  });

  it("nút và dòng bấm cao đủ để chạm; tiêu điểm bàn phím nhìn thấy được", () => {
    expect(css("navigation.css").match(/min-height: 44px/g)?.length ?? 0).toBeGreaterThanOrEqual(5);
    expect(css("book.css").match(/min-height: 44px/g)?.length ?? 0).toBeGreaterThanOrEqual(6);
    expect(css("navigation.css")).toContain(":focus-visible");
    expect(css("book.css")).toContain(":focus-visible");
  });

  it.each(["paper", "sepia", "night"])("chế độ %s: chữ trên nút nhấn, trên nền tô sáng và viền ô nhập đủ rõ", (mode) => {
    const theme = css("theme.css");
    const selector = `[data-style="modern"][data-theme="${mode}"] {`;
    const start = theme.indexOf(selector);
    const body = theme.slice(start + selector.length, theme.indexOf("}", start));
    const colors = new Map([...body.matchAll(/(--[a-z0-9-]+):\s*(#[0-9a-f]{6});/g)].map((m) => [m[1]!, m[2]!]));
    const ratio = (front: string, back: string) => contrast(colors.get(front)!, colors.get(back)!);
    expect(ratio("--on-accent", "--accent")).toBeGreaterThanOrEqual(4.5);
    expect(ratio("--text", "--highlight")).toBeGreaterThanOrEqual(4.5);
    // Viền của điều khiển: WCAG 1.4.11, từ 3:1.
    expect(ratio("--control", "--bg")).toBeGreaterThanOrEqual(3);
  });
});
