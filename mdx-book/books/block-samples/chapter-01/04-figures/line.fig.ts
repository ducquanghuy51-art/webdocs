// Ví dụ tối thiểu cho khối Figure: SVG viết tay (không dùng thư viện vẽ toán). Đường thẳng y = x + 1.
import type { FigureContext } from "mdx-books/core";

export default function figure({ colors }: FigureContext) {
  const { muted, accent, text } = colors;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
    <path d="M20 163H290M58 190V8" fill="none" stroke="${muted}" stroke-width="1"/>
    <path d="M30 163L282 10" fill="none" stroke="${accent}" stroke-width="2.5"/>
    <text x="280" y="180" fill="${text}" font-size="13">n</text>
    <text x="66" y="18" fill="${text}" font-size="13">y</text>
  </svg>`;
}
