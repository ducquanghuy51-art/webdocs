import { formatNumberVi } from '../shared/quantity-text.js';
import { imageOf } from './model.js';
import type { RayOpticsBenchData } from './types.js';

/** Dòng số liệu in trên hình: f, d, d′. */
export function readoutOf(data: RayOpticsBenchData): string {
  const { focalLength, objectDistance, unit } = data;
  const { distance } = imageOf(data);
  const suffix = unit ? ` ${unit}` : '';
  const say = (value: number) => `${formatNumberVi(value, 1)}${suffix}`;
  return `f = ${say(focalLength)} · d = ${say(objectDistance)} · d′ = ${distance === undefined ? '∞' : say(distance)}`;
}

export function describeRayOpticsBench(data: RayOpticsBenchData): string {
  const lens = data.focalLength > 0 ? 'hội tụ' : 'phân kỳ';
  const { magnification: k, virtual } = imageOf(data);
  const setup = `Vật AB đặt trước thấu kính ${lens}: ${readoutOf(data)}.`;
  if (k === undefined) return `${setup} Vật nằm ở tiêu điểm nên hai tia ló song song, ảnh ở vô cực.`;
  const size = Math.abs(Math.abs(k) - 1) < 1e-9 ? 'cao bằng vật' : Math.abs(k) > 1 ? 'lớn hơn vật' : 'nhỏ hơn vật';
  return `${setup} Ảnh A′B′ là ảnh ${virtual ? 'ảo' : 'thật'}, ${k > 0 ? 'cùng chiều' : 'ngược chiều'} và ${size}, độ phóng đại k = ${formatNumberVi(k, 2)}.`;
}
