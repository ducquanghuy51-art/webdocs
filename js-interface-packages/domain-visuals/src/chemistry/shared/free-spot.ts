import type { Point2D } from '../../geometry-utils.js';
import type { Box, Segment } from '../../label-layout.js';

const SAMPLE_STEP = 5;
const GRID = 36;

export interface FreeSpotRequest {
  readonly width: number;
  readonly height: number;
  /** Nhãn phải nằm trọn trong vùng này. */
  readonly bounds: Box;
  readonly segments?: readonly Segment[];
  readonly boxes?: readonly Box[];
  /** Khoảng hở đủ dùng: từ mức này trở lên thì chỉ còn xét gần hay xa `near`. */
  readonly enough?: number;
  readonly near?: Point2D;
  /** Điều kiện thêm cho bốn góc và tâm của nhãn, ví dụ phải nằm trong một vùng pha. */
  readonly accepts?: (point: Point2D) => boolean;
}

export interface FreeSpot {
  readonly x: number;
  readonly y: number;
  readonly box: Box;
  /** Khoảng hở tới vật gần nhất; 0 là đang chạm. */
  readonly clearance: number;
  /** Khoảng cách từ `near` tới mép nhãn; 0 khi không cho `near`. */
  readonly distance: number;
}

const distanceToBox = ({ x, y }: Point2D, box: Box) =>
  Math.hypot(Math.max(box.x - x, 0, x - box.x - box.width), Math.max(box.y - y, 0, y - box.y - box.height));

const distanceBetween = (a: Box, b: Box) =>
  Math.hypot(Math.max(a.x - b.x - b.width, b.x - a.x - a.width, 0), Math.max(a.y - b.y - b.height, b.y - a.y - a.height, 0));

/**
 * Tìm chỗ trống cho một nhãn lớn, khi tám hướng quanh điểm của `placeLabels` không đủ chỗ.
 * Trả về tâm nhãn thoáng nhất, hoặc gần `near` nhất trong các chỗ đủ thoáng; `undefined` khi không vừa.
 */
export function findFreeSpot({
  width,
  height,
  bounds,
  segments = [],
  boxes = [],
  enough = Infinity,
  near,
  accepts = () => true,
}: FreeSpotRequest): FreeSpot | undefined {
  const dots = segments.flatMap(([from, to]) => {
    const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / SAMPLE_STEP));
    return Array.from({ length: steps + 1 }, (_, i) => ({
      x: from.x + ((to.x - from.x) * i) / steps,
      y: from.y + ((to.y - from.y) * i) / steps,
    }));
  });
  const [spanX, spanY] = [bounds.width - width, bounds.height - height];
  if (spanX < 0 || spanY < 0) return undefined;
  let best: FreeSpot | undefined;
  let bestScore = -Infinity;
  for (let i = 0; i <= GRID; i += 1) {
    for (let j = 0; j <= GRID; j += 1) {
      const box = { x: bounds.x + (spanX * i) / GRID, y: bounds.y + (spanY * j) / GRID, width, height };
      const center = { x: box.x + width / 2, y: box.y + height / 2 };
      const corners = [0, width].flatMap((dx) => [0, height].map((dy) => ({ x: box.x + dx, y: box.y + dy })));
      if (![center, ...corners].every(accepts)) continue;
      const clearance = Math.min(
        ...dots.map((dot) => distanceToBox(dot, box)),
        ...boxes.map((other) => distanceBetween(box, other)),
        1e4,
      );
      const distance = near ? distanceToBox(near, box) : 0;
      // Gần như nhau thì chọn nhãn có tâm cân với điểm.
      const drift = near ? Math.hypot(center.x - near.x, center.y - near.y) * 0.15 : 0;
      const score = Math.min(clearance, enough) * 1000 - distance - drift;
      if (score > bestScore) {
        bestScore = score;
        best = { ...center, box, clearance, distance };
      }
    }
  }
  return best;
}
