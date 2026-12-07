import type { FigureContext } from "mdx-books/core";

export default function figure({ colors }: FigureContext) {
  const { muted, accent, background, text } = colors;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
    <path d="M20 170H280M80 190V10" fill="none" stroke="${muted}" stroke-width="1"/>
    <path d="M60 170L170 20" fill="none" stroke="${accent}" stroke-width="2.5"/>
    <path d="M80 142.7H130V74.5" fill="none" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"/>
    <circle cx="80" cy="142.7" r="4.5" fill="${background}" stroke="${accent}" stroke-width="2"/>
    <circle cx="130" cy="74.5" r="4.5" fill="${background}" stroke="${accent}" stroke-width="2"/>
    <text x="100" y="158" fill="${text}" font-size="13">1</text>
    <text x="138" y="112" fill="${text}" font-size="13">2</text>
    <text x="270" y="162" fill="${text}" font-size="13" font-style="italic">x</text>
    <text x="90" y="18" fill="${text}" font-size="13" font-style="italic">y</text>
  </svg>`;
}
