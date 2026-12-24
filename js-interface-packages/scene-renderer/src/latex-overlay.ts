import type { Point2D, SceneIR, SceneViewportMetrics, UnifiedLatexOverlayItem } from './types';
import { normalizeViewportPadding, projectScenePoint } from './viewport';

/**
 * Trích xuất các nhãn KaTeX từ SceneIR đã cắt bước và quy đổi tọa độ pixel / phần trăm
 * khớp với `viewBox` đã chuẩn hóa.
 */
export function extractLatexOverlays(
  scopedScene: SceneIR,
  metrics: SceneViewportMetrics,
): UnifiedLatexOverlayItem[] {
  const basePad = normalizeViewportPadding(scopedScene.viewport.padding).max;
  const extraPad = Math.max(0, metrics.padding - basePad);
  const totalWidth = metrics.width + extraPad * 2;
  const totalHeight = metrics.height + extraPad * 2;

  const items: UnifiedLatexOverlayItem[] = [];
  let idx = 0;

  for (const layer of scopedScene.layers) {
    for (const prim of layer.primitives) {
      if (prim.kind === 'text' && prim.latex !== undefined) {
        const rawPrim = prim as unknown as {
          at?: Point2D | { x: number; y: number };
          position?: Point2D | { x: number; y: number };
          point?: Point2D | { x: number; y: number };
        };
        const at = rawPrim.at ?? rawPrim.position ?? rawPrim.point;
        if (!at) continue;
        const basePx = projectScenePoint(scopedScene, at);
        const xPx = basePx[0] + (prim.dx ?? 0) + extraPad;
        const yPx = basePx[1] + (prim.dy ?? 0) + extraPad;
        items.push({
          id: prim.id ?? `latex-${idx}`,
          layerId: layer.id,
          latex: prim.latex,
          xPx,
          yPx,
          xPercent: (xPx / Math.max(1, totalWidth)) * 100,
          yPercent: (yPx / Math.max(1, totalHeight)) * 100,
        });
        idx += 1;
      }
    }
  }

  return items;
}
