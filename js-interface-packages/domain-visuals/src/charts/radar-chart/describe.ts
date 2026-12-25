import { formatVi } from '../shared/vi-number.js';
import { DEFAULT_MAX_VALUE } from './limits.js';
import type { RadarChartData } from './types.js';

export function describeRadarChart({ axes, series, maxValue = DEFAULT_MAX_VALUE }: RadarChartData): string {
  const lines = series.map(({ label, values }) => `${label}: ${axes.map((axis, i) => `${axis} ${formatVi(values[i])}`).join(', ')}`);
  return `Biểu đồ mạng nhện ${axes.length} tiêu chí, thang từ 0 đến ${formatVi(maxValue)}. ${lines.join('; ')}.`;
}
