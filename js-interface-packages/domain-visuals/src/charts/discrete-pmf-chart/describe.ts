import { formatVi, joinVi } from '../shared/vi-number.js';
import { hasNumericValues, moments } from './moments.js';
import type { DiscretePMFChartData, PmfPoint } from './types.js';

export const valueText = (k: PmfPoint['k']) => (typeof k === 'number' ? formatVi(k) : k);

/**
 * Xác suất viết ba chữ số thập phân, dưới 0,01 thì bốn; làm tròn một lần, nửa thì làm tròn lên.
 * Số rất nhỏ không bị viết thành 0.
 */
export function probabilityText(p: number): string {
  if (p > 0 && p < 0.00005) return '<0,0001';
  const scale = p < 0.01 ? 1e4 : 1e3;
  // Cộng thêm một lượng nhỏ vì 0,0225 × 1000 ra 22,499999999999996.
  return formatVi(Math.round(p * scale + 1e-7) / scale);
}

export function describeDiscretePMFChart(data: DiscretePMFChartData): string {
  const { points } = data;
  const highest = Math.max(...points.map((point) => point.probability));
  const modes = points.filter((point) => Math.abs(point.probability - highest) < 1e-9).map((point) => valueText(point.k));
  const modeText =
    modes.length === 1
      ? `Giá trị có xác suất lớn nhất là ${modes[0]}.`
      : modes.length === points.length
        ? 'Mọi giá trị có xác suất bằng nhau.'
        : `Các giá trị có xác suất lớn nhất là ${joinVi(modes)} (bằng nhau).`;
  const numbers = hasNumericValues(points) && (data.tailProbability ?? 0) === 0 ? moments(data) : undefined;
  return [
    `Hàm khối xác suất với ${points.length} giá trị: ${points.map((p) => `P(X = ${valueText(p.k)}) = ${probabilityText(p.probability)}`).join('; ')}.`,
    modeText,
    numbers ? `Kỳ vọng ${formatVi(Number(numbers.mean.toFixed(3)))}, phương sai ${formatVi(Number(numbers.variance.toFixed(3)))}.` : '',
  ]
    .filter(Boolean)
    .join(' ');
}
