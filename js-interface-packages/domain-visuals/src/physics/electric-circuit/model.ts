/** Đại lượng của mạch nối tiếp, đọc từ chính nhãn trên hình. */
import { readMeasure } from '../shared/quantity-text.js';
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

export const statedCurrent = ({ currentLabel }: ElectricCircuitData) =>
  currentLabel === undefined ? undefined : readMeasure(currentLabel, ['A']);
