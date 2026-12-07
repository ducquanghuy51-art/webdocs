export interface Point2D {
  x: number;
  y: number;
}

/**
 * Map a scalar value from a mathematical domain [min, max]
 * to a target SVG pixel range [outMin, outMax].
 */
export const mapDomainToSvg = (
  value: number,
  domain: [number, number],
  range: [number, number]
): number => {
  const [dMin, dMax] = domain;
  const [rMin, rMax] = range;
  const span = dMax - dMin;
  if (span === 0) {
    return rMin;
  }
  const ratio = (value - dMin) / span;
  return rMin + ratio * (rMax - rMin);
};

/**
 * Compute deterministic Euclidean length of a polyline in SVG pixel space.
 */
export const computePolylineLength = (points: readonly Point2D[]): number => {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    total += Math.hypot(dx, dy);
  }
  return total;
};

/**
 * Generate clean 1 / 2 / 5 * 10^k tick values for an arbitrary numeric domain.
 * Excludes 0 by default so the origin label can be rendered separately.
 */
export const niceTickValues = (
  domain: [number, number],
  targetCount = 7,
  customStep?: number
): number[] => {
  const [rawMin, rawMax] = domain;
  const min = Math.min(rawMin, rawMax);
  const max = Math.max(rawMin, rawMax);
  const span = max - min;
  if (span <= 0 || !Number.isFinite(span)) {
    return [];
  }

  let step = customStep;
  if (!step || step <= 0) {
    const rough = span / Math.max(2, targetCount);
    const mag = Math.pow(10, Math.floor(Math.log10(rough)));
    const norm = rough / mag;
    if (norm <= 1.5) {
      step = 1 * mag;
    } else if (norm <= 3.5) {
      step = 2 * mag;
    } else if (norm <= 7.5) {
      step = 5 * mag;
    } else {
      step = 10 * mag;
    }
  }

  const ticks: number[] = [];
  const firstIdx = Math.ceil(min / step - 1e-9);
  const lastIdx = Math.floor(max / step + 1e-9);
  const maxIterations = 200;

  for (let i = firstIdx; i <= lastIdx && ticks.length < maxIterations; i++) {
    const raw = i * step;
    // Eliminate floating-point noise like 0.30000000000000004
    const rounded = Number(raw.toPrecision(10));
    if (Math.abs(rounded) > step * 1e-6) {
      ticks.push(rounded);
    }
  }

  return ticks;
};

const gcd = (a: number, b: number): number => {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
};

/**
 * Format a numeric multiple of pi into clean LaTeX (e.g. -\frac{\pi}{2}, \pi, \frac{3\pi}{2}).
 */
export const formatPiLatex = (value: number, denominator = 2): string => {
  const k = Math.round((value / Math.PI) * denominator);
  if (k === 0) {
    return '0';
  }
  const divisor = gcd(k, denominator);
  const num = k / divisor;
  const den = denominator / divisor;
  const sign = num < 0 ? '-' : '';
  const absNum = Math.abs(num);

  if (den === 1) {
    return absNum === 1 ? `${sign}\\pi` : `${sign}${absNum}\\pi`;
  }
  const numPart = absNum === 1 ? '\\pi' : `${absNum}\\pi`;
  return `${sign}\\frac{${numPart}}{${den}}`;
};

/**
 * Generate pi-based tick values and LaTeX labels for trigonometric domains.
 */
export const piTickValues = (
  domain: [number, number],
  stepInPi = 0.5
): Array<{value: number; latex: string}> => {
  const [rawMin, rawMax] = domain;
  const min = Math.min(rawMin, rawMax);
  const max = Math.max(rawMin, rawMax);
  const step = Math.PI * stepInPi;
  if (step <= 0 || max <= min) {
    return [];
  }

  const denominator = Math.max(1, Math.round(1 / stepInPi));
  const firstIdx = Math.ceil(min / step - 1e-9);
  const lastIdx = Math.floor(max / step + 1e-9);
  const result: Array<{value: number; latex: string}> = [];

  for (let i = firstIdx; i <= lastIdx && result.length < 100; i++) {
    if (i === 0) {
      continue;
    }
    const val = i * step;
    result.push({
      value: val,
      latex: formatPiLatex(val, denominator),
    });
  }

  return result;
};

