import {
  createFunction,
  type ConicEntity,
  type FunctionEntity,
  type ImplicitEntity,
  type ParametricEntity,
  type PiecewiseEntity,
  type PolarEntity,
  type ScalarFn,
  type SplineEntity,
} from '../core/factories.js';
import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { kahanSum } from '../internal/math/index.js';
import { compileExpression, evaluateAst } from '../internal/parser/index.js';
import {
  computeRationalEndAsymptote,
  computeRationalLimitAtInfExact,
  evalAstInQuadField,
  extractRationalPolynomials,
  formatQuadSurdLatex,
  parseQuadSurdFromExact,
  snapNiceNumber,
} from './symbolic-helpers.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  checkAborted,
  enforceLimit,
  rejectUnknownKeys,
  validateFinite,
  validateRange,
} from '../internal/validation/index.js';
import type {
  AbortSignalLike,
  Bounds,
  ComputeConicOptions,
  DomainCondition,
  ExactScalar,
  IntervalSetEntity,
  IntervalSetInput,
  Point2D,
  RealInterval,
  SymmetryAxisInfo,
  SymmetryCenterInfo,
} from '../types/index.js';
import { formatAstExpr } from './algebra.js';
import {
  analyzeGeneralSymmetry,
  computeDerivative,
  computeDifferential,
  deriveDerivative,
  solveParametricCalculus,
  solveTangentLines,
  trySymbolicDerivativeAst,
} from './calculus-analysis.js';
import { solveEquation } from './equations.js';
import {
  analyzeConicFull,
  computeImplicitAnalysis,
  computePolarAnalysis,
  extractMarchingSquares,
  polarTangentAtLineEquation,
  sampleConicCurvePath,
  type FullConicAnalysisResult,
} from './geometry-analysis.js';
import {
  analyzeExactDomain,
  analyzeSymbolicInverse,
  computeRange,
  isIntervalSetSymmetricAboutZero,
  resolveTargetInfo,
} from './general-functions.js';
import { buildIntervalEntity, intersectIntervals } from './intervals.js';
import {
  computeContinuity,
  computeIntervalContinuity,
  computeLimit,
  computeSequenceLimit,
  verifyIntermediateValue,
  type ComputeContinuityOptions,
  type ComputeLimitOptions,
  type ContinuityResult,
  type LimitResult,
  type LimitStatus,
} from './limits-continuity.js';

export {
  computeRange,
  computeDerivative,
  deriveDerivative,
  computeDifferential,
  solveTangentLines,
  solveParametricCalculus,
  computeLimit,
  computeContinuity,
  computeSequenceLimit,
  computeIntervalContinuity,
  verifyIntermediateValue,
  type LimitStatus,
  type ComputeLimitOptions,
  type LimitResult,
  type ComputeContinuityOptions,
  type ContinuityResult,
};
export type EvaluableTarget = string | ScalarFn | FunctionEntity | PiecewiseEntity;

const MAX_STEPS = 100_000;

function toScalarFn(target: EvaluableTarget, operation: string): ScalarFn {
  if (typeof target === 'function') return target;
  if (typeof target === 'string') {
    const compiled = compileExpression(target);
    return (x, params) => compiled(params ? { ...params, x } : { x });
  }
  if (target && typeof target === 'object' && 'evaluate' in target && typeof target.evaluate === 'function') {
    return target.evaluate as ScalarFn;
  }
  throw new FastCalcError(
    FASTCALC_ERROR_CODES.INVALID_INPUT,
    operation,
    'Expected a math expression string, callback, FunctionEntity, or PiecewiseEntity.',
  );
}

function deriv1(fn: (x: number) => number, x: number, h = 1e-5): number {
  const f1 = fn(x + h);
  const f2 = fn(x - h);
  const f3 = fn(x + 2 * h);
  const f4 = fn(x - 2 * h);
  // 4th-order central difference: (-f(x+2h) + 8f(x+h) - 8f(x-h) + f(x-2h)) / (12h)
  if (Number.isFinite(f3) && Number.isFinite(f4) && Number.isFinite(f1) && Number.isFinite(f2)) {
    return (-f3 + 8 * f1 - 8 * f2 + f4) / (12 * h);
  }
  return (f1 - f2) / (2 * h);
}

function deriv2(fn: (x: number) => number, x: number, h = 1e-4): number {
  const f0 = fn(x);
  const fp = fn(x + h);
  const fm = fn(x - h);
  return (fp - 2 * f0 + fm) / (h * h);
}

function simpsonComposite(
  fn: (x: number) => number,
  a: number,
  b: number,
  steps: number,
  signal?: AbortSignalLike,
  operation = 'computeIntegral',
): number {
  if (a === b) return 0;
  const sign = a > b ? -1 : 1;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const n = steps % 2 === 0 ? steps : steps + 1;
  const h = (hi - lo) / n;
  const terms: number[] = [fn(lo), fn(hi)];
  for (let i = 1; i < n; i += 1) {
    if (i % 500 === 0) checkAborted(signal, operation);
    const x = lo + i * h;
    const y = fn(x);
    if (!Number.isFinite(y)) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
        operation,
        `Integrand is non-finite at x = ${x}.`,
        { x, y },
      );
    }
    terms.push((i % 2 === 0 ? 2 : 4) * y);
  }
  return sign * (kahanSum(terms) * h) / 3;
}

function bisectRoot(
  fn: (x: number) => number,
  a: number,
  b: number,
  tol = 1e-10,
  maxIter = 80,
): number | null {
  let lo = a;
  let hi = b;
  let flo = fn(lo);
  let fhi = fn(hi);
  if (!Number.isFinite(flo) || !Number.isFinite(fhi)) return null;
  if (Math.abs(flo) <= tol) return lo;
  if (Math.abs(fhi) <= tol) return hi;
  if (flo * fhi > 0) return null;

  for (let i = 0; i < maxIter; i += 1) {
    const mid = 0.5 * (lo + hi);
    const fmid = fn(mid);
    if (!Number.isFinite(fmid)) return null;
    if (Math.abs(fmid) <= tol || Math.abs(hi - lo) * 0.5 <= tol) {
      return mid;
    }
    if (flo * fmid <= 0) {
      hi = mid;
      fhi = fmid;
    } else {
      lo = mid;
      flo = fmid;
    }
  }
  return 0.5 * (lo + hi);
}

function findRootsInRange(
  fn: (x: number) => number,
  min: number,
  max: number,
  samples = 400,
  tol = 1e-9,
  signal?: AbortSignalLike,
  operation = 'findRoots',
): number[] {
  const roots: number[] = [];
  const step = (max - min) / samples;
  let prevX = min;
  let prevY = fn(prevX);

  const pushUnique = (r: number) => {
    const clean = Math.abs(r) < 1e-12 ? 0 : r;
    if (roots.every((existing) => Math.abs(existing - clean) > 1e-6)) {
      roots.push(clean);
    }
  };

  if (Number.isFinite(prevY) && Math.abs(prevY) <= tol) {
    pushUnique(prevX);
  }

  for (let i = 1; i <= samples; i += 1) {
    if (i % 200 === 0) checkAborted(signal, operation);
    const x = i === samples ? max : min + i * step;
    const y = fn(x);
    if (Number.isFinite(prevY) && Number.isFinite(y)) {
      if (Math.abs(y) <= tol) {
        pushUnique(x);
      } else if (prevY * y < 0) {
        const root = bisectRoot(fn, prevX, x, tol);
        if (root !== null) pushUnique(root);
      }
    }
    prevX = x;
    prevY = y;
  }
  return roots.sort((a, b) => a - b);
}

// ============================================================================
// 3a: Core Compute Functions (7)
// ============================================================================

export interface ComputeAreaOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly second?: EvaluableTarget | PolarEntity | undefined;
  readonly signed?: boolean | undefined;
  readonly steps?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface AreaResult {
  readonly area: number;
  readonly range: readonly [number, number];
  readonly signed: boolean;
}

export function computeArea(
  target: EvaluableTarget | PolarEntity,
  options: ComputeAreaOptions,
): AreaResult {
  assertPlainObject(options, 'computeArea');
  rejectUnknownKeys(options, ['range', 'second', 'signed', 'steps', 'signal'], 'computeArea');
  checkAborted(options.signal, 'computeArea');
  const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeArea', 'steps'))) : 400;
  enforceLimit(steps, MAX_STEPS, 'computeArea', 'steps');
  const signed = options.signed ?? false;

  if (typeof target === 'object' && target !== null && 'kind' in target && target.kind === 'polar') {
    const polar = target as PolarEntity;
    const [a, b] = options.range ? validateRange(options.range, 'computeArea') : polar.thetaRange;
    const secondPolar =
      options.second !== undefined &&
      typeof options.second === 'object' &&
      options.second !== null &&
      'kind' in options.second &&
      options.second.kind === 'polar'
        ? (options.second as PolarEntity)
        : null;
    const area = simpsonComposite(
      (th) => {
        const r1 = polar.evaluateRadius(th);
        if (!secondPolar) return 0.5 * r1 * r1;
        const r2 = secondPolar.evaluateRadius(th);
        const diff = 0.5 * (r1 * r1 - r2 * r2);
        return signed ? diff : Math.abs(diff);
      },
      a,
      b,
      steps,
      options.signal,
      'computeArea',
    );
    return deepFreeze({ area, range: [a, b] as const, signed });
  }

  const [a, b] = validateRange(options.range, 'computeArea');
  const f = toScalarFn(target as EvaluableTarget, 'computeArea');
  const g = options.second !== undefined ? toScalarFn(options.second as EvaluableTarget, 'computeArea') : null;

  const integrand = (x: number): number => {
    const diff = g ? f(x) - g(x) : f(x);
    return signed ? diff : Math.abs(diff);
  };

  const area = simpsonComposite(integrand, a, b, steps, options.signal, 'computeArea');
  return deepFreeze({ area, range: [a, b] as const, signed });
}

export interface ComputeDomainOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly variable?: string | undefined;
  readonly samples?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface DomainResult {
  readonly kind: 'domain-analysis';
  readonly isExact: boolean;
  readonly domainSet: IntervalSetEntity | null;
  readonly notation: string;
  readonly latex: string;
  readonly isAllReal: boolean;
  readonly exactExcludedPoints: readonly ExactScalar[];
  readonly conditions: readonly DomainCondition[];
  readonly contains: (x: number) => boolean;
  readonly intervals: readonly (readonly [number, number])[];
  readonly excludedPoints: readonly number[];
  readonly isAllRealInRange: boolean;
}

