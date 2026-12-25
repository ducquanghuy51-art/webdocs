import { formatNumberVi, parseQuantity, plainText } from '../shared/quantity-text.js';
import { angleBetween, isForce, resultantOf, symbolOf, valueOf, vectorsOf } from './model.js';
import type { ForceVectorData, ForceVectorItem } from './types.js';

function headingVi(angleDeg: number, incline?: number): string {
  const near = (target: number) => angleBetween(angleDeg, target) <= 0.5;
  if (near(270)) return 'thẳng đứng xuống dưới';
  if (incline !== undefined) {
    if (near(90 + incline)) return 'vuông góc với mặt nghiêng, hướng lên';
    if (near(incline)) return 'dọc mặt nghiêng, hướng lên dốc';
    if (near(180 + incline)) return 'dọc mặt nghiêng, hướng xuống dốc';
  }
  if (near(90)) return 'thẳng đứng lên trên';
  if (near(0)) return 'nằm ngang sang phải';
  if (near(180)) return 'nằm ngang sang trái';
  return `hướng ${formatNumberVi((angleDeg + 360) % 360, 1)} độ`;
}

function nameOf(vector: ForceVectorItem): string {
  const symbol = symbolOf(vector);
  const label = plainText(parseQuantity(vector.label));
  const written = symbol ? plainText(parseQuantity(symbol)) : label;
  const value = valueOf(vector);
  const name = written === label ? label : `${label} ${written}`;
  return value ? `${name} bằng ${value.replace('.', ',')}${vector.unit ? ` ${vector.unit}` : ''}` : name;
}

export function describeForceVector(data: ForceVectorData): string {
  const { inclineAngleDeg: incline, bodyLabel } = data;
  const vectors = vectorsOf(data);
  const say = (vector: ForceVectorItem) => `${nameOf(vector)}, ${headingVi(vector.angleDeg, incline)}`;
  const forces = vectors.filter(isForce);
  const motion = vectors.filter((vector) => !isForce(vector));
  const body = bodyLabel ? `Vật ${plainText(parseQuantity(bodyLabel))}` : 'Vật';
  const place = incline === undefined ? '' : ` trên mặt phẳng nghiêng ${formatNumberVi(incline, 1)} độ`;
  const resultant = resultantOf(data);
  const conclusion = resultant.balanced
    ? 'Các lực cân bằng nhau.'
    : forces.length > 1
      ? `Hợp lực ${headingVi(resultant.angleDeg, incline)}.`
      : '';
  return [
    forces.length > 0 ? `${body}${place} chịu ${forces.length} lực: ${forces.map(say).join('; ')}.` : `${body}${place}.`,
    conclusion,
    ...motion.map((vector) => `${say(vector)}.`),
  ]
    .filter(Boolean)
    .join(' ');
}
