import type { Point2D, ViewportRect } from './geometry-utils.js';

/** Hộp chữ nhật trong tọa độ của SVG, gốc ở góc trên trái. */
export type Box = ViewportRect;
export type Segment = readonly [Point2D, Point2D];

const NARROW = /[ijltfrI.,:;'|!()[\] ]/;
const WIDE = /[mwMWĐ@%≈→∞]/;

/** Ước lượng bề rộng chữ khi không đo được bằng trình duyệt (vẽ ở máy chủ, xuất video). */
export function estimateTextWidth(text: string, fontSize: number, mono = false): number {
  const chars = [...text.normalize('NFC')];
  if (mono) return chars.length * fontSize * 0.6;
  const units = chars.reduce((sum, char) => {
    if (NARROW.test(char)) return sum + 0.33;
    if (WIDE.test(char)) return sum + 0.88;
    return sum + (char !== char.toLowerCase() ? 0.7 : 0.57);
  }, 0);
  return units * fontSize;
}

/** Hộp nhỏ nhất chứa mọi hộp; danh sách rỗng trả về `undefined`. */
export function unionBoxes(boxes: readonly Box[]): Box | undefined {
  if (boxes.length === 0) return undefined;
  const x = Math.min(...boxes.map((box) => box.x));
  const y = Math.min(...boxes.map((box) => box.y));
  return {
    x,
    y,
    width: Math.max(...boxes.map((box) => box.x + box.width)) - x,
    height: Math.max(...boxes.map((box) => box.y + box.height)) - y,
  };
}

function overlapArea(a: Box, b: Box): number {
  const width = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
  const height = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
  return width > 0 && height > 0 ? width * height : 0;
}

/** Độ dài phần đoạn thẳng nằm trong hộp (cắt theo Liang–Barsky). */
function lengthInside([from, to]: Segment, box: Box): number {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  let enter = 0;
  let exit = 1;
  const sides = [
    [-dx, from.x - box.x],
    [dx, box.x + box.width - from.x],
    [-dy, from.y - box.y],
    [dy, box.y + box.height - from.y],
  ];
  for (const [direction, distance] of sides) {
    if (direction === 0) {
      if (distance < 0) return 0;
    } else if (direction < 0) {
      enter = Math.max(enter, distance / direction);
    } else {
      exit = Math.min(exit, distance / direction);
    }
  }
  return exit > enter ? (exit - enter) * Math.hypot(dx, dy) : 0;
}

export interface LabelRequest {
  /** Điểm mà nhãn gọi tên. */
  readonly at: Point2D;
  readonly width: number;
  readonly height: number;
  /** Hướng muốn đặt trước, tính bằng độ theo chiều kim đồng hồ từ bên phải: 0 phải, 90 dưới, 180 trái, 270 trên. */
  readonly preferredDeg?: number;
  /** Khoảng hở từ điểm tới mép nhãn. */
  readonly gap?: number;
}

export interface LabelObstacles {
  readonly boxes?: readonly Box[];
  readonly segments?: readonly Segment[];
}

export interface PlacedLabel {
  /** Tâm nhãn: vẽ với `textAnchor="middle"` và `dominantBaseline="middle"`. */
  readonly x: number;
  readonly y: number;
  readonly box: Box;
  /** `false` khi không còn chỗ trống: nhãn vẫn chạm vật khác hoặc ra ngoài khung. */
  readonly clear: boolean;
}

/**
 * Đặt nhãn quanh điểm của nó sao cho không đè nhãn khác, không cắt nét và không ra ngoài khung.
 * Thử tám hướng ở ba khoảng cách, theo thứ tự danh sách; cùng đầu vào luôn cho cùng kết quả.
 */
export function placeLabels(
  labels: readonly LabelRequest[],
  bounds: Box,
  { boxes = [], segments = [] }: LabelObstacles = {},
): readonly PlacedLabel[] {
  const taken: Box[] = [...boxes];
  return labels.map(({ at, width, height, preferredDeg = 315, gap = 6 }) => {
    let best: PlacedLabel | undefined;
    let bestCost = Infinity;
    for (const [ring, distance] of [gap, gap * 2.2, gap * 4].entries()) {
      for (const [turn, offset] of [0, 45, -45, 90, -90, 135, -135, 180].entries()) {
        const angle = ((preferredDeg + offset) * Math.PI) / 180;
        const ux = Math.cos(angle);
        const uy = Math.sin(angle);
        const x = at.x + ux * (distance + width / 2);
        const y = at.y + uy * (distance + height / 2);
        const box = { x: x - width / 2, y: y - height / 2, width, height };
        const hidden =
          width * height - overlapArea(box, bounds) +
          taken.reduce((sum, other) => sum + overlapArea(box, other), 0) +
          segments.reduce((sum, segment) => sum + lengthInside(segment, box) * 4, 0);
        const cost = hidden * 100 + ring * 8 + turn;
        if (cost < bestCost) {
          bestCost = cost;
          best = { x, y, box, clear: hidden < 1e-6 };
        }
      }
    }
    taken.push(best!.box);
    return best!;
  });
}
