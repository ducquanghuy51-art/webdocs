import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { compileExpression } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  enforceLimit,
  rejectUnknownKeys,
  validateFinite,
  validateRange,
} from '../internal/validation/index.js';

type IndexFn = string | ((n: number) => number);
type ScalarTarget = string | ((x: number) => number) | { readonly evaluate: (x: number) => number };

function toIndexFn(target: IndexFn, variable: string): (n: number) => number {
  if (typeof target === 'function') return target;
  const compiled = compileExpression(target);
  return (n: number) => compiled({ [variable]: n, n, k: n, x: n });
}

function toScalarFn(target: ScalarTarget, op: string): (x: number) => number {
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

// ============================================================================
// STT 120 & 121: Infinite Series & Convergence Tests
// ============================================================================

export type TestVerdict = 'convergent' | 'divergent' | 'inconclusive';

export interface InfiniteSeriesOptions {
  readonly startIndex?: number | undefined;
  readonly partialTerms?: number | undefined;
  readonly variable?: string | undefined;
}

export interface InfiniteSeriesResult {
  readonly kind: 'infinite-series';
  readonly startIndex: number;
  readonly partialTerms: number;
  readonly partialSum: number;
  readonly partialSums: readonly number[];
  readonly acceleratedEstimate: number | null;
  readonly convergence: 'convergent' | 'conditionally-convergent' | 'divergent' | 'inconclusive';
  readonly tests: {
    readonly nthTermPasses: boolean;
    readonly dAlembertRatio: number | null;
    readonly dAlembertVerdict: TestVerdict;
    readonly cauchyRoot: number | null;
    readonly cauchyVerdict: TestVerdict;
    readonly raabeValue: number | null;
    readonly raabeVerdict: TestVerdict;
    readonly leibnizAlternating: boolean;
  };
}

/** Evaluate partial sums S_N and convergence tests (nth-term, d'Alembert, Cauchy, Raabe, Leibniz) for Σ a_n. */
export function computeInfiniteSeries(
  termExprOrFn: IndexFn,
  options: InfiniteSeriesOptions = {},
): InfiniteSeriesResult {
  const op = 'computeInfiniteSeries';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['startIndex', 'partialTerms', 'variable'], op);
  const start = options.startIndex !== undefined ? Math.round(validateFinite(options.startIndex, op, 'startIndex')) : 1;
  const count = options.partialTerms !== undefined ? Math.max(10, Math.round(validateFinite(options.partialTerms, op, 'partialTerms'))) : 120;
  enforceLimit(count, 5000, op, 'partialTerms');
  const variable = options.variable ?? 'n';
  const a = toIndexFn(termExprOrFn, variable);

  const terms: number[] = [];
  const partialSums: number[] = [];
  let sum = 0;
  for (let i = 0; i < count; i += 1) {
    const val = a(start + i);
    terms.push(val);
    sum += val;
    partialSums.push(sum);
  }

  const last = terms[terms.length - 1]!;
  const nthTermPasses = Number.isFinite(last) && Math.abs(last) < 1e-2;

  // Ratio, Root, Raabe at large n (adapting n downward if terms underflow)
  const candidateNs = [start + 15, start + 30, start + 60, start + 120, start + 240, start + 400, start + 2500];
  const ratioAt = (n: number): number | null => {
    const u = a(n);
    const u1 = a(n + 1);
    return Math.abs(u) > 1e-280 && Number.isFinite(u1 / u) ? Math.abs(u1 / u) : null;
  };
  let dAlembertRatio: number | null = null;
  for (let i = candidateNs.length - 1; i >= 0; i -= 1) {
    const val = ratioAt(candidateNs[i]!);
    if (val !== null) {
      dAlembertRatio = val;
      break;
    }
  }
  const dAlembertVerdict: TestVerdict =
    dAlembertRatio === null
      ? 'inconclusive'
      : dAlembertRatio < 0.995
        ? 'convergent'
        : dAlembertRatio > 1.005
          ? 'divergent'
          : 'inconclusive';

  const cauchyAt = (n: number): number | null => {
    const u = Math.abs(a(n));
    return u > 1e-280 && Number.isFinite(u) ? Math.pow(u, 1 / n) : u === 0 ? 0 : null;
  };
  let cauchyRoot: number | null = null;
  let cauchyN = 0;
  for (let i = candidateNs.length - 1; i >= 0; i -= 1) {
    const nCand = candidateNs[i]!;
    const val = cauchyAt(nCand);
    if (val !== null) {
      cauchyRoot = val;
      cauchyN = nCand;
      break;
    }
  }
  const cauchyConvThresh = cauchyN >= 2000 ? 0.995 : 0.95;
  const cauchyVerdict: TestVerdict =
    cauchyRoot === null
      ? 'inconclusive'
      : cauchyRoot < cauchyConvThresh
        ? 'convergent'
        : cauchyRoot > 1.005
          ? 'divergent'
          : 'inconclusive';

  const raabeAt = (n: number): number | null => {
    const u = Math.abs(a(n));
    const u1 = Math.abs(a(n + 1));
    if (u1 <= 1e-280 || !Number.isFinite(u / u1)) return null;
    return n * (u / u1 - 1);
  };
  let raabeValue: number | null = null;
  for (let i = candidateNs.length - 1; i >= 0; i -= 1) {
    const val = raabeAt(candidateNs[i]!);
    if (val !== null) {
      raabeValue = val;
      break;
    }
  }
  const raabeVerdict: TestVerdict =
    raabeValue === null
      ? 'inconclusive'
      : raabeValue > 1.02
        ? 'convergent'
        : raabeValue < 0.98
          ? 'divergent'
          : 'inconclusive';

  // Leibniz alternating check on tail
  const tail = terms.slice(-12);
  const isAlternating = tail.every((v, i) => i === 0 || v * tail[i - 1]! < 0);
  const isMonotoneAbs = tail.every((v, i) => i === 0 || Math.abs(v) <= Math.abs(tail[i - 1]!) + 1e-12);
  const leibnizAlternating = isAlternating && isMonotoneAbs && nthTermPasses;

  let convergence: InfiniteSeriesResult['convergence'] = 'inconclusive';
  if (!nthTermPasses) {
    convergence = 'divergent';
  } else if (dAlembertVerdict === 'convergent' || cauchyVerdict === 'convergent' || raabeVerdict === 'convergent') {
    convergence = 'convergent';
  } else if (dAlembertVerdict === 'divergent' || cauchyVerdict === 'divergent') {
    convergence = 'divergent';
  } else if (leibnizAlternating) {
    convergence = raabeVerdict === 'divergent' ? 'conditionally-convergent' : 'convergent';
  } else if (raabeVerdict === 'divergent') {
    convergence = 'divergent';
  }

  // Aitken delta-squared acceleration on last 3 partial sums
  let acceleratedEstimate: number | null = null;
  if (partialSums.length >= 3) {
    const s0 = partialSums[partialSums.length - 3]!;
    const s1 = partialSums[partialSums.length - 2]!;
    const s2 = partialSums[partialSums.length - 1]!;
    const denom = s2 - 2 * s1 + s0;
    if (Math.abs(denom) > 1e-14) {
      acceleratedEstimate = s0 - ((s1 - s0) * (s1 - s0)) / denom;
    } else {
      acceleratedEstimate = s2;
    }
  }

  return deepFreeze({
    kind: 'infinite-series',
    startIndex: start,
    partialTerms: count,
    partialSum: sum,
    partialSums,
    acceleratedEstimate,
    convergence,
    tests: {
      nthTermPasses,
      dAlembertRatio,
      dAlembertVerdict,
      cauchyRoot,
      cauchyVerdict,
      raabeValue,
      raabeVerdict,
      leibnizAlternating,
    },
  });
}