export function computeDomain(target: EvaluableTarget, options: ComputeDomainOptions = {}): DomainResult {
  assertPlainObject(options, 'computeDomain');
  rejectUnknownKeys(options, ['range', 'variable', 'samples', 'signal'], 'computeDomain');
  checkAborted(options.signal, 'computeDomain');
  const [min, max] = options.range ? validateRange(options.range, 'computeDomain') : ([-10, 10] as const);
  const samples =
    options.samples !== undefined
      ? Math.max(20, Math.round(validateFinite(options.samples, 'computeDomain', 'samples')))
      : 400;
  enforceLimit(samples, MAX_STEPS, 'computeDomain', 'samples');

  const resolved = resolveTargetInfo(target, options.variable, 'computeDomain');
  const fn = resolved.fn;
  const exact = analyzeExactDomain(target, { variable: resolved.variable, operation: 'computeDomain' });

  if (exact.domainSet) {
    const clipped = intersectIntervals(exact.domainSet.intervals, [
      { start: min, end: max, startOpen: false, endOpen: false },
    ]);
    const intervals: readonly [number, number][] = clipped.map((iv) => [iv.start, iv.end] as const);
    const excludedPoints: number[] = [];
    const pushExcluded = (val: number) => {
      const clean = Math.abs(val) < 1e-12 ? 0 : Number(val.toFixed(6));
      if (excludedPoints.every((e) => Math.abs(e - clean) > 1e-6)) {
        excludedPoints.push(clean);
      }
    };

    const step = (max - min) / samples;
    for (let i = 0; i <= samples; i += 1) {
      if (i % 200 === 0) checkAborted(options.signal, 'computeDomain');
      const x = i === samples ? max : min + i * step;
      if (!exact.domainSet.contains(x)) {
        pushExcluded(x);
      }
    }
    for (const ex of exact.exactExcludedPoints) {
      if (ex.value >= min - 1e-12 && ex.value <= max + 1e-12) {
        pushExcluded(ex.value);
      }
    }
    excludedPoints.sort((a, b) => a - b);

    const isAllRealInRange =
      clipped.length === 1 &&
      Math.abs(clipped[0]!.start - min) <= 1e-12 &&
      Math.abs(clipped[0]!.end - max) <= 1e-12 &&
      !clipped[0]!.startOpen &&
      !clipped[0]!.endOpen;

    return deepFreeze({
      kind: 'domain-analysis',
      isExact: exact.isExact,
      domainSet: exact.domainSet,
      notation: exact.notation,
      latex: exact.latex,
      isAllReal: exact.isAllReal,
      exactExcludedPoints: exact.exactExcludedPoints,
      conditions: exact.conditions,
      contains: exact.domainSet.contains,
      intervals,
      excludedPoints,
      isAllRealInRange,
    });
  }

  const asymChecks: Array<(x: number) => boolean> = [];
  for (const cond of exact.conditions) {
    if (cond.kind === 'trig-asymptote') {
      const lhsExpr = cond.conditionExpr.replace(/\s*!=\s*0$/, '').trim();
      try {
        const compiled = compileExpression(lhsExpr);
        const activeVar = resolved.variable;
        asymChecks.push((x) => Math.abs(compiled({ [activeVar]: x })) > 1e-12);
      } catch {
        // ignore unparseable condition
      }
    }
  }
  const isValidAt = (x: number): boolean =>
    typeof x === 'number' &&
    Number.isFinite(x) &&
    Number.isFinite(fn(x)) &&
    asymChecks.every((chk) => chk(x));

  const intervals: [number, number][] = [];
  const excludedPoints: number[] = [];
  const step = (max - min) / samples;
  let start: number | null = null;
  let prevX = min;

  for (let i = 0; i <= samples; i += 1) {
    if (i % 200 === 0) checkAborted(options.signal, 'computeDomain');
    const x = i === samples ? max : min + i * step;
    const valid = isValidAt(x);
    if (valid) {
      if (start === null) start = x;
      prevX = x;
    } else {
      excludedPoints.push(Number(x.toFixed(6)));
      if (start !== null) {
        intervals.push([start, prevX]);
        start = null;
      }
    }
  }
  if (start !== null) {
    intervals.push([start, max]);
  }

  const sampledSet = buildIntervalEntity(
    intervals.map(([a, b]) => ({ start: a, end: b, startOpen: false, endOpen: false })),
    {},
    'computeDomain',
  );
  const containsFn = (x: number): boolean => isValidAt(x);

  return deepFreeze({
    kind: 'domain-analysis',
    isExact: false,
    domainSet: null,
    notation: exact.notation || sampledSet.notation,
    latex: exact.latex || sampledSet.latex,
    isAllReal: false,
    exactExcludedPoints: [],
    conditions: exact.conditions,
    contains: containsFn,
    intervals,
    excludedPoints,
    isAllRealInRange: excludedPoints.length === 0,
  });
}

export interface LineSpec {
  readonly slope: number;
  readonly intercept: number;
}

export interface ComputeLineRelationOptions {
  readonly line: LineSpec;
  readonly range?: readonly [number, number] | undefined;
  readonly otherLine?: LineSpec | undefined;
}

export interface LineRelationResult {
  readonly relation: 'parallel' | 'perpendicular' | 'coincident' | 'intersecting' | 'tangent' | 'disjoint';
  readonly intersections: readonly Point2D[];
  readonly angleDeg?: number | undefined;
}

export function computeLineRelation(
  target: EvaluableTarget | LineSpec,
  options: ComputeLineRelationOptions,
): LineRelationResult {
  assertPlainObject(options, 'computeLineRelation');
  rejectUnknownKeys(options, ['line', 'range', 'otherLine'], 'computeLineRelation');
  assertPlainObject(options.line, 'computeLineRelation');
  const m1 = validateFinite(options.line.slope, 'computeLineRelation', 'line.slope');
  const b1 = validateFinite(options.line.intercept, 'computeLineRelation', 'line.intercept');

  if (options.otherLine || (typeof target === 'object' && target !== null && 'slope' in target && 'intercept' in target)) {
    const l2 = options.otherLine ?? (target as LineSpec);
    const m2 = validateFinite(l2.slope, 'computeLineRelation', 'otherLine.slope');
    const b2 = validateFinite(l2.intercept, 'computeLineRelation', 'otherLine.intercept');
    if (Math.abs(m1 - m2) < 1e-9) {
      return deepFreeze({
        relation: Math.abs(b1 - b2) < 1e-9 ? 'coincident' : 'parallel',
        intersections: [],
        angleDeg: 0,
      });
    }
    const x = (b2 - b1) / (m1 - m2);
    const y = m1 * x + b1;
    const isPerp = Math.abs(m1 * m2 + 1) < 1e-9;
    const angleRad = Math.atan(Math.abs((m2 - m1) / (1 + m1 * m2)));
    return deepFreeze({
      relation: isPerp ? 'perpendicular' : 'intersecting',
      intersections: [[x, y] as const],
      angleDeg: isPerp ? 90 : (angleRad * 180) / Math.PI,
    });
  }

  const fn = toScalarFn(target as EvaluableTarget, 'computeLineRelation');
  const [min, max] = options.range ? validateRange(options.range, 'computeLineRelation') : ([-10, 10] as const);
  const diffFn = (x: number) => fn(x) - (m1 * x + b1);
  const xs = findRootsInRange(diffFn, min, max, 400, 1e-7);
  const intersections: Point2D[] = xs.map((x) => [x, m1 * x + b1] as const);

  if (intersections.length === 0) {
    return deepFreeze({ relation: 'disjoint', intersections: [] });
  }
  const hasTangent = xs.some((x) => Math.abs(deriv1(fn, x) - m1) < 1e-4);
  return deepFreeze({
    relation: hasTangent && intersections.length === 1 ? 'tangent' : 'intersecting',
    intersections,
  });
}

export interface ComputeValueTableOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly steps?: number | undefined;
  readonly xValues?: readonly number[] | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ValueTableRow {
  readonly x: number;
  readonly y: number | null;
}

export interface ValueTableResult {
  readonly rows: readonly ValueTableRow[];
}

export function computeValueTable(target: EvaluableTarget, options: ComputeValueTableOptions = {}): ValueTableResult {
  assertPlainObject(options, 'computeValueTable');
  rejectUnknownKeys(options, ['range', 'steps', 'xValues', 'signal'], 'computeValueTable');
  checkAborted(options.signal, 'computeValueTable');
  const fn = toScalarFn(target, 'computeValueTable');

  const xs: number[] = [];
  if (options.xValues) {
    if (!Array.isArray(options.xValues)) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeValueTable', 'xValues must be an array.');
    }
    enforceLimit(options.xValues.length, MAX_STEPS, 'computeValueTable', 'xValues.length');
    for (let i = 0; i < options.xValues.length; i += 1) {
      xs.push(validateFinite(options.xValues[i], 'computeValueTable', `xValues[${i}]`));
    }
  } else {
    const [min, max] = options.range ? validateRange(options.range, 'computeValueTable') : ([-5, 5] as const);
    const steps = options.steps !== undefined ? Math.max(1, Math.round(validateFinite(options.steps, 'computeValueTable', 'steps'))) : 10;
    enforceLimit(steps, MAX_STEPS, 'computeValueTable', 'steps');
    const h = (max - min) / steps;
    for (let i = 0; i <= steps; i += 1) {
      xs.push(i === steps ? max : min + i * h);
    }
  }

  const rows: ValueTableRow[] = xs.map((x, idx) => {
    if (idx % 500 === 0) checkAborted(options.signal, 'computeValueTable');
    const y = fn(x);
    return { x, y: Number.isFinite(y) ? y : null };
  });

  return deepFreeze({ rows });
}

export interface ComputeSymmetryOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly variable?: string | undefined;
  readonly samples?: number | undefined;
  readonly tolerance?: number | undefined;
  readonly axis?: number | undefined;
  readonly center?: Point2D | undefined;
}

export interface SymmetryResult {
  readonly symmetry: 'even' | 'odd' | 'neither';
  readonly isEven: boolean;
  readonly isOdd: boolean;
  readonly hasSymmetryAxis: boolean;
  readonly symmetryAxis: SymmetryAxisInfo | null;
  readonly hasSymmetryCenter: boolean;
  readonly symmetryCenter: SymmetryCenterInfo | null;
}

export function computeSymmetry(target: EvaluableTarget, options: ComputeSymmetryOptions = {}): SymmetryResult {
  assertPlainObject(options, 'computeSymmetry');
  rejectUnknownKeys(options, ['range', 'variable', 'samples', 'tolerance', 'axis', 'center'], 'computeSymmetry');
  const [min, max] = options.range ? validateRange(options.range, 'computeSymmetry') : ([0.1, 5] as const);
  const samples =
    options.samples !== undefined
      ? Math.max(5, Math.round(validateFinite(options.samples, 'computeSymmetry', 'samples')))
      : 25;
  const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, 'computeSymmetry', 'tolerance') : 1e-6;

  const resolved = resolveTargetInfo(target, options.variable, 'computeSymmetry');
  const fn = resolved.fn;
  const exactDomain = analyzeExactDomain(target, { variable: resolved.variable, operation: 'computeSymmetry' });

  let even = true;
  let odd = true;

  if (exactDomain.isExact && exactDomain.domainSet && !isIntervalSetSymmetricAboutZero(exactDomain.domainSet)) {
    even = false;
    odd = false;
  } else {
    let validPairs = 0;
    const step = (max - min) / samples;

    for (let i = 0; i <= samples; i += 1) {
      const x = min + i * step;
      const fp = fn(x);
      const fm = fn(-x);
      const pFin = Number.isFinite(fp);
      const mFin = Number.isFinite(fm);
      if (pFin !== mFin) {
        even = false;
        odd = false;
        break;
      }
      if (!pFin && !mFin) continue;
      validPairs += 1;
      if (Math.abs(fp - fm) > tol) even = false;
      if (Math.abs(fp + fm) > tol) odd = false;
      if (!even && !odd) break;
    }

    if (validPairs === 0) {
      even = false;
      odd = false;
    } else if (odd) {
      const y0 = fn(0);
      if (Number.isFinite(y0) && Math.abs(y0) > tol) {
        odd = false;
      }
    }
  }

  const symmetry = even ? 'even' : odd ? 'odd' : 'neither';
  const general = analyzeGeneralSymmetry(target, {
    range: options.range,
    variable: resolved.variable,
    tolerance: tol,
    isEven: even,
    isOdd: odd,
    axis: options.axis,
    center: options.center,
  });

  return deepFreeze({
    symmetry,
    isEven: even,
    isOdd: odd,
    hasSymmetryAxis: general.hasSymmetryAxis,
    symmetryAxis: general.symmetryAxis,
    hasSymmetryCenter: general.hasSymmetryCenter,
    symmetryCenter: general.symmetryCenter,
  });
}

