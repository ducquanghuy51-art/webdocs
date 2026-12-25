import { axisNamesText } from '../shared/profile-parts.js';
import { formatVi, joinVi } from '../shared/vi-number.js';
import type { BoxPlotData } from './types.js';

/** Câu ghi dưới hình, cho biết râu và ký hiệu có nghĩa gì. */
export function boxPlotNote({ groups, showOutliers = true }: BoxPlotData): string {
  const count = groups.reduce((sum, group) => sum + (group.outliers?.length ?? 0), 0);
  if (count === 0) return 'Râu kéo tới giá trị nhỏ nhất và lớn nhất.';
  const whisker = 'Râu kéo tới giá trị xa nhất còn cách hộp không quá 1,5 lần khoảng tứ phân vị';
  return showOutliers ? `${whisker}.` : `${whisker}; không vẽ ${count} điểm ngoại lai.`;
}

export function describeBoxPlot(data: BoxPlotData): string {
  const { groups, referenceLine } = data;
  const items = groups.map(({ label, min, q1, median, q3, max, mean, outliers = [] }) => {
    const extra = [
      mean === undefined ? '' : `, trung bình ${formatVi(mean)}`,
      outliers.length > 0 ? `, điểm ngoại lai ${outliers.map((value) => formatVi(value)).join('; ')}` : '',
    ].join('');
    return `${label}: trung vị ${formatVi(median)}, hộp từ ${formatVi(q1)} đến ${formatVi(q3)}, râu từ ${formatVi(min)} đến ${formatVi(max)}${extra}`;
  });
  const highest = Math.max(...groups.map((group) => group.median));
  const leaders = groups.filter((group) => group.median === highest).map((group) => group.label);
  const compare =
    groups.length < 2
      ? ''
      : leaders.length === groups.length
        ? ' Trung vị các nhóm bằng nhau.'
        : ` Trung vị lớn nhất thuộc về ${joinVi(leaders)}.`;
  const reference = referenceLine === undefined ? '' : ` Đường tham chiếu ở ${formatVi(referenceLine)}.`;
  return `Biểu đồ hộp có ${groups.length} nhóm. ${items.join('. ')}.${compare}${reference} ${boxPlotNote(data)}${axisNamesText(data.xLabel, data.yLabel)}`;
}
