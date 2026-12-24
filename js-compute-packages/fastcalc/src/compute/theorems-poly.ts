import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import {
  ratAdd,
  ratDiv,
  ratEquals,
  ratMul,
  ratNeg,
  ratNormalize,
  ratParse,
  ratSub,
  ratToNumber,
  ratToString,
} from '../internal/math/index.js';
import {
  compileExpression,
  evaluateAst,
  parseExpression,
  type ExprNode,
} from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
  validateRange,
} from '../internal/validation/index.js';
import type { BigRat, Point2D } from '../types/index.js';
import { computeDerivative, computeIntegral, computeTaylor } from './index.js';

type ScalarTarget = string | ((x: number) => number) | { readonly evaluate: (x: number) => number };

function toFn(target: ScalarTarget, op: string): (x: number) => number {
  if (typeof target === 'function') return target;
  if (typeof target === 'string') {
    const c = compileExpression(target);
    return (x: number) => c({ x });
  }
  if (target && typeof target === 'object' && typeof target.evaluate === 'function') {
    return (x: number) => target.evaluate(x);
  }
  throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Expected expression string, function, or FunctionEntity.');
}

function numDeriv(f: (x: number) => number, x: number): number {
  const h = 1e-5;
  return (f(x + h) - f(x - h)) / (2 * h);
}

function findRootsOnOpen(g: (x: number) => number, a: number, b: number, steps: number): number[] {
  const roots: number[] = [];
  const margin = (b - a) * 1e-6;
  const lo = a + margin;
  const hi = b - margin;
  const dx = (hi - lo) / steps;
  let px = lo;
  let py = g(px);
  for (let i = 1; i <= steps; i += 1) {
    const cx = i === steps ? hi : lo + i * dx;
    const cy = g(cx);
    if (Number.isFinite(py) && Number.isFinite(cy)) {
      if (Math.abs(py) < 1e-10) {
        roots.push(px);
      } else if (py * cy < 0) {
        let l = px;
        let r = cx;
        let fl = py;
        for (let k = 0; k < 48; k += 1) {
          const mid = 0.5 * (l + r);
          const fm = g(mid);
          if (fl * fm <= 0) {
            r = mid;
          } else {
            l = mid;
            fl = fm;
          }
        }
        roots.push(0.5 * (l + r));
      }
    }
    px = cx;
    py = cy;
  }
  return roots.filter((r, i, arr) => i === 0 || Math.abs(r - arr[i - 1]!) > 1e-5);
}

// ============================================================================
// STT 105: Rolle, Lagrange (MVT), Cauchy
// ============================================================================

export interface MeanValueTheoremOptions {
  readonly range: readonly [number, number];
  readonly type?: 'rolle' | 'lagrange' | 'cauchy' | undefined;
  readonly secondFn?: ScalarTarget | undefined;
  readonly steps?: number | undefined;
}

export interface MeanValueTheoremResult {
  readonly kind: 'mean-value-theorem';
  readonly theorem: 'rolle' | 'lagrange' | 'cauchy';
  readonly range: readonly [number, number];
  readonly targetSlope: number;
  readonly satisfied: boolean;
  readonly pointsC: readonly number[];
}

