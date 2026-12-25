import { formatNumberVi } from '../shared/quantity-text.js';
import { readable, remainingRatio, settingsOf } from './model.js';
import type { NuclearDecayCurveData } from './types.js';

export function describeNuclearDecay(data: NuclearDecayCurveData): string {
  const { halfLife, initialAmount, unit, timeUnit, maxHalfLives } = settingsOf(data);
  const time = timeUnit ? ` ${timeUnit}` : '';
  const amount = unit === '%' ? '%' : ` ${unit}`;
  const steps = Array.from(
    { length: maxHalfLives },
    (_, i) => `sau ${formatNumberVi(halfLife * (i + 1))}${time} còn ${readable(initialAmount * remainingRatio(i + 1))}${amount}`,
  );
  return `Đường cong phân rã phóng xạ với chu kì bán rã ${formatNumberVi(halfLife)}${time}, ban đầu ${readable(initialAmount)}${amount}: ${steps.join('; ')}.`;
}
