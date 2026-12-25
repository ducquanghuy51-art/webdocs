import { formatVi } from '../shared/vi-number.js';
import type { HeatmapMatrixData } from './types.js';

export const cellText = (value: number) => formatVi(Number(value.toFixed(2)));

export function describeHeatmapMatrix({ rowLabels, columnLabels, values }: HeatmapMatrixData): string {
  const cells = values.flatMap((row, r) => row.map((value, c) => ({ value, at: `${rowLabels[r]} và ${columnLabels[c]}` })));
  const highest = cells.reduce((best, cell) => (cell.value > best.value ? cell : best));
  const lowest = cells.reduce((best, cell) => (cell.value < best.value ? cell : best));
  return `Bản đồ nhiệt ${rowLabels.length} hàng, ${columnLabels.length} cột. Lớn nhất ${cellText(highest.value)} tại ${highest.at}; nhỏ nhất ${cellText(lowest.value)} tại ${lowest.at}.`;
}