export interface ComputeSummaryOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface SummaryResult {
  readonly range: readonly [number, number];
  readonly symmetry: 'even' | 'odd' | 'neither';
  readonly roots: readonly number[];
  readonly yIntercept: number | null;
  readonly min: Point2D | null;
  readonly max: Point2D | null;
  readonly area: number | null;
}

export function computeSummary(target: EvaluableTarget, options: ComputeSummaryOptions = {}): SummaryResult {
  assertPlainObject(options, 'computeSummary');
  rejectUnknownKeys(options, ['range', 'signal'], 'computeSummary');
  checkAborted(options.signal, 'computeSummary');
  const [a, b] = options.range ? validateRange(options.range, 'computeSummary') : ([-5, 5] as const);
  const fn = toScalarFn(target, 'computeSummary');

  const sym = computeSymmetry(fn, { range: [0.1, Math.max(1, Math.min(5, Math.abs(b)))] });
  const roots = findRootsInRange(fn, a, b, 300, 1e-8, options.signal, 'computeSummary');
  const y0 = fn(0);
  const yIntercept = Number.isFinite(y0) ? y0 : null;
  const opt = computeOptimum(fn, { range: [a, b], signal: options.signal });

  let area: number | null = null;
  try {
    area = computeArea(fn, { range: [a, b], signed: true, steps: 200, signal: options.signal }).area;
  } catch {
    area = null;
  }

  return deepFreeze({
    range: [a, b] as const,
    symmetry: sym.symmetry,
    roots,
    yIntercept,
    min: opt.min,
    max: opt.max,
    area,
  });
}

// ============================================================================
// 3b: Advanced Calculus & Analysis Functions (25)
// ============================================================================

