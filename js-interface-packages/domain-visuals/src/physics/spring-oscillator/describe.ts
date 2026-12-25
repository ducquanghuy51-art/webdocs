import { formatNumberVi, parseQuantity, plainText } from '../shared/quantity-text.js';
import { positionText, withUnit } from './model.js';
import type { SpringOscillatorData } from './types.js';

export function describeSpringOscillator(data: SpringOscillatorData): string {
  const labels = [data.massLabel, data.springConstantLabel].filter(Boolean).map((label) => plainText(parseQuantity(label!)));
  const now = data.time === undefined ? '' : ` Tại t = ${formatNumberVi(data.time)} s, li độ x = ${positionText(data, data.time)}.`;
  return `Con lắc lò xo nằm ngang dao động điều hòa với biên độ ${withUnit(formatNumberVi(data.amplitude), data)}, chu kì ${formatNumberVi(data.period)} s${labels.length > 0 ? ` (${labels.join(', ')})` : ''}, xuất phát từ biên dương; kèm đồ thị li độ theo thời gian x = A cos(2πt/T).${now}`;
}
