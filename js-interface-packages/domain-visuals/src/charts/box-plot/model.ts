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
