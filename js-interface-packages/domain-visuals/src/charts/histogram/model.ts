import type { HistogramBin, HistogramData } from './types.js';

/** Nhiều lớp hơn thì cột hẹp hơn nhãn đầu mút. */
export const MAX_BINS = 30;

/** Sai số khi so hai số thập phân đáng lẽ bằng nhau, tính theo độ rộng lớp. */
const RELATIVE_ERROR = 1e-6;
export const widthOf = ({ from, to }: HistogramBin) => to - from;
export const isAdjacent = (before: HistogramBin, after: HistogramBin) =>
  Math.abs(after.from - before.to) <= RELATIVE_ERROR * Math.max(widthOf(before), Math.abs(before.to));

export interface HistogramModel {
  /** Các lớp rộng bằng nhau: chiều cao cột là tần số. Khác nhau: chiều cao là tần số chia độ rộng. */
  readonly equalWidths: boolean;
  readonly heights: readonly number[];
  readonly total: number;
  /** Tần suất tích lũy tới hết mỗi lớp, từ 0 đến 1. */
  readonly cumulative: readonly number[];
}

export function readHistogram({ bins }: HistogramData): HistogramModel {
  const width = widthOf(bins[0]);
  const equalWidths = bins.every((bin) => Math.abs(widthOf(bin) - width) <= RELATIVE_ERROR * width);
  const total = bins.reduce((sum, bin) => sum + bin.count, 0);
  let running = 0;
  return {
    equalWidths,
    heights: bins.map((bin) => (equalWidths ? bin.count : bin.count / widthOf(bin))),
    total,
    cumulative: bins.map((bin) => (running += bin.count) / total),
  };
}

/** Đại lượng đếm được khi người soạn không đặt tên trục: số không nguyên chỉ có thể là tần suất. */
export const countName = (bins: HistogramData['bins']) => (bins.every((bin) => Number.isInteger(bin.count)) ? 'Tần số' : 'Tần suất');
