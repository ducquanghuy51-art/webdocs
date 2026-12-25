import { createGraph } from "fastgraph";
import { buildScene } from "fastgraph/ir";

export default function () {
  const graph = createGraph("G1", {
    directed: false,
    weighted: true,
    vertices: ["A", "B", "C", "D", "E"],
    edges: [
      { from: "A", to: "B", weight: 4 },
      { from: "A", to: "C", weight: 2 },
      { from: "C", to: "B", weight: 1 },
      { from: "B", to: "D", weight: 5 },
      { from: "C", to: "D", weight: 8 },
      { from: "D", to: "E", weight: 2 },
    ],
  });

  return buildScene(graph, { width: 520, height: 320, theme: "sgk-vietnam" });
}
