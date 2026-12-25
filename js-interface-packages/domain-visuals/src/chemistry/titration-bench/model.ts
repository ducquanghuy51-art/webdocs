import { monotoneCurve, spread } from '../shared/smooth-curve.js';
import type { EquivalencePoint, TitrationBenchData, TitrationPoint, TitrationSetup } from './types.js';

const PKW = 14;
export const isBaseAnalyte = ({ kind }: TitrationSetup) => kind.includes('-base-strong-acid');
export const isWeakAnalyte = ({ kind }: TitrationSetup) => kind.startsWith('weak');

/**
 * pH khi đã thêm `volumeMl` dung dịch chuẩn, giải từ cân bằng điện tích (25 °C, Kw = 10⁻¹⁴) nên đúng
 * ở cả đoạn đệm, điểm tương đương và khi dư. Base cần chuẩn độ thì tính theo pOH rồi đổi lại.
 */
export function titrationPh(setup: TitrationSetup, volumeMl: number): number {
  const base = isBaseAnalyte(setup);
  const { analyteVolumeMl, analyteConcentrationM, titrantConcentrationM, pKa = 0 } = setup;
  const strength = isWeakAnalyte(setup) ? 10 ** -(base ? PKW - pKa : pKa) : Infinity;
  const excessCharge = (p: number) => {
    const h = 10 ** -p;
    const net = h - 10 ** (p - PKW);
    const dissociated = strength === Infinity ? 1 : strength / (strength + h);
    return titrantConcentrationM * volumeMl + net * (analyteVolumeMl + volumeMl) - analyteConcentrationM * analyteVolumeMl * dissociated;
  };
  let [low, high] = [-1, PKW + 1];
  for (let step = 0; step < 60; step += 1) {
    const middle = (low + high) / 2;
    if (excessCharge(middle) > 0) low = middle;
    else high = middle;
  }
  const p = (low + high) / 2;
  return base ? PKW - p : p;
}

export const equivalenceVolumeMl = ({ analyteVolumeMl, analyteConcentrationM, titrantConcentrationM }: TitrationSetup) =>
  (analyteVolumeMl * analyteConcentrationM) / titrantConcentrationM;

export interface ResolvedTitration {
  readonly maxVolumeMl: number;
  readonly phAt: (volumeMl: number) => number;
  /** Mẫu để vẽ, thể tích tăng dần; dày ở bước nhảy pH. */
  readonly volumes: readonly number[];
  readonly equivalencePoint?: EquivalencePoint;
}

/** Thể tích quanh điểm tương đương, bước nhỏ dần khi tới gần: bước nhảy chỉ rộng cỡ phần nghìn. */
const jumpVolumes = (volumeMl: number) =>
  [0, ...spread(-5, -1, 60).map((exponent) => 10 ** exponent)].flatMap((ratio) => [volumeMl * (1 - ratio), volumeMl * (1 + ratio)]);

export function resolveTitration({ setup, points = [], equivalencePoint }: TitrationBenchData): ResolvedTitration {
  const maxVolumeMl = setup ? (setup.maxTitrantVolumeMl ?? equivalenceVolumeMl(setup) * 2) : points[points.length - 1].volumeMl;
  const uniform = spread(setup ? 0 : points[0].volumeMl, maxVolumeMl, 160);
  const ordered = (volumes: readonly number[]) =>
    [...new Set(volumes)].filter((v) => v >= uniform[0] && v <= maxVolumeMl).sort((a, b) => a - b);
  if (setup) {
    const volumeMl = equivalenceVolumeMl(setup);
    const phAt = (volume: number) => titrationPh(setup, volume);
    return {
      maxVolumeMl,
      phAt,
      volumes: ordered([...uniform, ...jumpVolumes(volumeMl)]),
      equivalencePoint: { ...equivalencePoint, volumeMl, ph: phAt(volumeMl) },
    };
  }
  return {
    maxVolumeMl,
    phAt: monotoneCurve(points.map(({ volumeMl, ph }) => ({ x: volumeMl, y: ph }))),
    volumes: ordered([...uniform, ...points.map((point) => point.volumeMl)]),
    equivalencePoint,
  };
}

/** Độ dốc trung bình của cả đường và độ dốc lớn nhất ngay cạnh thể tích `volumeMl`, đơn vị pH/mL. */
export function slopesAround(points: readonly TitrationPoint[], volumeMl: number): { readonly mean: number; readonly local: number } {
  const [first, last] = [points[0], points[points.length - 1]];
  const margin = volumeMl * 0.01;
  const local = points.slice(1).flatMap((point, i) => {
    const before = points[i];
    const touches = before.volumeMl <= volumeMl + margin && point.volumeMl >= volumeMl - margin;
    return touches ? [Math.abs(point.ph - before.ph) / (point.volumeMl - before.volumeMl)] : [];
  });
  return { mean: Math.abs(last.ph - first.ph) / (last.volumeMl - first.volumeMl), local: Math.max(0, ...local) };
}