/** Verify Rolle, Lagrange (MVT), or Cauchy Mean Value Theorem and find c in (a, b). */
export function verifyMeanValueTheorem(
  target: ScalarTarget,
  options: MeanValueTheoremOptions,
): MeanValueTheoremResult {
  const op = 'verifyMeanValueTheorem';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['range', 'type', 'secondFn', 'steps'], op);
  const [a, b] = validateRange(options.range, op);
  const theorem = options.type ?? 'lagrange';
  const steps = options.steps !== undefined ? Math.max(40, Math.round(validateFinite(options.steps, op, 'steps'))) : 240;
  const f = toFn(target, op);
  const fa = f(a);
  const fb = f(b);

  if (theorem === 'rolle') {
    if (Math.abs(fa - fb) > 1e-6) {
      return deepFreeze({ kind: 'mean-value-theorem', theorem, range: [a, b] as const, targetSlope: 0, satisfied: false, pointsC: [] });
    }
    const pointsC = findRootsOnOpen((x) => numDeriv(f, x), a, b, steps);
    return deepFreeze({ kind: 'mean-value-theorem', theorem, range: [a, b] as const, targetSlope: 0, satisfied: pointsC.length > 0, pointsC });
  }

  if (theorem === 'lagrange') {
    const slope = (fb - fa) / (b - a);
    const pointsC = findRootsOnOpen((x) => numDeriv(f, x) - slope, a, b, steps);
    return deepFreeze({ kind: 'mean-value-theorem', theorem, range: [a, b] as const, targetSlope: slope, satisfied: pointsC.length > 0, pointsC });
  }

  if (theorem === 'cauchy') {
    if (options.secondFn === undefined) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Cauchy theorem requires secondFn.');
    }
    const g = toFn(options.secondFn, op);
    const dg = g(b) - g(a);
    if (Math.abs(dg) < 1e-12) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, 'g(b) - g(a) cannot be zero for Cauchy MVT.');
    }
    const ratio = (fb - fa) / dg;
    const df = fb - fa;
    const pointsC = findRootsOnOpen((x) => numDeriv(f, x) * dg - numDeriv(g, x) * df, a, b, steps);
    return deepFreeze({ kind: 'mean-value-theorem', theorem, range: [a, b] as const, targetSlope: ratio, satisfied: pointsC.length > 0, pointsC });
  }

  throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Unsupported theorem "${String(theorem)}".`);
}

// ============================================================================
// STT 106: Darboux Intermediate Value Property for Derivatives
// ============================================================================

export interface DarbouxOptions {
  readonly range: readonly [number, number];
  readonly targetSlope: number;
  readonly steps?: number | undefined;
}

export interface DarbouxResult {
  readonly kind: 'darboux-property';
  readonly leftDerivative: number;
  readonly rightDerivative: number;
  readonly targetSlope: number;
  readonly inInterval: boolean;
  readonly pointsC: readonly number[];
}

/** Verify Darboux intermediate value property for f' on [a, b] and locate c with f'(c) = targetSlope. */
export function verifyDarbouxProperty(target: ScalarTarget, options: DarbouxOptions): DarbouxResult {
  const op = 'verifyDarbouxProperty';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['range', 'targetSlope', 'steps'], op);
  const [a, b] = validateRange(options.range, op);
  const k = validateFinite(options.targetSlope, op, 'targetSlope');
  const steps = options.steps !== undefined ? Math.max(40, Math.round(validateFinite(options.steps, op, 'steps'))) : 240;
  const f = toFn(target, op);
  const h = Math.min(1e-5, (b - a) * 0.01);
  const leftDerivative = (f(a + h) - f(a)) / h;
  const rightDerivative = (f(b) - f(b - h)) / h;
  const lo = Math.min(leftDerivative, rightDerivative);
  const hi = Math.max(leftDerivative, rightDerivative);
  const inInterval = k >= lo - 1e-9 && k <= hi + 1e-9;
  const pointsC = findRootsOnOpen((x) => numDeriv(f, x) - k, a, b, steps);

  return deepFreeze({
    kind: 'darboux-property',
    leftDerivative,
    rightDerivative,
    targetSlope: k,
    inInterval,
    pointsC,
  });
}

// ============================================================================
// STT 107 & 108: Taylor Polynomial Symbolic String & Remainder Bounds
// ============================================================================

export interface TaylorRemainderOptions {
  readonly at?: number | undefined;
  readonly x: number;
  readonly degree?: number | undefined;
}

export interface TaylorRemainderResult {
  readonly kind: 'taylor-remainder';
  readonly at: number;
  readonly x: number;
  readonly degree: number;
  readonly polynomialExpr: string;
  readonly approximation: number;
  readonly exactValue: number;
  readonly actualError: number;
  readonly lagrangeBound: number;
  readonly integralRemainder: number;
}

/** Compute Taylor polynomial string, Lagrange remainder upper bound, and exact integral remainder. */
export function computeTaylorRemainder(target: ScalarTarget, options: TaylorRemainderOptions): TaylorRemainderResult {
  const op = 'computeTaylorRemainder';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['at', 'x', 'degree'], op);
  const x0 = options.at !== undefined ? validateFinite(options.at, op, 'at') : 0;
  const x = validateFinite(options.x, op, 'x');
  const degree = options.degree !== undefined ? Math.max(0, Math.min(7, Math.round(validateFinite(options.degree, op, 'degree')))) : 3;

  const taylor = computeTaylor(target as string, { at: x0, degree });
  const f = toFn(target, op);
  const approx = taylor.evaluate(x);
  const exact = f(x);
  const actualError = Math.abs(exact - approx);

  const terms: string[] = [];
  for (let k = 0; k < taylor.coefficients.length; k += 1) {
    const c = taylor.coefficients[k]!;
    if (Math.abs(c) < 1e-12) continue;
    const cStr = Number(c.toFixed(6)).toString();
    if (k === 0) terms.push(cStr);
    else {
      const base = x0 === 0 ? 'x' : `(x - ${x0})`;
      terms.push(k === 1 ? `${cStr}*${base}` : `${cStr}*${base}^${k}`);
    }
  }
  const polynomialExpr = terms.length > 0 ? terms.join(' + ') : '0';

  const orderNext = degree + 1;
  let factNext = 1;
  for (let k = 2; k <= orderNext; k += 1) factNext *= k;
  let factN = 1;
  for (let k = 2; k <= degree; k += 1) factN *= k;

  const lo = Math.min(x0, x);
  const hi = Math.max(x0, x);
  let maxDeriv = 0;
  const derivFn = (t: number): number => {
    try {
      return computeDerivative(target as string, { at: t, order: orderNext }).value ?? 0;
    } catch {
      return 0;
    }
  };
  for (let i = 0; i <= 24; i += 1) {
    const xi = lo + ((hi - lo) * i) / 24;
    const val = Math.abs(derivFn(xi));
    if (Number.isFinite(val) && val > maxDeriv) maxDeriv = val;
  }
  const lagrangeBound = (maxDeriv * Math.pow(Math.abs(x - x0), orderNext)) / factNext;

  let integralRemainder = actualError;
  if (Math.abs(x - x0) > 1e-12) {
    try {
      const integ = computeIntegral(
        (t) => Math.pow(x - t, degree) * derivFn(t),
        { range: [x0, x], steps: 120 },
      );
      integralRemainder = integ.value / factN;
    } catch {
      integralRemainder = actualError;
    }
  } else {
    integralRemainder = 0;
  }

  return deepFreeze({
    kind: 'taylor-remainder',
    at: x0,
    x,
    degree,
    polynomialExpr,
    approximation: approx,
    exactValue: exact,
    actualError,
    lagrangeBound,
    integralRemainder,
  });
}

// ============================================================================
// STT 109: Step-by-Step L'Hopital Rule
// ============================================================================

export interface LhopitalStep {
  readonly order: number;
  readonly numExpr: string;
  readonly denExpr: string;
  readonly numAt: number;
  readonly denAt: number;
  readonly indeterminateForm: '0/0' | 'inf/inf' | 'none';
}

export interface LhopitalStepsResult {
  readonly kind: 'lhopital-steps';
  readonly at: number;
  readonly steps: readonly LhopitalStep[];
  readonly limitValue: number | null;
}

/** Generate step-by-step symbolic L'Hopital differentiation trace for f(x)/g(x) as x -> at. */
export function computeLhopitalSteps(
  numExpr: string,
  denExpr: string,
  options: { readonly at?: number | undefined; readonly maxOrder?: number | undefined } = {},
): LhopitalStepsResult {
  const op = 'computeLhopitalSteps';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['at', 'maxOrder'], op);
  const at = options.at !== undefined ? validateFinite(options.at, op, 'at') : 0;
  const maxOrder = options.maxOrder !== undefined ? Math.max(1, Math.min(6, Math.round(validateFinite(options.maxOrder, op, 'maxOrder')))) : 5;

  const steps: LhopitalStep[] = [];
  let curNum = numExpr;
  let curDen = denExpr;
  let limitValue: number | null = null;

  for (let order = 0; order <= maxOrder; order += 1) {
    const fnN = compileExpression(curNum);
    const fnD = compileExpression(curDen);
    const nv = fnN({ x: at });
    const dv = fnD({ x: at });
    const isZeroZero = Math.abs(nv) < 1e-8 && Math.abs(dv) < 1e-8;
    const isInfInf = !Number.isFinite(nv) && !Number.isFinite(dv);
    const form: LhopitalStep['indeterminateForm'] = isZeroZero ? '0/0' : isInfInf ? 'inf/inf' : 'none';

    steps.push({ order, numExpr: curNum, denExpr: curDen, numAt: nv, denAt: dv, indeterminateForm: form });
    if (form === 'none') {
      if (Math.abs(dv) > 1e-12 && Number.isFinite(nv / dv)) {
        limitValue = nv / dv;
      }
      break;
    }
    const dN = computeDerivative(curNum, { at, order: 1 });
    const dD = computeDerivative(curDen, { at, order: 1 });
    if (!dN.expr || !dD.expr) break;
    curNum = dN.expr;
    curDen = dD.expr;
  }

  return deepFreeze({ kind: 'lhopital-steps', at, steps, limitValue });
}

// ============================================================================
// STT 110: Polynomial Interpolation (Lagrange, Newton) & Orthogonal Polynomials
// ============================================================================

export type PolyInterpSpec =
  | { readonly method?: 'lagrange' | 'newton' | undefined; readonly points: readonly Point2D[] }
  | { readonly family: 'chebyshev-t' | 'chebyshev-u' | 'legendre'; readonly degree: number };

export interface PolyInterpResult {
  readonly kind: 'polynomial-interpolation';
  readonly mode: string;
  readonly degree: number;
  readonly coefficients: readonly number[];
  readonly expr: string;
  readonly evaluate: (x: number) => number;
}

function addPoly(a: readonly number[], b: readonly number[]): number[] {
  const n = Math.max(a.length, b.length);
  return Array.from({ length: n }, (_, i) => (a[i] ?? 0) + (b[i] ?? 0));
}

function mulPoly(a: readonly number[], b: readonly number[]): number[] {
  const out = new Array<number>(Math.max(1, a.length + b.length - 1)).fill(0);
  for (let i = 0; i < a.length; i += 1) {
    for (let j = 0; j < b.length; j += 1) {
      out[i + j] = out[i + j]! + a[i]! * b[j]!;
    }
  }
  return out;
}

function coeffsToExpr(coeffs: readonly number[]): string {
  const parts: string[] = [];
  for (let i = 0; i < coeffs.length; i += 1) {
    const c = Math.abs(coeffs[i]!) < 1e-12 ? 0 : Number(coeffs[i]!.toFixed(8));
    if (c === 0) continue;
    if (i === 0) parts.push(`${c}`);
    else if (i === 1) parts.push(`${c}*x`);
    else parts.push(`${c}*x^${i}`);
  }
  return parts.length > 0 ? parts.join(' + ') : '0';
}

/** Lagrange/Newton polynomial interpolation and Chebyshev T_n, U_n / Legendre P_n orthogonal polynomials. */
export function computePolynomialInterpolation(spec: PolyInterpSpec): PolyInterpResult {
  const op = 'computePolynomialInterpolation';
  assertPlainObject(spec, op);
  let coeffs: number[];
  let mode: string;

  if ('family' in spec) {
    const deg = Math.max(0, Math.min(12, Math.round(validateFinite(spec.degree, op, 'degree'))));
    mode = spec.family;
    if (spec.family === 'chebyshev-t' || spec.family === 'chebyshev-u') {
      let t0 = [1];
      let t1 = spec.family === 'chebyshev-t' ? [0, 1] : [0, 2];
      if (deg === 0) coeffs = t0;
      else if (deg === 1) coeffs = t1;
      else {
        for (let k = 2; k <= deg; k += 1) {
          const next = addPoly(mulPoly([0, 2], t1), t0.map((v) => -v));
          t0 = t1;
          t1 = next;
        }
        coeffs = t1;
      }
    } else if (spec.family === 'legendre') {
      let p0 = [1];
      let p1 = [0, 1];
      if (deg === 0) coeffs = p0;
      else if (deg === 1) coeffs = p1;
      else {
        for (let k = 2; k <= deg; k += 1) {
          const a = mulPoly([0, (2 * k - 1) / k], p1);
          const b = p0.map((v) => -((k - 1) / k) * v);
          p0 = p1;
          p1 = addPoly(a, b);
        }
        coeffs = p1;
      }
    } else {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Unsupported polynomial family "${String((spec as { family: unknown }).family)}".`);
    }
  } else {
    const pts = spec.points;
    if (!Array.isArray(pts) || pts.length < 1) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Requires at least 1 interpolation point.');
    }
    mode = spec.method ?? 'lagrange';
    const n = pts.length;
    coeffs = [0];
    for (let i = 0; i < n; i += 1) {
      const [xi, yi] = pts[i]!;
      let basis = [1];
      let denom = 1;
      for (let j = 0; j < n; j += 1) {
        if (i === j) continue;
        const xj = pts[j]![0];
        if (Math.abs(xi - xj) < 1e-12) {
          throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Duplicate x-coordinates in interpolation points.');
        }
        basis = mulPoly(basis, [-xj, 1]);
        denom *= xi - xj;
      }
      coeffs = addPoly(coeffs, basis.map((c) => (c * yi) / denom));
    }
  }

  const evaluate = (x: number): number => {
    let acc = 0;
    for (let i = coeffs.length - 1; i >= 0; i -= 1) {
      acc = acc * x + coeffs[i]!;
    }
    return acc;
  };

  return deepFreeze({
    kind: 'polynomial-interpolation',
    mode,
    degree: Math.max(0, coeffs.length - 1),
    coefficients: coeffs,
    expr: coeffsToExpr(coeffs),
    evaluate,
  });
}

