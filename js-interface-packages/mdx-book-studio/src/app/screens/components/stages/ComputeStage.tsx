import { resolveBookTheme } from "../../../../lib/book/themes/book-theme";
import { FastSceneView } from "../../../../lib/compute/views/fast-scene-view";
import { FastTableView } from "../../../../lib/compute/views/fast-table-view";
import type { SlotStageProps } from "./types";

export function ComputeStage({ studio, wbItem }: SlotStageProps) {
  const { resolvedCanonicalTheme } = studio;
  return (
    <div style={{ padding: 12, maxWidth: 720, margin: "0 auto" }}>
      {wbItem.id === "FastSceneView" ? (
        <FastSceneView
          bookTheme={resolvedCanonicalTheme}
          fastScene={{
            type: "fastScene",
            id: "demo-fast-scene",
            engine: "fastcalc",
            width: 480,
            height: 220,
            scene: {
              kind: "scene-ir",
              schemaVersion: 1,
              packageId: "fastcalc",
              width: 480,
              height: 220,
              themeId: "sgk-vietnam",
              viewport: { x: [-3, 3], y: [-3, 3], padding: [20, 20, 20, 20] },
              layers: [
                {
                  kind: "layer",
                  id: "curve",
                  visible: true,
                  primitives: [
                    { kind: "polyline", id: "f", points: Array.from({ length: 41 }, (_, i) => { const x = -2.2 + i * 0.11; return [x, (x * x * x - 3 * x) / 2]; }), stroke: resolveBookTheme(resolvedCanonicalTheme).accent, width: 3 },
                  ],
                },
              ],
              title: null,
              metadata: {},
            },
            alt: "Minh họa SceneIR trong sách",
            steps: ["Vẽ đường cong hàm số f(x) từ fastcalc"],
          } as any}
        />
      ) : (
        <FastTableView
          bookTheme={resolvedCanonicalTheme}
          data={{
            headers: ["Chỉ số", "Trung bình", "Độ lệch chuẩn", "Ghi chú"],
            alignments: ["left", "right", "right", "left"],
            rows: [
              ["X (Điểm Toán)", "7.45", "1.12", "Phân phối gần chuẩn"],
              ["Y (Điểm Lý)", "7.10", "1.35", "Độ phân tán cao hơn"],
              ["Z (Điểm Hóa)", "7.62", "0.98", "Tập trung quanh trung vị"],
            ],
            caption: "Bảng thống kê mẫu từ faststats → FastTableView",
          }}
        />
      )}
    </div>
  );
}