// ============================================================================
// STT 122: Power Series Σ c_n (x - x_0)^n & Radius of Convergence
// ============================================================================

export interface PowerSeriesOptions {
  readonly center?: number | undefined;
  readonly startIndex?: number | undefined;
  readonly x?: number | undefined;
  readonly termsCount?: number | undefined;
  readonly variable?: string | undefined;
}

export interface PowerSeriesResult {
  readonly kind: 'power-series';
  readonly center: number;
  readonly radius: number;
  readonly intervalNotation: string;
  readonly valueAtX?: number | undefined;
}

/** Compute radius and interval of convergence for power series Σ c_n (x - x_0)^n. */
export function computePowerSeries(
  coeffExprOrFn: IndexFn,
  options: PowerSeriesOptions = {},
): PowerSeriesResult {
  const op = 'computePowerSeries';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['center', 'startIndex', 'x', 'termsCount', 'variable'], op);
  const x0 = options.center !== undefined ? validateFinite(options.center, op, 'center') : 0;
  const start = options.startIndex !== undefined ? Math.round(validateFinite(options.startIndex, op, 'startIndex')) : 0;
  const termsCount = options.termsCount !== undefined ? Math.max(5, Math.round(validateFinite(options.termsCount, op, 'termsCount'))) : 30;
  const variable = options.variable ?? 'n';
  const c = toIndexFn(coeffExprOrFn, variable);

  // Estimate R via Cauchy-Hadamard 1 / |c_n|^(1/n) and Richardson-extrapolated ratio |c_n / c_{n+1}|
  const n1 = 150;
  const n2 = 300;
  const c1 = Math.abs(c(n1));
  const c2 = Math.abs(c(n2));
  const c2Next = Math.abs(c(n2 + 1));

  let radius = Infinity;
  if (c2 > 1e-280 && c2Next > 1e-280 && Number.isFinite(c2 / c2Next)) {
    const ratioR = c2 / c2Next;
    const prevRatioR = c1 > 1e-280 && Math.abs(c(n1 + 1)) > 1e-280 ? c1 / Math.abs(c(n1 + 1)) : ratioR;
    if (ratioR > 1e6 && ratioR > prevRatioR * 1.5) {
      radius = Infinity;
    } else if (ratioR < 1e-6 && ratioR < prevRatioR * 0.7) {
      radius = 0;
    } else {
      const extrap = Math.abs(ratioR - prevRatioR) < 0.25 * Math.max(1, ratioR)
        ? 2 * ratioR - prevRatioR
        : ratioR;
      const nearestInt = Math.round(extrap);
      if (Math.abs(extrap - nearestInt) < 1e-4) {
        radius = nearestInt;
      } else {
        const rounded = Math.round(extrap * 1e6) / 1e6;
        radius = Math.abs(extrap - rounded) < 1e-5 ? rounded : extrap;
      }
    }
  } else if (c2 > 0) {
    const root = Math.pow(c2, 1 / n2);
    radius = root > 0 ? 1 / root : Infinity;
  } else {
    // Coefficients underflowed or became 0 at n=300; check earlier n for super-exponential decay (e.g., 1/n!)
    const rEarly = Math.abs(c(60)) > 1e-280 && Math.abs(c(61)) > 1e-280
      ? Math.abs(c(60)) / Math.abs(c(61))
      : Infinity;
    const rEarlier = Math.abs(c(30)) > 1e-280 && Math.abs(c(31)) > 1e-280
      ? Math.abs(c(30)) / Math.abs(c(31))
      : rEarly;
    radius = rEarly > rEarlier * 1.4 ? Infinity : rEarly;
  }

  let intervalNotation: string;
  if (!Number.isFinite(radius)) {
    intervalNotation = '(-inf, +inf)';
  } else if (radius === 0) {
    intervalNotation = `{${x0}}`;
  } else {
    const leftVal = x0 - radius;
    const rightVal = x0 + radius;
    const leftConv = computeInfiniteSeries((n) => c(n) * Math.pow(-radius, n), { startIndex: start, partialTerms: 160 }).convergence;
    const rightConv = computeInfiniteSeries((n) => c(n) * Math.pow(radius, n), { startIndex: start, partialTerms: 160 }).convergence;
    const lBracket = leftConv === 'convergent' || leftConv === 'conditionally-convergent' ? '[' : '(';
    const rBracket = rightConv === 'convergent' || rightConv === 'conditionally-convergent' ? ']' : ')';
    intervalNotation = `${lBracket}${leftVal}, ${rightVal}${rBracket}`;
  }

  let valueAtX: number | undefined;
  if (options.x !== undefined) {
    const xv = validateFinite(options.x, op, 'x');
    let sum = 0;
    for (let i = 0; i < termsCount; i += 1) {
      const n = start + i;
      sum += c(n) * Math.pow(xv - x0, n);
    }
    valueAtX = sum;
  }

  return deepFreeze({
    kind: 'power-series',
    center: x0,
    radius,
    intervalNotation,
    ...(valueAtX !== undefined ? { valueAtX } : {}),
  });
}

