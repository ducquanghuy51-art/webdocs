import { createCarnotCycle } from "fastthermodynamics";
import { buildPVDiagramScene } from "fastthermodynamics/ir";

export default function () {
  const cycle = createCarnotCycle("carnot_book", { Th: 600, Tc: 300, V1: 0.005, V2: 0.01 });
  const scene = buildPVDiagramScene(cycle, { width: 520, height: 320, theme: "sgk-vietnam" });
  return {
    scene,
    steps: ["Hệ trục p-V", "Các quá trình đẳng nhiệt & đoạn nhiệt", "Nhãn trạng thái & công"],
  };
}
