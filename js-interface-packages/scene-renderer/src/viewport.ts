import type { Point2D, SceneIR, SceneViewportConfig, SceneViewportMetrics } from './types';

export interface NormalizedPadding {
  top: number;
  right: number;
  bottom: number;
  left: number;
  max: number;
}

/**
 * Chuẩn hóa padding của SceneIR (hỗ trợ cả number, tuple [t, r, b, l], lẫn { top, right, bottom, left }).
 */
export function normalizeViewportPadding(padding: unknown): NormalizedPadding {
  if (typeof padding === 'number' && Number.isFinite(padding)) {
    const p = Math.max(0, padding);
    return { top: p, right: p, bottom: p, left: p, max: p };
  }
  if (Array.isArray(padding)) {
    const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, v) : 0);
    const top = num(padding[0]);
    const right = num(padding[1]);
    const bottom = num(padding[2]);
    const left = num(padding[3]);
    return { top, right, bottom, left, max: Math.max(top, right, bottom, left) };
  }
  if (padding && typeof padding === 'object') {
    const obj = padding as Record<string, unknown>;
    const top = typeof obj.top === 'number' && Number.isFinite(obj.top) ? Math.max(0, obj.top) : 0;
    const right = typeof obj.right === 'number' && Number.isFinite(obj.right) ? Math.max(0, obj.right) : 0;
    const bottom = typeof obj.bottom === 'number' && Number.isFinite(obj.bottom) ? Math.max(0, obj.bottom) : 0;
    const left = typeof obj.left === 'number' && Number.isFinite(obj.left) ? Math.max(0, obj.left) : 0;
    return { top, right, bottom, left, max: Math.max(top, right, bottom, left) };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, max: 0 };
}

/**
 * Chuẩn hóa thông số viewport, giữ tỷ lệ hình học và thêm lề an toàn cho nhãn biên.
 */
export function resolveSceneViewportMetrics(
  scene: SceneIR,
  config?: SceneViewportConfig,
): SceneViewportMetrics {
  const baseWidth = Math.max(1, config?.width ?? scene.width);
  const baseHeight = Math.max(1, config?.height ?? scene.height);
  const basePad = normalizeViewportPadding(scene.viewport.padding).max;
  const requestedPad = Math.max(0, config?.padding ?? basePad);
  const extraPad = Math.max(0, requestedPad - basePad);

  const viewBox =
    extraPad > 0
      ? `${-extraPad} ${-extraPad} ${baseWidth + extraPad * 2} ${baseHeight + extraPad * 2}`
      : `0 0 ${baseWidth} ${baseHeight}`;

  return {
    width: baseWidth,
    height: baseHeight,
    padding: requestedPad,
    viewBox,
    aspectRatio: baseWidth / baseHeight,
  };
}

/**
 * Chiếu điểm tọa độ toán học sang tọa độ pixel trên SceneIR viewport.
 */
export function projectScenePoint(
  scene: SceneIR,
  point: Point2D | { x: number; y: number } | undefined | null,
): Point2D {
  if (!point) return [0, 0];
  const vp = scene.viewport;
  const pad = normalizeViewportPadding(vp.padding);
  const [xMin, xMax] = vp.x;
  const [yMin, yMax] = vp.y;
  const x = Array.isArray(point) ? point[0] : (point as { x: number; y: number }).x;
  const y = Array.isArray(point) ? point[1] : (point as { x: number; y: number }).y;
  const dx = xMax - xMin;
  const dy = yMax - yMin;
  const innerW = Math.max(1, scene.width - pad.left - pad.right);
  const innerH = Math.max(1, scene.height - pad.top - pad.bottom);
  const px = pad.left + (dx !== 0 ? ((x - xMin) / dx) * innerW : innerW / 2);
  const py = pad.top + (dy !== 0 ? ((yMax - y) / dy) * innerH : innerH / 2);
  return [Number(px.toFixed(3)), Number(py.toFixed(3))];
}

/**
 * Tính hệ số scale đồng nhất (1:1) để đặt SceneIR vào khung đích mà không méo hình.
 */
export function computeAspectLockedScale(
  sourceWidth: number,
  sourceHeight: number,
  targetWidth: number,
  targetHeight: number,
): number {
  if (sourceWidth <= 0 || sourceHeight <= 0 || targetWidth <= 0 || targetHeight <= 0) {
    return 1;
  }
  return Math.min(targetWidth / sourceWidth, targetHeight / sourceHeight);
}
