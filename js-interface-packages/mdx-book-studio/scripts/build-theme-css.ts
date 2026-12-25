// Sinh tokens.css và fonts.css của bốn theme sách từ nguồn theme chung.
// Chạy lại sau khi sửa nguồn: npm run themes:css. tests/theme-source.test.ts báo lỗi khi file đã lưu cũ hơn nguồn.
import { writeFileSync } from "node:fs";
import path from "node:path";
import {
  CANONICAL_THEME_IDS,
  READING_MODES,
  THEME_SOURCES,
  resolveTheme,
  themeCssVars,
  type CanonicalThemeId,
  type ReadingMode,
} from "@webdocs/scene-renderer/theme";

const THEMES_DIR = path.resolve(import.meta.dirname, "..", "src", "lib", "book", "themes");
const HEADER = "/* File sinh tự động từ @webdocs/scene-renderer/theme. Không sửa tay; chạy: npm run themes:css */";

const rule = (selector: string, declarations: readonly string[], indent = "") =>
  `${indent}${selector} {\n${declarations.map((line) => `${indent}  ${line};`).join("\n")}\n${indent}}`;

/** `screen` là mặc định khi web không đặt `data-theme`; lựa chọn của người đọc trên thẻ <html> luôn thắng. */
const selectorOf = (id: CanonicalThemeId, mode: ReadingMode) => {
  const area = `[data-style="${id}"]`;
  return [
    ...(mode === "screen" ? [area] : []),
    `${area}[data-theme="${mode}"]`,
    `:root[data-reader-theme="${mode}"] ${area}`,
  ].join(",\n  ");
};

export function buildTokensCss(id: CanonicalThemeId): string {
  const byMode = READING_MODES.map((mode) => {
    const theme = resolveTheme(id, mode, "book");
    return { mode, lines: ["color-scheme: " + theme.mode, ...Object.entries(themeCssVars(theme)).map((pair) => pair.join(": "))] };
  });
  // Phông, cỡ chữ, góc, nét giống nhau ở mọi kiểu đọc: chỉ ghi một lần.
  const shared = byMode[0]!.lines.filter((line) => byMode.every(({ lines }) => lines.includes(line)));
  const own = (lines: readonly string[]) => lines.filter((line) => !shared.includes(line));
  const paper = byMode.find(({ mode }) => mode === "paper")!;

  return [
    HEADER,
    rule(`[data-style="${id}"]`, shared),
    "/* Bốn kiểu đọc chỉ áp trên màn hình. */",
    `@media not print {\n${byMode.map(({ mode, lines }) => rule(selectorOf(id, mode), own(lines), "  ")).join("\n\n")}\n}`,
    "/* Bản in luôn là bản giấy, dù đang đọc ở kiểu nào. */",
    `@media print {\n${rule(`[data-style="${id}"]`, own(paper.lines), "  ")}\n}`,
    "",
  ].join("\n\n").trimEnd() + "\n";
}

export function buildFontsCss(id: CanonicalThemeId): string {
  const { faces } = THEME_SOURCES[id].fonts;
  return [
    HEADER,
    "/* Phông đi kèm thư viện, giấy phép OFL-1.1. Phông ký hiệu toán đi theo CSS của KaTeX. */",
    ...faces.map((face) => `@import "${face.css}";`),
    "",
  ].join("\n");
}

if (process.argv[1] === import.meta.filename) {
  for (const id of CANONICAL_THEME_IDS) {
    writeFileSync(path.join(THEMES_DIR, id, "tokens.css"), buildTokensCss(id));
    writeFileSync(path.join(THEMES_DIR, id, "fonts.css"), buildFontsCss(id));
  }
  console.log(`✔ Đã sinh tokens.css và fonts.css cho ${CANONICAL_THEME_IDS.length} theme.`);
}
