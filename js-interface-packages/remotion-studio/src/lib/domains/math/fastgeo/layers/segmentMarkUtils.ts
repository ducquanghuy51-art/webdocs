export interface SegmentTickLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/**
 * Computes equal-length congruence tick mark coordinates centered on a segment.
 */
export function computeSegmentTickLines(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  tickCount: number,
  tickLength = 14,
  tickSpacing = 7
): SegmentTickLine[] {
  if (tickCount <= 0) {
    return [];
  }
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;

  const halfTick = tickLength / 2;
  const halfSpan = ((tickCount - 1) * tickSpacing) / 2;
  const ticks: SegmentTickLine[] = [];

  for (let i = 0; i < tickCount; i++) {
    const offset = -halfSpan + i * tickSpacing;
    const cx = mx + ux * offset;
    const cy = my + uy * offset;
    ticks.push({
      x1: cx - nx * halfTick,
      y1: cy - ny * halfTick,
      x2: cx + nx * halfTick,
      y2: cy + ny * halfTick,
    });
  }
  return ticks;
}
