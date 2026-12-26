import { type ChartPoint2D, roundCoord } from '../utils';

function niceStepNumber(range: number, round: boolean): number {
  const exponent = Math.floor(Math.log10(range));
  const fraction = range / Math.pow(10, exponent);
  let niceFraction: number;

  if (round) {
    if (fraction < 1.5) niceFraction = 1;
    else if (fraction < 3) niceFraction = 2;
    else if (fraction < 7) niceFraction = 5;
    else niceFraction = 10;
  } else {
    if (fraction <= 1) niceFraction = 1;
    else if (fraction <= 2) niceFraction = 2;
    else if (fraction <= 5) niceFraction = 5;
    else niceFraction = 10;
  }

  return niceFraction * Math.pow(10, exponent);
}

/**
 * Computes human-readable axis bounds and tick values using Heckbert's nice-numbers algorithm.
 */
export function computeNiceTicks(
  rawMin: number,
  rawMax: number,
  targetCount = 5,
): { min: number; max: number; step: number; ticks: number[] } {
  const safeCount = Math.max(2, Math.min(12, Math.floor(targetCount)));
  let lo = Number.isFinite(rawMin) ? rawMin : 0;
  let hi = Number.isFinite(rawMax) ? rawMax : 100;

  if (lo > hi) {
    const tmp = lo;
    lo = hi;
    hi = tmp;
  }
  if (lo === hi) {
    const pad = lo === 0 ? 10 : Math.abs(lo) * 0.2;
    lo = lo >= 0 ? Math.max(0, lo - pad) : lo - pad;
    hi += pad;
  }

  const range = niceStepNumber(hi - lo, false);
  const step = niceStepNumber(range / (safeCount - 1), true);
  const niceMin = Math.floor(lo / step) * step;
  const niceMax = Math.ceil(hi / step) * step;

  const ticks: number[] = [];
  const precision = Math.max(0, -Math.floor(Math.log10(step)) + 2);
  const factor = Math.pow(10, precision);

  for (let val = niceMin; val <= niceMax + step * 0.5; val += step) {
    const rounded = Math.round(val * factor) / factor;
    ticks.push(Object.is(rounded, -0) ? 0 : rounded);
    if (ticks.length > 24) break;
  }

  return {
    min: ticks[0] ?? niceMin,
    max: ticks[ticks.length - 1] ?? niceMax,
    step,
    ticks,
  };
}

/**
 * Builds a clean polyline SVG path (`M ... L ...`) from 2D points.
 */
export function buildLinearPath(points: readonly ChartPoint2D[]): string {
  if (points.length === 0) return '';
  return points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${roundCoord(pt.x)} ${roundCoord(pt.y)}`)
    .join(' ');
}

/**
 * Builds a smooth Fritsch–Carlson monotone cubic Bezier SVG path that passes
 * through every data point without introducing artificial overshoot peaks.
 */
export function buildMonotoneSplinePath(points: readonly ChartPoint2D[]): string {
  const n = points.length;
  if (n === 0) return '';
  if (n === 1) return `M ${roundCoord(points[0].x)} ${roundCoord(points[0].y)}`;
  if (n === 2) return buildLinearPath(points);

  const dx: number[] = new Array(n - 1);
  const dy: number[] = new Array(n - 1);
  const slopes: number[] = new Array(n - 1);

  for (let i = 0; i < n - 1; i += 1) {
    dx[i] = points[i + 1].x - points[i].x;
    dy[i] = points[i + 1].y - points[i].y;
    slopes[i] = dx[i] === 0 ? 0 : dy[i] / dx[i];
  }

  const tangents: number[] = new Array(n);
  tangents[0] = slopes[0];
  tangents[n - 1] = slopes[n - 2];

  for (let i = 1; i < n - 1; i += 1) {
    if (slopes[i - 1] * slopes[i] <= 0) {
      tangents[i] = 0;
    } else {
      const common = dx[i - 1] + dx[i];
      tangents[i] =
        (3 * common) /
        ((common + dx[i]) / slopes[i - 1] + (common + dx[i - 1]) / slopes[i]);
    }
  }

  const segments: string[] = [`M ${roundCoord(points[0].x)} ${roundCoord(points[0].y)}`];
  for (let i = 0; i < n - 1; i += 1) {
    const segDx = dx[i] / 3;
    const c1x = points[i].x + segDx;
    const c1y = points[i].y + tangents[i] * segDx;
    const c2x = points[i + 1].x - segDx;
    const c2y = points[i + 1].y - tangents[i + 1] * segDx;
    segments.push(
      `C ${roundCoord(c1x)} ${roundCoord(c1y)}, ${roundCoord(c2x)} ${roundCoord(c2y)}, ${roundCoord(points[i + 1].x)} ${roundCoord(points[i + 1].y)}`,
    );
  }

  return segments.join(' ');
}

/**
 * Builds a closed SVG area path beneath a curve down to `baselineY`.
 */
export function buildAreaPath(
  points: readonly ChartPoint2D[],
  baselineY: number,
  smooth = true,
): string {
  if (points.length < 2) return '';
  const linePath = smooth ? buildMonotoneSplinePath(points) : buildLinearPath(points);
  const first = points[0];
  const last = points[points.length - 1];
  return `${linePath} L ${roundCoord(last.x)} ${roundCoord(baselineY)} L ${roundCoord(first.x)} ${roundCoord(baselineY)} Z`;
}

/**
 * Computes Ordinary Least Squares (OLS) linear regression (`y = slope * x + intercept`) and R².
 */
export function computeLinearRegression(
  points: readonly ChartPoint2D[],
): { slope: number; intercept: number; r2: number } | null {
  const n = points.length;
  if (n < 2) return null;

  let sumX = 0;
  let sumY = 0;
  for (const pt of points) {
    sumX += pt.x;
    sumY += pt.y;
  }
  const meanX = sumX / n;
  const meanY = sumY / n;

  let ssXX = 0;
  let ssYY = 0;
  let ssXY = 0;
  for (const pt of points) {
    const dx = pt.x - meanX;
    const dy = pt.y - meanY;
    ssXX += dx * dx;
    ssYY += dy * dy;
    ssXY += dx * dy;
  }

  if (ssXX === 0) return null;

  const slope = ssXY / ssXX;
  const intercept = meanY - slope * meanX;
  const r2 = ssYY === 0 ? 1 : Math.min(1, Math.max(0, (ssXY * ssXY) / (ssXX * ssYY)));

  return { slope, intercept, r2 };
}

/**
 * Formats a numeric chart/KPI value cleanly with optional unit suffix and fixed precision.
 */
export function formatMetricValue(
  value: number,
  unit = '',
  decimals?: number,
): string {
  if (!Number.isFinite(value)) return '—';
  let formatted: string;

  if (typeof decimals === 'number') {
    formatted = value.toFixed(Math.max(0, Math.min(6, decimals)));
  } else if (Math.abs(value) >= 1_000_000) {
    formatted = `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  } else if (Math.abs(value) >= 10_000) {
    formatted = `${(value / 1_000).toFixed(1).replace(/\.0$/, '')}k`;
  } else if (Number.isInteger(value)) {
    // Không chèn dấu ngăn hàng nghìn: tiếng Việt đọc "2,016" thành số thập phân.
    formatted = String(value);
  } else {
    formatted = value.toFixed(1).replace(/\.0$/, '');
  }

  if (!unit) return formatted;
  const needsSpace = unit !== '%' && !unit.startsWith(' ');
  return `${formatted}${needsSpace ? ' ' : ''}${unit}`;
}
