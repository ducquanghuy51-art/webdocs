// Đường thẳng y = x + 1: số hạng thứ n của cấp số cộng u1 = 2, d = 1 là tung độ tại x = n.
// Hai trục của fastcalc.js dùng chung đơn vị, nên chọn khoảng x và y gần bằng nhau.
// Tên trục tung để trống: bản 1.0.0 đặt nó sát mép trên nên bị khung cắt nửa chữ.
import { FastCalc } from "fastcalc.js";
import type { FigureContext } from "mdx-books/core";
import { renderSvgString } from "fastcalc.js/svg";

export default function figure({ fastcalcTheme, idPrefix }: FigureContext) {
  const calc = new FastCalc({ locale: "en" });
  calc.newFunction({ name: "f", expression: "x + 1" });
  const scene = calc.plot("f", {
    range: [-1, 8],
    theme: fastcalcTheme,
    viewport: { xMin: -1, xMax: 8, yMin: -1, yMax: 9, xLabel: "n", yLabel: "" },
    yClip: 100,
  });
  return renderSvgString(scene, { idPrefix });
}
