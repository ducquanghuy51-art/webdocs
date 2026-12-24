import { buildBohrAtomScene } from "fastgeneralchemistry/ir";

export default function () {
  const scene = buildBohrAtomScene(12, { theme: "sgk-vietnam" });
  return {
    scene,
    steps: ["Lớp vỏ electron", "Hạt nhân Mg (Z = 12)", "Các electron lớp ngoài cùng", "Chú thích cấu hình"],
  };
}
