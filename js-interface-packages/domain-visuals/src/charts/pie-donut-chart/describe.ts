import { formatVi, joinVi } from '../shared/vi-number.js';
import { percentages } from './percentages.js';
import type { PieDonutChartData } from './types.js';

export const percentText = (percent: number) => `${formatVi(percent, 1)}%`;

export function describePieDonutChart({ slices }: PieDonutChartData): string {
  const shares = percentages(slices.map((slice) => slice.value));
  const highest = Math.max(...slices.map((slice) => slice.value));
  const leaders = slices.filter((slice) => slice.value === highest).map((slice) => slice.label);
  const head = `Biểu đồ cơ cấu gồm ${slices.length} thành phần`;
  // Bằng nhau hết thì không đọc phần trăm: số đã làm tròn trên hình có thể lệch nhau 0,1.
  if (slices.length > 1 && leaders.length === slices.length) {
    return `${head}: ${joinVi(leaders)}. Các thành phần bằng nhau.`;
  }
  const list = slices.map((slice, i) => `${slice.label} ${percentText(shares[i])}`).join('; ');
  return `${head}: ${list}. Lớn nhất là ${joinVi(leaders)}${leaders.length > 1 ? ' (bằng nhau)' : ''}.`;
}
