// Bảng màu đưa vào file hình. Mỗi màu là một mã đánh dấu; sau khi nhận SVG, công cụ đổi
// mã đánh dấu thành biến màu của theme. Phải làm vậy vì thư viện vẽ không nhận var(--...).

import { CANONICAL_THEME_IDS, READING_MODES, resolveTheme, validateThemeColors } from "@webdocs/scene-renderer/theme";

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

/** Bốn theme ở cả bốn kiểu đọc phải đủ tương phản thì hình dùng màu theme mới đọc được; kiểm lúc biên dịch. */
export function validateBookThemeContrast(): boolean {
  return CANONICAL_THEME_IDS.every((id) =>
    READING_MODES.every((mode) => validateThemeColors(resolveTheme(id, mode, "book").colors).length === 0),
  );
}
