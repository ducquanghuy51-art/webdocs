// Hình cho bài "Hàm liên tục": y = x^3 + x - 1 đổi dấu trên [0, 1], nên có nghiệm trong khoảng đó.
import { FastCalc } from "fastcalc.js";
import type { FigureContext } from "mdx-books/core";
import { renderSvgString } from "fastcalc.js/svg";

export default function figure({ fastcalcTheme, idPrefix }: FigureContext) {
  const calc = new FastCalc({ locale: "en" });
  calc.newFunction({ name: "f", expression: "x^3 + x - 1" });
  const scene = calc.plot("f", {
    range: [-1, 2],
    theme: fastcalcTheme,
    viewport: { xMin: -1, xMax: 2, yMin: -2, yMax: 3, yLabel: "" },
    yClip: 100,
    zeros: true,
    labels: false,
  });
  return renderSvgString(scene, { idPrefix });
}
