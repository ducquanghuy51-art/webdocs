// plan-087 T4 (F-16, THM-4). Đáp án mong đợi lấy từ design-005 mục 1 và quyết định D1 của guide-008:
// màu chỉ có một nguồn; Modern, Blueprint, Chalkboard mở nền tối; bản in luôn là bản giấy.
// Công thức tương phản lấy từ chuẩn WCAG 2.1, viết lại ở đây để không dựa vào mã của nguồn theme.
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { CANONICAL_THEME_IDS, READING_MODES, THEME_SOURCES } from "@webdocs/scene-renderer/theme";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { buildFontsCss, buildTokensCss } from "../scripts/build-theme-css";
import { CompileError } from "../src/lib/book/compiler/cli/errors";
import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import { COLOR_VARIABLES } from "../src/lib/compute/theme/figure-palette";
import { BOOK_READING_MODES } from "../src/lib/core/tokens/index";

const THEMES = "src/lib/book/themes";
const read = (...parts: string[]) => readFileSync(path.join(THEMES, ...parts), "utf8").replaceAll("\r\n", "\n");
const handWritten = (id: string) =>
  readdirSync(path.join(THEMES, id)).filter((name) => name.endsWith(".css") && name !== "tokens.css" && name !== "fonts.css");

type Rgba = [number, number, number, number];

