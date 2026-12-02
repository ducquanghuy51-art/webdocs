// Hình cho bài "Tiếp tuyến và đạo hàm": parabol y = x^2 và tiếp tuyến y = 2x - 1 tại x = 1.
import { FastCalc } from "fastcalc.js";
import type { FigureContext } from "mdx-books/core";
import { renderSvgString } from "fastcalc.js/svg";

export default function figure({ fastcalcTheme, idPrefix, colors }: FigureContext) {
  const calc = new FastCalc({ locale: "en" });
  calc.newFunction({ name: "f", expression: "x^2" });
  const scene = calc.plot("f", {
    range: [-2, 3],
    theme: fastcalcTheme,
    viewport: { xMin: -2, xMax: 3, yMin: -1, yMax: 5, yLabel: "" },
    yClip: 100,
    labels: false,
    tangents: calc.getTangents("f", { at: 1 }),
    tangentDot: true,
  });
  return renderSvgString(scene, { idPrefix, openMarkerFill: colors.background });
}
