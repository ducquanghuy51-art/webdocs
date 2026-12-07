import type { FigureContext } from "mdx-books/core";

export default function figure({ colors }: FigureContext) {
  const { muted, accent, background, text } = colors;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
    <path d="M20 170H280M60 190V10" fill="none" stroke="${muted}" stroke-width="1"/>
    <path d="M50 190L135 20" fill="none" stroke="${accent}" stroke-width="2.5"/>
    <path d="M100 170V90H60" fill="none" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"/>
    <circle cx="60" cy="170" r="3.5" fill="${accent}"/>
    <circle cx="100" cy="90" r="4.5" fill="${background}" stroke="${accent}" stroke-width="2"/>
    <text x="96" y="186" fill="${text}" font-size="13">1</text>
    <text x="44" y="94" fill="${text}" font-size="13">2</text>
    <text x="270" y="162" fill="${text}" font-size="13" font-style="italic">x</text>
    <text x="70" y="18" fill="${text}" font-size="13" font-style="italic">y</text>
  </svg>`;
}