function parse(color: string): Rgba {
  const hex = /^#([0-9a-f]{6})$/i.exec(color);
  if (hex) return [0, 2, 4].map((at) => parseInt(hex[1]!.slice(at, at + 2), 16)).concat(1) as Rgba;
  const rgba = /^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/.exec(color);
  if (!rgba) throw new Error(`Không đọc được màu ${color}`);
  return rgba.slice(1).map(Number) as Rgba;
}
const over = (top: Rgba, base: Rgba): Rgba => [0, 1, 2].map((i) => top[i]! * top[3] + base[i]! * (1 - top[3])).concat(1) as Rgba;
function luminance([r, g, b]: Rgba): number {
  const [x, y, z] = [r, g, b].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4)) as [number, number, number];
  return 0.2126 * x + 0.7152 * y + 0.0722 * z;
}
function contrast(first: Rgba, second: Rgba): number {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

/** Phần khai báo của luật đầu tiên có bộ chọn chứa `selector`, trong đoạn CSS cho trước. */
function declarations(css: string, selector: string): Map<string, string> {
  const at = css.indexOf(selector);
  if (at < 0) throw new Error(`Không thấy ${selector}`);
  const body = css.slice(css.indexOf("{", at) + 1, css.indexOf("}", at));
  return new Map([...body.matchAll(/([a-z0-9-]+):\s*([^;]+);/g)].map((m) => [m[1]!, m[2]!]));
}
const screenPart = (id: string) => read(id, "tokens.css").split("@media not print {")[1]!.split("@media print {")[0]!;
const printPart = (id: string) => read(id, "tokens.css").split("@media print {")[1]!;
const colorsOf = (id: string, mode: string) => declarations(screenPart(id), `[data-style="${id}"][data-theme="${mode}"]`);

const PAIRS = CANONICAL_THEME_IDS.flatMap((id) => READING_MODES.map((mode) => [id, mode] as const));

describe("CSS sinh từ nguồn theme", () => {
  it.each(CANONICAL_THEME_IDS)("%s: tokens.css và fonts.css đúng bằng kết quả sinh", (id) => {
    expect(read(id, "tokens.css")).toBe(buildTokensCss(id));
    expect(read(id, "fonts.css")).toBe(buildFontsCss(id));
  });

  it.each(CANONICAL_THEME_IDS)("%s: file viết tay không có mã màu, không còn tên theme cũ", (id) => {
    for (const name of handWritten(id)) {
      expect(read(id, name), name).not.toMatch(/#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(/i);
      expect(read(id, name), name).not.toMatch(/classic|notebook/i);
    }
  });

  it.each(CANONICAL_THEME_IDS)("%s: chỉ dùng độ đậm đã nạp phông", (id) => {
    const loaded = new Set<string>(THEME_SOURCES[id].fonts.faces.map((face) => String(face.weight)));
    const used = handWritten(id).flatMap((name) => [...read(id, name).matchAll(/font-weight:\s*(\d+)/g)].map((m) => m[1]!));
    expect(used.filter((weight) => !loaded.has(weight))).toEqual([]);
  });
});

describe("cỡ chữ thân bài đã duyệt", () => {
  it.each([
    ["editorial", 21],
    ["modern", 18],
    ["blueprint", 18],
    ["chalkboard", 18],
  ])("%s: %ipx, khai ở phần tinh chỉnh của nguồn; cỡ mặc định và cỡ Vừa cùng đọc từ đó", (id, px) => {
    expect(read(id, "tokens.css")).toContain(`--theme-size-body: ${px}px;`);
    const theme = read(id, "theme.css");
    expect(theme.match(/--font-size: var\(--theme-size-body\);/g)).toHaveLength(2);
    expect(theme).not.toContain(`--font-size: ${px}px`);
  });
});

describe("tên biến màu", () => {
  const CONTRACT = ["--text", "--muted", "--line", "--accent", "--accent-2", "--bg"];
  const figureColors = read("published-figure-colors.css");

  it("sáu tên màu của hình là định dạng đăng bán: không thêm, bớt, đổi tên", () => {
    expect([...COLOR_VARIABLES.values()]).toEqual(CONTRACT.map((name) => `var(${name})`));
    expect([...figureColors.matchAll(/^  (--[a-z0-9-]+): var\(--theme-[a-z-]+\);$/gm)].map((m) => m[1])).toEqual(CONTRACT);
    for (const id of CANONICAL_THEME_IDS) expect(read(id, "theme.css")).toContain('@import "../published-figure-colors.css";');
  });

  it("hình trong dữ liệu biên dịch chỉ dùng sáu tên đó", () => {
    const { lessons } = compileBook("examples/books/modern-sample");
    const used = new Set([...JSON.stringify(lessons).matchAll(/var\((--[a-z0-9-]+)/g)].map((m) => m[1]!));
    expect(used.size).toBeGreaterThan(0);
    expect([...used].filter((name) => !CONTRACT.includes(name))).toEqual([]);
  });

  it("CSS và thành phần của thư viện không đọc sáu tên đó, cũng không đọc biến chưa ai khai", () => {
    const files = readdirSync("src/lib", { recursive: true, encoding: "utf8" })
      .map((name) => name.replaceAll("\\", "/"))
      .filter((name) => /\.(css|tsx?)$/.test(name) && !name.endsWith("compute/theme/figure-palette.ts"));
    const sources = files.map((name) => [name, readFileSync(path.join("src/lib", name), "utf8")] as const);
    const declared = new Set(sources.flatMap(([, text]) => [...text.matchAll(/["\s{;](--[a-z0-9-]+)(?::|":|", )/g)].map((m) => m[1]!)));
    const wrong = sources.flatMap(([name, text]) =>
      [...text.matchAll(/var\((--[a-z0-9-]+)/g)].map((m) => m[1]!).filter((v) => CONTRACT.includes(v) || !declared.has(v)).map((v) => `${name}: ${v}`),
    );
    expect(wrong).toEqual([]);
  });
});

describe("bốn kiểu đọc", () => {
  it("nút chọn có đủ và đúng thứ tự của nguồn", () => {
    expect(BOOK_READING_MODES.map(({ id }) => id)).toEqual([...READING_MODES]);
  });

  it.each([
    ["editorial", "light"],
    ["modern", "dark"],
    ["blueprint", "dark"],
    ["chalkboard", "dark"],
  ])("%s mở nền %s khi web và người đọc chưa chọn", (id, scheme) => {
    // Luật đầu tiên phải có bộ chọn trần, để vùng đọc không có data-theme cũng nhận màu.
    expect(screenPart(id).trimStart().startsWith(`[data-style="${id}"],`)).toBe(true);
    expect(colorsOf(id, "screen").get("color-scheme")).toBe(scheme);
    expect(colorsOf(id, "paper").get("color-scheme")).toBe("light");
    expect(colorsOf(id, "sepia").get("color-scheme")).toBe("light");
    expect(colorsOf(id, "night").get("color-scheme")).toBe("dark");
  });

  it.each(PAIRS)("%s, %s: lựa chọn của người đọc dùng chung khối màu", (id, mode) => {
    expect(screenPart(id)).toContain(`[data-style="${id}"][data-theme="${mode}"],\n  :root[data-reader-theme="${mode}"] [data-style="${id}"] {`);
  });

  it.each(PAIRS)("%s, %s: chữ đạt 4,5:1 và viền điều khiển đạt 3:1 trên mọi nền", (id, mode) => {
    const colors = colorsOf(id, mode);
    const color = (role: string) => {
      const value = colors.get(`--theme-${role}`);
      if (!value) throw new Error(`Thiếu --theme-${role}`);
      return parse(value);
    };
    const background = color("background");
    const backs: Record<string, Rgba> = Object.fromEntries(
      ["background", "surface", "surface-elevated", "code-background"].map((role) => [role, color(role)]),
    );
    const failures: string[] = [];
    const check = (front: string, name: string, back: Rgba, least: number) => {
      const ratio = contrast(color(front), back);
      if (ratio < least) failures.push(`${front} trên ${name}: ${ratio.toFixed(2)}`);
    };
    const inks = ["text-primary", "text-secondary", "accent", "secondary", ...["info", "success", "warning", "danger"].map((tone) => `tone-${tone}-ink`)];
    for (const ink of inks) for (const [name, back] of Object.entries(backs)) check(ink, name, back, 4.5);
    // Chữ nằm đè lên đường lưới và lên phần tô sáng.
    check("text-primary", "đường lưới", over(color("grid"), background), 4.5);
    check("text-primary", "phần tô sáng", over(color("highlight-soft"), background), 4.5);
    check("text-on-accent", "nút nhấn", color("accent"), 4.5);
    check("border-strong", "nền", background, 3);
    check("border-strong", "thẻ", color("surface"), 3);
    expect(failures).toEqual([]);
  });
});

describe("bản in", () => {
  it.each(CANONICAL_THEME_IDS)("%s: in luôn dùng bản giấy", (id) => {
    const print = declarations(printPart(id), `[data-style="${id}"]`);
    expect([...print]).toEqual([...colorsOf(id, "paper")]);
    expect(print.get("color-scheme")).toBe("light");
  });

  it.each(CANONICAL_THEME_IDS)("%s: không khối màu màn hình nào lọt vào bản in", (id) => {
    const beforeScreen = read(id, "tokens.css").split("@media not print {")[0]!;
    expect(beforeScreen).not.toMatch(/#[0-9a-f]{6}|rgba?\(|color-scheme|data-reader-theme/);
    expect(printPart(id)).not.toContain("data-reader-theme");
  });
});

describe("trường theme trong book.yaml", () => {
  const SAMPLE = "examples/books/modern-sample";
  let work = "";
  beforeEach(() => {
    work = mkdtempSync(path.join(tmpdir(), "mdx-books-theme-"));
  });
  afterEach(() => rmSync(work, { recursive: true, force: true }));

  function compileWith(theme: string) {
    const copy = path.join(work, "book");
    cpSync(SAMPLE, copy, { recursive: true });
    const file = path.join(copy, "book.yaml");
    writeFileSync(file, readFileSync(file, "utf8").replace("theme: modern", `theme: ${theme}`));
    return compileBook(copy);
  }

  it.each(CANONICAL_THEME_IDS)("nhận %s", (id) => {
    expect(compileWith(id).book.theme ?? "editorial").toBe(id);
  });

  it.each(["classic", "notebook", "co-dien", "so-tay", "Modern"])("từ chối %s, nói rõ bốn tên được nhận", (name) => {
    let error: unknown;
    try {
      compileWith(name);
    } catch (caught) {
      error = caught;
    }
    expect(error).toBeInstanceOf(CompileError);
    expect((error as CompileError).format()).toMatch(/book\.yaml\s+theme chỉ nhận "editorial", "modern", "blueprint" hoặc "chalkboard"/);
  });
});
