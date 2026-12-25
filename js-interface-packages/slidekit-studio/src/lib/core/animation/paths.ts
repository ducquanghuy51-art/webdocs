export interface Point2D {
  x: number;
  y: number;
}

export interface LineRangeBand {
  /** 0-based start row index inside the code block. */
  startIdx: number;
  /** 0-based inclusive end row index inside the code block. */
  endIdx: number;
  /** Number of contiguous lines covered by this band. */
  lineCount: number;
}

/**
 * Evaluates and samples a quadratic Bezier curve from `p0` to `p2` via control point `p1`.
 * Returns `steps + 1` points evenly spaced in parameter `t ∈ [0, 1]`.
 */
export function sampleQuadraticBezier(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  steps = 12,
): Point2D[] {
  const safeSteps = Math.max(2, Math.min(64, Math.floor(steps)));
  const points: Point2D[] = [];
  for (let i = 0; i <= safeSteps; i += 1) {
    const t = i / safeSteps;
    const inv = 1 - t;
    const x = inv * inv * p0.x + 2 * inv * t * p1.x + t * t * p2.x;
    const y = inv * inv * p0.y + 2 * inv * t * p1.y + t * t * p2.y;
    points.push({
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
    });
  }
  return points;
}

/**
 * Evaluates and samples a cubic Bezier curve from `p0` to `p3` via `p1` and `p2`.
 */
export function sampleCubicBezier(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
  steps = 16,
): Point2D[] {
  const safeSteps = Math.max(2, Math.min(64, Math.floor(steps)));
  const points: Point2D[] = [];
  for (let i = 0; i <= safeSteps; i += 1) {
    const t = i / safeSteps;
    const inv = 1 - t;
    const x =
      inv * inv * inv * p0.x +
      3 * inv * inv * t * p1.x +
      3 * inv * t * t * p2.x +
      t * t * t * p3.x;
    const y =
      inv * inv * inv * p0.y +
      3 * inv * inv * t * p1.y +
      3 * inv * t * t * p2.y +
      t * t * t * p3.y;
    points.push({
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
    });
  }
  return points;
}

/**
 * Computes an aesthetically balanced quadratic Bezier control point for a parabolic arc
 * connecting `from` to `to`, bowing perpendicular to the chord by `curvaturePx`.
 */
export function buildArcControlPoint(
  from: Point2D,
  to: Point2D,
  curvaturePx = 42,
): Point2D {
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const chordLen = Math.hypot(dx, dy);

  if (chordLen < 1) {
    return { x: Number(midX.toFixed(2)), y: Number((midY - curvaturePx).toFixed(2)) };
  }

  // Perpendicular normal biased upward so horizontal arcs lift gracefully
  let nx = -dy / chordLen;
  let ny = dx / chordLen;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }

  return {
    x: Number((midX + nx * curvaturePx).toFixed(2)),
    y: Number((midY + ny * curvaturePx).toFixed(2)),
  };
}

/**
 * Samples a closed elliptical orbit centered at `(0, 0)` with semi-axes `(radiusX, radiusY)`.
 * First and last points match exactly so infinite loop transitions are seamless.
 */
export function sampleEllipticalOrbit(
  radiusX: number,
  radiusY: number,
  steps = 24,
  startAngleDeg = -90,
  clockwise = true,
): Point2D[] {
  const safeSteps = Math.max(8, Math.min(72, Math.floor(steps)));
  const safeRx = Math.max(0, radiusX);
  const safeRy = Math.max(0, radiusY);
  const startRad = (startAngleDeg * Math.PI) / 180;
  const dir = clockwise ? 1 : -1;

  const points: Point2D[] = [];
  for (let i = 0; i <= safeSteps; i += 1) {
    const angle = startRad + dir * ((i / safeSteps) * Math.PI * 2);
    const rawX = Number((Math.cos(angle) * safeRx).toFixed(2));
    const rawY = Number((Math.sin(angle) * safeRy).toFixed(2));
    points.push({
      x: rawX === 0 ? 0 : rawX,
      y: rawY === 0 ? 0 : rawY,
    });
  }
  return points;
}

/**
 * Builds an SVG `d` path string for a quadratic arc between `from`, `control`, and `to`.
 */
export function buildQuadraticSvgPath(
  from: Point2D,
  control: Point2D,
  to: Point2D,
): string {
  return `M ${from.x} ${from.y} Q ${control.x} ${control.y} ${to.x} ${to.y}`;
}

/**
 * Computes 2D diagonal wave stagger delay (ms) for architectural grid choreography
 * (`stagger-cascade-grid`). Default golden-ratio spacing is `55ms`.
 */
export function computeGridCascadeDelayMs(
  index: number,
  columns = 3,
  staggerMs = 55,
  origin: 'top-left' | 'top-right' | 'center' = 'top-left',
  totalItems?: number,
): number {
  const safeIndex = Math.max(0, Math.floor(index));
  const safeCols = Math.max(1, Math.floor(columns));
  const safeStagger = Math.max(0, Math.min(240, Math.round(staggerMs)));

  const row = Math.floor(safeIndex / safeCols);
  const col = safeIndex % safeCols;

  if (origin === 'top-right') {
    const distance = row + (safeCols - 1 - col);
    return distance * safeStagger;
  }

  if (origin === 'center') {
    const count = Math.max(safeIndex + 1, totalItems ?? safeCols);
    const totalRows = Math.ceil(count / safeCols);
    const centerRow = (totalRows - 1) / 2;
    const centerCol = (safeCols - 1) / 2;
    const distance = Math.hypot(row - centerRow, col - centerCol);
    return Math.round(distance * safeStagger);
  }

  // 'top-left' diagonal wave (row + col)
  return (row + col) * safeStagger;
}

/**
 * Groups 1-based highlighted line numbers into sorted contiguous 0-based row bands
 * for smooth `code-line-spotlight` gliding inside `<SlideCodeBlock />`.
 */
export function computeContiguousLineRanges(
  activeLines: Set<number>,
  startLine: number,
  totalLines: number,
): LineRangeBand[] {
  if (activeLines.size === 0 || totalLines <= 0) return [];

  const indices: number[] = [];
  for (let i = 0; i < totalLines; i += 1) {
    if (activeLines.has(startLine + i)) {
      indices.push(i);
    }
  }

  if (indices.length === 0) return [];

  const bands: LineRangeBand[] = [];
  let bandStart = indices[0];
  let bandEnd = indices[0];

  for (let i = 1; i < indices.length; i += 1) {
    const current = indices[i];
    if (current === bandEnd + 1) {
      bandEnd = current;
    } else {
      bands.push({
        startIdx: bandStart,
        endIdx: bandEnd,
        lineCount: bandEnd - bandStart + 1,
      });
      bandStart = current;
      bandEnd = current;
    }
  }

  bands.push({
    startIdx: bandStart,
    endIdx: bandEnd,
    lineCount: bandEnd - bandStart + 1,
  });

  return bands;
}