/**
 * Sample y = fn(x) into one or more continuous SVG polyline segments,
 * automatically splitting across NaN/Infinity, explicit vertical asymptotes,
 * and steep asymptotic jumps.
 */
export const sampleCurveSegments = (
  fn: (x: number) => number,
  fromX: number,
  toX: number,
  samples: number,
  yDomain: [number, number],
  toSvgX: (x: number) => number,
  toSvgY: (y: number) => number,
  options?: {
    asymptotes?: number[];
    jumpThreshold?: number;
  }
): Point2D[][] => {
  const safeSamples = Math.max(2, samples);
  const [yMin, yMax] = yDomain;
  const ySpan = Math.max(1e-6, Math.abs(yMax - yMin));
  const jumpThreshold = options?.jumpThreshold ?? ySpan * 0.85;
  const asymptotes = options?.asymptotes ?? [];
  const stepX = Math.abs(toX - fromX) / safeSamples;
  const asymptoteEps = stepX * 0.65;

  const segments: Point2D[][] = [];
  let current: Point2D[] = [];
  let prevX: number | null = null;
  let prevY: number | null = null;

  const flush = () => {
    if (current.length >= 2) {
      segments.push(current);
    }
    current = [];
  };

  for (let i = 0; i <= safeSamples; i++) {
    const x = fromX + ((toX - fromX) * i) / safeSamples;

    const nearAsymptote = asymptotes.some((a) => Math.abs(x - a) < asymptoteEps);
    const crossedAsymptote =
      prevX !== null &&
      asymptotes.some((a) => (prevX! < a && x > a) || (prevX! > a && x < a));

    if (nearAsymptote || crossedAsymptote) {
      flush();
      prevX = x;
      prevY = null;
      continue;
    }

    const y = fn(x);
    if (!Number.isFinite(y)) {
      flush();
      prevX = x;
      prevY = null;
      continue;
    }

    // Clamp extreme values slightly outside the domain so SVG path coordinates remain bounded
    const clampPad = ySpan * 2;
    const isWildlyOut = y < Math.min(yMin, yMax) - clampPad || y > Math.max(yMin, yMax) + clampPad;
    if (isWildlyOut) {
      flush();
      prevX = x;
      prevY = null;
      continue;
    }

    if (prevY !== null && Math.abs(y - prevY) > jumpThreshold) {
      flush();
    }

    current.push({x: toSvgX(x), y: toSvgY(y)});
    prevX = x;
    prevY = y;
  }

  flush();
  return segments;
};

/**
 * Clip an infinite line (or ray starting at p1 through p2) to a rectangular SVG box.
 * Returns null if the line/ray does not intersect the box.
 */
export const clipLineToBox = (
  p1: Point2D,
  p2: Point2D,
  box: {left: number; right: number; top: number; bottom: number},
  isRay = false
): [Point2D, Point2D] | null => {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  if (Math.hypot(dx, dy) < 1e-9) {
    return null;
  }

  let tMin = isRay ? 0 : -Infinity;
  let tMax = Infinity;

  const updateBounds = (p: number, q: number): boolean => {
    if (Math.abs(p) < 1e-12) {
      return q >= 0;
    }
    const r = q / p;
    if (p < 0) {
      if (r > tMax) return false;
      if (r > tMin) tMin = r;
    } else {
      if (r < tMin) return false;
      if (r < tMax) tMax = r;
    }
    return true;
  };

  if (
    !updateBounds(-dx, p1.x - box.left) ||
    !updateBounds(dx, box.right - p1.x) ||
    !updateBounds(-dy, p1.y - box.top) ||
    !updateBounds(dy, box.bottom - p1.y)
  ) {
    return null;
  }

  if (tMin > tMax || !Number.isFinite(tMin) || !Number.isFinite(tMax)) {
    return null;
  }

  return [
    {x: p1.x + tMin * dx, y: p1.y + tMin * dy},
    {x: p1.x + tMax * dx, y: p1.y + tMax * dy},
  ];
};

/**
 * Sutherland-Hodgman clipping of a polygon against the half-plane a*x + b*y <= c
 * in mathematical domain coordinates.
 */
