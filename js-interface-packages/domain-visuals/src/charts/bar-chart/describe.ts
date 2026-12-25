import { axisNamesText } from '../shared/profile-parts.js';
import { formatVi, joinVi, withUnit } from '../shared/vi-number.js';
import type { BarChartData } from './types.js';

export function describeBarChart({ bars, unit, xLabel, yLabel }: BarChartData): string {
  const say = (value: number) => withUnit(formatVi(value), unit);
  const values = bars.map((bar) => bar.value);
  const [low, high] = [Math.min(...values), Math.max(...values)];
  const named = (value: number) => `${joinVi(bars.filter((bar) => bar.value === value).map((bar) => bar.label))} (${say(value)})`;
  const range = high > low ? ` Cao nhất là ${named(high)}, thấp nhất là ${named(low)}.` : bars.length > 1 ? ' Các cột bằng nhau.' : '';
  return `Biểu đồ cột có ${bars.length} hạng mục: ${bars.map((bar) => `${bar.label} ${say(bar.value)}`).join('; ')}.${range}${axisNamesText(xLabel, yLabel)}`;
}
