import { formatNumber } from '../shared/number.js';
import type { ReactionKineticsPlotData } from './types.js';

export function describeReactionKineticsPlot({ series, order, halfLife, timeUnit = 's' }: ReactionKineticsPlotData): string {
  const changes = series.map(({ label, points }) => {
    const [first, last] = [points[0], points[points.length - 1]];
    const verb = last.concentration < first.concentration ? 'giảm' : last.concentration > first.concentration ? 'tăng' : 'giữ nguyên';
    return `${label} ${verb} từ ${formatNumber(first.concentration, 3)} đến ${formatNumber(last.concentration, 3)} mol/L sau ${formatNumber(last.time - first.time)} ${timeUnit}`;
  });
  return [
    `Đồ thị nồng độ theo thời gian${order === undefined ? '' : ` của phản ứng bậc ${order}`}: ${changes.join('; ')}.`,
    ...(halfLife === undefined ? [] : [`Chu kì bán hủy ${formatNumber(halfLife)} ${timeUnit}: sau thời gian đó nồng độ còn một nửa.`]),
  ].join(' ');
}
