// M8 nhóm 2. Đáp án mong đợi lấy từ plan.md ("Nhóm 2: nền, theme notebook dùng được", nay là blueprint);
// màu và tương phản kiểm ở theme-source.test.ts; cấu trúc file phông lấy từ đặc tả WOFF 1.0 và
// bảng cmap của OpenType, viết lại ở đây.
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { inflateSync } from "node:zlib";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { TrialArea } from "../src/app/components/theme-choice";
import { designFromCookies, parseDesign } from "../src/app/lib/design-choice";
import { CompileError } from "../src/lib/book/compiler/cli/errors";
import { compileBook, type CompiledBook } from "../src/lib/book/compiler/parser/read-book";
import { FORMAT_VERSION } from "../src/schema/document";
import type { PublishedManifest } from "../src/schema/published";
import { BookTheme } from "../src/lib/book/themes/book-theme";
import { createReaderGate, localStore, publishBook } from "../src/server/index";

const SAMPLE = "examples/books/notebook-sample";

let work = "";
beforeEach(() => {
  work = mkdtempSync(path.join(tmpdir(), "mdx-books-notebook-"));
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

describe("theme: blueprint trong sách", () => {
  it("được nhận và ghi vào dữ liệu sách; định dạng vẫn là 11", () => {
    const { book } = compileBook(SAMPLE);
    expect(book.theme).toBe("blueprint");
    expect(FORMAT_VERSION).toBe(11);
    expect(book.formatVersion).toBe(11);
  });

  it("giá trị lạ bị từ chối, báo tên được nhận", () => {
    const copy = path.join(work, "book");
    cpSync(SAMPLE, copy, { recursive: true });
    const file = path.join(copy, "book.yaml");
    writeFileSync(file, readFileSync(file, "utf8").replace("theme: blueprint", "theme: so-tay"));
    let error: unknown;
    try {
      compileBook(copy);
    } catch (caught) {
      error = caught;
    }
    expect(error).toBeInstanceOf(CompileError);
    expect((error as CompileError).format()).toMatch(/book\.yaml\s+theme chỉ nhận/);
  });

  it("bản đăng và cổng đọc cho web biết theme", async () => {
    const { json, catalog } = await publish(compileBook(SAMPLE));
    expect(json<PublishedManifest>("manifest.json").theme).toBe("blueprint");
    expect(json<{ theme?: string }>("book.json").theme).toBe("blueprint");
    expect(catalog.status === "ok" && catalog.book.theme).toBe("blueprint");
  });

  it("vùng giao diện theo đúng theme của cuốn", () => {
    const html = renderToStaticMarkup(createElement(BookTheme, { book: { theme: "blueprint" }, theme: "sepia", children: "x" }));
    expect(html).toBe('<div data-style="blueprint" data-theme="sepia">x</div>');
  });

  it("web xem trước: máy chủ dựng đúng blueprint ngay từ đầu", () => {
    expect(parseDesign("blueprint")).toBe("blueprint");
    expect(designFromCookies("mdx-demo-design=blueprint")).toBe("blueprint");
    const html = renderToStaticMarkup(createElement(TrialArea, { book: {}, initialDesign: "blueprint", children: "x" }));
    expect(html).toContain('data-style="blueprint"');
    expect(html).not.toContain('data-style="editorial"');
  });
});

describe("cuốn mẫu notebook", () => {
  const sources = () =>
    readdirSync(SAMPLE, { recursive: true, encoding: "utf8" })
      .filter((name) => name.endsWith(".mdx"))
      .map((name) => readFileSync(path.join(SAMPLE, name), "utf8"))
      .join("\n");

  it("hai chương, nói rõ nội dung chỉ để thử", () => {
    const { book } = compileBook(SAMPLE);
    expect(book.chapters).toHaveLength(2);
    expect([book.description].flat().join(" ")).toContain("chỉ để thử");
  });

  it.each(["<Definition", "<Theorem", "<Example", "<Note", "<Figure", "<Exercise", "<Solution"])("có %s", (tag) => {
    expect(sources()).toContain(tag);
  });

  it("có ghi chú lề và công thức chứa chữ tiếng Việt", () => {
    expect(sources()).toMatch(/\[\^[a-z0-9-]+\]:/);
    expect(sources()).toMatch(/\\text\{[^}]*[ăâđêôơưàảãáạ][^}]*\}/);
  });
});

const FILES = ["theme.css", "fonts.css", "layout.css", "blocks.css", "navigation.css", "book.css"];
const css = (name: string) => readFileSync(path.join("src/lib/book/themes/blueprint", name), "utf8").replaceAll("\r\n", "\n");
const everything = () => FILES.map(css).join("\n");