// ============================================================================
// STT 111: Sturm's Theorem (Exact Distinct Real Root Count on (a, b])
// ============================================================================

function trimRatPoly(p: readonly BigRat[]): BigRat[] {
  const z = ratNormalize(0n, 1n);
  const out = [...p];
  while (out.length > 1 && ratEquals(out[out.length - 1]!, z)) out.pop();
  return out.length === 0 ? [z] : out;
}

function derivRatPoly(p: readonly BigRat[]): BigRat[] {
  if (p.length <= 1) return [ratNormalize(0n, 1n)];
  return trimRatPoly(p.slice(1).map((c, i) => ratMul(c, ratNormalize(BigInt(i + 1), 1n))));
}

function divModRatPoly(a: readonly BigRat[], b: readonly BigRat[]): { q: BigRat[]; r: BigRat[] } {
  const z = ratNormalize(0n, 1n);
  const den = trimRatPoly(b);
  const rem = trimRatPoly(a);
  if (den.length === 1 && ratEquals(den[0]!, z)) {
    throw new Error('Division by zero polynomial');
  }
  const q = new Array<BigRat>(Math.max(1, rem.length - den.length + 1)).fill(z);
  const leadDen = den[den.length - 1]!;
  while (rem.length >= den.length && !(rem.length === 1 && ratEquals(rem[0]!, z))) {
    const shift = rem.length - den.length;
    const factor = ratDiv(rem[rem.length - 1]!, leadDen);
    q[shift] = factor;
    for (let i = 0; i < den.length; i += 1) {
      rem[shift + i] = ratSub(rem[shift + i]!, ratMul(factor, den[i]!));
    }
    while (rem.length > 1 && ratEquals(rem[rem.length - 1]!, z)) rem.pop();
  }
  return { q: trimRatPoly(q), r: trimRatPoly(rem) };
}