export interface ComputeIntegralOptions {
  readonly range: readonly [number, number];
  readonly steps?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface IntegralResult {
  readonly value: number;
  readonly range: readonly [number, number];
  readonly steps: number;
}

export function computeIntegral(target: EvaluableTarget, options: ComputeIntegralOptions): IntegralResult {
  assertPlainObject(options, 'computeIntegral');
  rejectUnknownKeys(options, ['range', 'steps', 'signal'], 'computeIntegral');
  checkAborted(options.signal, 'computeIntegral');
  const [a, b] = validateRange(options.range, 'computeIntegral');
  const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeIntegral', 'steps'))) : 400;
  enforceLimit(steps, MAX_STEPS, 'computeIntegral', 'steps');
  const fn = toScalarFn(target, 'computeIntegral');
  const value = simpsonComposite(fn, a, b, steps, options.signal, 'computeIntegral');
  return deepFreeze({ value, range: [a, b] as const, steps });
}

export type RiemannMethod = 'left' | 'right' | 'midpoint' | 'trapezoid';

export interface ComputeRiemannOptions {
  readonly range: readonly [number, number];
  readonly steps?: number | undefined;
  readonly method?: RiemannMethod | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface RiemannInterval {
  readonly index: number;
  readonly x0: number;
  readonly x1: number;
  readonly sampleX: number;
  readonly height: number;
  readonly area: number;
}

export interface RiemannResult {
  readonly range: readonly [number, number];
  readonly steps: number;
  readonly method: RiemannMethod;
  readonly dx: number;
  readonly sum: number;
  readonly left: number;
  readonly right: number;
  readonly midpoint: number;
  readonly trapezoid: number;
  readonly exactIntegral: number;
  readonly error: number;
  readonly intervals: readonly RiemannInterval[];
}

export function computeRiemann(target: EvaluableTarget, options: ComputeRiemannOptions): RiemannResult {
  const op = 'computeRiemann';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['range', 'steps', 'method', 'signal'], op);
  checkAborted(options.signal, op);
  const [a, b] = validateRange(options.range, op);
  const steps = options.steps !== undefined ? Math.max(1, Math.round(validateFinite(options.steps, op, 'steps'))) : 10;
  enforceLimit(steps, MAX_STEPS, op, 'steps');
  const method: RiemannMethod = options.method ?? 'midpoint';
  if (method !== 'left' && method !== 'right' && method !== 'midpoint' && method !== 'trapezoid') {
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Unsupported Riemann method "${String(method)}".`);
  }
  const fn = toScalarFn(target, op);
  const dx = (b - a) / steps;

  const leftTerms: number[] = [];
  const rightTerms: number[] = [];
  const midTerms: number[] = [];
  const trapTerms: number[] = [];
  const intervals: RiemannInterval[] = [];

  for (let i = 0; i < steps; i += 1) {
    if (i % 500 === 0) checkAborted(options.signal, op);
    const x0 = a + i * dx;
    const x1 = i === steps - 1 ? b : a + (i + 1) * dx;
    const xm = 0.5 * (x0 + x1);
    const y0 = fn(x0);
    const y1 = fn(x1);
    const ym = fn(xm);
    if (!Number.isFinite(y0) || !Number.isFinite(y1) || !Number.isFinite(ym)) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, `Non-finite value encountered on [${x0}, ${x1}].`);
    }
    leftTerms.push(y0 * dx);
    rightTerms.push(y1 * dx);
    midTerms.push(ym * dx);
    const trapH = 0.5 * (y0 + y1);
    trapTerms.push(trapH * dx);

    const sampleX = method === 'left' ? x0 : method === 'right' ? x1 : xm;
    const height = method === 'left' ? y0 : method === 'right' ? y1 : method === 'midpoint' ? ym : trapH;
    intervals.push({ index: i, x0, x1, sampleX, height, area: height * dx });
  }

  const left = kahanSum(leftTerms);
  const right = kahanSum(rightTerms);
  const midpoint = kahanSum(midTerms);
  const trapezoid = kahanSum(trapTerms);
  const sum = method === 'left' ? left : method === 'right' ? right : method === 'midpoint' ? midpoint : trapezoid;

  const exactSteps = Math.min(MAX_STEPS, Math.max(400, steps * 10));
  const exactIntegral = simpsonComposite(fn, a, b, exactSteps, options.signal, op);

  return deepFreeze({
    range: [a, b] as const,
    steps,
    method,
    dx,
    sum,
    left,
    right,
    midpoint,
    trapezoid,
    exactIntegral,
    error: Math.abs(sum - exactIntegral),
    intervals,
  });
}

export interface ComputeArcLengthOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly steps?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ArcLengthResult {
  readonly length: number;
  readonly range: readonly [number, number];
}

export function computeArcLength(
  target: EvaluableTarget | ParametricEntity | PolarEntity,
  options: ComputeArcLengthOptions = {},
): ArcLengthResult {
  assertPlainObject(options, 'computeArcLength');
  rejectUnknownKeys(options, ['range', 'steps', 'signal'], 'computeArcLength');
  checkAborted(options.signal, 'computeArcLength');
  const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeArcLength', 'steps'))) : 400;
  enforceLimit(steps, MAX_STEPS, 'computeArcLength', 'steps');

  if (typeof target === 'object' && target !== null && 'kind' in target && target.kind === 'parametric') {
    const param = target as ParametricEntity;
    const [a, b] = options.range ? validateRange(options.range, 'computeArcLength') : param.tRange;
    const fx = (t: number) => param.evaluate(t)[0];
    const fy = (t: number) => param.evaluate(t)[1];
    const length = simpsonComposite(
      (t) => Math.hypot(deriv1(fx, t), deriv1(fy, t)),
      a,
      b,
      steps,
      options.signal,
      'computeArcLength',
    );
    return deepFreeze({ length, range: [a, b] as const });
  }

  if (typeof target === 'object' && target !== null && 'kind' in target && target.kind === 'polar') {
    const polar = target as PolarEntity;
    const [a, b] = options.range ? validateRange(options.range, 'computeArcLength') : polar.thetaRange;
    const rFn = (th: number) => polar.evaluateRadius(th);
    const length = simpsonComposite(
      (th) => Math.hypot(rFn(th), deriv1(rFn, th)),
      a,
      b,
      steps,
      options.signal,
      'computeArcLength',
    );
    return deepFreeze({ length, range: [a, b] as const });
  }

  const [a, b] = validateRange(options.range, 'computeArcLength');
  const fn = toScalarFn(target as EvaluableTarget, 'computeArcLength');
  const length = simpsonComposite(
    (x) => Math.hypot(1, deriv1(fn, x)),
    a,
    b,
    steps,
    options.signal,
    'computeArcLength',
  );
  return deepFreeze({ length, range: [a, b] as const });
}

export interface ComputeAsymptotesOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly samples?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ObliqueAsymptote {
  readonly slope: number;
  readonly intercept: number;
}

export interface AsymptotesResult {
  readonly vertical: readonly number[];
  readonly horizontal: readonly number[];
  readonly oblique: readonly ObliqueAsymptote[];
}

export function computeAsymptotes(
  target: EvaluableTarget,
  options: ComputeAsymptotesOptions = {},
): AsymptotesResult {
  assertPlainObject(options, 'computeAsymptotes');
  rejectUnknownKeys(options, ['range', 'samples', 'signal'], 'computeAsymptotes');
  checkAborted(options.signal, 'computeAsymptotes');
  const [min, max] = options.range ? validateRange(options.range, 'computeAsymptotes') : ([-10, 10] as const);
  const samples = options.samples !== undefined ? Math.max(50, Math.round(validateFinite(options.samples, 'computeAsymptotes', 'samples'))) : 500;
  enforceLimit(samples, MAX_STEPS, 'computeAsymptotes', 'samples');
  const fn = toScalarFn(target, 'computeAsymptotes');

  const vertical: number[] = [];
  const step = (max - min) / samples;
  const invFn = (x: number) => 1 / fn(x);

  const pushVertical = (x: number) => {
    const clean = Math.abs(x) < 1e-8 ? 0 : Number(x.toFixed(6));
    if (vertical.every((v) => Math.abs(v - clean) > 1e-4)) {
      // Verify blowup near clean
      const l = Math.abs(fn(clean - 1e-4));
      const r = Math.abs(fn(clean + 1e-4));
      if (!Number.isFinite(fn(clean)) || l > 100 || r > 100) {
        vertical.push(clean);
      }
    }
  };

  let prevX = min;
  let prevInv = invFn(prevX);
  for (let i = 1; i <= samples; i += 1) {
    if (i % 250 === 0) checkAborted(options.signal, 'computeAsymptotes');
    const x = min + i * step;
    const inv = invFn(x);
    if (!Number.isFinite(fn(x))) {
      pushVertical(x);
    } else if (Number.isFinite(prevInv) && Number.isFinite(inv) && prevInv * inv < 0) {
      const pole = bisectRoot(invFn, prevX, x, 1e-8);
      if (pole !== null) pushVertical(pole);
    }
    prevX = x;
    prevInv = inv;
  }

  const horizontal: number[] = [];
  const oblique: ObliqueAsymptote[] = [];

  // Prefer exact symbolic polynomial division for rational functions P(x)/Q(x)
  let solvedEndSymbolic = false;
  try {
    const resolved = resolveTargetInfo(target, undefined, 'computeAsymptotes');
    if (resolved.ast) {
      const rat = extractRationalPolynomials(resolved.ast, resolved.variable);
      if (rat) {
        const endAsym = computeRationalEndAsymptote(rat.num, rat.den);
        if (endAsym.horizontal !== undefined) {
          horizontal.push(endAsym.horizontal);
        }
        if (endAsym.oblique !== undefined) {
          oblique.push(endAsym.oblique);
        }
        solvedEndSymbolic = true;
      }
    }
  } catch {
    solvedEndSymbolic = false;
  }

  if (!solvedEndSymbolic) {
    for (const inf of [Infinity, -Infinity]) {
      const lim = computeLimit(fn, { at: inf });
      if (lim.exists && lim.value !== null && Number.isFinite(lim.value)) {
        const val = snapNiceNumber(Number(lim.value.toFixed(8)));
        if (horizontal.every((h) => Math.abs(h - val) > 1e-3)) {
          horizontal.push(val);
        }
      } else {
        const s = inf === Infinity ? 1 : -1;
        const r1 = s * 1e4;
        const r2 = s * 2e4;
        const r3 = s * 4e4;
        const y1 = fn(r1);
        const y2 = fn(r2);
        const y3 = fn(r3);
        if (Number.isFinite(y1) && Number.isFinite(y2) && Number.isFinite(y3)) {
          const m1 = (y2 - y1) / (r2 - r1);
          const m2 = (y3 - y2) / (r3 - r2);
          if (Math.abs(m2 - m1) < 1e-4 && Math.abs(m2) > 1e-6) {
            const m = m2;
            const b1 = y2 - m * r2;
            const b2 = y3 - m * r3;
            if (Math.abs(b2 - b1) < 1e-2) {
              const b = Math.abs(b2) < 1e-6 ? 0 : b2;
              const mClean = snapNiceNumber(Number(m.toFixed(6)));
              const bClean = snapNiceNumber(Number(b.toFixed(5)));
              const existingIdx = oblique.findIndex(
                (o) => Math.abs(o.slope - mClean) < 1e-3 && Math.abs(o.intercept - bClean) < 1e-2,
              );
              if (existingIdx === -1) {
                oblique.push({ slope: mClean, intercept: bClean });
              } else {
                const prev = oblique[existingIdx]!;
                oblique[existingIdx] = {
                  slope: snapNiceNumber((prev.slope + mClean) / 2),
                  intercept: snapNiceNumber((prev.intercept + bClean) / 2),
                };
              }
            }
          }
        }
      }
    }
  }

  return deepFreeze({
    vertical: vertical.sort((a, b) => a - b),
    horizontal,
    oblique,
  });
}

export interface ComputeCentroidOptions {
  readonly range: readonly [number, number];
  readonly steps?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface CentroidResult {
  readonly centroid: Point2D;
  readonly area: number;
}

export function computeCentroid(target: EvaluableTarget, options: ComputeCentroidOptions): CentroidResult {
  assertPlainObject(options, 'computeCentroid');
  rejectUnknownKeys(options, ['range', 'steps', 'signal'], 'computeCentroid');
  checkAborted(options.signal, 'computeCentroid');
  const [a, b] = validateRange(options.range, 'computeCentroid');
  const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeCentroid', 'steps'))) : 400;
  enforceLimit(steps, MAX_STEPS, 'computeCentroid', 'steps');
  const fn = toScalarFn(target, 'computeCentroid');

  const area = simpsonComposite(fn, a, b, steps, options.signal, 'computeCentroid');
  if (Math.abs(area) < 1e-12) {
    throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'computeCentroid', 'Area is zero; centroid is undefined.');
  }
  const mx = simpsonComposite((x) => x * fn(x), a, b, steps, options.signal, 'computeCentroid');
  const my = simpsonComposite((x) => 0.5 * fn(x) * fn(x), a, b, steps, options.signal, 'computeCentroid');

  return deepFreeze({
    centroid: [mx / area, my / area] as const,
    area,
  });
}

export interface ConcavityInterval {
  readonly range: readonly [number, number];
  readonly concavity: 'up' | 'down' | 'linear';
}

export interface ComputeConcavityOptions {
  readonly range: readonly [number, number];
  readonly samples?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ConcavityResult {
  readonly intervals: readonly ConcavityInterval[];
  readonly inflectionPoints: readonly Point2D[];
}

export function computeConcavity(target: EvaluableTarget, options: ComputeConcavityOptions): ConcavityResult {
  assertPlainObject(options, 'computeConcavity');
  rejectUnknownKeys(options, ['range', 'samples', 'signal'], 'computeConcavity');
  checkAborted(options.signal, 'computeConcavity');
  const [a, b] = validateRange(options.range, 'computeConcavity');
  const samples = options.samples !== undefined ? Math.max(20, Math.round(validateFinite(options.samples, 'computeConcavity', 'samples'))) : 300;
  enforceLimit(samples, MAX_STEPS, 'computeConcavity', 'samples');
  const fn = toScalarFn(target, 'computeConcavity');

  const d2 = (x: number) => deriv2(fn, x);
  const candidates = findRootsInRange(d2, a, b, samples, 1e-5, options.signal, 'computeConcavity');
  const inflections: number[] = [];
  for (const r of candidates) {
    const left = d2(r - 1e-3);
    const right = d2(r + 1e-3);
    if (Number.isFinite(left) && Number.isFinite(right) && left * right < 0) {
      inflections.push(r);
    }
  }

  const pts = [a, ...inflections.filter((x) => x > a + 1e-6 && x < b - 1e-6), b];
  const intervals: ConcavityInterval[] = [];
  for (let i = 0; i < pts.length - 1; i += 1) {
    const p0 = pts[i]!;
    const p1 = pts[i + 1]!;
    const mid = 0.5 * (p0 + p1);
    const v = d2(mid);
    const concavity = Math.abs(v) < 1e-6 ? 'linear' : v > 0 ? 'up' : 'down';
    intervals.push({ range: [p0, p1] as const, concavity });
  }

  return deepFreeze({
    intervals,
    inflectionPoints: inflections.map((x) => [x, fn(x)] as const),
  });
}

export type ConicAnalysisResult = FullConicAnalysisResult;

export function computeConic(
  conic: ConicEntity,
  options: ComputeConicOptions = {},
): ConicAnalysisResult {
  return analyzeConicFull(conic, options);
}

export interface ComputeCurveIntersectionsOptions {
  readonly range: readonly [number, number];
  readonly samples?: number | undefined;
  readonly tolerance?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export function computeCurveIntersections(
  fTarget: EvaluableTarget,
  gTarget: EvaluableTarget,
  options: ComputeCurveIntersectionsOptions,
): readonly Point2D[] {
  assertPlainObject(options, 'computeCurveIntersections');
  rejectUnknownKeys(options, ['range', 'samples', 'tolerance', 'signal'], 'computeCurveIntersections');
  checkAborted(options.signal, 'computeCurveIntersections');
  const [a, b] = validateRange(options.range, 'computeCurveIntersections');
  const samples = options.samples !== undefined ? Math.max(20, Math.round(validateFinite(options.samples, 'computeCurveIntersections', 'samples'))) : 400;
  const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, 'computeCurveIntersections', 'tolerance') : 1e-8;
  const f = toScalarFn(fTarget, 'computeCurveIntersections');
  const g = toScalarFn(gTarget, 'computeCurveIntersections');

  const xs = findRootsInRange((x) => f(x) - g(x), a, b, samples, tol, options.signal, 'computeCurveIntersections');
  return deepFreeze(xs.map((x) => [x, f(x)] as const));
}

export interface ComputeCurvePathOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly samples?: number | undefined;
  readonly bounds?: Bounds | undefined;
  readonly resolution?: number | undefined;
  readonly level?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export function computeCurvePath(
  target: EvaluableTarget | ParametricEntity | PolarEntity | SplineEntity | ImplicitEntity | ConicEntity,
  options: ComputeCurvePathOptions = {},
): readonly Point2D[] {
  assertPlainObject(options, 'computeCurvePath');
  rejectUnknownKeys(options, ['range', 'samples', 'bounds', 'resolution', 'level', 'signal'], 'computeCurvePath');
  checkAborted(options.signal, 'computeCurvePath');
  const samples = options.samples !== undefined ? Math.max(2, Math.round(validateFinite(options.samples, 'computeCurvePath', 'samples'))) : 120;
  enforceLimit(samples, MAX_STEPS, 'computeCurvePath', 'samples');

  const pts: Point2D[] = [];
  if (typeof target === 'object' && target !== null && 'kind' in target) {
    if (target.kind === 'parametric') {
      const p = target as ParametricEntity;
      const [t0, t1] = options.range ? validateRange(options.range, 'computeCurvePath') : p.tRange;
      for (let i = 0; i <= samples; i += 1) {
        if (i % 500 === 0) checkAborted(options.signal, 'computeCurvePath');
        const t = i === samples ? t1 : t0 + ((t1 - t0) * i) / samples;
        const pt = p.evaluate(t);
        if (Number.isFinite(pt[0]) && Number.isFinite(pt[1])) pts.push(pt);
      }
      return deepFreeze(pts);
    }
    if (target.kind === 'polar') {
      const p = target as PolarEntity;
      const [t0, t1] = options.range ? validateRange(options.range, 'computeCurvePath') : p.thetaRange;
      for (let i = 0; i <= samples; i += 1) {
        if (i % 500 === 0) checkAborted(options.signal, 'computeCurvePath');
        const th = i === samples ? t1 : t0 + ((t1 - t0) * i) / samples;
        const pt = p.evaluate(th);
        if (Number.isFinite(pt[0]) && Number.isFinite(pt[1])) pts.push(pt);
      }
      return deepFreeze(pts);
    }
    if (target.kind === 'spline') {
      const sp = target as SplineEntity;
      for (let i = 0; i <= samples; i += 1) {
        if (i % 500 === 0) checkAborted(options.signal, 'computeCurvePath');
        pts.push(sp.evaluate(i / samples));
      }
      return deepFreeze(pts);
    }
    if (target.kind === 'implicit') {
      const imp = target as ImplicitEntity;
      const resolution =
        options.resolution !== undefined
          ? Math.max(8, Math.round(validateFinite(options.resolution, 'computeCurvePath', 'resolution')))
          : Math.min(120, Math.max(24, Math.round(samples * 0.5)));
      const level = options.level !== undefined ? validateFinite(options.level, 'computeCurvePath', 'level') : 0;
      const ms = extractMarchingSquares(
        (x, y) => imp.evaluate(x, y),
        options.bounds ?? imp.bounds,
        resolution,
        level,
        options.signal,
        'computeCurvePath',
      );
      return deepFreeze(ms.contours.flat());
    }
    if (target.kind === 'conic') {
      return sampleConicCurvePath(target as ConicEntity, {
        bounds: options.bounds,
        samples,
      });
    }
  }

  const fn = toScalarFn(target as EvaluableTarget, 'computeCurvePath');
  const [x0, x1] = options.range ? validateRange(options.range, 'computeCurvePath') : ([-5, 5] as const);
  for (let i = 0; i <= samples; i += 1) {
    if (i % 500 === 0) checkAborted(options.signal, 'computeCurvePath');
    const x = i === samples ? x1 : x0 + ((x1 - x0) * i) / samples;
    const y = fn(x);
    if (Number.isFinite(y)) pts.push([x, y] as const);
  }
  return deepFreeze(pts);
}

export interface ComputeDifferentiabilityOptions {
  readonly at: number;
  readonly tolerance?: number | undefined;
}

export interface DifferentiabilityResult {
  readonly differentiable: boolean;
  readonly at: number;
  readonly derivative: number | null;
  readonly leftDerivative: number | null;
  readonly rightDerivative: number | null;
}

export function computeDifferentiability(
  target: EvaluableTarget,
  options: ComputeDifferentiabilityOptions,
): DifferentiabilityResult {
  assertPlainObject(options, 'computeDifferentiability');
  rejectUnknownKeys(options, ['at', 'tolerance'], 'computeDifferentiability');
  const at = validateFinite(options.at, 'computeDifferentiability', 'at');
  const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, 'computeDifferentiability', 'tolerance') : 1e-3;
  const fn = toScalarFn(target, 'computeDifferentiability');

  const cont = computeContinuity(fn, { at });
  if (!cont.continuous) {
    return deepFreeze({
      differentiable: false,
      at,
      derivative: null,
      leftDerivative: null,
      rightDerivative: null,
    });
  }

  const h = 1e-5;
  const y0 = fn(at);
  const dl = (y0 - fn(at - h)) / h;
  const dr = (fn(at + h) - y0) / h;
  const leftD = Number.isFinite(dl) ? dl : null;
  const rightD = Number.isFinite(dr) ? dr : null;

  const diffOk = leftD !== null && rightD !== null && Math.abs(leftD - rightD) <= tol;
  return deepFreeze({
    differentiable: diffOk,
    at,
    derivative: diffOk ? 0.5 * (leftD + rightD) : null,
    leftDerivative: leftD,
    rightDerivative: rightD,
  });
}

export interface ComputeInverseOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly domain?: IntervalSetInput | readonly [number, number] | undefined;
  readonly variable?: string | undefined;
  readonly samples?: number | undefined;
}

export interface InverseResult {
  readonly isMonotonic: boolean;
  readonly isOneToOne: boolean;
  readonly direction: 'increasing' | 'decreasing' | 'non-monotonic';
  readonly isExact: boolean;
  readonly inverseExpr: string | null;
  readonly inverseLatex: string | null;
  readonly inverseFunction: FunctionEntity | null;
  readonly inverseDomain: IntervalSetEntity | null;
  readonly inverseRange: IntervalSetEntity | null;
  readonly points: readonly Point2D[];
  readonly evaluateInverse: (y: number) => number | null;
}

export function computeInverse(target: EvaluableTarget, options: ComputeInverseOptions = {}): InverseResult {
  assertPlainObject(options, 'computeInverse');
  rejectUnknownKeys(options, ['range', 'domain', 'variable', 'samples'], 'computeInverse');
  const samples =
    options.samples !== undefined
      ? Math.max(10, Math.round(validateFinite(options.samples, 'computeInverse', 'samples')))
      : 100;

  const resolved = resolveTargetInfo(target, options.variable, 'computeInverse');
  const fn = resolved.fn;

  const explicitRange = options.range ? validateRange(options.range, 'computeInverse') : undefined;
  const symbolic = analyzeSymbolicInverse(target, {
    range: explicitRange,
    domain: options.domain,
    variable: resolved.variable,
  });

  const sampleBounds: readonly [number, number] =
    explicitRange ??
    (symbolic?.inverseRange &&
    symbolic.inverseRange.intervals.length > 0 &&
    Number.isFinite(symbolic.inverseRange.intervals[0]!.start) &&
    Number.isFinite(symbolic.inverseRange.intervals[symbolic.inverseRange.intervals.length - 1]!.end)
      ? ([
          symbolic.inverseRange.intervals[0]!.start,
          symbolic.inverseRange.intervals[symbolic.inverseRange.intervals.length - 1]!.end,
        ] as const)
      : ([-5, 5] as const));

  const [a, b] = sampleBounds;
  const points: Point2D[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const x = a + ((b - a) * i) / samples;
    const y = fn(x);
    if (Number.isFinite(y)) points.push([y, x]);
  }

  if (symbolic !== null) {
    const evaluateInverse = (yTarget: number): number | null => {
      if (!symbolic.isOneToOne || !symbolic.inverseFunction || !Number.isFinite(yTarget)) return null;
      if (symbolic.inverseDomain && !symbolic.inverseDomain.contains(yTarget)) return null;
      const val = symbolic.inverseFunction.evaluate(yTarget);
      if (!Number.isFinite(val)) return null;
      return Math.abs(val) < 1e-12 ? 0 : val;
    };

    return deepFreeze({
      isMonotonic: symbolic.isMonotonic,
      isOneToOne: symbolic.isOneToOne,
      direction: symbolic.direction,
      isExact: symbolic.isExact,
      inverseExpr: symbolic.inverseExpr,
      inverseLatex: symbolic.inverseLatex,
      inverseFunction: symbolic.inverseFunction,
      inverseDomain: symbolic.inverseDomain,
      inverseRange: symbolic.inverseRange,
      points,
      evaluateInverse,
    });
  }

  let inc = true;
  let dec = true;
  let changed = false;
  let hasInvalid = false;
  let prevY = fn(a);
  if (!Number.isFinite(prevY)) hasInvalid = true;

  for (let i = 1; i <= samples; i += 1) {
    const x = a + ((b - a) * i) / samples;
    const y = fn(x);
    if (!Number.isFinite(y)) {
      hasInvalid = true;
      break;
    }
    if (y < prevY - 1e-12) inc = false;
    if (y > prevY + 1e-12) dec = false;
    if (Math.abs(y - prevY) > 1e-10) changed = true;
    prevY = y;
  }

  if (hasInvalid || !changed) {
    inc = false;
    dec = false;
  }

  const isMonotonic = inc || dec;
  const direction = inc ? 'increasing' : dec ? 'decreasing' : 'non-monotonic';
  const evaluateInverse = (yTarget: number): number | null => {
    if (!isMonotonic || !Number.isFinite(yTarget)) return null;
    return bisectRoot((x) => fn(x) - yTarget, a, b, 1e-9);
  };
  const inverseRange = buildIntervalEntity(
    [{ start: a, end: b, startOpen: false, endOpen: false }],
    {},
    'computeInverse',
  );

  return deepFreeze({
    isMonotonic,
    isOneToOne: isMonotonic,
    direction,
    isExact: false,
    inverseExpr: null,
    inverseLatex: null,
    inverseFunction: null,
    inverseDomain: null,
    inverseRange,
    points,
    evaluateInverse,
  });
}

export interface ComputeKinematicsOptions {
  readonly at: number;
}

export interface KinematicsResult {
  readonly t: number;
  readonly position: Point2D;
  readonly velocity: Point2D;
  readonly acceleration: Point2D;
  readonly speed: number;
  readonly curvature: number;
}

export function computeKinematics(
  target: ParametricEntity | EvaluableTarget,
  options: ComputeKinematicsOptions,
): KinematicsResult {
  assertPlainObject(options, 'computeKinematics');
  rejectUnknownKeys(options, ['at'], 'computeKinematics');
  const t = validateFinite(options.at, 'computeKinematics', 'at');

  if (typeof target === 'object' && target !== null && 'kind' in target && target.kind === 'parametric') {
    const p = target as ParametricEntity;
    const fx = (u: number) => p.evaluate(u)[0];
    const fy = (u: number) => p.evaluate(u)[1];
    const pos = p.evaluate(t);
    const vx = deriv1(fx, t);
    const vy = deriv1(fy, t);
    const ax = deriv2(fx, t);
    const ay = deriv2(fy, t);
    const speed = Math.hypot(vx, vy);
    const curvature = speed > 1e-12 ? Math.abs(vx * ay - vy * ax) / Math.pow(speed, 3) : 0;
    return deepFreeze({
      t,
      position: pos,
      velocity: [vx, vy] as const,
      acceleration: [ax, ay] as const,
      speed,
      curvature,
    });
  }

  const fn = toScalarFn(target as EvaluableTarget, 'computeKinematics');
  const s = fn(t);
  const v = deriv1(fn, t);
  const a = deriv2(fn, t);
  return deepFreeze({
    t,
    position: [t, s] as const,
    velocity: [1, v] as const,
    acceleration: [0, a] as const,
    speed: Math.abs(v),
    curvature: Math.abs(a) / Math.pow(1 + v * v, 1.5),
  });
}

export interface ComputeNormalOptions {
  readonly at: number;
}

export interface LineEquationResult {
  readonly point: Point2D;
  readonly slope: number;
  readonly intercept: number;
  readonly equation: string;
  readonly evaluate: (x: number) => number;
}

export function computeNormal(target: EvaluableTarget, options: ComputeNormalOptions): LineEquationResult {
  assertPlainObject(options, 'computeNormal');
  rejectUnknownKeys(options, ['at'], 'computeNormal');
  const x0 = validateFinite(options.at, 'computeNormal', 'at');
  const fn = toScalarFn(target, 'computeNormal');
  const y0 = fn(x0);
  const m = deriv1(fn, x0);
  if (Math.abs(m) < 1e-12) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
      'computeNormal',
      `Normal line at x = ${x0} is vertical (f'(x) = 0).`,
    );
  }
  const slope = -1 / m;
  const intercept = y0 - slope * x0;
  return deepFreeze({
    point: [x0, y0] as const,
    slope,
    intercept,
    equation: `y = ${slope.toFixed(6)}*x + ${intercept.toFixed(6)}`,
    evaluate: (x: number) => slope * x + intercept,
  });
}

export interface ComputeOptimumOptions {
  readonly range: readonly [number, number];
  readonly samples?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface OptimumResult {
  readonly min: Point2D | null;
  readonly max: Point2D | null;
  readonly localMinima: readonly Point2D[];
  readonly localMaxima: readonly Point2D[];
}

function goldenMin(fn: (x: number) => number, a: number, b: number, tol = 1e-9): Point2D {
  const phi = (Math.sqrt(5) - 1) / 2;
  let lo = a;
  let hi = b;
  let c = hi - phi * (hi - lo);
  let d = lo + phi * (hi - lo);
  let fc = fn(c);
  let fd = fn(d);
  for (let i = 0; i < 60 && Math.abs(hi - lo) > tol; i += 1) {
    if (fc < fd) {
      hi = d;
      d = c;
      fd = fc;
      c = hi - phi * (hi - lo);
      fc = fn(c);
    } else {
      lo = c;
      c = d;
      fc = fd;
      d = lo + phi * (hi - lo);
      fd = fn(d);
    }
  }
  const x = 0.5 * (lo + hi);
  return [x, fn(x)] as const;
}

export function computeOptimum(target: EvaluableTarget, options: ComputeOptimumOptions): OptimumResult {
  assertPlainObject(options, 'computeOptimum');
  rejectUnknownKeys(options, ['range', 'samples', 'signal'], 'computeOptimum');
  checkAborted(options.signal, 'computeOptimum');
  const [a, b] = validateRange(options.range, 'computeOptimum');
  const samples = options.samples !== undefined ? Math.max(20, Math.round(validateFinite(options.samples, 'computeOptimum', 'samples'))) : 200;
  enforceLimit(samples, MAX_STEPS, 'computeOptimum', 'samples');
  const fn = toScalarFn(target, 'computeOptimum');

  const localMinima: Point2D[] = [];
  const localMaxima: Point2D[] = [];
  const step = (b - a) / samples;

  let minPt: Point2D | null = null;
  let maxPt: Point2D | null = null;

  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i <= samples; i += 1) {
    if (i % 250 === 0) checkAborted(options.signal, 'computeOptimum');
    const x = i === samples ? b : a + i * step;
    const y = fn(x);
    xs.push(x);
    ys.push(y);
    if (Number.isFinite(y)) {
      if (!minPt || y < minPt[1]) minPt = [x, y];
      if (!maxPt || y > maxPt[1]) maxPt = [x, y];
    }
  }

