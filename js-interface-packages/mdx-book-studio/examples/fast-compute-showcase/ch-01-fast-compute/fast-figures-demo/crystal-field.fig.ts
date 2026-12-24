import { analyzeComplexCFT, createCoordinationComplex } from "fastappliedchemistry";
import { buildCrystalFieldScene } from "fastappliedchemistry/ir";

export default function () {
  const complex = createCoordinationComplex("fe_cn6_showcase", {
    formula: "[Fe(CN)6]4-",
    centralMetal: "Fe",
    oxidationState: 2,
    dElectrons: 6,
    ligand: "CN-",
    ligandFieldStrength: "strong",
    coordinationNumber: 6,
    deltaSplittingCm1: 33000,
    pairingEnergyCm1: 17600,
  });
  const scene = buildCrystalFieldScene(analyzeComplexCFT(complex), { theme: "sgk-vietnam" });
  return {
    scene,
    steps: ["Mức năng lượng d tự do", "Tách mức t2g / eg", "Phân bố 6 electron spin thấp"],
  };
}