export const clipPolygonHalfPlane = (
  polygon: readonly Point2D[],
  a: number,
  b: number,
  c: number
): Point2D[] => {
  if (polygon.length === 0) {
    return [];
  }

  const evalFn = (p: Point2D) => a * p.x + b * p.y - c;
  const out: Point2D[] = [];

  for (let i = 0; i < polygon.length; i++) {
    const curr = polygon[i];
    const prev = polygon[(i + polygon.length - 1) % polygon.length];
    const currVal = evalFn(curr);
    const prevVal = evalFn(prev);
    const currInside = currVal <= 1e-9;
    const prevInside = prevVal <= 1e-9;

    if (currInside !== prevInside) {
      const denom = prevVal - currVal;
      const t = Math.abs(denom) > 1e-12 ? prevVal / denom : 0;
      out.push({
        x: prev.x + t * (curr.x - prev.x),
        y: prev.y + t * (curr.y - prev.y),
      });
    }
    if (currInside) {
      out.push(curr);
    }
  }

  // Deduplicate consecutive identical vertices (including wrap-around)
  const deduped: Point2D[] = [];
  for (const pt of out) {
    const last = deduped[deduped.length - 1];
    if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) > 1e-6) {
      deduped.push(pt);
    }
  }
  if (deduped.length > 1) {
    const first = deduped[0];
    const last = deduped[deduped.length - 1];
    if (Math.hypot(first.x - last.x, first.y - last.y) <= 1e-6) {
      deduped.pop();
    }
  }

  return deduped;
};

export interface Point3D {
  x: number;
  y: number;
  z: number;
}

export interface ProjectedPoint {
  x: number;
  y: number;
  depth: number;
}

/**
 * Project 3D math coordinates (x forward-left, y right, z up) onto 2D SVG pixels
 * using standard Vietnamese textbook Cavalier oblique projection.
 */
export const projectCavalier3D = (
  p: Point3D,
  options?: {
    angleDeg?: number;
    foreshortening?: number;
    scale?: number;
    origin?: Point2D;
  }
): ProjectedPoint => {
  const angleRad = ((options?.angleDeg ?? 135) * Math.PI) / 180;
  const k = options?.foreshortening ?? 0.55;
  const scale = options?.scale ?? 90;
  const origin = options?.origin ?? {x: 440, y: 420};

  const dx = p.y + p.x * k * Math.cos(angleRad);
  const dy = -p.z + p.x * k * Math.sin(angleRad);

  return {
    x: origin.x + dx * scale,
    y: origin.y + dy * scale,
    depth: p.x,
  };
};

/**
 * Project 3D math coordinates onto 2D SVG pixels using deterministic yaw/pitch orbit camera
 * with optional perspective foreshortening.
 */
export const projectOrbit3D = (
  p: Point3D,
  options?: {
    yawDeg?: number;
    pitchDeg?: number;
    focalLength?: number;
    scale?: number;
    origin?: Point2D;
  }
): ProjectedPoint => {
  const yaw = ((options?.yawDeg ?? 32) * Math.PI) / 180;
  const pitch = ((options?.pitchDeg ?? 22) * Math.PI) / 180;
  const scale = options?.scale ?? 90;
  const origin = options?.origin ?? {x: 440, y: 420};

  // Horizontal screen axis u and camera-toward depth d0 after yaw around vertical Z
  const u = -p.x * Math.sin(yaw) + p.y * Math.cos(yaw);
  const d0 = p.x * Math.cos(yaw) + p.y * Math.sin(yaw);

  // Vertical screen axis v (up) and true depth after pitch tilt
  const v = p.z * Math.cos(pitch) - d0 * Math.sin(pitch);
  const depth = p.z * Math.sin(pitch) + d0 * Math.cos(pitch);

  const focal = options?.focalLength;
  const persp = focal && focal > 0 ? focal / Math.max(1, focal - depth) : 1;

  return {
    x: origin.x + u * persp * scale,
    y: origin.y - v * persp * scale,
    depth,
  };
};

/**
 * Generates an SVG path string for a zig-zag helical spring between any two 2D points.
 */