  for (let i = 1; i < samples; i += 1) {
    const yPrev = ys[i - 1]!;
    const yCurr = ys[i]!;
    const yNext = ys[i + 1]!;
    if (!Number.isFinite(yPrev) || !Number.isFinite(yCurr) || !Number.isFinite(yNext)) continue;
    if (yCurr < yPrev && yCurr < yNext) {
      const refined = goldenMin(fn, xs[i - 1]!, xs[i + 1]!);
      localMinima.push(refined);
      if (!minPt || refined[1] < minPt[1]) minPt = refined;
    } else if (yCurr > yPrev && yCurr > yNext) {
      const refinedNeg = goldenMin((x) => -fn(x), xs[i - 1]!, xs[i + 1]!);
      const refined: Point2D = [refinedNeg[0], -refinedNeg[1]];
      localMaxima.push(refined);
      if (!maxPt || refined[1] > maxPt[1]) maxPt = refined;
    }
  }

  return deepFreeze({
    min: minPt,
    max: maxPt,
    localMinima,
    localMaxima,
  });
}

export interface ComputeParamConditionOptions {
  readonly paramName: string;
  readonly paramRange: readonly [number, number];
  readonly xRange: readonly [number, number];
  readonly predicate: (rootsCount: number, values: readonly number[]) => boolean;
  readonly paramSteps?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ParamConditionResult {
  readonly paramName: string;
  readonly matchingValues: readonly number[];
  readonly totalTested: number;
}

export function computeParamCondition(
  exprOrFn: string | ScalarFn | FunctionEntity,
  options: ComputeParamConditionOptions,
): ParamConditionResult {
  assertPlainObject(options, 'computeParamCondition');
  rejectUnknownKeys(
    options,
    ['paramName', 'paramRange', 'xRange', 'predicate', 'paramSteps', 'signal'],
    'computeParamCondition',
  );
  checkAborted(options.signal, 'computeParamCondition');
  const [pMin, pMax] = validateRange(options.paramRange, 'computeParamCondition');
  const [xMin, xMax] = validateRange(options.xRange, 'computeParamCondition');
  const steps = options.paramSteps !== undefined ? Math.max(5, Math.round(validateFinite(options.paramSteps, 'computeParamCondition', 'paramSteps'))) : 50;
  enforceLimit(steps, MAX_STEPS, 'computeParamCondition', 'paramSteps');
  const fn = toScalarFn(exprOrFn, 'computeParamCondition');

  const matchingValues: number[] = [];
  for (let i = 0; i <= steps; i += 1) {
    if (i % 20 === 0) checkAborted(options.signal, 'computeParamCondition');
    const pVal = i === steps ? pMax : pMin + ((pMax - pMin) * i) / steps;
    const boundFn = (x: number) => fn(x, { [options.paramName]: pVal });
    const roots = findRootsInRange(boundFn, xMin, xMax, 100, 1e-6);
    const sampleVals = [boundFn(xMin), boundFn(0.5 * (xMin + xMax)), boundFn(xMax)];
    if (options.predicate(roots.length, sampleVals)) {
      matchingValues.push(Number(pVal.toFixed(6)));
    }
  }

  return deepFreeze({
    paramName: options.paramName,
    matchingValues,
    totalTested: steps + 1,
  });
}

export interface ComputeParametricAnalysisOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly steps?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ParametricAnalysisResult {
  readonly tRange: readonly [number, number];
  readonly arcLength: number;
  readonly bounds: Readonly<{ x: readonly [number, number]; y: readonly [number, number] }>;
  readonly startPoint: Point2D;
  readonly endPoint: Point2D;
}

export function computeParametricAnalysis(
  entity: ParametricEntity,
  options: ComputeParametricAnalysisOptions = {},
): ParametricAnalysisResult {
  if (!entity || entity.kind !== 'parametric') {
    throw new FastCalcError(FASTCALC_ERROR_CODES.WRONG_KIND, 'computeParametricAnalysis', 'Expected a ParametricEntity.');
  }
  assertPlainObject(options, 'computeParametricAnalysis');
  rejectUnknownKeys(options, ['range', 'steps', 'signal'], 'computeParametricAnalysis');
  checkAborted(options.signal, 'computeParametricAnalysis');
  const tRange = options.range ? validateRange(options.range, 'computeParametricAnalysis') : entity.tRange;
  const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeParametricAnalysis', 'steps'))) : 200;

  const arc = computeArcLength(entity, { range: tRange, steps, signal: options.signal });
  const pts = computeCurvePath(entity, { range: tRange, samples: steps, signal: options.signal });
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [x, y] of pts) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }

