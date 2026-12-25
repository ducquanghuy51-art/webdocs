import type { Point2D, SceneIR, SceneViewportConfig, SceneViewportMetrics } from './types.js';

export interface NormalizedPadding {
  top: number;
  right: number;
  bottom: number;
  left: number;
  max: number;
}

/**
 * Đọc padding [trên, phải, dưới, trái] của SceneIR.
 */
export function normalizeViewportPadding(padding: SceneIR['viewport']['padding']): NormalizedPadding {
  const [top, right, bottom, left] = padding;
  return { top, right, bottom, left, max: Math.max(top, right, bottom, left) };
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