function gcdRatPoly(a: readonly BigRat[], b: readonly BigRat[]): BigRat[] {
  const z = ratNormalize(0n, 1n);
  let x = trimRatPoly(a);
  let y = trimRatPoly(b);
  while (!(y.length === 1 && ratEquals(y[0]!, z))) {
    const { r } = divModRatPoly(x, y);
    x = y;
    y = r;
  }
  const lead = x[x.length - 1]!;
  if (!ratEquals(lead, z)) return x.map((c) => ratDiv(c, lead));
  return x;
}

function evalRatPoly(p: readonly BigRat[], x: BigRat): number {
  let acc = 0;
  const xn = ratToNumber(x);
  for (let i = p.length - 1; i >= 0; i -= 1) {
    acc = acc * xn + ratToNumber(p[i]!);
  }
  return acc;
}

function countSignVariations(vals: readonly number[]): number {
  const nz = vals.filter((v) => Math.abs(v) > 1e-12);
  let changes = 0;
  for (let i = 1; i < nz.length; i += 1) {
    if (nz[i]! * nz[i - 1]! < 0) changes += 1;
  }
  return changes;
}

export interface SturmRootsResult {
  readonly kind: 'sturm-roots-count';
  readonly range: readonly [number, number];
  readonly rootCount: number;
  readonly signChangesA: number;
  readonly signChangesB: number;
  readonly chainLength: number;
}