export const buildSpringCoilPath = (
  from: Point2D,
  to: Point2D,
  coils = 10,
  radius = 18,
  lead = 18
): string => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const totalLen = Math.hypot(dx, dy);
  if (totalLen < 1e-3) {
    return `M ${from.x.toFixed(2)} ${from.y.toFixed(2)}`;
  }

  const ux = dx / totalLen;
  const uy = dy / totalLen;
  const nx = -uy;
  const ny = ux;

  const safeCoils = Math.max(2, Math.round(coils));
  const safeLead = Math.min(lead, totalLen * 0.25);
  const span = Math.max(4, totalLen - safeLead * 2);
  const step = span / (safeCoils * 2);

  const pts: string[] = [
    `M ${from.x.toFixed(2)} ${from.y.toFixed(2)}`,
    `L ${(from.x + ux * safeLead).toFixed(2)} ${(from.y + uy * safeLead).toFixed(2)}`,
  ];

  for (let i = 1; i < safeCoils * 2; i++) {
    const along = safeLead + i * step;
    const offset = i % 2 === 1 ? -radius : radius;
    const px = from.x + ux * along + nx * offset;
    const py = from.y + uy * along + ny * offset;
    pts.push(`L ${px.toFixed(2)} ${py.toFixed(2)}`);
  }

  pts.push(
    `L ${(from.x + ux * (totalLen - safeLead)).toFixed(2)} ${(from.y + uy * (totalLen - safeLead)).toFixed(2)}`,
    `L ${to.x.toFixed(2)} ${to.y.toFixed(2)}`
  );

  return pts.join(' ');
};

export interface StreamlineBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

/**
 * Deterministic 2D streamline tracer using RK2 (midpoint integration) on a normalized vector field.
 * Pass negative stepSize to trace opposite to the field direction (e.g. backward from negative charges).
 */
export const traceStreamline2D = (
  fieldFn: (x: number, y: number) => Point2D,
  seed: Point2D,
  stepSize = 0.08,
  maxSteps = 160,
  bounds?: StreamlineBounds,
  stopPoints?: Point2D[],
  stopRadius = 0.16
): Point2D[] => {
  const path: Point2D[] = [{x: seed.x, y: seed.y}];
  let cx = seed.x;
  let cy = seed.y;

  const inBounds = (x: number, y: number): boolean => {
    if (!bounds) return true;
    return x >= bounds.minX && x <= bounds.maxX && y >= bounds.minY && y <= bounds.maxY;
  };

  for (let i = 0; i < maxSteps; i++) {
    const v1 = fieldFn(cx, cy);
    const m1 = Math.hypot(v1.x, v1.y);
    if (!Number.isFinite(m1) || m1 < 1e-8) {
      break;
    }
    const u1x = v1.x / m1;
    const u1y = v1.y / m1;

    const mx = cx + 0.5 * stepSize * u1x;
    const my = cy + 0.5 * stepSize * u1y;
    const v2 = fieldFn(mx, my);
    const m2 = Math.hypot(v2.x, v2.y);
    if (!Number.isFinite(m2) || m2 < 1e-8) {
      break;
    }
    const u2x = v2.x / m2;
    const u2y = v2.y / m2;

    const nx = cx + stepSize * u2x;
    const ny = cy + stepSize * u2y;

    if (!inBounds(nx, ny)) {
      if (bounds) {
        path.push({
          x: Math.max(bounds.minX, Math.min(bounds.maxX, nx)),
          y: Math.max(bounds.minY, Math.min(bounds.maxY, ny)),
        });
      }
      break;
    }

    path.push({x: nx, y: ny});
    cx = nx;
    cy = ny;

    if (stopPoints && i >= 1) {
      const hitStop = stopPoints.some((sp) => Math.hypot(cx - sp.x, cy - sp.y) <= stopRadius);
      if (hitStop) {
        break;
      }
    }
  }

  return path;
};

export interface OdeSample {
  t: number;
  y: number[];
}

/**
 * Deterministic 4th-order Runge-Kutta (RK4) solver for first-order ODE systems dy/dt = f(t, y).
 */
