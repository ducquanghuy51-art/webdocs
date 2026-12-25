/** Li độ và chu kì của con lắc lò xo, dùng chung cho phép kiểm, mô tả và hình vẽ. */
import { formatNumberVi, readMeasure } from '../shared/quantity-text.js';
import type { SpringOscillatorData } from './types.js';

export const MAX_LABEL = 24;
export const MAX_UNIT = 6;
/** Chu kì thường đã làm tròn (ví dụ lấy π² ≈ 10). */
export const PERIOD_TOLERANCE = 0.01;

/** Pha ban đầu bằng 0: lúc t = 0 vật ở biên dương. */
export const displacementAt = ({ amplitude, period }: SpringOscillatorData, time: number) =>
  amplitude * Math.cos((2 * Math.PI * time) / period);

/** `T = 2π√(m/k)` theo nhãn khối lượng và độ cứng; `undefined` khi nhãn không ghi số. */
export function periodFromLabels({ massLabel, springConstantLabel }: SpringOscillatorData): number | undefined {
  const mass = massLabel ? readMeasure(massLabel, ['g']) : undefined;
  const stiffness = springConstantLabel ? readMeasure(springConstantLabel, ['N/m']) : undefined;
  if (!mass || !stiffness || mass.value <= 0 || stiffness.value <= 0) return undefined;
  return 2 * Math.PI * Math.sqrt(mass.value / 1000 / stiffness.value);
}

/** Đại lượng dài kèm đơn vị của biên độ. */
export const withUnit = (text: string, { unit }: SpringOscillatorData) => (unit ? `${text} ${unit}` : text);

export const positionText = (data: SpringOscillatorData, time: number) =>
  withUnit(formatNumberVi(displacementAt(data, time), data.amplitude < 1 ? 3 : 2), data);
