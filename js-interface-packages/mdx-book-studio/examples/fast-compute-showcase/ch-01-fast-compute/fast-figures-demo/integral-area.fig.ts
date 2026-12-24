import { computeIntegral, computeValueTable, createFunction } from "fastcalc";
import { createSceneBuilder } from "fastcalc/ir";

export default function () {
  const fn = createFunction("x^2");
  const integral = computeIntegral(fn, { range: [0, 2] });
  const curve = computeValueTable(fn, { range: [-0.5, 2.5], steps: 48 });
  const area = computeValueTable(fn, { range: [0, 2], steps: 24 });

  const curvePts = curve.rows
    .filter((r) => typeof r.y === "number" && Number.isFinite(r.y))
    .map((r) => [r.x, r.y] as [number, number]);
  const areaPts: [number, number][] = [
    [0, 0],
    ...area.rows
      .filter((r) => typeof r.y === "number" && Number.isFinite(r.y))
      .map((r) => [r.x, r.y] as [number, number]),
    [2, 0],
  ];

  const scene = createSceneBuilder({ width: 520, height: 320, theme: "sgk-vietnam", grid: true, showAxes: true })
    .setViewport({ x: [-0.6, 2.6], y: [-0.5, 5.2] })
    .addPolyline({ id: "curve-x2", points: curvePts, width: 2.2 })
    .addLayer({
      kind: "layer",
      id: "integral-area",
      label: "Miền tích phân [0, 2]",
      primitives: [
        { kind: "polyline", id: "area-poly", points: areaPts, closed: true, fill: "rgba(37, 99, 235, 0.22)", stroke: "#2563eb", width: 1.5 },
        { kind: "text", id: "integral-lbl", at: [1.15, 0.75], text: `S ≈ ${integral.value.toFixed(2)}`, latex: "\\int_0^2 x^2\\,dx = \\frac{8}{3}" },
      ],
    })
    .build();

  return {
    scene,
    steps: ["Hệ trục tọa độ", "Đồ thị y = x²", "Miền tích phân [0, 2]"],
  };
}
