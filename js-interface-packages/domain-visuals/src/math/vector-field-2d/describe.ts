import { formatNumberVi, toPlainMath } from '../shared/math-text.js';
import { domainOf, sampleField } from './sample.js';
import type { VectorField2DData } from './types.js';

export function describeVectorField2D(data: VectorField2DData): string {
  const { xMin, xMax, yMin, yMax } = domainOf(data);
  const magnitudes = sampleField(data).samples.map((sample) => sample.magnitude);
  const name = Array.isArray(data.field) ? `F(x, y) = (${data.field.map(toPlainMath).join('; ')})` : 'F(x, y)';
  const n = (value: number) => formatNumberVi(value, 3);
  return `Trường vectơ ${name} trên miền x từ ${n(xMin)} đến ${n(xMax)}, y từ ${n(yMin)} đến ${n(yMax)}. Độ dài mũi tên tỉ lệ độ lớn, từ ${n(Math.min(...magnitudes))} đến ${n(Math.max(...magnitudes))}.`;
}
