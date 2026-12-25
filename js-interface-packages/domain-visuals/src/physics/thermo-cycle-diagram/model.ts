/** Phương trình từng quá trình và công của chu trình, dùng chung cho phép kiểm, mô tả và hình vẽ. */
import type { ThermoCycleDiagramData, ThermoProcessKind, ThermoStatePoint } from './types.js';

export const PROCESS_KINDS: readonly ThermoProcessKind[] = ['isobaric', 'isochoric', 'isothermal', 'adiabatic', 'polytropic', 'linear'];
export const PROCESS_NAMES: Readonly<Record<ThermoProcessKind, string>> = {
  isobaric: 'đẳng áp',
  isochoric: 'đẳng tích',
  isothermal: 'đẳng nhiệt',
  adiabatic: 'đoạn nhiệt',
  polytropic: 'đa biến',
  linear: 'theo đường thẳng',
};
export const MAX_STATES = 8;
export const MAX_CYCLE_LABEL = 36;
/** Hệ số đoạn nhiệt γ của khí thật: từ gần 1 (phân tử nhiều nguyên tử) tới 5/3 (đơn nguyên tử). */
export const GAMMA_RANGE = { min: 1.05, max: 1.7 } as const;
/** Số liệu thường đã làm tròn. */
const SAME = 0.01;
const same = (a: number, b: number) => Math.abs(a - b) <= SAME * Math.max(a, b);

export interface Leg {
  readonly from: ThermoStatePoint;
  readonly to: ThermoStatePoint;
  readonly kind: ThermoProcessKind;
  /** Số mũ n trong PVⁿ = hằng số; chỉ có ở quá trình vẽ thành đường cong. */
  readonly exponent?: number;
}

export function legsOf({ states }: ThermoCycleDiagramData): readonly Leg[] {
  return states.map((from, index) => {
    const to = states[(index + 1) % states.length];
    const inferred = same(from.volume, to.volume)
      ? 'isochoric'
      : same(from.pressure, to.pressure)
        ? 'isobaric'
        : same(from.volume * from.pressure, to.volume * to.pressure)
          ? 'isothermal'
          : 'linear';
    const kind = from.nextProcess ?? inferred;
    const curved = kind === 'isothermal' || kind === 'adiabatic' || kind === 'polytropic';
    return { from, to, kind, exponent: curved ? Math.log(from.pressure / to.pressure) / Math.log(to.volume / from.volume) : undefined };
  });
}

/** Vì sao hai đầu của quá trình không khớp loại đã khai; `undefined` nghĩa là khớp. */
export function mismatchOf({ from, to, kind, exponent }: Leg): string | undefined {
  if (kind === 'isobaric' && !same(from.pressure, to.pressure)) return 'Quá trình đẳng áp phải giữ nguyên áp suất.';
  if (kind === 'isochoric' && !same(from.volume, to.volume)) return 'Quá trình đẳng tích phải giữ nguyên thể tích.';
  if (kind === 'isothermal' && !same(from.volume * from.pressure, to.volume * to.pressure)) return 'Quá trình đẳng nhiệt phải giữ nguyên tích P·V.';
  if (exponent !== undefined && !Number.isFinite(exponent)) return 'Đường cong này cần hai trạng thái có thể tích khác nhau.';
  if (kind === 'adiabatic' && (exponent! < GAMMA_RANGE.min || exponent! > GAMMA_RANGE.max)) {
    return `Hai trạng thái cho hệ số đoạn nhiệt γ = ${exponent!.toFixed(2).replace('.', ',')}, ngoài khoảng từ 1,05 đến 1,7 của khí thật.`;
  }
  return undefined;
}

/** Chu trình có tên: các quá trình theo thứ tự vòng, đi chiều nào cũng được. */
const NAMED_CYCLES: Readonly<Record<string, readonly ThermoProcessKind[]>> = {
  Carnot: ['isothermal', 'adiabatic', 'isothermal', 'adiabatic'],
  Otto: ['adiabatic', 'isochoric', 'adiabatic', 'isochoric'],
  Diesel: ['adiabatic', 'isobaric', 'adiabatic', 'isochoric'],
  Stirling: ['isothermal', 'isochoric', 'isothermal', 'isochoric'],
  Ericsson: ['isothermal', 'isobaric', 'isothermal', 'isobaric'],
  Brayton: ['adiabatic', 'isobaric', 'adiabatic', 'isobaric'],
};

/** Vì sao tên chu trình không hợp với các quá trình; `undefined` nghĩa là hợp hoặc tên không chuẩn. */
export function misnamedCycle(data: ThermoCycleDiagramData): string | undefined {
  const name = Object.keys(NAMED_CYCLES).find((key) => new RegExp(`(?<!\\p{L})${key}(?!\\p{L})`, 'iu').test(data.cycleLabel ?? ''));
  if (!name) return undefined;
  const expected = NAMED_CYCLES[name];
  const kinds = legsOf(data).map(({ kind }) => kind);
  const matches = [kinds, [...kinds].reverse()].some(
    (order) => order.length === expected.length && order.some((_, start) => expected.every((kind, i) => order[(start + i) % order.length] === kind)),
  );
  return matches ? undefined : `Chu trình ${name} gồm các quá trình ${expected.map((kind) => PROCESS_NAMES[kind]).join(', ')}.`;
}

/**
 * Cùng một khối khí chỉ có một γ: quá trình đoạn nhiệt đầu tiên định γ, các quá trình sau phải khớp.
 * Trả về vị trí các quá trình lệch.
 */
export function otherGammaLegs(data: ThermoCycleDiagramData): readonly { readonly index: number; readonly gamma: number }[] {
  const adiabats = legsOf(data).flatMap((leg, index) => (leg.kind === 'adiabatic' ? [{ leg, index }] : []));
  if (adiabats.length < 2) return [];
  const gamma = adiabats[0].leg.exponent!;
  return adiabats
    .slice(1)
    .filter(({ leg }) => Math.abs(pressureAt({ ...leg, exponent: gamma }, leg.to.volume) - leg.to.pressure) > 2 * SAME * leg.to.pressure)
    .map(({ index }) => ({ index, gamma }));
}

/** Áp suất tại thể tích `volume` trên quá trình (không dùng cho quá trình đẳng tích). */
export const pressureAt = ({ from, to, exponent }: Leg, volume: number) =>
  exponent === undefined
    ? from.pressure + ((to.pressure - from.pressure) * (volume - from.volume)) / (to.volume - from.volume)
    : from.pressure * (from.volume / volume) ** exponent;

/** Công khí thực hiện trên một quá trình: ∫P dV. */
function legWork({ from, to, exponent }: Leg): number {
  if (exponent === undefined) return ((from.pressure + to.pressure) / 2) * (to.volume - from.volume);
  const first = from.pressure * from.volume;
  return Math.abs(exponent - 1) < 1e-6
    ? first * Math.log(to.volume / from.volume)
    : (first - to.pressure * to.volume) / (exponent - 1);
}

/** Công khí thực hiện trong cả chu trình; dương khi chu trình đi cùng chiều kim đồng hồ. */
export const cycleWork = (data: ThermoCycleDiagramData) => legsOf(data).reduce((sum, leg) => sum + legWork(leg), 0);