// ============================================================================
// STT 123: Fourier Series
// ============================================================================

export interface FourierSeriesOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly harmonics?: number | undefined;
  readonly integrationSteps?: number | undefined;
}

export interface FourierSeriesResult {
  readonly kind: 'fourier-series';
  readonly range: readonly [number, number];
  readonly period: number;
  readonly harmonics: number;
  readonly a0: number;
  readonly an: readonly number[];
  readonly bn: readonly number[];
  readonly evaluate: (x: number) => number;
}

function simpson(fn: (x: number) => number, a: number, b: number, steps: number): number {
  const n = steps % 2 === 0 ? steps : steps + 1;
  const h = (b - a) / n;
  let sum = fn(a) + fn(b);
  for (let i = 1; i < n; i += 1) {
    sum += (i % 2 === 0 ? 2 : 4) * fn(a + i * h);
  }
  return (h / 3) * sum;
}

/** Compute Fourier series coefficients (a0, a_n, b_n) and partial sum evaluator S_N(x) on [a, b]. */
export function computeFourierSeries(
  target: ScalarTarget,
  options: FourierSeriesOptions = {},
): FourierSeriesResult {
  const op = 'computeFourierSeries';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['range', 'harmonics', 'integrationSteps'], op);
  const [a, b] = options.range !== undefined ? validateRange(options.range, op) : ([-Math.PI, Math.PI] as const);
  const harmonics = options.harmonics !== undefined ? Math.max(1, Math.min(30, Math.round(validateFinite(options.harmonics, op, 'harmonics')))) : 6;
  const steps = options.integrationSteps !== undefined ? Math.max(40, Math.round(validateFinite(options.integrationSteps, op, 'integrationSteps'))) : 240;

  const f = toScalarFn(target, op);
  const T = b - a;
  const L = T / 2;
  const omega = (2 * Math.PI) / T;

  const clean = (v: number): number => (Math.abs(v) < 1e-11 ? 0 : v);
  const a0 = clean((1 / L) * simpson(f, a, b, steps));
  const an: number[] = [];
  const bn: number[] = [];
  for (let n = 1; n <= harmonics; n += 1) {
    an.push(clean((1 / L) * simpson((x) => f(x) * Math.cos(n * omega * x), a, b, steps)));
    bn.push(clean((1 / L) * simpson((x) => f(x) * Math.sin(n * omega * x), a, b, steps)));
  }

  const evaluate = (x: number): number => {
    let s = a0 / 2;
    for (let n = 1; n <= harmonics; n += 1) {
      s += an[n - 1]! * Math.cos(n * omega * x) + bn[n - 1]! * Math.sin(n * omega * x);
    }
    return s;
  };

  return deepFreeze({
    kind: 'fourier-series',
    range: [a, b] as const,
    period: T,
    harmonics,
    a0,
    an,
    bn,
    evaluate,
  });
}

