import { formatNumberVi, parseQuantity, plainText } from '../shared/quantity-text.js';
import { kindText, totalsOf, unitsOf } from './model.js';
import type { CollisionTrackData } from './types.js';

export function describeCollisionTrack(data: CollisionTrackData): string {
  const { pBefore, pAfter, kBefore, kAfter } = totalsOf(data);
  const units = unitsOf(data);
  const unit = (name?: string) => (name ? ` ${name}` : '');
  const bodies = data.bodies.map(
    ({ label, mass, velocityBefore, velocityAfter }) =>
      `vật ${plainText(parseQuantity(label))} khối lượng ${formatNumberVi(mass)}${unit(data.massUnit)}, vận tốc từ ${formatNumberVi(velocityBefore, 2)} thành ${formatNumberVi(velocityAfter, 2)}${unit(data.velocityUnit)}`,
  );
  const kind = kindText(data);
  return `Va chạm một chiều${kind ? ` ${kind}` : ''}: ${bodies.join('; ')}. Tổng động lượng ${formatNumberVi(pBefore, 2)} trước và ${formatNumberVi(pAfter, 2)}${unit(units.momentum)} sau va chạm; tổng động năng ${formatNumberVi(kBefore, 2)} trước và ${formatNumberVi(kAfter, 2)}${unit(units.energy)} sau. Vận tốc dương là sang phải.`;
}
