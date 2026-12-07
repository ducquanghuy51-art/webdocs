// Thứ công cụ đưa vào file hình *.fig.ts. Quy ước: docs/authoring/syntax.md, mục Figure.

export interface FigureColors {
  text: string;
  muted: string;
  line: string;
  accent: string;
  accent2: string;
  /** Màu nền, ví dụ để tô ruột chấm rỗng. */
  background: string;
}

export interface FigureContext {
  colors: FigureColors;
  /** Mọi mã (id) trong SVG phải bắt đầu bằng chuỗi này. */
  idPrefix: string;
}