/** Exact count of distinct real roots of polynomial (coeffs ascending) on half-open interval (a, b] via Sturm's theorem. */
export function computeSturmRootsCount(
  coeffsAscending: readonly (number | string | BigRat)[],
  range: readonly [number, number],
): SturmRootsResult {
  const op = 'computeSturmRootsCount';
  const [a, b] = validateRange(range, op);
  if (!Array.isArray(coeffsAscending) || coeffsAscending.length < 2) {
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Polynomial requires degree >= 1.');
  }
  const z = ratNormalize(0n, 1n);
  const raw = trimRatPoly(coeffsAscending.map((c) => ratParse(c)));
  const g = gcdRatPoly(raw, derivRatPoly(raw));
  const p0 = divModRatPoly(raw, g).q;
  const p1 = derivRatPoly(p0);

  const chain: BigRat[][] = [p0];
  if (!(p1.length === 1 && ratEquals(p1[0]!, z))) {
    chain.push(p1);
    while (true) {
      const prev2 = chain[chain.length - 2]!;
      const prev1 = chain[chain.length - 1]!;
      const { r } = divModRatPoly(prev2, prev1);
      if (r.length === 1 && ratEquals(r[0]!, z)) break;
      chain.push(r.map((c) => ratNeg(c)));
    }
  }

  const ratA = ratParse(a);
  const ratB = ratParse(b);
  const signChangesA = countSignVariations(chain.map((p) => evalRatPoly(p, ratA)));
  const signChangesB = countSignVariations(chain.map((p) => evalRatPoly(p, ratB)));

  return deepFreeze({
    kind: 'sturm-roots-count',
    range: [a, b] as const,
    rootCount: Math.max(0, signChangesA - signChangesB),
    signChangesA,
    signChangesB,
    chainLength: chain.length,
  });
}

