import { formatVi } from '../shared/vi-number.js';
import type { LineChartData, LineChartSeries } from './types.js';

function describeSeries({ label, points }: LineChartSeries): string {
  const first = points[0];
  const last = points[points.length - 1];
  if (points.length === 1) return `${label} có một điểm (${formatVi(first.x)}; ${formatVi(first.y)})`;
  const highest = points.reduce((best, point) => (point.y > best.y ? point : best));
  const lowest = points.reduce((best, point) => (point.y < best.y ? point : best));
  const trend = last.y > first.y ? 'tăng' : last.y < first.y ? 'giảm' : 'trở lại mức cũ';
  const range =
    highest.y > lowest.y
      ? `, cao nhất ${formatVi(highest.y)} tại ${formatVi(highest.x)}, thấp nhất ${formatVi(lowest.y)} tại ${formatVi(lowest.x)}`
      : '';
  return `${label} ${trend} từ ${formatVi(first.y)} đến ${formatVi(last.y)}${range}`;
}

export function describeLineChart({ series, xLabel, yLabel }: LineChartData): string {
  const axes = [yLabel && `trục đứng ${yLabel}`, xLabel && `trục ngang ${xLabel}`].filter(Boolean).join(', ');
  return `Biểu đồ đường có ${series.length} chuỗi${axes ? `, ${axes}` : ''}. ${series.map(describeSeries).join('; ')}.`;
}
