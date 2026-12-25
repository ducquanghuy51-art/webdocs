/** Định luật phóng xạ, dùng chung cho phép kiểm, mô tả và hình vẽ. */
import { formatNumberVi } from '../shared/quantity-text.js';
import type { NuclearDecayCurveData } from './types.js';

export const MAX_HALF_LIVES = 8;
export const MAX_UNIT = 10;

/** Phần hạt nhân còn lại sau `halfLives` chu kì bán rã. */
export const remainingRatio = (halfLives: number) => 2 ** -halfLives;

export const settingsOf = ({ halfLife, initialAmount = 100, unit = '%', timeUnit = '', maxHalfLives = 4 }: NuclearDecayCurveData) => ({
  halfLife,
  initialAmount,
  unit,
  timeUnit,
  maxHalfLives,
});

const SUPERSCRIPT = '⁰¹²³⁴⁵⁶⁷⁸⁹';

/** Bốn chữ số có nghĩa là đủ đọc trên trục; số quá lớn hoặc quá nhỏ viết dạng a·10ⁿ. */
export function readable(value: number): string {
  const rounded = Number(value.toPrecision(4));
  if (rounded === 0 || (Math.abs(rounded) >= 1e-3 && Math.abs(rounded) < 1e6)) return formatNumberVi(rounded, 8);
  const [mantissa, exponent] = rounded.toExponential().split('e');
  const power = [...String(Math.abs(Number(exponent)))].map((digit) => SUPERSCRIPT[Number(digit)]).join('');
  return `${formatNumberVi(Number(mantissa), 3)}·10${Number(exponent) < 0 ? '⁻' : ''}${power}`;
}
