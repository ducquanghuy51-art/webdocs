import { formatVi, withUnit } from '../shared/vi-number.js';
import type { BarChartData } from './types.js';

export function describeBarChart({ bars, unit }: BarChartData): string {
  const say = (value: number) => withUnit(formatVi(value), unit);
  const highest = bars.reduce((best, bar) => (bar.value > best.value ? bar : best));
  const lowest = bars.reduce((best, bar) => (bar.value < best.value ? bar : best));
  const range =
    highest.value > lowest.value
      ? ` Cao nhất là ${highest.label} (${say(highest.value)}), thấp nhất là ${lowest.label} (${say(lowest.value)}).`
      : '';
  return `Biểu đồ cột có ${bars.length} hạng mục: ${bars.map((bar) => `${bar.label} ${say(bar.value)}`).join('; ')}.${range}`;
}
