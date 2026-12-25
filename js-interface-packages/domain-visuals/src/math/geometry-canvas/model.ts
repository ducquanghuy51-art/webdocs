import type { GeometryAngle, GeometryPoint } from './types.js';

export const pointsById = (points: readonly GeometryPoint[]) => new Map(points.map((point) => [point.id, point]));

/** Số đo góc (độ) tại đỉnh `at`, tính từ tọa độ. */
export function angleDegrees({ from, at, to }: GeometryAngle, points: ReadonlyMap<string, GeometryPoint>): number {
  const [a, vertex, b] = [from, at, to].map((id) => points.get(id)!);
  const turn = Math.atan2(b.y - vertex.y, b.x - vertex.x) - Math.atan2(a.y - vertex.y, a.x - vertex.x);
  const degrees = Math.abs((turn * 180) / Math.PI);
  return degrees > 180 ? 360 - degrees : degrees;
}

export const isRightAngle = (degrees: number) => Math.abs(degrees - 90) < 0.1;