describe("theme blueprint: chữ và khung", () => {
  it.each([
    ["small", 16],
    ["medium", 18],
    ["large", 21],
    ["x-large", 24],
  ])("cỡ chữ %s là %ipx", (id, px) => {
    expect(css("theme.css")).toContain(`:root[data-reader-size="${id}"] [data-style="blueprint"] {\n  --font-size: ${px}px;`);
  });

  it("nền lưới tọa độ; thân bài Inter, tiêu đề và mã Source Code Pro", () => {
    expect(css("theme.css")).toMatch(/linear-gradient\(var\(--theme-grid\) 1px, transparent 1px\)/);
    expect(css("tokens.css")).toContain('--theme-font-body: "Inter"');
    expect(css("tokens.css")).toContain('--theme-font-display: "Source Code Pro"');
    expect(css("tokens.css")).toContain('--theme-font-mono: "Source Code Pro"');
  });

  it.each(["definition", "theorem", "example", "note", "figure"])("khối %s đóng khung nét mảnh", (name) => {
    const blocks = css("blocks.css");
    const frame = blocks.slice(blocks.indexOf("/* ---------- Khung nét mảnh"), blocks.indexOf("{", blocks.indexOf("/* ---------- Khung nét mảnh")));
    expect(frame).toContain(`[data-block="${name}"]`);
  });

  it("mọi quy tắc chỉ áp trong vùng blueprint; không tải gì từ dịch vụ ngoài", () => {
    expect(everything()).not.toContain('data-style="editorial"');
    expect(everything()).not.toContain('data-style="modern"');
    expect(everything()).not.toMatch(/https?:\/\//);
  });
});

/** Mã ký tự có trong bảng cmap của một file WOFF 1.0 (bảng con dạng 4 và 12). */
function codePoints(file: string): Set<number> {
  const data = readFileSync(file);
  let cmap: Buffer | undefined;
  for (let index = 0; index < data.readUInt16BE(12); index++) {
    const entry = 44 + index * 20;
    if (data.toString("latin1", entry, entry + 4) !== "cmap") continue;
    const offset = data.readUInt32BE(entry + 4);
    const packed = data.readUInt32BE(entry + 8);
    const raw = data.subarray(offset, offset + packed);
    cmap = packed < data.readUInt32BE(entry + 12) ? inflateSync(raw) : raw;
  }
  if (!cmap) throw new Error(`Không thấy bảng cmap: ${file}`);
  const found = new Set<number>();
  for (let index = 0; index < cmap.readUInt16BE(2); index++) {
    const start = cmap.readUInt32BE(4 + index * 8 + 4);
    const format = cmap.readUInt16BE(start);
    if (format === 4) {
      const count = cmap.readUInt16BE(start + 6) / 2;
      const ends = start + 14;
      const starts = ends + count * 2 + 2;
      const deltas = starts + count * 2;
      const ranges = deltas + count * 2;
      for (let segment = 0; segment < count; segment++) {
        const first = cmap.readUInt16BE(starts + segment * 2);
        const last = cmap.readUInt16BE(ends + segment * 2);
        const range = cmap.readUInt16BE(ranges + segment * 2);
        for (let code = first; code <= last && code < 0xffff; code++) {
          const glyph = range
            ? cmap.readUInt16BE(ranges + segment * 2 + range + (code - first) * 2)
            : (code + cmap.readUInt16BE(deltas + segment * 2)) & 0xffff;
          if (glyph) found.add(code);
        }
      }
    } else if (format === 12) {
      for (let group = 0; group < cmap.readUInt32BE(start + 12); group++) {
        const at = start + 16 + group * 12;
        for (let code = cmap.readUInt32BE(at); code <= cmap.readUInt32BE(at + 4); code++) found.add(code);
      }
    }
  }
  return found;
}

/** Mọi chữ cái tiếng Việt có dấu, thường và hoa: 12 nguyên âm với 6 thanh (bỏ a, e, i, o, u, y trơn) và đ. */
function vietnameseLetters(): string[] {
  const lower = ["đ"];
  for (const vowel of "aăâeêioôơuưy") {
    for (const tone of ["", "\u0300", "\u0301", "\u0309", "\u0303", "\u0323"]) {
      const letter = (vowel + tone).normalize("NFC");
      if (!"aeiouy".includes(letter)) lower.push(letter);
    }
  }
  return [...lower, ...lower.map((letter) => letter.toUpperCase())];
}

describe("phông đi kèm bốn theme", () => {
  const importsOf = (theme: string) => [
    ...readFileSync(`src/lib/book/themes/${theme}/fonts.css`, "utf8").matchAll(/@import "@fontsource\/([a-z0-9-]+)\/(\d+)(-italic)?\.css";/g),
  ];

  it("có đúng 134 chữ cái cần kiểm", () => {
    expect(new Set(vietnameseLetters()).size).toBe(134);
  });

  it.each([
    ["editorial", ["eb-garamond", "source-code-pro"]],
    ["modern", ["inter", "source-code-pro"]],
    ["blueprint", ["inter", "source-code-pro"]],
    ["chalkboard", ["nunito", "patrick-hand", "source-code-pro"]],
  ])("%s dùng đúng phông của nguồn; đều là phụ thuộc của thư viện", (theme, families) => {
    const used = new Set(importsOf(theme).map((m) => m[1]!));
    expect([...used].sort()).toEqual(families);
    const manifest = JSON.parse(readFileSync("package.json", "utf8")) as { dependencies: Record<string, string> };
    for (const name of used) expect(Object.keys(manifest.dependencies)).toContain(`@fontsource/${name}`);
  });

  it.each(["editorial", "modern", "blueprint", "chalkboard"])("%s: đủ chữ tiếng Việt ở mọi độ đậm được nạp", (theme) => {
    expect(importsOf(theme).length).toBeGreaterThanOrEqual(6);
    for (const [, family, weight, italic] of importsOf(theme)) {
      const style = italic ? "italic" : "normal";
      const found = new Set<number>();
      for (const subset of ["latin", "latin-ext", "vietnamese"]) {
        const file = `node_modules/@fontsource/${family}/files/${family}-${subset}-${weight}-${style}.woff`;
        for (const code of codePoints(file)) found.add(code);
      }
      const missing = vietnameseLetters().filter((letter) => !found.has(letter.codePointAt(0)!));
      expect(missing, `${family} ${weight} ${style}`).toEqual([]);
    }
  });
});

// M8 nhóm 4. Danh sách phần chép tay từ các thành phần của trình đọc (trang sách, mục lục, chuyển bài,
// tùy chọn đọc, tiến độ, tìm kiếm, màn hình khóa, danh sách định lý, mô phỏng, âm thanh, video).
describe("đi lại, trang sách và khối tương tác của theme blueprint", () => {
  const rest = () => `${css("navigation.css")}\n${css("book.css")}`;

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

  // 18px là khoảng đệm theme editorial dành cho mục lục đứng riêng (xem tổng thể M7, F3).
  it("mục lục đứng riêng, không nằm trong thanh công cụ, có khoảng đệm trên", () => {
    expect(css("navigation.css")).toMatch(/\[data-style="blueprint"\] \[data-nav="toc"\] \{\s*padding-top: 18px;\s*\}/);
  });

  // Thiếu quy tắc này thì ảnh bìa giữ cỡ gốc và đẩy trang sách cuộn ngang trên điện thoại (thấy ở nhóm 3).
  it("ảnh bìa không rộng hơn khung bìa", () => {
    expect(css("book.css")).toMatch(/\[data-block="book-cover"\] \[data-part="image"\] \{[^}]*width: 100%;/);
  });

  it("nút và dòng bấm cao đủ để chạm; tiêu điểm bàn phím nhìn thấy được", () => {
    expect(css("navigation.css").match(/min-height: 44px/g)?.length ?? 0).toBeGreaterThanOrEqual(5);
    expect(css("book.css").match(/min-height: 44px/g)?.length ?? 0).toBeGreaterThanOrEqual(6);
    expect(css("navigation.css")).toContain(":focus-visible");
    expect(css("book.css")).toContain(":focus-visible");
  });

  it("không khai màu riêng ngoài bảng màu của theme", () => {
    expect(rest()).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
  });
});

// M8 nhóm 3. Danh sách khối chép tay từ docs/authoring/syntax.md; mô phỏng, âm thanh, video
// thuộc nhóm 4 (plan.md, "Nhóm 3: khối, bài tập, lời giải").
describe("khối của theme blueprint", () => {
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

  it("bổ đề, hệ quả đóng khung như định lý", () => {
    const text = blocks();
    const at = text.indexOf("/* ---------- Khung nét mảnh");
    const frame = text.slice(at, text.indexOf("{", at));
    for (const name of ["lemma", "corollary"]) expect(frame).toContain(`[data-block="${name}"]`);
  });

  // Không thêm màu mới: mọi màu của khối lấy từ bảng màu đã kiểm tương phản ở trên.
  it("không khai màu riêng ngoài bảng màu của theme", () => {
    expect(blocks()).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
  });
});
