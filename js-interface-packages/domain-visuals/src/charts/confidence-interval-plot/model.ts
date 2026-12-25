import { decimalsOf, formatVi } from '../shared/vi-number.js';
import type { ConfidenceIntervalPlotData } from './types.js';

/** Nhiều khoảng hơn thì hình cao quá một trang chiếu. */
export const MAX_INTERVALS = 20;

/** Mọi giá trị sẽ có mặt trên hình, để tính miền trục. */
export const plottedValues = ({ intervals, referenceValue }: ConfidenceIntervalPlotData): readonly number[] => [
  ...intervals.flatMap(({ lower, estimate, upper }) => [lower, estimate, upper]),
  ...(referenceValue === undefined ? [] : [referenceValue]),
];

/** "1,20 [0,40; 2,00]": mọi hàng ghi cùng số chữ số thập phân để so được theo cột. */
export function valueTexts({ intervals }: ConfidenceIntervalPlotData): readonly string[] {
  const values = intervals.flatMap(({ lower, estimate, upper }) => [lower, estimate, upper]);
  const span = Math.max(...values) - Math.min(...values);
  const useful = Math.max(0, 2 - Math.floor(Math.log10(span)));
  const digits = Math.min(useful, Math.max(...values.map(decimalsOf)));
  const text = (value: number) => formatVi(value, digits);
  return intervals.map(({ lower, estimate, upper }) => `${text(estimate)} [${text(lower)}; ${text(upper)}]`);
}

export const headerText = ({ confidenceLabel, confidenceLevel }: ConfidenceIntervalPlotData): string =>
  confidenceLabel ?? (confidenceLevel === undefined ? 'Khoảng tin cậy' : `KTC ${formatVi(confidenceLevel * 100)}%`);
