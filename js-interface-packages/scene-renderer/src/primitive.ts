import type { ScenePrimitive } from 'fastcalc/types';
import type { SceneIR } from './types';
import { projectScenePoint } from './viewport';

type Raw = Record<string, unknown>;
type Style = { color?: string; width?: number; dash?: readonly number[]; opacity?: number };

const asStyle = (value: unknown): Style | undefined =>
  value && typeof value === 'object' && !Array.isArray(value) ? (value as Style) : undefined;

/** Số pixel ứng với một đơn vị toạ độ thế giới (lấy trục nhỏ hơn). */
function worldUnitPx(scene: SceneIR): number {
  const origin = projectScenePoint(scene, [0, 0]);
  const unitX = projectScenePoint(scene, [1, 0]);
  const unitY = projectScenePoint(scene, [0, 1]);
  return Math.min(Math.abs(unitX[0] - origin[0]), Math.abs(unitY[1] - origin[1]));
}

/**
 * Đưa primitive của 12 gói js-compute về một dạng vẽ duy nhất. Các gói khai cùng một ý bằng tên
 * khác nhau (`type`/`kind`, `coordSpace`/`coordinateSpace`, `stroke` là chuỗi hoặc object,
 * `style`, `cx`/`cy`/`r`, bán kính theo pixel hoặc theo đơn vị thế giới).
 */
export function normalizePrimitive(raw: object, scene: SceneIR): ScenePrimitive {
  const source = raw as Raw;
  const style = asStyle(source.style) as Raw | undefined;
  const prim: Raw = { ...style, ...source };
  prim.kind = source.kind ?? source.type;
  prim.coordinateSpace = source.coordinateSpace ?? source.coordSpace;
  // fastappliedchemistry dựng mọi primitive sẵn theo toạ độ pixel (driver SVG của gói không chiếu).
  if (scene.packageId === 'fastappliedchemistry') prim.coordinateSpace = 'screen';

  const stroke = asStyle(prim.stroke);
  const fill = asStyle(prim.fill);
  // Gói khai stroke/fill dạng object: thiếu nghĩa là không vẽ viền / không tô.
  const usesObjectPaint = Boolean(stroke || fill);
  if (usesObjectPaint && prim.kind !== 'text') {
    prim.stroke = stroke?.color ?? (typeof prim.stroke === 'string' ? prim.stroke : 'none');
    prim.fill = fill?.color ?? (typeof prim.fill === 'string' ? prim.fill : 'none');
    prim.dash ??= stroke?.dash;
    prim.strokeWidth ??= stroke?.width;
    prim.opacity ??= stroke?.opacity ?? fill?.opacity;
  }

  prim.dash ??= typeof prim.strokeDasharray === 'string' ? prim.strokeDasharray.split(/[\s,]+/).map(Number) : undefined;
  // Với rect, `width` là kích thước hình; với các hình còn lại là độ dày nét.
  if (prim.kind !== 'rect') prim.width ??= prim.strokeWidth;
  prim.headSize ??= prim.headSizePx;

  if (prim.kind === 'line' && (prim.arrowEnd || prim.arrowStart)) {
    if (!prim.arrowEnd) [prim.from, prim.to] = [prim.to, prim.from];
    prim.kind = 'arrow';
  }
  if (prim.kind === 'rect' && prim.coordinateSpace === 'screen') prim.isPixelSpace = true;

  if (prim.kind === 'circle') {
    prim.center ??= [prim.cx, prim.cy];
    if (prim.radiusPx === undefined && typeof prim.radius === 'number') {
      const inPixels =
        scene.packageId === 'fastorganicchemistry' || prim.coordinateSpace === 'screen' || prim.radiusInPixels === true;
      prim.radiusPx = inPixels ? prim.radius : prim.radius * worldUnitPx(scene);
    }
  }

  if (prim.kind === 'text') {
    prim.fill = (typeof prim.fill === 'string' ? prim.fill : undefined) ?? prim.color;
    prim.align ??= prim.anchor ?? prim.textAnchor ??
      // Hai gói này canh trái khi không khai, giống driver SVG của chúng.
      (scene.packageId === 'fastthermodynamics' || scene.packageId === 'fastappliedchemistry' ? 'start' : undefined);
  }

  return prim as unknown as ScenePrimitive;
}