// ============================================================================
// STT 112: Gauss-Lucas Theorem (Derivative Roots inside Convex Hull of P Roots)
// ============================================================================

export interface ComplexRoot {
  readonly re: number;
  readonly im: number;
}

export interface GaussLucasResult {
  readonly kind: 'gauss-lucas';
  readonly polynomialRoots: readonly ComplexRoot[];
  readonly derivativeRoots: readonly ComplexRoot[];
  readonly convexHull: readonly ComplexRoot[];
  readonly allInsideConvexHull: boolean;
}

function durandKerner(coeffsAsc: readonly number[]): ComplexRoot[] {
  const n = coeffsAsc.length - 1;
  if (n <= 0) return [];
  const lead = coeffsAsc[n]!;
  const norm = coeffsAsc.map((c) => c / lead);
  let roots: { re: number; im: number }[] = Array.from({ length: n }, (_, k) => {
    const ang = (2 * Math.PI * k) / n + 0.37;
    const rad = 1.1 + 0.1 * k;
    return { re: rad * Math.cos(ang), im: rad * Math.sin(ang) };
  });

  const evalC = (re: number, im: number): { re: number; im: number } => {
    let ar = norm[n]!;
    let ai = 0;
    for (let i = n - 1; i >= 0; i -= 1) {
      const nr = ar * re - ai * im + norm[i]!;
      const ni = ar * im + ai * re;
      ar = nr;
      ai = ni;
    }
    return { re: ar, im: ai };
  };

  for (let iter = 0; iter < 120; iter += 1) {
    let maxStep = 0;
    const next = roots.map((z, i) => {
      const pz = evalC(z.re, z.im);
      let dr = 1;
      let di = 0;
      for (let j = 0; j < n; j += 1) {
        if (i === j) continue;
        const xr = z.re - roots[j]!.re;
        const xi = z.im - roots[j]!.im;
        const ndr = dr * xr - di * xi;
        const ndi = dr * xi + di * xr;
        dr = ndr;
        di = ndi;
      }
      const den = dr * dr + di * di || 1e-18;
      const qr = (pz.re * dr + pz.im * di) / den;
      const qi = (pz.im * dr - pz.re * di) / den;
      maxStep = Math.max(maxStep, Math.hypot(qr, qi));
      return { re: z.re - qr, im: z.im - qi };
    });
    roots = next;
    if (maxStep < 1e-11) break;
  }

  return roots.map((r) => ({
    re: Math.abs(r.re) < 1e-9 ? 0 : r.re,
    im: Math.abs(r.im) < 1e-9 ? 0 : r.im,
  }));
}

