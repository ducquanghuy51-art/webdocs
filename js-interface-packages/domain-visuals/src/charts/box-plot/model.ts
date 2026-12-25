import type { BoxPlotData, BoxPlotGroup } from './types.js';

/** Nhiều nhóm hơn thì hộp và tên nhóm hẹp hơn cỡ chữ nhỏ nhất. */
export const MAX_GROUPS = 12;

/** Quy ước Tukey: điểm cách hộp hơn 1,5 lần khoảng tứ phân vị là ngoại lai. */
export const FENCE_FACTOR = 1.5;

export function fencesOf({ q1, q3 }: BoxPlotGroup): { readonly lower: number; readonly upper: number } {
  const reach = FENCE_FACTOR * (q3 - q1);
  return { lower: q1 - reach, upper: q3 + reach };
}

export const isHighlighted = ({ id, label }: BoxPlotGroup, wanted: string | undefined) =>
  wanted !== undefined && (id === wanted || label === wanted);

/** Mọi giá trị sẽ có mặt trên hình, để tính miền trục. */
export function plottedValues({ groups, showOutliers = true, showMean = false, referenceLine }: BoxPlotData): readonly number[] {
  return [
    ...groups.flatMap((group) => [
      group.min,
      group.max,
      ...(showOutliers ? (group.outliers ?? []) : []),
      ...(showMean && group.mean !== undefined ? [group.mean] : []),
    ]),
    ...(referenceLine === undefined ? [] : [referenceLine]),
  ];
}

const medianOfSorted = (sorted: readonly number[]): number => (sorted[Math.floor((sorted.length - 1) / 2)] + sorted[Math.floor(sorted.length / 2)]) / 2;

/**
 * Năm số đặc trưng theo sách giáo khoa: Q₁, Q₃ là trung vị của nửa dưới và nửa trên của mẫu đã sắp xếp
 * (cỡ mẫu lẻ thì hai nửa không chứa trung vị). Đầu râu là giá trị xa nhất còn trong hàng rào Tukey.
 */
export function boxGroupOf(label: string, values: readonly number[]): BoxPlotGroup {
  if (values.length === 0 || !values.every(Number.isFinite)) throw new Error('Biểu đồ hộp cần ít nhất một số liệu và mọi số liệu phải là số.');
  const sorted = [...values].sort((a, b) => a - b);
  const half = Math.floor(sorted.length / 2);
  const median = medianOfSorted(sorted);
  const [q1, q3] = half === 0 ? [median, median] : [medianOfSorted(sorted.slice(0, half)), medianOfSorted(sorted.slice(-half))];
  const { lower, upper } = fencesOf({ label, min: q1, q1, median, q3, max: q3 });
  const inliers = sorted.filter((value) => value >= lower && value <= upper);
  const outliers = sorted.filter((value) => value < lower || value > upper);
  return { label, min: inliers[0], q1, median, q3, max: inliers[inliers.length - 1], ...(outliers.length ? { outliers } : {}) };
}
