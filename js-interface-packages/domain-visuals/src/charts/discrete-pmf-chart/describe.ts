import { formatVi } from '../shared/vi-number.js';
import { hasNumericValues, moments } from './moments.js';
import type { DiscretePMFChartData, PmfPoint } from './types.js';

export const valueText = (k: PmfPoint['k']) => (typeof k === 'number' ? formatVi(k) : k);

/** Xác suất viết tối đa ba chữ số thập phân; số rất nhỏ không bị viết thành 0. */
export function probabilityText(p: number): string {
  return p > 0 && p < 0.0005 ? '<0,001' : formatVi(Number(p.toFixed(3)));
}

export function describeDiscretePMFChart(data: DiscretePMFChartData): string {
  const { points } = data;
  const mode = points.reduce((best, point) => (point.probability > best.probability ? point : best));
  const numbers = hasNumericValues(points) && (data.tailProbability ?? 0) === 0 ? moments(data) : undefined;
  return [
    `Hàm khối xác suất với ${points.length} giá trị: ${points.map((p) => `P(X = ${valueText(p.k)}) = ${probabilityText(p.probability)}`).join('; ')}.`,
    `Giá trị có xác suất lớn nhất là ${valueText(mode.k)}.`,
    numbers ? `Kỳ vọng ${formatVi(Number(numbers.mean.toFixed(3)))}, phương sai ${formatVi(Number(numbers.variance.toFixed(3)))}.` : '',
  ]
    .filter(Boolean)
    .join(' ');
}