export const solveOdeRK4 = (
  derivative: (t: number, y: readonly number[]) => number[],
  y0: readonly number[],
  t0: number,
  tEnd: number,
  steps = 120
): OdeSample[] => {
  const safeSteps = Math.max(1, Math.round(steps));
  const h = (tEnd - t0) / safeSteps;
  const dim = y0.length;
  let t = t0;
  let y = [...y0];
  const samples: OdeSample[] = [{t, y: [...y]}];

  for (let i = 0; i < safeSteps; i++) {
    const k1 = derivative(t, y);
    const y2 = new Array<number>(dim);
    for (let d = 0; d < dim; d++) y2[d] = y[d] + 0.5 * h * (k1[d] ?? 0);

    const k2 = derivative(t + 0.5 * h, y2);
    const y3 = new Array<number>(dim);
    for (let d = 0; d < dim; d++) y3[d] = y[d] + 0.5 * h * (k2[d] ?? 0);

    const k3 = derivative(t + 0.5 * h, y3);
    const y4 = new Array<number>(dim);
    for (let d = 0; d < dim; d++) y4[d] = y[d] + h * (k3[d] ?? 0);

    const k4 = derivative(t + h, y4);
    const nextY = new Array<number>(dim);
    for (let d = 0; d < dim; d++) {
      nextY[d] =
        y[d] +
        (h / 6) *
          ((k1[d] ?? 0) + 2 * (k2[d] ?? 0) + 2 * (k3[d] ?? 0) + (k4[d] ?? 0));
    }

    t = t0 + (i + 1) * h;
    y = nextY;
    samples.push({t, y: [...y]});
  }

  return samples;
};

/**
 * Generate vertices of a regular n-sided polygon centered at (cx, cy).
 */
export const generatePolygonVertices = (
  cx: number,
  cy: number,
  sides: number,
  radius: number,
  rotationDeg = -90
): Point2D[] => {
  const safeSides = Math.max(3, Math.round(sides));
  const rotRad = (rotationDeg * Math.PI) / 180;
  const vertices: Point2D[] = [];
  for (let i = 0; i < safeSides; i++) {
    const theta = rotRad + (2 * Math.PI * i) / safeSides;
    vertices.push({
      x: cx + radius * Math.cos(theta),
      y: cy + radius * Math.sin(theta),
    });
  }
  return vertices;
};

export interface SpectralPeakInput {
  center: number;
  intensity: number;
  width: number;
}

/**
 * Sample a smooth deterministic spectral envelope (Gaussian or Lorentzian sum) over domain.
 */
export const sampleSpectralCurve = (
  peaks: readonly SpectralPeakInput[],
  domain: [number, number],
  samples = 140,
  profile: 'gaussian' | 'lorentzian' = 'gaussian'
): Point2D[] => {
  const safeSamples = Math.max(4, Math.round(samples));
  const [xMin, xMax] = domain;
  const pts: Point2D[] = [];
  for (let i = 0; i <= safeSamples; i++) {
    const x = xMin + ((xMax - xMin) * i) / safeSamples;
    let y = 0;
    for (const pk of peaks) {
      const w = Math.max(1e-4, pk.width);
      const dx = x - pk.center;
      if (profile === 'lorentzian') {
        const halfW = w * 0.5;
        y += pk.intensity / (1 + Math.pow(dx / halfW, 2));
      } else {
        y += pk.intensity * Math.exp(-0.5 * Math.pow(dx / w, 2));
      }
    }
    pts.push({x, y});
  }
  return pts;
};

export interface HistogramBinInput {
  from: number;
  to: number;
  count: number;
  label?: string;
  color?: string;
}

export interface ComputedHistogramBin {
  from: number;
  to: number;
  width: number;
  midpoint: number;
  count: number;
  relativeFrequency: number;
  density: number;
  cumulativeCount: number;
  cumulativeFrequency: number;
  label?: string;
  color?: string;
}

/**
 * Compute histogram metrics (width, midpoint, relative frequency, density, cumulative values)
 * deterministically for continuous grouped intervals [from, to).
 */