function convexHull2D(pts: readonly ComplexRoot[]): ComplexRoot[] {
  const sorted = [...pts].sort((a, b) => (a.re !== b.re ? a.re - b.re : a.im - b.im));
  if (sorted.length <= 2) return sorted;
  const cross = (o: ComplexRoot, a: ComplexRoot, b: ComplexRoot): number =>
    (a.re - o.re) * (b.im - o.im) - (a.im - o.im) * (b.re - o.re);
  const lower: ComplexRoot[] = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2]!, lower[lower.length - 1]!, p) <= 1e-10) lower.pop();
    lower.push(p);
  }
  const upper: ComplexRoot[] = [];
  for (let i = sorted.length - 1; i >= 0; i -= 1) {
    const p = sorted[i]!;
    while (upper.length >= 2 && cross(upper[upper.length - 2]!, upper[upper.length - 1]!, p) <= 1e-10) upper.pop();
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return [...lower, ...upper];
}

function isInHull(p: ComplexRoot, hull: readonly ComplexRoot[]): boolean {
  if (hull.length === 0) return false;
  if (hull.length === 1) return Math.hypot(p.re - hull[0]!.re, p.im - hull[0]!.im) < 1e-5;
  if (hull.length === 2) {
    const [a, b] = [hull[0]!, hull[1]!];
    const cross = Math.abs((b.re - a.re) * (p.im - a.im) - (b.im - a.im) * (p.re - a.re));
    const minX = Math.min(a.re, b.re) - 1e-5;
    const maxX = Math.max(a.re, b.re) + 1e-5;
    const minY = Math.min(a.im, b.im) - 1e-5;
    const maxY = Math.max(a.im, b.im) + 1e-5;
    return cross < 1e-4 && p.re >= minX && p.re <= maxX && p.im >= minY && p.im <= maxY;
  }
  for (let i = 0; i < hull.length; i += 1) {
    const a = hull[i]!;
    const b = hull[(i + 1) % hull.length]!;
    const cr = (b.re - a.re) * (p.im - a.im) - (b.im - a.im) * (p.re - a.re);
    if (cr < -1e-5) return false;
  }
  return true;
}

/** Verify Gauss-Lucas theorem: all complex roots of P'(z) lie inside the convex hull of roots of P(z). */
export function verifyGaussLucasTheorem(coeffsAscending: readonly number[]): GaussLucasResult {
  const op = 'verifyGaussLucasTheorem';
  if (!Array.isArray(coeffsAscending) || coeffsAscending.length < 3) {
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Polynomial requires degree >= 2.');
  }
  const clean = coeffsAscending.map((c, i) => validateFinite(c, op, `coeffs[${i}]`));
  const deriv = clean.slice(1).map((c, i) => c * (i + 1));
  const polynomialRoots = durandKerner(clean);
  const derivativeRoots = durandKerner(deriv);
  const convexHull = convexHull2D(polynomialRoots);
  const allInsideConvexHull = derivativeRoots.every((r) => isInHull(r, convexHull));

  return deepFreeze({
    kind: 'gauss-lucas',
    polynomialRoots,
    derivativeRoots,
    convexHull,
    allInsideConvexHull,
  });
}

void parseExpression;
void evaluateAst;
void ratAdd;
void ratToString;
void (undefined as unknown as ExprNode);
void (undefined as unknown as BigRat);
