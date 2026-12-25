import { formatVi } from '../shared/vi-number.js';
import { scaleTop } from './limits.js';
import type { RadarChartData } from './types.js';

export function describeRadarChart(data: RadarChartData): string {
  const { axes, series } = data;
  const lines = series.map(({ label, values }) => `${label}: ${axes.map((axis, i) => `${axis} ${formatVi(values[i])}`).join(', ')}`);
  return `Biểu đồ mạng nhện ${axes.length} tiêu chí, thang từ 0 đến ${formatVi(scaleTop(data))}. ${lines.join('; ')}.`;
}
