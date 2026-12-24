import { buildBohrEnergyScene } from "fastnuclearquantum/ir";

export default function () {
  const scene = buildBohrEnergyScene({
    atomicNumberZ: 1,
    maxLevelN: 5,
    width: 520,
    height: 320,
    theme: "sgk-vietnam",
  });
  return {
    scene,
    steps: ["Trục năng lượng", "Các mức dừng Bohr n = 1..5", "Chuyển dời phát xạ quang phổ"],
  };
}
