import type { ScenePrimitive } from 'fastcalc/types';
import { normalizePrimitive } from './primitive.js';
import type { HitTestResult, Point2D, SceneIR } from './types.js';
import { projectScenePoint } from './viewport.js';

type AnyPoint = Point2D | { x: number; y: number } | undefined | null;

function distPointToSegment(p: Point2D, a: Point2D, b: Point2D): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const lenSq = dx * dx + dy * dy;
  if (lenSq <= 1e-12) {
    return Math.hypot(p[0] - a[0], p[1] - a[1]);
  }
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / lenSq));
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}

function distToPolyline(p: Point2D, pts: readonly Point2D[], closed = false): number {
  if (pts.length === 0) return Infinity;
  if (pts.length === 1) return Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]);
  let minD = Infinity;
  for (let i = 0; i < pts.length - 1; i += 1) {
    minD = Math.min(minD, distPointToSegment(p, pts[i], pts[i + 1]));
  }
  if (closed && pts.length >= 3) {
    minD = Math.min(minD, distPointToSegment(p, pts[pts.length - 1], pts[0]));
  }
  return minD;
}

function primitiveDistancePx(scene: SceneIR, prim: ScenePrimitive, pixelPoint: Point2D): number {
  const raw = prim as unknown as Record<string, unknown>;
  const kind = String(raw.kind ?? '');
  const toPx = (point: AnyPoint): Point2D =>
    raw.coordinateSpace === 'screen' && point
      ? Array.isArray(point)
        ? [point[0], point[1]]
        : [(point as { x: number }).x, (point as { y: number }).y]
      : projectScenePoint(scene, point);

  if (kind === 'line' || kind === 'arrow') {
    const p1 = toPx(raw.from as AnyPoint);
    const p2 = toPx(raw.to as AnyPoint);
    return distPointToSegment(pixelPoint, p1, p2);
  }

  if (kind === 'polyline' || kind === 'polygon') {
    const rawPts = Array.isArray(raw.points) ? (raw.points as AnyPoint[]) : [];
    const pts = rawPts.map(toPx);
    const closed = kind === 'polygon' || Boolean(raw.closed);
    return distToPolyline(pixelPoint, pts, closed);
  }

  if (kind === 'circle' || kind === 'arc') {
    const center = toPx(raw.center as AnyPoint);
    const radius =
      (typeof raw.radiusPx === 'number' ? raw.radiusPx : undefined) ??
      (typeof raw.radius === 'number' ? raw.radius : undefined) ??
      (typeof raw.r === 'number' ? raw.r : undefined) ??
      4;
    return Math.abs(Math.hypot(pixelPoint[0] - center[0], pixelPoint[1] - center[1]) - radius);
  }

  if (kind === 'rect') {
    const x = typeof raw.x === 'number' ? raw.x : 0;
    const y = typeof raw.y === 'number' ? raw.y : 0;
    const w = typeof raw.width === 'number' ? raw.width : 0;
    const h = typeof raw.height === 'number' ? raw.height : 0;
    const minX = raw.isPixelSpace
      ? x
      : Math.min(projectScenePoint(scene, [x, y + h])[0], projectScenePoint(scene, [x + w, y])[0]);
    const maxX = raw.isPixelSpace
      ? x + w
      : Math.max(projectScenePoint(scene, [x, y + h])[0], projectScenePoint(scene, [x + w, y])[0]);
    const minY = raw.isPixelSpace
      ? y
      : Math.min(projectScenePoint(scene, [x, y + h])[1], projectScenePoint(scene, [x + w, y])[1]);
    const maxY = raw.isPixelSpace
      ? y + h
      : Math.max(projectScenePoint(scene, [x, y + h])[1], projectScenePoint(scene, [x + w, y])[1]);
    const clampedX = Math.max(minX, Math.min(maxX, pixelPoint[0]));
    const clampedY = Math.max(minY, Math.min(maxY, pixelPoint[1]));
    return Math.hypot(pixelPoint[0] - clampedX, pixelPoint[1] - clampedY);
  }

  if (kind === 'text' || kind === 'symbol') {
    const at = (raw.at ?? raw.position ?? raw.point) as AnyPoint;
    if (!at) return Infinity;
    const pos = toPx(at);
    return Math.hypot(pixelPoint[0] - pos[0], pixelPoint[1] - pos[1]);
  }

  return Infinity;
}

/**
 * Kiểm tra va chạm tọa độ con trỏ độc lập với fastcalc/ir, hỗ trợ đầy đủ cả
 * padding dạng object ({ top, right, bottom, left }) và các primitive Vật lý.
 */
export function hitTestUnifiedScene(
  scene: SceneIR,
  pixelPoint: Point2D,
  tolerancePx = 12,
): HitTestResult {
  let bestDistance = Infinity;
  let bestHit: HitTestResult = { hit: false, distance: Infinity };

  for (const layer of scene.layers) {
    if (!layer.visible) continue;
    for (const item of layer.primitives) {
      const prim = normalizePrimitive(item, scene);
      const dist = primitiveDistancePx(scene, prim, pixelPoint);
      if (dist <= tolerancePx && dist < bestDistance) {
        bestDistance = dist;
        bestHit = {
          hit: true,
          layerId: layer.id,
          targetId: prim.id,
          primitiveKind: prim.kind,
          distance: Number(dist.toFixed(3)),
        };
      }
    }
  }

  return bestHit;
}
