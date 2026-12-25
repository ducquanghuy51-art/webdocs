import { formatNumber } from '../shared/number.js';
import { findReactant } from './model.js';
import type { ReactionKineticsPlotData } from './types.js';

export function describeReactionKineticsPlot({ series, order, halfLife, reactantCoefficient = 1, timeUnit = 's' }: ReactionKineticsPlotData): string {
  const reactant = series[findReactant(series)]?.label;
  const changes = series.map(({ label, points }) => {
    const [first, last] = [points[0], points[points.length - 1]];
    const verb = last.concentration < first.concentration ? 'giảm' : last.concentration > first.concentration ? 'tăng' : 'giữ nguyên';
    return `${label} ${verb} từ ${formatNumber(first.concentration, 3)} đến ${formatNumber(last.concentration, 3)} mol/L sau ${formatNumber(last.time - first.time)} ${timeUnit}`;
  });
  return [
    `Đồ thị nồng độ theo thời gian${order === undefined ? '' : ` của phản ứng bậc ${order}`}: ${changes.join('; ')}.`,
    ...(reactantCoefficient === 1 || !reactant
      ? []
      : [`Tốc độ phản ứng tính theo v = −(1/${formatNumber(reactantCoefficient)})Δ${reactant}/Δt.`]),
    ...(halfLife === undefined ? [] : [`Chu kì bán hủy ${formatNumber(halfLife)} ${timeUnit}: sau thời gian đó nồng độ còn một nửa.`]),
  ].join(' ');
}
