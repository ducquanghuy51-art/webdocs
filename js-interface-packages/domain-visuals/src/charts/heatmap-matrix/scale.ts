import type { HeatmapMatrixData } from './types.js';

export interface HeatScale {
  readonly lo: number;
  readonly hi: number;
  /** Thang có cả âm lẫn dương: đậm dần về hai phía của số 0. */
  readonly diverging: boolean;
  /** Độ đậm 0..1 của một giá trị. */
  strength(value: number): number;
}

export function heatScale({ values, min, max }: HeatmapMatrixData): HeatScale {
  const flat = values.flat();
  const lo = min ?? Math.min(...flat);
  const hi = max ?? Math.max(...flat);
  const diverging = lo < 0 && hi > 0;
  const extreme = Math.max(Math.abs(lo), Math.abs(hi));
  return {
    lo,
    hi,
    diverging,
    strength: (value) => (diverging ? Math.abs(value) / extreme : hi > lo ? (value - lo) / (hi - lo) : 0.5),
  };
}

/** Độ mờ từ nhạt nhất tới đậm nhất; những mức làm chữ khó đọc được bỏ ra. */
export const ALPHAS: readonly number[] = Array.from({ length: 71 }, (_, index) => Number((0.06 + index * 0.012).toFixed(3)));
