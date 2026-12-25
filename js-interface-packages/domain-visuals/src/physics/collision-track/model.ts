/** Động lượng và động năng của hệ, dùng chung cho phép kiểm, mô tả và hình vẽ. */
import type { CollisionBody, CollisionTrackData } from './types.js';

export const MAX_BODY_LABEL = 8;
export const MAX_UNIT = 6;
/** Số liệu thường đã làm tròn. */
export const TOLERANCE = 0.01;

export function totalsOf({ bodies }: CollisionTrackData) {
  const sum = (value: (body: CollisionBody) => number) => bodies.reduce((total, body) => total + value(body), 0);
  return {
    pBefore: sum((b) => b.mass * b.velocityBefore),
    pAfter: sum((b) => b.mass * b.velocityAfter),
    kBefore: sum((b) => 0.5 * b.mass * b.velocityBefore ** 2),
    kAfter: sum((b) => 0.5 * b.mass * b.velocityAfter ** 2),
    /** Cỡ của động lượng, để so sai số cả khi tổng bằng 0. */
    pScale: Math.max(
      sum((b) => b.mass * Math.abs(b.velocityBefore)),
      sum((b) => b.mass * Math.abs(b.velocityAfter)),
    ),
  };
}

/** Đơn vị của động lượng và động năng suy từ đơn vị khối lượng, vận tốc; thiếu một trong hai thì bỏ trống. */
export function unitsOf({ massUnit, velocityUnit }: CollisionTrackData) {
  if (!massUnit || !velocityUnit) return { momentum: '', energy: '' };
  const squared = /[/·]/.test(velocityUnit) ? `(${velocityUnit})²` : `${velocityUnit}²`;
  return {
    momentum: `${massUnit}·${velocityUnit}`,
    energy: massUnit === 'kg' && velocityUnit === 'm/s' ? 'J' : `${massUnit}·${squared}`,
  };
}

/** Sau va chạm hai vật cùng vận tốc (dính nhau) mà động năng giảm là va chạm mềm. */
export function kindText(data: CollisionTrackData): string {
  const [left, right] = data.bodies;
  const { kBefore, kAfter } = totalsOf(data);
  const together = Math.abs(left.velocityAfter - right.velocityAfter) <= TOLERANCE * Math.abs(left.velocityBefore - right.velocityBefore);
  if (together && kBefore - kAfter > TOLERANCE * kBefore) return 'mềm';
  if (data.elastic === undefined) return '';
  return data.elastic ? 'đàn hồi' : 'không đàn hồi';
}
