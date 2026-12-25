import type { ScenePrimitive } from 'fastcalc/types';
import { normalizePrimitive } from './primitive.js';
import type { Point2D, SceneIR, SceneViewportMetrics, UnifiedLatexOverlayItem } from './types.js';
import { normalizeViewportPadding, projectScenePoint } from './viewport.js';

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
    if (!layer.visible) continue;
    for (const raw of layer.primitives) {
      const prim = normalizePrimitive(raw, scopedScene);
      if (prim.kind === 'text' && prim.latex !== undefined) {
        const rawPrim = prim as unknown as {
          at?: Point2D | { x: number; y: number };
          position?: Point2D | { x: number; y: number };
          point?: Point2D | { x: number; y: number };
        };
        const at = rawPrim.at ?? rawPrim.position ?? rawPrim.point;
        if (!at) continue;
        const screen = (prim as unknown as { coordinateSpace?: string }).coordinateSpace === 'screen';
        const basePx = screen
          ? Array.isArray(at)
            ? at
            : [(at as { x: number }).x, (at as { y: number }).y]
          : projectScenePoint(scopedScene, at);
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
          align: prim.align ?? 'start',
        });
        idx += 1;
      }
    }
  }

  return items;
}
