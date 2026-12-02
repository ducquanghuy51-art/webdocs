// Hình cho bài "Ý tưởng giới hạn": đồ thị y = (x^2 - 1)/(x - 1), trùng đường thẳng y = x + 1 trừ tại x = 1 (khuyết).
import { FastCalc } from "fastcalc.js";
import type { FigureContext } from "mdx-books/core";
import { renderSvgString } from "fastcalc.js/svg";

export default function figure({ fastcalcTheme, idPrefix }: FigureContext) {
  const calc = new FastCalc({ locale: "en" });
  calc.newFunction({ name: "f", expression: "(x^2 - 1)/(x - 1)" });
  const scene = calc.plot("f", {
    range: [-2, 4],
    theme: fastcalcTheme,
    viewport: { xMin: -2, xMax: 4, yMin: -1, yMax: 5, yLabel: "" },
    yClip: 100,
    labels: false,
  });
  return renderSvgString(scene, { idPrefix });
}
