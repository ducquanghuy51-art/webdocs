// Bảng màu đưa vào file hình. Mỗi màu là một mã đánh dấu; sau khi nhận SVG, công cụ đổi
// mã đánh dấu thành biến màu của theme. Phải làm vậy vì thư viện vẽ không nhận var(--...).

import type { FigureColors, FigureContext } from "../core/figure-context.ts";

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

const { text, muted, line, accent, accent2 } = FIGURE_COLORS;

/**
 * Cùng bảng màu, xếp theo 9 vai màu của fastcalc.js. Chỉ là dữ liệu; thư viện này không
 * nạp fastcalc.js. Phải khai đủ 9 vai, nếu không vai thiếu giữ màu mặc định.
 */
export const FASTCALC_THEME: FigureContext["fastcalcTheme"] = {
  showBackground: false,
  slots: {
    canvas: { fill: "none" },
    grid: { stroke: line },
    axis: { stroke: muted },
    curvePrimary: { stroke: accent },
    curveSecondary: { stroke: accent2 },
    asymptote: { stroke: muted },
    point: { stroke: accent, fill: accent },
    region: { stroke: accent, fill: accent, opacity: 0.18 },
    label: { fill: text },
  },
};
