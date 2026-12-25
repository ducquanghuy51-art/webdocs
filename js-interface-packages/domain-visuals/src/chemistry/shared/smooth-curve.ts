import type { Point2D } from '../../geometry-utils.js';

/**
 * Đường nối trơn qua mọi điểm (nội suy bậc ba đơn điệu Fritsch–Carlson): giữa hai điểm liền nhau,
 * đường không bao giờ vượt ra ngoài hai giá trị đó. `points` có `x` tăng dần.
 */
export function monotoneCurve(points: readonly Point2D[]): (x: number) => number {
  const n = points.length;
  if (n === 1) return () => points[0].y;
  const widths = points.slice(1).map((point, i) => point.x - points[i].x);
  const slopes = points.slice(1).map((point, i) => (point.y - points[i].y) / widths[i]);
  const tangents = points.map((_, i) => {
    if (i === 0) return slopes[0];
    if (i === n - 1) return slopes[n - 2];
    const [before, after] = [slopes[i - 1], slopes[i]];
    if (before * after <= 0) return 0;
    const [w1, w2] = [2 * widths[i] + widths[i - 1], widths[i] + 2 * widths[i - 1]];
    return (w1 + w2) / (w1 / before + w2 / after);
  });
  return (x) => {
    if (x <= points[0].x) return points[0].y;
    if (x >= points[n - 1].x) return points[n - 1].y;
    let i = 0;
    while (x > points[i + 1].x) i += 1;
    const h = widths[i];
    const s = (x - points[i].x) / h;
    const r = 1 - s;
    return (
      (1 + 2 * s) * r * r * points[i].y +
      s * r * r * h * tangents[i] +
      s * s * (3 - 2 * s) * points[i + 1].y -
      s * s * r * h * tangents[i + 1]
    );
  };
}

/** `count + 1` số cách đều từ `from` đến `to`. */
export const spread = (from: number, to: number, count: number): readonly number[] =>
  Array.from({ length: count + 1 }, (_, i) => from + ((to - from) * i) / count);

export const toSegments = (points: readonly Point2D[]): readonly (readonly [Point2D, Point2D])[] =>
  points.slice(1).map((point, i) => [points[i], point] as const);

export const toPath = (points: readonly Point2D[]): string =>
  points.map(({ x, y }, i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');
