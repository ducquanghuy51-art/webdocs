import type { RadarChartData } from './types.js';

export const MIN_AXES = 3;
export const MAX_AXES = 10;
export const MAX_SERIES = 6;

/** Thang tự chọn không vượt quá mức này; số liệu lớn hơn thì người soạn phải ghi `maxValue`. */
const MAX_AUTO_SCALE = 100;

/** Giá trị ở vành ngoài: do người soạn đặt, hoặc số tròn gần nhất không nhỏ hơn giá trị lớn nhất, tối đa 100. */
export function scaleTop({ series, maxValue }: RadarChartData): number {
  if (maxValue !== undefined) return maxValue;
  const highest = Math.min(MAX_AUTO_SCALE, Math.max(0, ...series.flatMap(({ values }) => values))) || 1;
  const unit = 10 ** Math.floor(Math.log10(highest));
  // Mỗi bước chia bốn vành ra số gọn.
  const step = [1, 2, 4, 5, 8, 10].find((item) => highest <= item * unit * (1 + 1e-9)) ?? 10;
  return Number((step * unit).toPrecision(6));
}
