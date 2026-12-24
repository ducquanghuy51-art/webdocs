import { createCircleFromPoints, createLine, createPoint, createTriangle, createTriangleCenter } from "fastgeo";
import { createSceneBuilder, shapeLayer } from "fastgeo/ir";

export default function () {
  const A = createPoint("A", 0, 0);
  const B = createPoint("B", 6, 0);
  const C = createPoint("C", 2.2, 4.2);
  const tri = createTriangle("ABC", A, B, C);
  const O = createTriangleCenter("O", tri, "circumcenter");
  const G = createTriangleCenter("G", tri, "centroid");
  const H = createTriangleCenter("H", tri, "orthocenter");
  const circum = createCircleFromPoints("cABC", A, B, C);
  const euler = createLine("Euler", O, H);

  const step1 = shapeLayer([A, B, C, tri], "sgk-vietnam");
  const step2 = shapeLayer([O, circum], "sgk-vietnam");
  const step3 = shapeLayer([G, H, euler], "sgk-vietnam");

  const scene = createSceneBuilder({ width: 520, height: 320, theme: "sgk-vietnam", grid: false, showAxes: false })
    .setViewport({ x: [-1.5, 7.5], y: [-2.0, 5.5] })
    .addLayer({ ...step1, id: "tri-abc", label: "Tam giác ABC" })
    .addLayer({ ...step2, id: "circumcircle", label: "Đường tròn ngoại tiếp (O)" })
    .addLayer({ ...step3, id: "euler-line", label: "Đường thẳng Euler O-G-H" })
    .build();

  return {
    scene,
    steps: ["Tam giác ABC", "Đường tròn ngoại tiếp (O)", "Đường thẳng Euler O-G-H"],
  };
}
