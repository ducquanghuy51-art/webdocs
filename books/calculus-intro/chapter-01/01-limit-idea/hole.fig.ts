// Chép đúng các nét của hình SVG viết trong bài gốc; chỉ đổi màu sang bảng màu của công cụ.
import type { FigureContext } from "mdx-books/core";

export default function figure({ colors }: FigureContext) {
  const { muted, accent, background, text } = colors;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
    <path d="M20 170H280M60 190V10" fill="none" stroke="${muted}" stroke-width="1"/>
    <path d="M130 170V80H60" fill="none" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"/>
    <path d="M25 147.5L130 80L235 12.5" fill="none" stroke="${accent}" stroke-width="2.5"/>
    <circle cx="130" cy="80" r="5" fill="${background}" stroke="${accent}" stroke-width="2"/>
    <text x="126" y="188" fill="${text}" font-size="13">1</text>
    <text x="46" y="84" fill="${text}" font-size="13">2</text>
    <text x="270" y="162" fill="${text}" font-size="13" font-style="italic">x</text>
    <text x="68" y="18" fill="${text}" font-size="13" font-style="italic">y</text>
  </svg>`;
}