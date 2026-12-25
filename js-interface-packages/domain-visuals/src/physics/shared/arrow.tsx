import type { ReactElement } from 'react';
import type { Point2D } from '../../geometry-utils.js';

export interface ArrowProps {
  readonly from: Point2D;
  readonly to: Point2D;
  readonly stroke: string;
  readonly strokeWidth: number;
  /** ID của `ArrowMarker` trong `<defs>`. */
  readonly markerId: string;
  /** Độ dài đầu mũi tên (px), bằng `size` của `ArrowMarker` nhân độ dày nét. */
  readonly head: number;
  readonly part: string;
  readonly dash?: string;
}

/** Mũi tên có đỉnh nằm đúng điểm `to`: `ArrowMarker` nhô ra 0,15 đầu mũi tên nên nét được rút bớt chừng đó. */
export function Arrow({ from, to, stroke, strokeWidth, markerId, head, part, dash }: ArrowProps): ReactElement | null {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  if (length < Math.max(3, head * 0.3)) return null;
  const keep = 1 - (head * 0.15) / length;
  return (
    <line
      data-part={part}
      x1={from.x}
      y1={from.y}
      x2={from.x + (to.x - from.x) * keep}
      y2={from.y + (to.y - from.y) * keep}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeDasharray={dash}
      markerEnd={`url(#${markerId})`}
    />
  );
}
