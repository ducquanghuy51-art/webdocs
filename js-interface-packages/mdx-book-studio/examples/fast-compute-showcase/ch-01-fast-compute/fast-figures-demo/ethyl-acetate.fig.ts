import { createPresetMolecule } from "fastorganicchemistry";
import { buildMoleculeScene } from "fastorganicchemistry/ir";

export default function () {
  const mol = createPresetMolecule("ea_showcase", "ethyl-acetate");
  const scene = buildMoleculeScene(mol, { theme: "sgk-vietnam" });
  return {
    scene,
    steps: ["Mạch cacbon", "Nhóm chức este -COO-", "Nhãn công thức"],
  };
}
