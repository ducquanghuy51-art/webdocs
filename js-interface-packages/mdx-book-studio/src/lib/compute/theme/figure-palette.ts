// Bảng màu đưa vào file hình. Mỗi màu là một mã đánh dấu; sau khi nhận SVG, công cụ đổi
// mã đánh dấu thành biến màu của theme. Phải làm vậy vì thư viện vẽ không nhận var(--...).

import type { FigureColors } from "../../../schema/figure-context.ts";

const MARKS = {
  text: { mark: "#0b0c01", variable: "--text" },
  muted: { mark: "#0b0c02", variable: "--muted" },
  line: { mark: "#0b0c03", variable: "--line" },
  accent: { mark: "#0b0c04", variable: "--accent" },
  accent2: { mark: "#0b0c05", variable: "--accent-2" },
  /** Màu nền, ví dụ để tô ruột chấm rỗng. */
  background: { mark: "#0b0c06", variable: "--bg" },
} as const;

export type FigureColor = keyof FigureColors;

export const FIGURE_COLORS = Object.fromEntries(
  Object.entries(MARKS).map(([name, { mark }]) => [name, mark]),
) as unknown as FigureColors;

export const COLOR_VARIABLES: ReadonlyMap<string, string> = new Map(
  Object.values(MARKS).map(({ mark, variable }) => [mark, `var(${variable})`]),
);

/** Màu nền & chữ đại diện của 3 theme sách để kiểm tra tương phản hình SceneIR lúc biên dịch. */
export const BOOK_THEME_PALETTES = {
  classic: { background: "#fffdf8", foreground: "#1e1b18", accent: "#8c2d19" },
  modern: { background: "#ffffff", foreground: "#111827", accent: "#1d4ed8" },
  notebook: { background: "#fbf6e9", foreground: "#231f20", accent: "#0f766e" },
} as const;

function relativeLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean.slice(0, 6);
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function validateBookThemeContrast(): boolean {
  return Object.values(BOOK_THEME_PALETTES).every(
    (p) => contrastRatio(p.foreground, p.background) >= 4.5 && contrastRatio(p.accent, p.background) >= 3,
  );
}
