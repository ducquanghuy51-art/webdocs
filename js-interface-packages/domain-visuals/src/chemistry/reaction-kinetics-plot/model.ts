import { monotoneCurve } from '../shared/smooth-curve.js';
import type { KineticsPoint, KineticsSeries, ReactionKineticsPlotData, ReactionOrder } from './types.js';

/** Phần nồng độ còn lại sau `elapsed`, theo định luật tốc độ dạng tích phân. */
export function remainingFraction(order: ReactionOrder, elapsed: number, halfLife: number): number {
  const ratio = elapsed / halfLife;
  if (order === 0) return Math.max(0, 1 - ratio / 2);
  return order === 1 ? 2 ** -ratio : 1 / (1 + ratio);
}

/** Hằng số tốc độ tính từ chu kì bán hủy, với v = −(1/a)Δ[A]/Δt = k[A]ⁿ nên [A] giảm nhanh gấp a lần tốc độ phản ứng. */
export function rateConstant(order: ReactionOrder, initial: number, halfLife: number, coefficient = 1): number {
  const consumption = order === 0 ? initial / (2 * halfLife) : order === 1 ? Math.LN2 / halfLife : 1 / (initial * halfLife);
  return consumption / coefficient;
}

/** Chu kì bán hủy mà riêng một số liệu cho thấy; `undefined` khi chất chưa giảm hoặc đã hết. */
function halfLifeFrom(order: ReactionOrder, elapsed: number, fraction: number): number | undefined {
  if (fraction <= 0 || fraction >= 1 || elapsed <= 0) return undefined;
  if (order === 0) return elapsed / (2 * (1 - fraction));
  return order === 1 ? elapsed / Math.log2(1 / fraction) : elapsed / (1 / fraction - 1);
}

/** Trung vị nên không bị một số liệu lệch kéo đi. */
export function fitHalfLife(order: ReactionOrder, points: readonly KineticsPoint[]): number | undefined {
  const [first] = points;
  const found = points
    .flatMap(({ time, concentration }) => halfLifeFrom(order, time - first.time, concentration / first.concentration) ?? [])
    .sort((a, b) => a - b);
  return found[Math.floor((found.length - 1) / 2)];
}

/** Chất phản ứng: chất đầu tiên có nồng độ cuối thấp hơn nồng độ đầu. */
export const findReactant = (series: readonly KineticsSeries[]): number =>
  series.findIndex(({ points }) => points[points.length - 1].concentration < points[0].concentration);

/** Sai lệch cho phép so với nồng độ lớn nhất của chất: đủ cho số liệu làm tròn hai chữ số. */
export const DATA_TOLERANCE = 0.03;

export interface ResolvedKinetics {
  readonly reactant: number;
  /** Nồng độ theo thời gian của từng chất: theo định luật tốc độ khi biết bậc, nếu không thì nối trơn số liệu. */
  readonly curves: readonly ((time: number) => number)[];
  /** Điểm nồng độ còn một nửa. */
  readonly halfPoint?: KineticsPoint;
}

export function resolveKinetics({ series, order, halfLife }: ReactionKineticsPlotData): ResolvedKinetics {
  const reactant = findReactant(series);
  const first = series[reactant]?.points[0];
  const period = first && order !== undefined ? (halfLife ?? fitHalfLife(order, series[reactant].points)) : undefined;
  const remaining = (time: number) => remainingFraction(order!, time - first.time, period!);
  const curves = series.map(({ points }, index) => {
    const smooth = monotoneCurve(points.map(({ time, concentration }) => ({ x: time, y: concentration })));
    if (period === undefined) return smooth;
    if (index === reactant) return (time: number) => first.concentration * remaining(time);
    // Chất khác sinh ra hoặc mất đi theo tỉ lệ với phần chất phản ứng đã dùng; số liệu không theo tỉ lệ đó thì chỉ nối trơn.
    const [start, end] = [points[0], points[points.length - 1]];
    const change = (end.concentration - start.concentration) / (remaining(start.time) - remaining(end.time));
    const byRatio = (time: number) => start.concentration + change * (remaining(start.time) - remaining(time));
    const scale = Math.max(...points.map(({ concentration }) => concentration));
    return points.every(({ time, concentration }) => Math.abs(byRatio(time) - concentration) <= scale * DATA_TOLERANCE) ? byRatio : smooth;
  });
  return {
    reactant,
    curves,
    ...(first && halfLife !== undefined ? { halfPoint: { time: first.time + halfLife, concentration: first.concentration / 2 } } : {}),
  };
}