  return deepFreeze({
    tRange,
    arcLength: arc.length,
    bounds: { x: [minX, maxX] as const, y: [minY, maxY] as const },
    startPoint: entity.evaluate(tRange[0]),
    endPoint: entity.evaluate(tRange[1]),
  });
}

export interface ComputeSolidOptions {
  readonly range: readonly [number, number];
  readonly second?: EvaluableTarget | undefined;
  readonly axis?: 'x' | 'y' | undefined;
  readonly steps?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface SolidResult {
  readonly volume: number;
  readonly axis: 'x' | 'y';
  readonly range: readonly [number, number];
}

export function computeSolid(target: EvaluableTarget, options: ComputeSolidOptions): SolidResult {
  assertPlainObject(options, 'computeSolid');
  rejectUnknownKeys(options, ['range', 'second', 'axis', 'steps', 'signal'], 'computeSolid');
  checkAborted(options.signal, 'computeSolid');
  const [a, b] = validateRange(options.range, 'computeSolid');
  const axis = options.axis ?? 'x';
  if (axis !== 'x' && axis !== 'y') {
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'computeSolid', `Axis must be "x" or "y".`);
  }
  const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeSolid', 'steps'))) : 400;
  enforceLimit(steps, MAX_STEPS, 'computeSolid', 'steps');
  const fn = toScalarFn(target, 'computeSolid');
  const g = options.second !== undefined ? toScalarFn(options.second, 'computeSolid') : null;

  const volume =
    axis === 'x'
      ? Math.PI *
        simpsonComposite(
          (x) => {
            const y1 = fn(x);
            if (!g) return y1 * y1;
            const y2 = g(x);
            return Math.abs(y1 * y1 - y2 * y2);
          },
          a,
          b,
          steps,
          options.signal,
          'computeSolid',
        )
      : 2 *
        Math.PI *
        simpsonComposite(
          (x) => {
            const y1 = fn(x);
            const diff = g ? y1 - g(x) : y1;
            return Math.abs(x * diff);
          },
          a,
          b,
          steps,
          options.signal,
          'computeSolid',
        );

  return deepFreeze({ volume, axis, range: [a, b] as const });
}

export interface ComputeSolutionsAtOptions {
  readonly range: readonly [number, number];
  readonly y?: number | undefined;
  readonly samples?: number | undefined;
  readonly tolerance?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export function computeSolutionsAt(
  target: EvaluableTarget,
  options: ComputeSolutionsAtOptions,
): readonly number[] {
  assertPlainObject(options, 'computeSolutionsAt');
  rejectUnknownKeys(options, ['range', 'y', 'samples', 'tolerance', 'signal'], 'computeSolutionsAt');
  checkAborted(options.signal, 'computeSolutionsAt');
  const [a, b] = validateRange(options.range, 'computeSolutionsAt');
  const targetY = options.y !== undefined ? validateFinite(options.y, 'computeSolutionsAt', 'y') : 0;
  const samples = options.samples !== undefined ? Math.max(20, Math.round(validateFinite(options.samples, 'computeSolutionsAt', 'samples'))) : 400;
  const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, 'computeSolutionsAt', 'tolerance') : 1e-9;
  const fn = toScalarFn(target, 'computeSolutionsAt');
  return deepFreeze(findRootsInRange((x) => fn(x) - targetY, a, b, samples, tol, options.signal, 'computeSolutionsAt'));
}

export interface ComputeSpecialPointsOptions {
  readonly range: readonly [number, number];
  readonly signal?: AbortSignalLike | undefined;
}

export interface SpecialPointsResult {
  readonly xIntercepts: readonly Point2D[];
  readonly yIntercept: Point2D | null;
  readonly extrema: readonly Point2D[];
  readonly inflectionPoints: readonly Point2D[];
}

export function computeSpecialPoints(
  target: EvaluableTarget,
  options: ComputeSpecialPointsOptions,
): SpecialPointsResult {
  assertPlainObject(options, 'computeSpecialPoints');
  rejectUnknownKeys(options, ['range', 'signal'], 'computeSpecialPoints');
  checkAborted(options.signal, 'computeSpecialPoints');
  const [a, b] = validateRange(options.range, 'computeSpecialPoints');
  const fn = toScalarFn(target, 'computeSpecialPoints');

  const roots = findRootsInRange(fn, a, b, 300, 1e-8, options.signal, 'computeSpecialPoints');
  const xIntercepts: Point2D[] = roots.map((x) => [x, 0] as const);
  const y0 = fn(0);
  const yIntercept: Point2D | null = a <= 0 && b >= 0 && Number.isFinite(y0) ? [0, y0] : null;
  const opt = computeOptimum(fn, { range: [a, b], signal: options.signal });
  const conc = computeConcavity(fn, { range: [a, b], signal: options.signal });

  return deepFreeze({
    xIntercepts,
    yIntercept,
    extrema: [...opt.localMinima, ...opt.localMaxima],
    inflectionPoints: conc.inflectionPoints,
  });
}

export interface ComputeSurfaceAreaOptions {
  readonly range: readonly [number, number];
  readonly steps?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface SurfaceAreaResult {
  readonly surfaceArea: number;
  readonly range: readonly [number, number];
}

export function computeSurfaceArea(
  target: EvaluableTarget,
  options: ComputeSurfaceAreaOptions,
): SurfaceAreaResult {
  assertPlainObject(options, 'computeSurfaceArea');
  rejectUnknownKeys(options, ['range', 'steps', 'signal'], 'computeSurfaceArea');
  checkAborted(options.signal, 'computeSurfaceArea');
  const [a, b] = validateRange(options.range, 'computeSurfaceArea');
  const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeSurfaceArea', 'steps'))) : 400;
  const fn = toScalarFn(target, 'computeSurfaceArea');

  const surfaceArea =
    2 *
    Math.PI *
    simpsonComposite(
      (x) => Math.abs(fn(x)) * Math.hypot(1, deriv1(fn, x)),
      a,
      b,
      steps,
      options.signal,
      'computeSurfaceArea',
    );
  return deepFreeze({ surfaceArea, range: [a, b] as const });
}

export interface ComputeTangentsOptions {
  readonly at: number;
}

export function computeTangents(
  target: EvaluableTarget | PolarEntity,
  options: ComputeTangentsOptions,
): LineEquationResult {
  assertPlainObject(options, 'computeTangents');
  rejectUnknownKeys(options, ['at'], 'computeTangents');
  const x0 = validateFinite(options.at, 'computeTangents', 'at');
  if (typeof target === 'object' && target !== null && 'kind' in target && target.kind === 'polar') {
    return polarTangentAtLineEquation(target as PolarEntity, x0, 'computeTangents');
  }
  const fn = toScalarFn(target as EvaluableTarget, 'computeTangents');
  const y0 = fn(x0);
  if (!Number.isFinite(y0)) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
      'computeTangents',
      `Function is not finite at x = ${x0}.`,
    );
  }
  const slope = deriv1(fn, x0);
  const intercept = y0 - slope * x0;
  return deepFreeze({
    point: [x0, y0] as const,
    slope,
    intercept,
    equation: `y = ${slope.toFixed(6)}*x + ${intercept.toFixed(6)}`,
    evaluate: (x: number) => slope * x + intercept,
  });
}

export interface ComputeTaylorOptions {
  readonly at?: number | undefined;
  readonly degree?: number | undefined;
}

export interface TaylorResult {
  readonly at: number;
  readonly degree: number;
  readonly coefficients: readonly number[];
  readonly polynomial: FunctionEntity;
  readonly evaluate: (x: number) => number;
}

