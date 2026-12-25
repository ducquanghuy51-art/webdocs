/** Động lượng và động năng của hệ, dùng chung cho phép kiểm, mô tả và hình vẽ. */
import type { CollisionBody, CollisionTrackData } from './types.js';

export const MAX_BODY_LABEL = 8;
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

export function kindText({ elastic }: CollisionTrackData): string {
  if (elastic === undefined) return '';
  return elastic ? 'đàn hồi' : 'không đàn hồi';
}
