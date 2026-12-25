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

/** Bốn chữ số có nghĩa là đủ đọc trên trục. */
export const readable = (value: number) => formatNumberVi(Number(value.toPrecision(4)), 8);
