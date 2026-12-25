/** Lấy mẫu trường vectơ trên lưới; dùng chung cho hình và phép kiểm. */
import { compileMath } from '../shared/math-text.js';
import type { VectorField2DData } from './types.js';

export type FieldFunction = (x: number, y: number) => readonly [number, number];

/** `undefined` khi một biểu thức không đọc được hoặc có biến khác `x`, `y`. */
export function toField(field: VectorField2DData['field']): FieldFunction | undefined {
  if (typeof field === 'function') return field;
  const [fx, fy] = field.map((text) => {
    const expression = compileMath(text);
    return expression && expression.variables.every((name) => name === 'x' || name === 'y') ? expression : undefined;
  });
  if (!fx || !fy) return undefined;
  return (x, y) => [fx.evaluate({ x, y }), fy.evaluate({ x, y })];
}

export function domainOf({ xMin = -3, xMax = 3, yMin = -3, yMax = 3, density = 11 }: VectorField2DData) {
  return { xMin, xMax, yMin, yMax, density };
}

export interface FieldSample {
  readonly x: number;
  readonly y: number;
  readonly fx: number;
  readonly fy: number;
  readonly magnitude: number;
}

/** Ô lưới gần vuông: số hàng theo tỉ lệ hai cạnh của miền, trong khoảng 3 đến 30. */
export function sampleField(data: VectorField2DData): { readonly samples: readonly FieldSample[]; readonly nx: number; readonly ny: number } {
  const { xMin, xMax, yMin, yMax, density } = domainOf(data);
  const field = toField(data.field)!;
  const nx = density;
  const ny = Math.max(3, Math.min(30, Math.round((density * (yMax - yMin)) / (xMax - xMin))));
  const samples = Array.from({ length: nx * ny }, (_, index) => {
    const x = xMin + ((xMax - xMin) * (Math.floor(index / ny) + 0.5)) / nx;
    const y = yMin + ((yMax - yMin) * ((index % ny) + 0.5)) / ny;
    const [fx, fy] = field(x, y);
    return { x, y, fx, fy, magnitude: Math.hypot(fx, fy) };
  });
  return { samples, nx, ny };
}