export const computeHistogramBins = (
  bins: readonly HistogramBinInput[]
): ComputedHistogramBin[] => {
  const sorted = [...bins].sort((a, b) => a.from - b.from);
  const totalCount = sorted.reduce((acc, b) => acc + Math.max(0, b.count), 0);
  let runningCount = 0;

  return sorted.map((b) => {
    const count = Math.max(0, b.count);
    const width = Math.max(1e-9, b.to - b.from);
    runningCount += count;
    return {
      from: b.from,
      to: b.to,
      width,
      midpoint: (b.from + b.to) / 2,
      count,
      relativeFrequency: totalCount > 0 ? count / totalCount : 0,
      density: count / width,
      cumulativeCount: runningCount,
      cumulativeFrequency: totalCount > 0 ? runningCount / totalCount : 0,
      label: b.label,
      color: b.color,
    };
  });
};

/**
 * Group raw numeric observations into continuous equal-width histogram bins.
 */
export const binNumericValues = (
  values: readonly number[],
  options?: {binCount?: number; min?: number; max?: number; step?: number}
): HistogramBinInput[] => {
  const finite = values.filter((v) => Number.isFinite(v));
  if (finite.length === 0) {
    return [];
  }
  const minVal = options?.min ?? Math.min(...finite);
  const maxVal = options?.max ?? Math.max(...finite);
  const span = Math.max(1e-6, maxVal - minVal);
  const step =
    options?.step && options.step > 0
      ? options.step
      : span / Math.max(1, Math.round(options?.binCount ?? Math.ceil(Math.sqrt(finite.length))));
  const binCount = Math.max(1, Math.ceil((maxVal - minVal) / step));
  const counts = new Array<number>(binCount).fill(0);

  for (const v of finite) {
    if (v < minVal || v > maxVal) {
      continue;
    }
    const rawIdx = Math.floor((v - minVal) / step);
    const idx = Math.min(binCount - 1, Math.max(0, rawIdx));
    counts[idx] += 1;
  }

  return counts.map((count, i) => ({
    from: Number((minVal + i * step).toPrecision(10)),
    to: Number((minVal + (i + 1) * step).toPrecision(10)),
    count,
  }));
};

export interface QuartileSummary {
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  iqr: number;
  mean: number;
  rawMin: number;
  rawMax: number;
  outliers: number[];
  n: number;
}