export function computeTaylor(target: EvaluableTarget, options: ComputeTaylorOptions = {}): TaylorResult {
  assertPlainObject(options, 'computeTaylor');
  rejectUnknownKeys(options, ['at', 'degree'], 'computeTaylor');
  const x0 = options.at !== undefined ? validateFinite(options.at, 'computeTaylor', 'at') : 0;
  const degree = options.degree !== undefined ? Math.max(0, Math.min(8, Math.round(validateFinite(options.degree, 'computeTaylor', 'degree')))) : 4;
  const resolved = resolveTargetInfo(target, undefined, 'computeTaylor');
  const fn = resolved.fn;

  // Use exact symbolic derivatives when AST is available, falling back to finite differences
  const coeffs: number[] = [];
  let fact = 1;
  let curAst = resolved.ast;
  let symOk = curAst !== null;

  for (let k = 0; k <= degree; k += 1) {
    if (k > 0) fact *= k;
    let dk = Number.NaN;

    if (symOk && curAst !== null) {
      if (k > 0) {
        curAst = trySymbolicDerivativeAst(curAst, resolved.variable, 1);
        if (curAst === null) symOk = false;
      }
      if (symOk && curAst !== null) {
        try {
          const val = evaluateAst(curAst, { [resolved.variable]: x0 });
          if (Number.isFinite(val)) {
            dk = Math.abs(val) < 1e-13 ? 0 : val;
          }
        } catch {
          symOk = false;
        }
      }
    }

    if (!Number.isFinite(dk)) {
      if (k === 0) {
        dk = fn(x0);
      } else if (k === 1) {
        dk = deriv1(fn, x0, 1e-5);
      } else if (k === 2) {
        dk = deriv2(fn, x0, 1e-4);
      } else {
        const h = Math.pow(10, -4.5 / k);
        let sum = 0;
        let binom = 1;
        for (let j = 0; j <= k; j += 1) {
          if (j > 0) binom = (binom * (k - j + 1)) / j;
          const sign = j % 2 === 0 ? 1 : -1;
          sum += sign * binom * fn(x0 + (k / 2 - j) * h);
        }
        dk = sum / Math.pow(h, k);
      }
    }
    coeffs.push(dk / fact);
  }

  const evaluate = (x: number): number => {
    const dx = x - x0;
    let acc = 0;
    for (let k = coeffs.length - 1; k >= 0; k -= 1) {
      acc = acc * dx + (coeffs[k] ?? 0);
    }
    return acc;
  };

  const polynomial = createFunction(evaluate);
  return deepFreeze({
    at: x0,
    degree,
    coefficients: coeffs,
    polynomial,
    evaluate,
  });
}

export interface VariationInterval {
  readonly range: readonly [number, number];
  readonly derivativeSign: '+' | '-' | '0' | 'undef';
  readonly trend: 'increasing' | 'decreasing' | 'constant' | 'undefined';
  readonly inDomain?: boolean | undefined;
}

export interface VariationPoint {
  readonly x: number;
  readonly xLatex?: string | undefined;
  readonly y: number | null;
  readonly yLatex?: string | undefined;
  readonly leftLimit?: number | null | undefined;
  readonly leftLimitLatex?: string | undefined;
  readonly rightLimit?: number | null | undefined;
  readonly rightLimitLatex?: string | undefined;
  readonly derivative: number | null;
  readonly kind: 'boundary' | 'extremum' | 'stationary' | 'discontinuity';
  readonly doubleBar?: boolean | undefined;
}

export interface ComputeVariationTableOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly variable?: string | undefined;
  readonly samples?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface VariationTableResult {
  readonly range: readonly [number, number];
  readonly points: readonly VariationPoint[];
  readonly intervals: readonly VariationInterval[];
  readonly derivativeExpr?: string | null | undefined;
  readonly domain?: IntervalSetEntity | undefined;
  readonly excludedPoints?: readonly number[] | undefined;
}

function validateVariationRange(
  range: readonly [number, number] | undefined,
  operation: string,
): readonly [number, number] {
  if (range === undefined) return [-Infinity, Infinity] as const;
  if (!Array.isArray(range) || range.length !== 2 || typeof range[0] !== 'number' || typeof range[1] !== 'number') {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.INVALID_INPUT,
      operation,
      'Field "range" must be a [min, max] numeric tuple (may include ±Infinity).',
    );
  }
  const [a, b] = range;
  if (Number.isNaN(a) || Number.isNaN(b) || a >= b) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.INVALID_INPUT,
      operation,
      'Range requires min < max.',
    );
  }
  return [Object.is(a, -0) ? 0 : a, Object.is(b, -0) ? 0 : b] as const;
}

export function computeVariationTable(
  target: EvaluableTarget,
  options: ComputeVariationTableOptions = {},
): VariationTableResult {
  assertPlainObject(options, 'computeVariationTable');
  rejectUnknownKeys(options, ['range', 'variable', 'samples', 'signal'], 'computeVariationTable');
  checkAborted(options.signal, 'computeVariationTable');

  const [a, b] = validateVariationRange(options.range, 'computeVariationTable');
  const samples =
    options.samples !== undefined
      ? Math.max(40, Math.round(validateFinite(options.samples, 'computeVariationTable', 'samples')))
      : 300;
  const resolved = resolveTargetInfo(target, options.variable, 'computeVariationTable');
  const fn = resolved.fn;
  const exactDom = analyzeExactDomain(target, {
    variable: resolved.variable,
    operation: 'computeVariationTable',
  });

  const symD1Ast = resolved.ast ? trySymbolicDerivativeAst(resolved.ast, resolved.variable, 1) : null;
  const derivativeExpr = symD1Ast ? formatAstExpr(symD1Ast) : null;
  const symD1Compiled = derivativeExpr ? compileExpression(derivativeExpr) : null;
  const d1 = symD1Compiled
    ? (x: number) => {
        const v = symD1Compiled({ [resolved.variable]: x });
        return Number.isFinite(v) ? v : deriv1(fn, x);
      }
    : (x: number) => deriv1(fn, x);

  const inDomainFn = (x: number): boolean => {
    if (!Number.isFinite(x)) return false;
    if (exactDom.isExact && exactDom.domainSet) {
      return exactDom.domainSet.contains(x);
    }
    return Number.isFinite(fn(x));
  };

  // Clip domain intervals to [a, b]
  const rangeInterval: readonly RealInterval[] = [
    { start: a, end: b, startOpen: !Number.isFinite(a), endOpen: !Number.isFinite(b) },
  ];
  const activeIvs =
    exactDom.isExact && exactDom.domainSet
      ? intersectIntervals(exactDom.domainSet.intervals, rangeInterval)
      : rangeInterval;

  // Collect breakpoints: a, b, domain boundary points inside (a, b), excluded poles inside (a, b), critical points inside active intervals
  const rawXs: number[] = [a, b];
  const excludedInRange: number[] = [];

  for (const ex of exactDom.exactExcludedPoints) {
    if (ex.value > a + 1e-8 && ex.value < b - 1e-8) {
      rawXs.push(ex.value);
      excludedInRange.push(ex.value);
    }
  }
  for (const iv of activeIvs) {
    if (Number.isFinite(iv.start) && iv.start > a + 1e-8 && iv.start < b - 1e-8) {
      rawXs.push(iv.start);
    }
    if (Number.isFinite(iv.end) && iv.end > a + 1e-8 && iv.end < b - 1e-8) {
      rawXs.push(iv.end);
    }
  }

  let solvedSymbolicCrits = false;
  const exactCritList: Array<{ readonly value: number; readonly exact: string; readonly latex: string }> = [];
  if (derivativeExpr) {
    try {
      const eqRes = solveEquation(`${derivativeExpr} = 0`, {
        variable: resolved.variable,
        signal: options.signal,
      });
      if (eqRes.equationType !== 'general' && eqRes.status !== 'infinite') {
        solvedSymbolicCrits = true;
        for (const sol of eqRes.solutions) {
          if (sol.value > a + 1e-7 && sol.value < b - 1e-7 && inDomainFn(sol.value)) {
            rawXs.push(sol.value);
            if (sol.isExact && sol.latex && sol.exact) {
              exactCritList.push({ value: sol.value, exact: sol.exact, latex: sol.latex });
            }
          }
        }
      }
    } catch {
      solvedSymbolicCrits = false;
    }
  }

  if (!solvedSymbolicCrits) {
    for (const iv of activeIvs) {
      const scanLo = Number.isFinite(iv.start) ? iv.start : Math.max(-50, Number.isFinite(iv.end) ? iv.end - 40 : -50);
      const scanHi = Number.isFinite(iv.end) ? iv.end : Math.min(50, Number.isFinite(iv.start) ? iv.start + 40 : 50);
      if (scanHi - scanLo > 1e-6) {
        const crits = findRootsInRange(d1, scanLo, scanHi, samples, 1e-6, options.signal, 'computeVariationTable');
        for (const c of crits) {
          if (c > a + 1e-7 && c < b - 1e-7 && inDomainFn(c)) rawXs.push(c);
        }
      }
    }
  }

  rawXs.sort((u, v) => u - v);
  const allXs: number[] = [];
  for (const x of rawXs) {
    const clean = x === -Infinity || x === Infinity ? x : Math.abs(x) < 1e-11 ? 0 : x;
    if (allXs.every((prev) => prev !== clean && (!Number.isFinite(prev) || !Number.isFinite(clean) || Math.abs(prev - clean) > 1e-6))) {
      allXs.push(clean);
    }
  }

  const ratPolyForTable = resolved.ast
    ? extractRationalPolynomials(resolved.ast, resolved.variable)
    : null;
  const infRatLimitLatex = ratPolyForTable
    ? computeRationalLimitAtInfExact(ratPolyForTable.num, ratPolyForTable.den)
    : null;

  const points: VariationPoint[] = allXs.map((x, idx) => {
    if (x === -Infinity || x === Infinity) {
      const lim = computeLimit(fn, { at: x });
      const y = lim.value;
      const yLatex = y !== null && Number.isFinite(y) && infRatLimitLatex ? infRatLimitLatex : undefined;
      return {
        x,
        y,
        ...(yLatex !== undefined ? { yLatex } : {}),
        leftLimit: x === Infinity ? y : null,
        ...(x === Infinity && yLatex !== undefined ? { leftLimitLatex: yLatex } : {}),
        rightLimit: x === -Infinity ? y : null,
        ...(x === -Infinity && yLatex !== undefined ? { rightLimitLatex: yLatex } : {}),
        derivative: null,
        kind: 'boundary',
        doubleBar: false,
      };
    }

    const inDom = inDomainFn(x);
    const yRaw = inDom ? fn(x) : Number.NaN;
    const y = Number.isFinite(yRaw) ? (Math.abs(yRaw) < 1e-12 ? 0 : yRaw) : null;
    const dRaw = inDom ? d1(x) : Number.NaN;
    const hCheck = 1e-5;
    const dlRaw = (fn(x) - fn(x - hCheck)) / hCheck;
    const drRaw = (fn(x + hCheck) - fn(x)) / hCheck;
    const hasCorner =
      inDom &&
      y !== null &&
      Number.isFinite(dlRaw) &&
      Number.isFinite(drRaw) &&
      Math.abs(dlRaw - drRaw) > 1e-2;
    const derivative =
      !inDom || hasCorner || !Number.isFinite(dRaw) ? null : Math.abs(dRaw) < 1e-6 ? 0 : dRaw;

    const isPole = excludedInRange.some((ex) => Math.abs(ex - x) <= 1e-6) || (!inDom && idx > 0 && idx < allXs.length - 1);
    const leftLim =
      isPole || y === null || (idx > 0 && !inDomainFn(x - 1e-3))
        ? computeLimit(fn, { at: x, direction: 'left', tolerance: 1e-6 }).left
        : null;
    const rightLim =
      isPole || y === null || (idx < allXs.length - 1 && !inDomainFn(x + 1e-3))
        ? computeLimit(fn, { at: x, direction: 'right', tolerance: 1e-6 }).right
        : null;
    const doubleBar = y === null || isPole;

    let kind: VariationPoint['kind'] =
      idx === 0 || idx === allXs.length - 1 ? 'boundary' : 'stationary';
    if (doubleBar) {
      kind = 'discontinuity';
    } else if (kind === 'stationary') {
      const dl = d1(x - 1e-3);
      const dr = d1(x + 1e-3);
      if (Number.isFinite(dl) && Number.isFinite(dr) && dl * dr < 0) {
        kind = 'extremum';
      }
    }

    const matchedCrit = exactCritList.find((c) => Math.abs(c.value - x) <= 1e-6);
    const matchedExcl = exactDom.exactExcludedPoints.find((ex) => Math.abs(ex.value - x) <= 1e-6);
    const xSurd = matchedCrit
      ? parseQuadSurdFromExact(matchedCrit.exact)
      : matchedExcl?.exact
        ? parseQuadSurdFromExact(matchedExcl.exact)
        : Number.isFinite(x)
          ? parseQuadSurdFromExact(String(x))
          : null;
    const xLatex =
      matchedCrit && matchedCrit.latex && xSurd && (xSurd.d !== 0n || !Number.isInteger(x))
        ? matchedCrit.latex
        : matchedExcl?.latex && xSurd && (xSurd.d !== 0n || !Number.isInteger(x))
          ? matchedExcl.latex
          : xSurd && xSurd.d === 0n && xSurd.a.d > 1n
            ? formatQuadSurdLatex(xSurd) ?? undefined
            : undefined;

    let yLatex: string | undefined;
    if (!doubleBar && y !== null && resolved.ast && xSurd) {
      const ySurd = evalAstInQuadField(resolved.ast, resolved.variable, xSurd);
      if (ySurd) {
        const formatted = formatQuadSurdLatex(ySurd);
        if (formatted) {
          yLatex = formatted;
        }
      }
    }

    return {
      x,
      ...(xLatex !== undefined ? { xLatex } : {}),
      y,
      ...(yLatex !== undefined ? { yLatex } : {}),
      ...(leftLim !== null ? { leftLimit: leftLim } : {}),
      ...(rightLim !== null ? { rightLimit: rightLim } : {}),
      derivative,
      kind,
      doubleBar,
    };
  });

  const intervals: VariationInterval[] = [];
  for (let i = 0; i < allXs.length - 1; i += 1) {
    const x0 = allXs[i]!;
    const x1 = allXs[i + 1]!;
    const mid =
      x0 === -Infinity && x1 === Infinity
        ? 0
        : x0 === -Infinity
          ? x1 - 1
          : x1 === Infinity
            ? x0 + 1
            : 0.5 * (x0 + x1);
    const intervalInDom = inDomainFn(mid);
    if (!intervalInDom) {
      intervals.push({
        range: [x0, x1] as const,
        derivativeSign: 'undef',
        trend: 'undefined',
        inDomain: false,
      });
      continue;
    }
    const d = d1(mid);
    const derivativeSign = !Number.isFinite(d) ? 'undef' : Math.abs(d) < 1e-7 ? '0' : d > 0 ? '+' : '-';
    const trend =
      derivativeSign === '+'
        ? 'increasing'
        : derivativeSign === '-'
          ? 'decreasing'
          : derivativeSign === '0'
            ? 'constant'
            : 'undefined';
    intervals.push({ range: [x0, x1] as const, derivativeSign, trend, inDomain: true });
  }

  return deepFreeze({
    range: [a, b] as const,
    points,
    intervals,
    derivativeExpr,
    ...(exactDom.domainSet ? { domain: exactDom.domainSet } : {}),
    excludedPoints: excludedInRange,
  });
}

