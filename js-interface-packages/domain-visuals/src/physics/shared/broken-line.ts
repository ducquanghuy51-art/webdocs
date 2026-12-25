import type { Box, Segment } from '../../label-layout.js';

/** Đoạn thẳng song song với trục `axis`, đứt ở những chỗ đi qua nhãn. */
export function breakAround(axis: 'x' | 'y', at: number, start: number, end: number, boxes: readonly Box[]): Segment[] {
  const spans = boxes
    .map(({ x, y, width, height }) => (axis === 'x' ? [y, height, x, width] : [x, width, y, height]))
    .filter(([across, thickness]) => at > across - 2 && at < across + thickness + 2)
    .map(([, , from, length]) => [from - 6, from + length + 6] as const)
    .sort(([a], [b]) => a - b);
  const pieces: Segment[] = [];
  let cursor = start;
  for (const [from, to] of [...spans, [end, end] as const]) {
    if (from > cursor + 4) {
      const stop = Math.min(from, end);
      pieces.push(axis === 'x' ? [{ x: cursor, y: at }, { x: stop, y: at }] : [{ x: at, y: cursor }, { x: at, y: stop }]);
    }
    cursor = Math.max(cursor, to);
  }
  return pieces;
}
