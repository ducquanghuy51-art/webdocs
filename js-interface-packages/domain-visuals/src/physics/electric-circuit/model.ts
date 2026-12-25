/** Đại lượng của mạch nối tiếp, đọc từ chính nhãn trên hình. */
import { parseQuantity, plainText, readMeasure } from '../shared/quantity-text.js';
import type { CircuitElement, CircuitElementKind, ElectricCircuitData } from './types.js';

export const CIRCUIT_KINDS: readonly CircuitElementKind[] = ['source', 'ac-source', 'resistor', 'capacitor', 'inductor', 'switch'];
export const MAX_ELEMENTS = 8;
/** Tổng số chữ lớn nhất trên một cạnh để nhãn không chạm nhau ở cỡ chữ của video. */
export const MAX_SIDE_CHARS = 36;

/** Nửa bề rộng của ký hiệu, từ tâm tới chỗ nối dây, trước khi nhân tỉ lệ theo cỡ chữ. */
export const HALF_WIDTH: Readonly<Record<CircuitElementKind, number>> = {
  source: 5,
  'ac-source': 15,
  resistor: 22,
  capacitor: 5,
  inductor: 24,
  switch: 17,
};
export const MAX_SCALE = 1.25;

export const KIND_UNITS: Readonly<Record<CircuitElementKind, string | undefined>> = {
  source: 'V',
  'ac-source': 'V',
  resistor: 'Ω',
  capacitor: 'F',
  inductor: 'H',
  switch: undefined,
};

export const KIND_NAMES: Readonly<Record<CircuitElementKind, string>> = {
  source: 'nguồn điện một chiều',
  'ac-source': 'nguồn xoay chiều',
  resistor: 'điện trở',
  capacitor: 'tụ điện',
  inductor: 'cuộn cảm',
  switch: 'khóa',
};

export const isSource = ({ kind }: CircuitElement) => kind === 'source' || kind === 'ac-source';
export const isOpen = ({ elements }: ElectricCircuitData) => elements.some(({ state }) => state === 'open');

/** Nửa đầu nằm trên cạnh trên, nửa sau nằm trên cạnh dưới. */
export function sidesOf(elements: readonly CircuitElement[]) {
  const middle = Math.ceil(elements.length / 2);
  return { top: elements.slice(0, middle), bottom: elements.slice(middle) };
}

const ALL_UNITS = ['V', 'Ω', 'F', 'H', 'A', 'W'];
export const measureOf = ({ value }: CircuitElement) => (value === undefined ? undefined : readMeasure(value, ALL_UNITS));

/** I = ΣE / ΣR; `undefined` khi thiếu số liệu hoặc mạch không phải một chiều thuần trở. */
export function seriesCurrent(data: ElectricCircuitData): { readonly value: number; readonly voltage: number; readonly resistance: number } | undefined {
  if (isOpen(data) || data.elements.some(({ kind }) => kind === 'ac-source' || kind === 'capacitor')) return undefined;
  const total = (kind: CircuitElementKind) => {
    const values = data.elements.filter((element) => element.kind === kind).map((element) => measureOf(element)?.value);
    return values.length > 0 && values.every((value) => value !== undefined) ? values.reduce<number>((sum, value) => sum + value!, 0) : undefined;
  };
  const voltage = total('source');
  const resistance = total('resistor');
  return voltage && resistance ? { value: voltage / resistance, voltage, resistance } : undefined;
}

/** Chữ thường `i` là cường độ tức thời, không phải dòng ổn định. */
export const isInstantaneous = ({ currentLabel }: ElectricCircuitData) =>
  currentLabel !== undefined && /^\s*i(?!\p{L})/u.test(plainText(parseQuantity(currentLabel)));

/**
 * Phần tử làm mạch một chiều không có dòng ổn định: tụ điện chặn dòng (I = 0),
 * cuộn thuần cảm không kèm điện trở thì dòng tăng mãi.
 */
export function unsteadyCause(data: ElectricCircuitData): 'capacitor' | 'inductor' | undefined {
  const has = (kind: CircuitElementKind) => data.elements.some((element) => element.kind === kind);
  if (isOpen(data) || has('ac-source') || !has('source')) return undefined;
  if (has('capacitor')) return 'capacitor';
  return has('inductor') && !has('resistor') ? 'inductor' : undefined;
}

export const UNSTEADY_TEXT = {
  capacitor: 'Tụ điện không cho dòng một chiều không đổi đi qua: khi đã nạp xong, I = 0.',
  inductor: 'Cuộn thuần cảm nối nguồn một chiều mà không có điện trở: dòng điện tăng mãi, không có giá trị ổn định.',
} as const;

const PEAK = /^\s*\p{L}0/u;
const isPeak = (label: string) => PEAK.test(plainText(parseQuantity(label)));

/**
 * Giới hạn U : R của mạch xoay chiều nối tiếp một nguồn (tổng trở Z ≥ R); `exact` khi mạch thuần trở.
 * `undefined` khi thiếu số liệu.
 */
export function alternatingLimit(data: ElectricCircuitData): { readonly value: number; readonly exact: boolean } | undefined {
  const sources = data.elements.filter(isSource);
  const resistors = data.elements.filter(({ kind }) => kind === 'resistor');
  if (sources.length !== 1 || sources[0].kind !== 'ac-source' || resistors.length === 0) return undefined;
  const voltage = measureOf(sources[0])?.value;
  const values = resistors.map((element) => measureOf(element)?.value);
  if (!voltage || values.some((value) => !value)) return undefined;
  const effective = voltage / (isPeak(sources[0].label) ? Math.SQRT2 : 1) / values.reduce<number>((sum, value) => sum + value!, 0);
  const instant = isInstantaneous(data);
  const peak = instant || (data.currentLabel !== undefined && isPeak(data.currentLabel));
  return {
    value: effective * (peak ? Math.SQRT2 : 1),
    exact: !instant && !data.elements.some(({ kind }) => kind === 'capacitor' || kind === 'inductor'),
  };
}

export const statedCurrent = ({ currentLabel }: ElectricCircuitData) =>
  currentLabel === undefined ? undefined : readMeasure(currentLabel, ['A']);