export type OdeRhs = string | ((x: number, y: number) => number);

export interface SlopeFieldOptions {
  readonly xSteps?: number | undefined;
  readonly ySteps?: number | undefined;
  readonly xRange?: readonly [number, number] | undefined;
  readonly yRange?: readonly [number, number] | undefined;
}

export interface SlopeFieldPoint {
  readonly x: number;
  readonly y: number;
  readonly slope: number;
  readonly angle: number;
}

export interface SolveOdeRk4Options {
  readonly x0: number;
  readonly y0: number;
  readonly xEnd: number;
  readonly steps?: number | undefined;
  readonly slopeField?: boolean | SlopeFieldOptions | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface OdeResult {
  readonly method: 'rk4' | 'euler';
  readonly points: readonly Point2D[];
  readonly finalPoint: Point2D;
  readonly steps: number;
  readonly slopeField?: readonly SlopeFieldPoint[] | undefined;
}

function buildSlopeField(
  f: (x: number, y: number) => number,
  points: readonly Point2D[],
  x0: number,
  xEnd: number,
  opt: boolean | SlopeFieldOptions | undefined,
  operation: string,
): readonly SlopeFieldPoint[] | undefined {
  if (!opt) return undefined;
  const cfg: SlopeFieldOptions = typeof opt === 'object' ? opt : {};
  const xSteps = cfg.xSteps !== undefined ? Math.max(2, Math.round(validateFinite(cfg.xSteps, operation, 'slopeField.xSteps'))) : 12;
  const ySteps = cfg.ySteps !== undefined ? Math.max(2, Math.round(validateFinite(cfg.ySteps, operation, 'slopeField.ySteps'))) : 9;
  const [xMin, xMax] = cfg.xRange !== undefined ? validateRange(cfg.xRange, operation) : [Math.min(x0, xEnd), Math.max(x0, xEnd)];
  let yMin: number;
  let yMax: number;
  if (cfg.yRange !== undefined) {
    [yMin, yMax] = validateRange(cfg.yRange, operation);
  } else {
    const ys = points.map((p) => p[1]);
    const lo = Math.min(...ys);
    const hi = Math.max(...ys);
    const pad = Math.max(0.5, (hi - lo) * 0.15);
    yMin = lo - pad;
    yMax = hi + pad;
  }

  const out: SlopeFieldPoint[] = [];
  for (let ix = 0; ix < xSteps; ix += 1) {
    const x = xSteps === 1 ? xMin : xMin + ((xMax - xMin) * ix) / (xSteps - 1);
    for (let iy = 0; iy < ySteps; iy += 1) {
      const y = ySteps === 1 ? yMin : yMin + ((yMax - yMin) * iy) / (ySteps - 1);
      const slope = f(x, y);
      if (Number.isFinite(slope)) {
        out.push({ x, y, slope, angle: Math.atan(slope) });
      }
    }
  }
  return out;
}

function toOdeFn(rhs: OdeRhs, operation: string): (x: number, y: number) => number {
  if (typeof rhs === 'function') return rhs;
  if (typeof rhs === 'string') {
    const compiled = compileExpression(rhs);
    return (x, y) => compiled({ x, y, t: x });
  }
  throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Expected ODE rhs string or (x, y) => number.');
}

export function solveOdeRk4(rhs: OdeRhs, options: SolveOdeRk4Options): OdeResult {
  assertPlainObject(options, 'solveOdeRk4');
  rejectUnknownKeys(options, ['x0', 'y0', 'xEnd', 'steps', 'slopeField', 'signal'], 'solveOdeRk4');
  checkAborted(options.signal, 'solveOdeRk4');
  const x0 = validateFinite(options.x0, 'solveOdeRk4', 'x0');
  const y0 = validateFinite(options.y0, 'solveOdeRk4', 'y0');
  const xEnd = validateFinite(options.xEnd, 'solveOdeRk4', 'xEnd');
  const steps = options.steps !== undefined ? Math.max(1, Math.round(validateFinite(options.steps, 'solveOdeRk4', 'steps'))) : 100;
  enforceLimit(steps, MAX_STEPS, 'solveOdeRk4', 'steps');
  const f = toOdeFn(rhs, 'solveOdeRk4');

  const h = (xEnd - x0) / steps;
  const points: Point2D[] = [[x0, y0]];
  let x = x0;
  let y = y0;

  for (let i = 0; i < steps; i += 1) {
    if (i % 500 === 0) checkAborted(options.signal, 'solveOdeRk4');
    const k1 = f(x, y);
    const k2 = f(x + 0.5 * h, y + 0.5 * h * k1);
    const k3 = f(x + 0.5 * h, y + 0.5 * h * k2);
    const k4 = f(x + h, y + h * k3);
    y += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
    x = i === steps - 1 ? xEnd : x0 + (i + 1) * h;
    if (!Number.isFinite(y)) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
        'solveOdeRk4',
        `ODE solution diverged at step ${i + 1} (x = ${x}).`,
      );
    }
    points.push([x, y]);
  }

  const slopeField = buildSlopeField(f, points, x0, xEnd, options.slopeField, 'solveOdeRk4');
  return deepFreeze({
    method: 'rk4',
    points,
    finalPoint: points[points.length - 1]!,
    steps,
    ...(slopeField !== undefined ? { slopeField } : {}),
  });
}

export interface SolveOdeOptions extends SolveOdeRk4Options {
  readonly method?: 'rk4' | 'euler' | undefined;
}

export function solveOde(rhs: OdeRhs, options: SolveOdeOptions): OdeResult {
  assertPlainObject(options, 'solveOde');
  rejectUnknownKeys(options, ['x0', 'y0', 'xEnd', 'steps', 'method', 'slopeField', 'signal'], 'solveOde');
  const method = options.method ?? 'rk4';
  if (method === 'rk4') {
    const { method: _m, ...rest } = options;
    return solveOdeRk4(rhs, rest);
  }
  if (method !== 'euler') {
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'solveOde', `Unsupported ODE method "${String(method)}".`);
  }
  checkAborted(options.signal, 'solveOde');
  const x0 = validateFinite(options.x0, 'solveOde', 'x0');
  const y0 = validateFinite(options.y0, 'solveOde', 'y0');
  const xEnd = validateFinite(options.xEnd, 'solveOde', 'xEnd');
  const steps = options.steps !== undefined ? Math.max(1, Math.round(validateFinite(options.steps, 'solveOde', 'steps'))) : 100;
  enforceLimit(steps, MAX_STEPS, 'solveOde', 'steps');
  const f = toOdeFn(rhs, 'solveOde');

  const h = (xEnd - x0) / steps;
  const points: Point2D[] = [[x0, y0]];
  let x = x0;
  let y = y0;
  for (let i = 0; i < steps; i += 1) {
    if (i % 500 === 0) checkAborted(options.signal, 'solveOde');
    y += h * f(x, y);
    x = i === steps - 1 ? xEnd : x0 + (i + 1) * h;
    points.push([x, y]);
  }
  const slopeField = buildSlopeField(f, points, x0, xEnd, options.slopeField, 'solveOde');
  return deepFreeze({
    method: 'euler',
    points,
    finalPoint: points[points.length - 1]!,
    steps,
    ...(slopeField !== undefined ? { slopeField } : {}),
  });
}

export {
  computeAntiderivative,
  deriveAntiderivative,
  computeCrossSectionVolume,
  solveIntegralEquation,
} from './integral-analysis.js';

export {
  computePolarAnalysis,
  computeImplicitAnalysis,
} from './geometry-analysis.js';
