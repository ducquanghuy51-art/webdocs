// Hình thử nhiều thành phần: parabol y = x^2 - 2x - 1, tiếp tuyến tại x = 2, không điểm.
// Tắt nhãn điểm: bản 1.0.0 in nhãn thành mã công thức, ví dụ \sqrt{2}.
// Tên trục tung để trống: bị khung cắt nửa chữ.
import { FastCalc } from "fastcalc.js";
import type { FigureContext } from "mdx-books/core";
import { renderSvgString } from "fastcalc.js/svg";

export default function figure({ colors, fastcalcTheme, idPrefix }: FigureContext) {
  const calc = new FastCalc({ locale: "en" });
  calc.newFunction({ name: "f", expression: "x^2 - 2*x - 1" });
  const scene = calc.plot("f", {
    range: [-3, 5],
    theme: fastcalcTheme,
    viewport: { xMin: -3, xMax: 5, yMin: -3, yMax: 5, yLabel: "" },
    yClip: 100,
    zeros: true,
    labels: false,
    tangents: calc.getTangents("f", { at: 2 }),
    tangentDot: true,
  });
  return renderSvgString(scene, { idPrefix, openMarkerFill: colors.background });
}
