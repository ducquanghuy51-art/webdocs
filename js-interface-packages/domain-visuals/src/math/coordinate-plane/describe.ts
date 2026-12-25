import { formatNumberVi, toPlainMath } from '../shared/math-text.js';
import { holesOf } from './model.js';
import type { CoordinatePlaneData } from './types.js';

export function describeCoordinatePlane(data: CoordinatePlaneData): string {
  const { xMin, xMax, yMin, yMax, curves, points = [] } = data;
  const range = (low: number, high: number) => `từ ${formatNumberVi(low)} đến ${formatNumberVi(high)}`;
  const sentences = [`Mặt phẳng tọa độ Oxy, x ${range(xMin, xMax)}, y ${range(yMin, yMax)}.`];
  if (curves.length > 0) {
    const names = curves.map((curve, index) => toPlainMath(curve.label ?? curve.expression ?? `đường ${index + 1}`));
    sentences.push(`Đồ thị ${names.join(' và ')}.`);
    curves.forEach((curve, index) => {
      const holes = holesOf(curve, data);
      if (holes.length > 0) sentences.push(`Đồ thị ${names[index]} không xác định tại x = ${holes.map(({ x }) => formatNumberVi(x, 3)).join('; x = ')}.`);
    });
  }
  if (points.length > 0) {
    const list = points.map(({ x, y, label }) => {
      const at = `(${formatNumberVi(x, 3)}; ${formatNumberVi(y, 3)})`;
      return label ? `${toPlainMath(label).replace(/\s*\([^()]*;[^()]*\)\s*$/, '')}${at}` : at;
    });
    sentences.push(`Các điểm ${list.join(', ')}.`);
  }
  return sentences.join(' ');
}