// ============================================================================
// STT 124: Infinite Products Π (1 + a_n)
// ============================================================================

export interface InfiniteProductOptions {
  readonly startIndex?: number | undefined;
  readonly partialTerms?: number | undefined;
  readonly variable?: string | undefined;
  readonly mode?: 'one-plus-an' | 'direct' | undefined;
}

export interface InfiniteProductResult {
  readonly kind: 'infinite-product';
  readonly startIndex: number;
  readonly partialTerms: number;
  readonly partialProduct: number;
  readonly partialProducts: readonly number[];
  readonly logSeriesSum: number | null;
  readonly converges: boolean;
}

/** Evaluate partial products Π (1 + a_n) and check convergence via Σ ln(1 + a_n). */
export function computeInfiniteProduct(
  termOrFactor: IndexFn,
  options: InfiniteProductOptions = {},
): InfiniteProductResult {
  const op = 'computeInfiniteProduct';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['startIndex', 'partialTerms', 'variable', 'mode'], op);
  const start = options.startIndex !== undefined ? Math.round(validateFinite(options.startIndex, op, 'startIndex')) : 1;
  const count = options.partialTerms !== undefined ? Math.max(5, Math.round(validateFinite(options.partialTerms, op, 'partialTerms'))) : 120;
  enforceLimit(count, 5000, op, 'partialTerms');
  const variable = options.variable ?? 'n';
  const mode = options.mode ?? 'one-plus-an';
  const fn = toIndexFn(termOrFactor, variable);

  const partialProducts: number[] = [];
  let prod = 1;
  let logSum = 0;
  let logValid = true;

  for (let i = 0; i < count; i += 1) {
    const raw = fn(start + i);
    const factor = mode === 'one-plus-an' ? 1 + raw : raw;
    prod *= factor;
    partialProducts.push(prod);
    if (factor > 0 && logValid) {
      logSum += Math.log(factor);
    } else {
      logValid = false;
    }
  }

  const tail = partialProducts.slice(-5);
  const converges =
    Number.isFinite(prod) &&
    Math.abs(prod) > 1e-12 &&
    tail.length >= 2 &&
    Math.abs(tail[tail.length - 1]! - tail[tail.length - 2]!) < 1e-3 * Math.max(1, Math.abs(prod));

  return deepFreeze({
    kind: 'infinite-product',
    startIndex: start,
    partialTerms: count,
    partialProduct: prod,
    partialProducts,
    logSeriesSum: logValid ? logSum : null,
    converges,
  });
}