const medianOfSorted = (sorted: readonly number[]): number => {
  const n = sorted.length;
  if (n === 0) return 0;
  const mid = Math.floor(n / 2);
  return n % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

/**
 * Compute five-number summary, IQR, mean, and 1.5*IQR outliers following standard
 * Tukey / Vietnamese GDPT 2018 textbook quartile conventions.
 */
export const computeQuartiles = (values: readonly number[]): QuartileSummary => {
  const sorted = values.filter((v) => Number.isFinite(v)).sort((a, b) => a - b);
  const n = sorted.length;
  if (n === 0) {
    return {
      min: 0,
      q1: 0,
      median: 0,
      q3: 0,
      max: 0,
      iqr: 0,
      mean: 0,
      rawMin: 0,
      rawMax: 0,
      outliers: [],
      n: 0,
    };
  }
  if (n === 1) {
    const v = sorted[0];
    return {
      min: v,
      q1: v,
      median: v,
      q3: v,
      max: v,
      iqr: 0,
      mean: v,
      rawMin: v,
      rawMax: v,
      outliers: [],
      n: 1,
    };
  }

  const median = medianOfSorted(sorted);
  const half = Math.floor(n / 2);
  const lower = sorted.slice(0, half);
  const upper = sorted.slice(n % 2 === 1 ? half + 1 : half);
  const q1 = medianOfSorted(lower);
  const q3 = medianOfSorted(upper);
  const iqr = q3 - q1;
  const lowFence = q1 - 1.5 * iqr;
  const highFence = q3 + 1.5 * iqr;
  const outliers = sorted.filter((v) => v < lowFence || v > highFence);
  const inliers = sorted.filter((v) => v >= lowFence && v <= highFence);
  const mean = sorted.reduce((acc, v) => acc + v, 0) / n;

  return {
    min: inliers.length > 0 ? inliers[0] : sorted[0],
    q1,
    median,
    q3,
    max: inliers.length > 0 ? inliers[inliers.length - 1] : sorted[n - 1],
    iqr,
    mean,
    rawMin: sorted[0],
    rawMax: sorted[n - 1],
    outliers,
    n,
  };
};

export interface LinearRegressionResult {
  slope: number;
  intercept: number;
  r: number;
  r2: number;
  rmse: number;
}

/**
 * Compute ordinary least-squares linear regression y = slope * x + intercept.
 */
export const computeLinearRegression = (
  points: readonly Point2D[]
): LinearRegressionResult => {
  const pts = points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  const n = pts.length;
  if (n === 0) {
    return {slope: 0, intercept: 0, r: 0, r2: 0, rmse: 0};
  }
  if (n === 1) {
    return {slope: 0, intercept: pts[0].y, r: 0, r2: 1, rmse: 0};
  }

  const meanX = pts.reduce((acc, p) => acc + p.x, 0) / n;
  const meanY = pts.reduce((acc, p) => acc + p.y, 0) / n;

  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (const p of pts) {
    const dx = p.x - meanX;
    const dy = p.y - meanY;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
  }

  const slope = Math.abs(sxx) > 1e-12 ? sxy / sxx : 0;
  const intercept = meanY - slope * meanX;

  let sse = 0;
  for (const p of pts) {
    const err = p.y - (slope * p.x + intercept);
    sse += err * err;
  }

  const r =
    Math.abs(sxx) > 1e-12 && Math.abs(syy) > 1e-12
      ? Math.max(-1, Math.min(1, sxy / Math.sqrt(sxx * syy)))
      : 0;
  const r2 = Math.abs(syy) > 1e-12 ? Math.max(0, Math.min(1, 1 - sse / syy)) : 1;
  const rmse = Math.sqrt(sse / Math.max(1, n - 2));

  return {slope, intercept, r, r2, rmse};
};

export interface QuadraticRegressionResult {
  a: number;
  b: number;
  c: number;
  r2: number;
  rmse: number;
}

/**
 * Compute ordinary least-squares quadratic regression y = a*x^2 + b*x + c.
 */
export const computeQuadraticRegression = (
  points: readonly Point2D[]
): QuadraticRegressionResult => {
  const pts = points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  const n = pts.length;
  if (n < 3) {
    const lin = computeLinearRegression(pts);
    return {a: 0, b: lin.slope, c: lin.intercept, r2: lin.r2, rmse: lin.rmse};
  }

  let sx = 0;
  let sx2 = 0;
  let sx3 = 0;
  let sx4 = 0;
  let sy = 0;
  let sxy = 0;
  let sx2y = 0;

  for (const p of pts) {
    const x = p.x;
    const x2 = x * x;
    sx += x;
    sx2 += x2;
    sx3 += x2 * x;
    sx4 += x2 * x2;
    sy += p.y;
    sxy += x * p.y;
    sx2y += x2 * p.y;
  }

  // Solve 3x3 normal equations [sx4, sx3, sx2; sx3, sx2, sx; sx2, sx, n] * [a, b, c] = [sx2y, sxy, sy]
  const mat = [
    [sx4, sx3, sx2, sx2y],
    [sx3, sx2, sx, sxy],
    [sx2, sx, n, sy],
  ];

  for (let col = 0; col < 3; col++) {
    let pivotRow = col;
    for (let r = col + 1; r < 3; r++) {
      if (Math.abs(mat[r][col]) > Math.abs(mat[pivotRow][col])) {
        pivotRow = r;
      }
    }
    if (pivotRow !== col) {
      const tmp = mat[col];
      mat[col] = mat[pivotRow];
      mat[pivotRow] = tmp;
    }
    const pivot = mat[col][col];
    if (Math.abs(pivot) < 1e-12) {
      const lin = computeLinearRegression(pts);
      return {a: 0, b: lin.slope, c: lin.intercept, r2: lin.r2, rmse: lin.rmse};
    }
    for (let j = col; j < 4; j++) {
      mat[col][j] /= pivot;
    }
    for (let r = 0; r < 3; r++) {
      if (r === col) continue;
      const factor = mat[r][col];
      for (let j = col; j < 4; j++) {
        mat[r][j] -= factor * mat[col][j];
      }
    }
  }

  const a = mat[0][3];
  const b = mat[1][3];
  const c = mat[2][3];
  const meanY = sy / n;
  let sse = 0;
  let syy = 0;
  for (const p of pts) {
    const pred = a * p.x * p.x + b * p.x + c;
    sse += (p.y - pred) * (p.y - pred);
    syy += (p.y - meanY) * (p.y - meanY);
  }
  const r2 = Math.abs(syy) > 1e-12 ? Math.max(0, Math.min(1, 1 - sse / syy)) : 1;
  const rmse = Math.sqrt(sse / Math.max(1, n - 3));
  return {a, b, c, r2, rmse};
};

export interface QuadraticBezierArcPoint {
  x: number;
  y: number;
  tangentRad: number;
  tangentAngleDeg: number;
  u: number;
}

export interface QuadraticBezierArcSampler {
  totalLength: number;
  points: Point2D[];
  sampleAt: (arcProgress: number) => QuadraticBezierArcPoint;
}

const evalQuadraticBezier = (
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  u: number
): Point2D => {
  const mu = 1 - u;
  return {
    x: mu * mu * p0.x + 2 * mu * u * p1.x + u * u * p2.x,
    y: mu * mu * p0.y + 2 * mu * u * p1.y + u * u * p2.y,
  };
};

const evalQuadraticBezierDerivative = (
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  u: number
): Point2D => ({
  x: 2 * (1 - u) * (p1.x - p0.x) + 2 * u * (p2.x - p1.x),
  y: 2 * (1 - u) * (p1.y - p0.y) + 2 * u * (p2.y - p1.y),
});

/**
 * Builds an arc-length LUT over a quadratic Bezier curve (p0 -> p1 -> p2)
 * so objects moving along the arc match easing/spring speed uniformly along distance.
 */
export const sampleArcLengthQuadraticBezier = (
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  samples = 32
): QuadraticBezierArcSampler => {
  const steps = Math.max(4, Math.round(samples));
  const points: Point2D[] = [];
  const cumLengths: number[] = [0];

  let prev = evalQuadraticBezier(p0, p1, p2, 0);
  points.push(prev);
  let totalLength = 0;

  for (let i = 1; i <= steps; i++) {
    const u = i / steps;
    const pt = evalQuadraticBezier(p0, p1, p2, u);
    totalLength += Math.hypot(pt.x - prev.x, pt.y - prev.y);
    cumLengths.push(totalLength);
    points.push(pt);
    prev = pt;
  }

  const sampleAt = (rawProgress: number): QuadraticBezierArcPoint => {
    const arcProgress = Number.isFinite(rawProgress)
      ? Math.max(0, Math.min(1, rawProgress))
      : 0;

    if (totalLength <= 1e-9) {
      return {
        x: p0.x,
        y: p0.y,
        tangentRad: 0,
        tangentAngleDeg: 0,
        u: arcProgress,
      };
    }

    const targetLen = arcProgress * totalLength;
    let lo = 0;
    let hi = steps;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (cumLengths[mid] <= targetLen) {
        lo = mid;
      } else {
        hi = mid;
      }
    }

    const segStart = cumLengths[lo];
    const segEnd = cumLengths[hi];
    const segSpan = Math.max(1e-9, segEnd - segStart);
    const segFrac = (targetLen - segStart) / segSpan;
    const u = (lo + segFrac) / steps;

    const pos = evalQuadraticBezier(p0, p1, p2, u);
    const deriv = evalQuadraticBezierDerivative(p0, p1, p2, u);
    const tangentRad = Math.atan2(deriv.y, deriv.x);
    return {
      x: pos.x,
      y: pos.y,
      tangentRad,
      tangentAngleDeg: (tangentRad * 180) / Math.PI,
      u,
    };
  };

  return {totalLength, points, sampleAt};
};

/**
 * Convenience one-shot arc-length parameterized Bezier evaluation for frame-by-frame motion.
 */
export const evaluateQuadraticBezierArc = (
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  arcProgress: number,
  samples = 32
): QuadraticBezierArcPoint =>
  sampleArcLengthQuadraticBezier(p0, p1, p2, samples).sampleAt(arcProgress);


