// Hình lập phương ABCD.EFGH cạnh 2 kèm mặt cắt chéo ACGE, vẽ bằng fastgeo.
// `renderCube(góc quay, góc nâng)` trả về chuỗi SVG; cạnh khuất tự động nét đứt.
import { createFigure, createWorkspace } from "fastgeo";

export const CUBE_SIDE = 2;
export const CUBE_POINTS: Record<string, [number, number, number]> = {
  A: [0, 0, 0],
  B: [CUBE_SIDE, 0, 0],
  C: [CUBE_SIDE, CUBE_SIDE, 0],
  D: [0, CUBE_SIDE, 0],
  E: [0, 0, CUBE_SIDE],
  F: [CUBE_SIDE, 0, CUBE_SIDE],
  G: [CUBE_SIDE, CUBE_SIDE, CUBE_SIDE],
  H: [0, CUBE_SIDE, CUBE_SIDE],
};
export const CUBE_FACES = [
  ["A", "B", "C", "D"],
  ["E", "F", "G", "H"],
  ["A", "B", "F", "E"],
  ["B", "C", "G", "F"],
  ["C", "D", "H", "G"],
  ["D", "A", "E", "H"],
];

export function renderCube(azimuth: number, elevation: number): string {
  const figure = createFigure(createWorkspace(), { projection: "ortho", view: [azimuth, elevation], layers: true });
  figure.build((f, w) => {
    for (const [id, pos] of Object.entries(CUBE_POINTS)) w.point({ id, pos });
    f.viewport(Object.keys(CUBE_POINTS), { padding: 0.6 });
    f.drawSolid({ faces: CUBE_FACES });
    f.drawPolygon(["A", "C", "G", "E"], { role: "accent", fill: "#2563EB", fillOpacity: 0.25 });
    f.drawPoint(Object.keys(CUBE_POINTS), { label: true });
  });
  return figure.render() as string;
}
