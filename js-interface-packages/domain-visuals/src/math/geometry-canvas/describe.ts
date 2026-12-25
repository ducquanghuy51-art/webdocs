import { formatNumberVi, toPlainMath } from '../shared/math-text.js';
import { angleDegrees, isRightAngle, pointsById } from './model.js';
import type { GeometryCanvasData } from './types.js';

export function describeGeometryCanvas({ points, segments = [], circles = [], polygons = [], angles = [] }: GeometryCanvasData): string {
  const byId = pointsById(points);
  const nameOf = (...ids: readonly string[]) => ids.map((id) => toPlainMath(byId.get(id)!.label ?? id)).join('');
  const parts = [
    points.length > 0 && `các điểm ${points.map(({ id }) => nameOf(id)).join(', ')}`,
    polygons.length > 0 && `đa giác ${polygons.map((polygon) => nameOf(...polygon.points)).join(', ')}`,
    segments.length > 0 &&
      `các đoạn ${segments.map(({ from, to, label }) => `${nameOf(from, to)}${label ? ` (${toPlainMath(label)})` : ''}`).join(', ')}`,
    circles.length > 0 &&
      `đường tròn ${circles.map(({ cx, cy, r }) => `tâm (${formatNumberVi(cx, 2)}; ${formatNumberVi(cy, 2)}) bán kính ${formatNumberVi(r, 2)}`).join(', ')}`,
    ...angles.map((angle) => {
      const degrees = angleDegrees(angle, byId);
      return `góc ${nameOf(angle.from, angle.at, angle.to)} ${isRightAngle(degrees) ? 'vuông' : `bằng ${formatNumberVi(degrees, 1)}°`}`;
    }),
  ].filter(Boolean);
  return `Hình học phẳng gồm ${parts.join('; ')}.`;
}
