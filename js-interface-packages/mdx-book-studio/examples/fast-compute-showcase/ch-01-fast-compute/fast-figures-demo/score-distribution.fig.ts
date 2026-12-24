import { createCategorical } from "faststats";
import { axesLayer, buildScene, chartLayer, fitViewport } from "faststats/ir";

export default function () {
  const cat = createCategorical([
    { label: "Nhóm 1", count: 5 },
    { label: "Nhóm 2", count: 9 },
    { label: "Nhóm 3", count: 7 },
    { label: "Nhóm 4", count: 11 },
  ]);
  const vp = fitViewport({ x: [0, 4], y: [0, 13] }, { width: 520, height: 300 });
  return buildScene([axesLayer(vp, "sgk-vietnam"), chartLayer(cat, "bar", vp, "sgk-vietnam")], {
    width: 520,
    height: 300,
    theme: "sgk-vietnam",
    bounds: vp.bounds,
  });
}
