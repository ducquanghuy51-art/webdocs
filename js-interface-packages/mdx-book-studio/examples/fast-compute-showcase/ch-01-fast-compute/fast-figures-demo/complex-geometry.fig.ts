import { createCoordinationComplex } from "fastinorganicchemistry";
import { buildComplexGeometryScene } from "fastinorganicchemistry/ir";

export default function () {
  const complex = createCoordinationComplex("cu_showcase", {
    formula: "[Cu(NH3)4(H2O)2]2+",
    centralMetal: "Cu",
    oxidationState: 2,
    ligands: [{ formula: "NH3", count: 4 }, { formula: "H2O", count: 2 }],
    geometry: "octahedral",
    color: "Xanh thẫm",
  });
  const scene = buildComplexGeometryScene(complex, { theme: "sgk-vietnam" });
  return {
    scene,
    steps: ["Khung bát diện", "Ion trung tâm Cu(II) & phối tử", "Chú thích hình học"],
  };
}
