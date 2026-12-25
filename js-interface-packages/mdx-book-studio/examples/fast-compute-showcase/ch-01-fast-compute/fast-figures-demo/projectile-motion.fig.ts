import { solveProjectileMotion } from "fastmechanicdynamics";
import { buildProjectileScene } from "fastmechanicdynamics/ir";

export default function () {
  const result = solveProjectileMotion({ v0: 20, angleDeg: 45, gravity: 10 });
  const scene = buildProjectileScene(result, { width: 520, height: 320, theme: "sgk-vietnam" });
  return {
    scene,
    steps: ["Hệ trục & mặt đất", "Quỹ đạo parabol", "Tầm xa & độ cao cực đại"],
  };
}
