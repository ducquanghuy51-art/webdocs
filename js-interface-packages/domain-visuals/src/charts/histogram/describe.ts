import { axisNamesText } from '../shared/profile-parts.js';
import { formatVi } from '../shared/vi-number.js';
import { readHistogram } from './model.js';
import type { HistogramBin, HistogramData } from './types.js';

const nameOf = ({ label, from, to }: HistogramBin) => label ?? `[${formatVi(from)}; ${formatVi(to)})`;

export function describeHistogram(data: HistogramData): string {
  const { bins } = data;
  const { equalWidths, heights, total } = readHistogram(data);
  const highest = Math.max(...heights);
  const modal = bins.filter((_, index) => heights[index] === highest).map(nameOf).join(' và ');
  const list = bins.map((bin) => `${nameOf(bin)}: ${formatVi(bin.count)}`).join('; ');
  const scale = equalWidths ? '' : ' Các lớp rộng khác nhau nên chiều cao cột là tần số chia cho độ rộng lớp.';
  return `Biểu đồ tần số ghép nhóm có ${bins.length} lớp, tổng ${formatVi(total)}. Số liệu dày nhất ở lớp ${modal}. Tần số từng lớp: ${list}.${scale}${axisNamesText(data.xLabel, data.yLabel)}`;
}
