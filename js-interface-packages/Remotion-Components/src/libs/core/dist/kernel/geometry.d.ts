export interface Point2D {
    x: number;
    y: number;
}
/**
 * Map a scalar value from a mathematical domain [min, max]
 * to a target SVG pixel range [outMin, outMax].
 */
export declare const mapDomainToSvg: (value: number, domain: [number, number], range: [number, number]) => number;
/**
 * Compute deterministic Euclidean length of a polyline in SVG pixel space.
 */
export declare const computePolylineLength: (points: readonly Point2D[]) => number;
/**
 * Generate clean 1 / 2 / 5 * 10^k tick values for an arbitrary numeric domain.
 * Excludes 0 by default so the origin label can be rendered separately.
 */
export declare const niceTickValues: (domain: [number, number], targetCount?: number, customStep?: number) => number[];
/**
 * Format a numeric multiple of pi into clean LaTeX (e.g. -\frac{\pi}{2}, \pi, \frac{3\pi}{2}).
 */
export declare const formatPiLatex: (value: number, denominator?: number) => string;
/**
 * Generate pi-based tick values and LaTeX labels for trigonometric domains.
 */
export declare const piTickValues: (domain: [number, number], stepInPi?: number) => Array<{
    value: number;
    latex: string;
}>;
/**
 * Sample y = fn(x) into one or more continuous SVG polyline segments,
 * automatically splitting across NaN/Infinity, explicit vertical asymptotes,
 * and steep asymptotic jumps.
 */
export declare const sampleCurveSegments: (fn: (x: number) => number, fromX: number, toX: number, samples: number, yDomain: [number, number], toSvgX: (x: number) => number, toSvgY: (y: number) => number, options?: {
    asymptotes?: number[];
    jumpThreshold?: number;
}) => Point2D[][];
/**
 * Clip an infinite line (or ray starting at p1 through p2) to a rectangular SVG box.
 * Returns null if the line/ray does not intersect the box.
 */
export declare const clipLineToBox: (p1: Point2D, p2: Point2D, box: {
    left: number;
    right: number;
    top: number;
    bottom: number;
}, isRay?: boolean) => [Point2D, Point2D] | null;
/**
 * Sutherland-Hodgman clipping of a polygon against the half-plane a*x + b*y <= c
 * in mathematical domain coordinates.
 */
export declare const clipPolygonHalfPlane: (polygon: readonly Point2D[], a: number, b: number, c: number) => Point2D[];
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
export declare const projectCavalier3D: (p: Point3D, options?: {
    angleDeg?: number;
    foreshortening?: number;
    scale?: number;
    origin?: Point2D;
}) => ProjectedPoint;
/**
 * Project 3D math coordinates onto 2D SVG pixels using deterministic yaw/pitch orbit camera
 * with optional perspective foreshortening.
 */
export declare const projectOrbit3D: (p: Point3D, options?: {
    yawDeg?: number;
    pitchDeg?: number;
    focalLength?: number;
    scale?: number;
    origin?: Point2D;
}) => ProjectedPoint;
/**
 * Generates an SVG path string for a zig-zag helical spring between any two 2D points.
 */
export declare const buildSpringCoilPath: (from: Point2D, to: Point2D, coils?: number, radius?: number, lead?: number) => string;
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
export declare const traceStreamline2D: (fieldFn: (x: number, y: number) => Point2D, seed: Point2D, stepSize?: number, maxSteps?: number, bounds?: StreamlineBounds, stopPoints?: Point2D[], stopRadius?: number) => Point2D[];
export interface OdeSample {
    t: number;
    y: number[];
}
/**
 * Deterministic 4th-order Runge-Kutta (RK4) solver for first-order ODE systems dy/dt = f(t, y).
 */
export declare const solveOdeRK4: (derivative: (t: number, y: readonly number[]) => number[], y0: readonly number[], t0: number, tEnd: number, steps?: number) => OdeSample[];
/**
 * Generate vertices of a regular n-sided polygon centered at (cx, cy).
 */
export declare const generatePolygonVertices: (cx: number, cy: number, sides: number, radius: number, rotationDeg?: number) => Point2D[];
export interface SpectralPeakInput {
    center: number;
    intensity: number;
    width: number;
}
/**
 * Sample a smooth deterministic spectral envelope (Gaussian or Lorentzian sum) over domain.
 */
export declare const sampleSpectralCurve: (peaks: readonly SpectralPeakInput[], domain: [number, number], samples?: number, profile?: 'gaussian' | 'lorentzian') => Point2D[];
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
export declare const computeHistogramBins: (bins: readonly HistogramBinInput[]) => ComputedHistogramBin[];
/**
 * Group raw numeric observations into continuous equal-width histogram bins.
 */
export declare const binNumericValues: (values: readonly number[], options?: {
    binCount?: number;
    min?: number;
    max?: number;
    step?: number;
}) => HistogramBinInput[];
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
/**
 * Compute five-number summary, IQR, mean, and 1.5*IQR outliers following standard
 * Tukey / Vietnamese GDPT 2018 textbook quartile conventions.
 */
export declare const computeQuartiles: (values: readonly number[]) => QuartileSummary;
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
export declare const computeLinearRegression: (points: readonly Point2D[]) => LinearRegressionResult;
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
export declare const computeQuadraticRegression: (points: readonly Point2D[]) => QuadraticRegressionResult;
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
/**
 * Builds an arc-length LUT over a quadratic Bezier curve (p0 -> p1 -> p2)
 * so objects moving along the arc match easing/spring speed uniformly along distance.
 */
export declare const sampleArcLengthQuadraticBezier: (p0: Point2D, p1: Point2D, p2: Point2D, samples?: number) => QuadraticBezierArcSampler;
/**
 * Convenience one-shot arc-length parameterized Bezier evaluation for frame-by-frame motion.
 */
export declare const evaluateQuadraticBezierArc: (p0: Point2D, p1: Point2D, p2: Point2D, arcProgress: number, samples?: number) => QuadraticBezierArcPoint;
