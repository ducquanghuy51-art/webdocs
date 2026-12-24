import { analyzeEmWave, createEmWave } from "fastelectromagnetics";
import { buildEmWaveScene } from "fastelectromagnetics/ir";

export default function () {
  const wave = analyzeEmWave(createEmWave("em_book", { frequency: 1e8, electricAmplitude: 50 }));
  const scene = buildEmWaveScene(wave, { width: 520, height: 320, theme: "sgk-vietnam" });
  return {
    scene,
    steps: ["Trục truyền sóng", "Thành phần điện trường E", "Thành phần từ trường B"],
  };
}
