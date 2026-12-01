// Hình cát tuyến của chương mẫu: y = x^2, điểm A tại x = 1, điểm B tại x = 1 + h.
// Bản cũ cho kéo h; bản tĩnh dùng h = 1,2, là giá trị mở đầu của bản cũ.
// Điểm, nhãn và nét đứt là các nút của mô hình hình vẽ fastcalc.js, do chính thư viện vẽ.
import { FastCalc } from "fastcalc.js";
import { renderSvgString } from "fastcalc.js/svg";
import type { FigureContext } from "mdx-books/core";

const H = 1.2;
const A = { x: 1, y: 1 };
const B = { x: 1 + H, y: (1 + H) ** 2 };
const SECANT_SLOPE = (B.y - A.y) / H;
const TANGENT_SLOPE = 2 * A.x;

export default function figure({ colors, fastcalcTheme, idPrefix }: FigureContext) {
  const calc = new FastCalc({ locale: "en" });
  calc.newFunction({ name: "f", expression: "x^2" });
  const scene = calc.plot("f", {
    range: [-4, 4.6],
    theme: fastcalcTheme,
    // Hai trục chung đơn vị, nên khoảng x rộng để hình không bị hẹp. xMax không trùng số
    // chia, để chữ x ở cuối trục không đè lên số.
    viewport: { xMin: -4, xMax: 4.6, yMin: -1.5, yMax: 9.5, yLabel: "" },
    yClip: 100,
    zeros: false,
    labels: false,
  });

  // Điểm trong mô hình của fastcalc.js là cặp [x, y].
  const onLine = (slope: number, x: number) => [x, A.y + slope * (x - A.x)] as const;
  const line = (slope: number, from: number, to: number) => ({
    from: onLine(slope, from),
    to: onLine(slope, to),
  });
  const text = (x: number, y: number, label: string) => ({
    kind: "text" as const,
    at: [x, y] as const,
    text: label,
    style: { fill: colors.text },
  });
  const point = (at: { x: number; y: number }) => ({
    kind: "marker" as const,
    at: [at.x, at.y] as const,
    marker: "closed" as const,
    style: { stroke: colors.accent, fill: colors.accent },
  });

  const added = [
    { kind: "line" as const, ...line(SECANT_SLOPE, 0.2, 3.2), style: { stroke: colors.accent2 } },
    {
      kind: "line" as const,
      ...line(TANGENT_SLOPE, 0, 4),
      style: { stroke: colors.muted, dash: [5, 4] },
    },
    point(A),
    point(B),
    text(A.x - 0.55, A.y + 0.35, "A"),
    text(B.x - 0.55, B.y + 0.25, "B"),
    text(3.35, 8, "cát tuyến"),
    text(3.3, 4.2, "tiếp tuyến"),
  ];

  // Thư viện tự chấm đỉnh parabol; hình gốc không có chấm đó nên bỏ các chấm tự thêm.
  const base = scene.layers.map((layer) => layer.filter((node) => node.kind !== "marker"));
  return renderSvgString({ ...scene, layers: [...base, added] }, { idPrefix });
}
