import { formatVi } from '../shared/vi-number.js';
import { percentages } from './percentages.js';
import type { PieDonutChartData } from './types.js';

export const percentText = (percent: number) => `${formatVi(percent, 1)}%`;

export function describePieDonutChart({ slices }: PieDonutChartData): string {
  const shares = percentages(slices.map((slice) => slice.value));
  const largest = slices[shares.indexOf(Math.max(...shares))];
  return `Biểu đồ cơ cấu gồm ${slices.length} thành phần: ${slices.map((slice, i) => `${slice.label} ${percentText(shares[i])}`).join('; ')}. Lớn nhất là ${largest.label}.`;
}
