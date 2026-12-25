import { upperQuantile, upperTail } from '../shared/distribution.js';
import { formatVi } from '../shared/vi-number.js';
import type { HypothesisTestStageData } from './types.js';

export const DEFAULT_ALPHA = 0.05;

/** Trục đủ rộng để hai đuôi gần như chạm đáy. */
const MIN_HALF_WIDTH = 4;
/** Thống kê xa hơn mức này thì đánh dấu ở mép, thay vì ép đường cong thành một vạch. */
const MAX_HALF_WIDTH = 8;

export interface HypothesisTest {
  readonly alpha: number;
  /** Mốc của từng miền bác bỏ trên trục, từ trái sang phải. */
  readonly criticals: readonly { readonly value: number; readonly side: 'left' | 'right' }[];
  readonly pValue: number;
  readonly rejected: boolean;
  /** Trục đi từ `-halfWidth` đến `halfWidth`. */
  readonly halfWidth: number;
  readonly symbol: string;
}

export function runTest(data: HypothesisTestStageData): HypothesisTest {
  const { statisticValue, degreesOfFreedom: df, alpha = DEFAULT_ALPHA, tails = 'two-tailed', statisticLabel } = data;
  const twoTailed = tails === 'two-tailed';
  const critical = upperQuantile(twoTailed ? alpha / 2 : alpha, df);
  const pValue = twoTailed ? 2 * upperTail(Math.abs(statisticValue), df) : upperTail(tails === 'right-tailed' ? statisticValue : -statisticValue, df);
  const needed = Math.max(MIN_HALF_WIDTH, critical * 1.25);
  return {
    alpha,
    criticals: [
      ...(tails === 'right-tailed' ? [] : [{ value: -critical, side: 'left' as const }]),
      ...(tails === 'left-tailed' ? [] : [{ value: critical, side: 'right' as const }]),
    ],
    pValue,
    rejected: pValue < alpha,
    halfWidth: Math.max(needed, Math.min(Math.ceil(Math.abs(statisticValue) * 1.1), Math.max(MAX_HALF_WIDTH, needed))),
    symbol: statisticLabel ?? (df === undefined ? 'z' : 't'),
  };
}

/** Mốc nằm trên hình của thống kê: bằng chính nó, hoặc mép trục khi nó ở ngoài. */
export const drawnStatistic = (statistic: number, { halfWidth }: HypothesisTest) =>
  Math.max(-halfWidth, Math.min(halfWidth, statistic));

const SMALLEST_SHOWN_P = 0.0001;

/** "p = 0,0214 < α = 0,05"; thêm chữ số khi p làm tròn trùng với α. */
export function comparisonText({ pValue, alpha, rejected }: HypothesisTest): string {
  const sign = rejected ? '<' : '≥';
  if (pValue < SMALLEST_SHOWN_P && alpha > SMALLEST_SHOWN_P) return `p < 0,0001 < α = ${formatVi(alpha)}`;
  let digits = 4;
  while (digits < 10 && Math.abs(pValue - alpha) > 1e-10 && Number(pValue.toFixed(digits)) === alpha) digits += 1;
  return `p = ${formatVi(pValue, digits)} ${sign} α = ${formatVi(alpha)}`;
}

export const conclusionText = ({ rejected }: HypothesisTest) => (rejected ? 'Bác bỏ H₀' : 'Không bác bỏ H₀');
