import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { kahanSum, welfordStats } from '../internal/math/index.js';
import { compileExpression } from '../internal/parser/index.js';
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
  ComputeContinuousDistributionOptions,
  ContinuousDistributionFamily,
  ContinuousDistributionFamilySpec,
  ContinuousDistributionResult,
} from '../types/index.js';
import type { FunctionEntity, PiecewiseEntity, ScalarFn } from '../core/factories.js';

type ProbabilityTarget = string | ScalarFn | FunctionEntity | PiecewiseEntity;

export { welfordStats };

const MAX_STEPS = 100_000;
const SQRT_2PI = Math.sqrt(2 * Math.PI);

function cleanZero(v: number): number {
  if (!Number.isFinite(v)) return v;
  return Math.abs(v) < 1e-13 ? 0 : v;
}

function toScalarFn(target: unknown, operation: string): (x: number) => number {
  if (typeof target === 'function') {
    return target as (x: number) => number;
  }
  if (typeof target === 'string') {
    const compiled = compileExpression(target);
    return (x: number) => compiled({ x });
  }
  if (typeof target === 'object' && target !== null && 'kind' in target) {
    const k = (target as { kind: string }).kind;
    if (k === 'function') {
      return (target as FunctionEntity).evaluate;
    }
    if (k === 'piecewise') {
      return (target as PiecewiseEntity).evaluate;
    }
  }
  throw new FastCalcError(
    FASTCALC_ERROR_CODES.WRONG_KIND,
    operation,
    'Expected a scalar function, expression string, FunctionEntity, or PiecewiseEntity.',
  );
}

function simpsonComposite(
  fn: (x: number) => number,
  a: number,
  b: number,
  steps: number,
  signal: AbortSignalLike | undefined,
  operation: string,
): number {
  if (a === b) return 0;
  const sign = a > b ? -1 : 1;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const n = steps % 2 === 0 ? steps : steps + 1;
  const h = (hi - lo) / n;
  const terms: number[] = [fn(lo), fn(hi)];
  if (!Number.isFinite(terms[0]) || !Number.isFinite(terms[1])) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
      operation,
      `Integrand is non-finite at endpoint of [${lo}, ${hi}].`,
    );
  }
  for (let i = 1; i < n; i += 1) {
    if (i % 500 === 0) checkAborted(signal, operation);
    const x = lo + i * h;
    const y = fn(x);
    if (!Number.isFinite(y)) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
        operation,
        `Integrand is non-finite at x = ${x}.`,
      );
    }
    terms.push((i % 2 === 0 ? 2 : 4) * y);
  }
  return (sign * kahanSum(terms) * h) / 3;
}

/**
 * High-precision quadrature for erf(x) using 128-panel Simpson's rule (~1e-13 accuracy).
 */
function erfApprox(x: number): number {
  if (x === 0) return 0;
  if (!Number.isFinite(x)) return x > 0 ? 1 : -1;
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  if (ax >= 6.5) return sign;
  const n = 128;
  const h = ax / n;
  let sum = 1 + Math.exp(-ax * ax);
  for (let i = 1; i < n; i += 1) {
    const t = i * h;
    sum += (i % 2 === 0 ? 2 : 4) * Math.exp(-t * t);
  }
  const val = (2 / Math.sqrt(Math.PI)) * ((sum * h) / 3);
  return sign * Math.min(1, val);
}

function normalCdfStandard(z: number): number {
  if (z <= -8.5) return 0;
  if (z >= 8.5) return 1;
  return 0.5 * (1 + erfApprox(z / Math.SQRT2));
}

function normalQuantileStandard(p: number): number {
  if (p === 0) return -Infinity;
  if (p === 1) return Infinity;
  if (p === 0.5) return 0;

  // Acklam's rational approximation as initial guess
  const a1 = -3.969683028665376e1;
  const a2 = 2.209460984245205e2;
  const a3 = -2.759285104469687e2;
  const a4 = 1.38357751867269e2;
  const a5 = -3.066479806614716e1;
  const a6 = 2.506628277459239e0;

  const b1 = -5.447609879822406e1;
  const b2 = 1.615858368580409e2;
  const b3 = -1.556989798598866e2;
  const b4 = 6.680131188771972e1;
  const b5 = -1.328068155288572e1;

  const c1 = -7.784894002430293e-3;
  const c2 = -3.223964580411365e-1;
  const c3 = -2.400758277161838e0;
  const c4 = -2.549732539343734e0;
  const c5 = 4.374664141464968e0;
  const c6 = 2.938163982698783e0;

  const d1 = 7.784695709041462e-3;
  const d2 = 3.224671290700398e-1;
  const d3 = 2.445134137142996e0;
  const d4 = 3.754408661907416e0;

  const pLow = 0.02425;
  const pHigh = 1 - pLow;
  let x: number;
  if (p < pLow) {
    const q = Math.sqrt(-2 * Math.log(p));
    x = (((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) / ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
  } else if (p <= pHigh) {
    const q = p - 0.5;
    const r = q * q;
    x = ((((((a1 * r + a2) * r + a3) * r + a4) * r + a5) * r + a6) * q) / (((((b1 * r + b2) * r + b3) * r + b4) * r + b5) * r + 1);
  } else {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    x = -(((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) / ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
  }

  // 2 Newton refinements against normalCdfStandard
  for (let i = 0; i < 2; i += 1) {
    const err = normalCdfStandard(x) - p;
    const dens = Math.exp(-0.5 * x * x) / SQRT_2PI;
    if (dens > 1e-16) {
      x -= err / dens;
    }
  }
  return x;
}

function isFamilySpecObject(
  input: unknown,
): input is ContinuousDistributionFamilySpec {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return false;
  }
  if ('kind' in input) {
    return false;
  }
  return true;
}

function goldenSectionMax(fn: (x: number) => number, a: number, b: number, iters = 45): number {
  const phi = (Math.sqrt(5) - 1) / 2;
  let lo = a;
  let hi = b;
  let x1 = hi - phi * (hi - lo);
  let x2 = lo + phi * (hi - lo);
  let f1 = fn(x1);
  let f2 = fn(x2);
  for (let i = 0; i < iters; i += 1) {
    if (f1 < f2) {
      lo = x1;
      x1 = x2;
      f1 = f2;
      x2 = lo + phi * (hi - lo);
      f2 = fn(x2);
    } else {
      hi = x2;
      x2 = x1;
      f2 = f1;
      x1 = hi - phi * (hi - lo);
      f1 = fn(x1);
    }
  }
  return 0.5 * (lo + hi);
}

/**
 * STT 90: Continuous Random Variable & Probability Distributions (Uniform, Exponential, Normal, Custom PDF).
 */
export function computeContinuousDistribution(
  spec: ProbabilityTarget | ContinuousDistributionFamilySpec,
  options: ComputeContinuousDistributionOptions = {},
): ContinuousDistributionResult {
  assertPlainObject(options, 'computeContinuousDistribution');
  rejectUnknownKeys(
    options,
    ['range', 'normalize', 'interval', 'at', 'quantile', 'steps', 'signal'],
    'computeContinuousDistribution',
  );
  checkAborted(options.signal, 'computeContinuousDistribution');

  const stepsRaw =
    options.steps !== undefined
      ? Math.max(20, Math.round(validateFinite(options.steps, 'computeContinuousDistribution', 'steps')))
      : 400;
  enforceLimit(stepsRaw, MAX_STEPS, 'computeContinuousDistribution', 'steps');
  const steps = stepsRaw % 2 === 0 ? stepsRaw : stepsRaw + 1;

  let family: ContinuousDistributionFamily = 'custom';
  let familySpec: ContinuousDistributionFamilySpec = {};

  if (isFamilySpecObject(spec)) {
    rejectUnknownKeys(
      spec,
      ['family', 'pdf', 'range', 'a', 'b', 'lambda', 'mean', 'stdDev'],
      'computeContinuousDistribution',
    );
    familySpec = spec;
    if (spec.family !== undefined) {
      if (
        spec.family !== 'custom' &&
        spec.family !== 'uniform' &&
        spec.family !== 'exponential' &&
        spec.family !== 'normal'
      ) {
        throw new FastCalcError(
          FASTCALC_ERROR_CODES.INVALID_OPTION,
          'computeContinuousDistribution',
          `Unsupported distribution family "${String(spec.family)}".`,
        );
      }
      family = spec.family;
    } else if (spec.pdf !== undefined) {
      family = 'custom';
    } else if (spec.lambda !== undefined) {
      family = 'exponential';
    } else if (spec.a !== undefined || spec.b !== undefined) {
      family = 'uniform';
    } else {
      family = 'normal';
    }
  }

  let pdfFn: (x: number) => number;
  let cdfFn: (x: number) => number;
  let quantileFn: (p: number) => number;
  let support: readonly [number, number];
  let rawIntegral = 1;
  let normalizationFactor = 1;
  let isNormalized = true;
  let mean = 0;
  let secondMoment = 0;
  let variance = 0;
  let stdDev = 0;
  let median = 0;
  let mode = 0;
  let skewness = 0;

  if (family === 'uniform') {
    const rawRange = familySpec.range ?? options.range;
    const aVal = validateFinite(
      familySpec.a ?? rawRange?.[0] ?? 0,
      'computeContinuousDistribution',
      'a',
    );
    const bVal = validateFinite(
      familySpec.b ?? rawRange?.[1] ?? 1,
      'computeContinuousDistribution',
      'b',
    );
    const [a, b] = validateRange([aVal, bVal], 'computeContinuousDistribution');
    const width = b - a;
    support = [a, b] as const;
    pdfFn = (x: number) => {
      const xv = validateFinite(x, 'computeContinuousDistribution', 'x');
      return xv >= a && xv <= b ? 1 / width : 0;
    };
    cdfFn = (x: number) => {
      const xv = validateFinite(x, 'computeContinuousDistribution', 'x');
      if (xv <= a) return 0;
      if (xv >= b) return 1;
      return (xv - a) / width;
    };
    quantileFn = (p: number) => {
      const pv = validateFinite(p, 'computeContinuousDistribution', 'quantile');
      if (pv < 0 || pv > 1) {
        throw new FastCalcError(
          FASTCALC_ERROR_CODES.INVALID_INPUT,
          'computeContinuousDistribution',
          'Quantile probability p must be in [0, 1].',
        );
      }
      return cleanZero(a + pv * width);
    };
    mean = cleanZero(0.5 * (a + b));
    variance = cleanZero((width * width) / 12);
    stdDev = cleanZero(Math.sqrt(variance));
    secondMoment = cleanZero(variance + mean * mean);
    median = mean;
    mode = mean;
    skewness = 0;
  } else if (family === 'exponential') {
    const lambda = validateFinite(
      familySpec.lambda ?? 1,
      'computeContinuousDistribution',
      'lambda',
    );
    if (lambda <= 0) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.INVALID_INPUT,
        'computeContinuousDistribution',
        'Exponential rate lambda must be > 0.',
      );
    }
    support = [0, Infinity] as const;
    pdfFn = (x: number) => {
      const xv = validateFinite(x, 'computeContinuousDistribution', 'x');
      return xv < 0 ? 0 : lambda * Math.exp(-lambda * xv);
    };
    cdfFn = (x: number) => {
      const xv = validateFinite(x, 'computeContinuousDistribution', 'x');
      return xv <= 0 ? 0 : 1 - Math.exp(-lambda * xv);
    };
    quantileFn = (p: number) => {
      const pv = validateFinite(p, 'computeContinuousDistribution', 'quantile');
      if (pv < 0 || pv > 1) {
        throw new FastCalcError(
          FASTCALC_ERROR_CODES.INVALID_INPUT,
          'computeContinuousDistribution',
          'Quantile probability p must be in [0, 1].',
        );
      }
      if (pv === 0) return 0;
      if (pv === 1) return Infinity;
      return cleanZero(-Math.log(1 - pv) / lambda);
    };
    mean = cleanZero(1 / lambda);
    variance = cleanZero(1 / (lambda * lambda));
    stdDev = cleanZero(1 / lambda);
    secondMoment = cleanZero(2 / (lambda * lambda));
    median = cleanZero(Math.LN2 / lambda);
    mode = 0;
    skewness = 2;
  } else if (family === 'normal') {
    const mu = validateFinite(familySpec.mean ?? 0, 'computeContinuousDistribution', 'mean');
    const sigma = validateFinite(familySpec.stdDev ?? 1, 'computeContinuousDistribution', 'stdDev');
    if (sigma <= 0) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.INVALID_INPUT,
        'computeContinuousDistribution',
        'Normal distribution stdDev must be > 0.',
      );
    }
    support = [-Infinity, Infinity] as const;
    pdfFn = (x: number) => {
      const xv = validateFinite(x, 'computeContinuousDistribution', 'x');
      const z = (xv - mu) / sigma;
      return Math.exp(-0.5 * z * z) / (sigma * SQRT_2PI);
    };
    cdfFn = (x: number) => {
      const xv = validateFinite(x, 'computeContinuousDistribution', 'x');
      return normalCdfStandard((xv - mu) / sigma);
    };
    quantileFn = (p: number) => {
      const pv = validateFinite(p, 'computeContinuousDistribution', 'quantile');
      if (pv < 0 || pv > 1) {
        throw new FastCalcError(
          FASTCALC_ERROR_CODES.INVALID_INPUT,
          'computeContinuousDistribution',
          'Quantile probability p must be in [0, 1].',
        );
      }
      if (pv === 0) return -Infinity;
      if (pv === 1) return Infinity;
      return cleanZero(mu + sigma * normalQuantileStandard(pv));
    };
    mean = cleanZero(mu);
    stdDev = cleanZero(sigma);
    variance = cleanZero(sigma * sigma);
    secondMoment = cleanZero(variance + mu * mu);
    median = mean;
    mode = mean;
    skewness = 0;
  } else {
    const rawTarget = isFamilySpecObject(spec) ? familySpec.pdf : spec;
    if (rawTarget === undefined) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.INVALID_INPUT,
        'computeContinuousDistribution',
        'Custom distribution requires a PDF expression, function, or Entity.',
      );
    }
    const rawFn = toScalarFn(rawTarget, 'computeContinuousDistribution');
    const rawRange = options.range ?? familySpec.range;
    if (!rawRange) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.INVALID_OPTION,
        'computeContinuousDistribution',
        'Custom continuous distribution requires options.range = [a, b].',
      );
    }
    const [a, b] = validateRange(rawRange, 'computeContinuousDistribution');
    support = [a, b] as const;

    // Verify non-negativity across support
    const checkSamples = Math.max(200, steps);
    for (let i = 0; i <= checkSamples; i += 1) {
      if (i % 400 === 0) checkAborted(options.signal, 'computeContinuousDistribution');
      const x = i === checkSamples ? b : a + ((b - a) * i) / checkSamples;
      const y = rawFn(x);
      if (!Number.isFinite(y)) {
        throw new FastCalcError(
          FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
          'computeContinuousDistribution',
          `PDF evaluated to non-finite value at x = ${x}.`,
        );
      }
      if (y < -1e-9) {
        throw new FastCalcError(
          FASTCALC_ERROR_CODES.INVALID_INPUT,
          'computeContinuousDistribution',
          `PDF must be non-negative on support [${a}, ${b}], got ${y} at x = ${x}.`,
        );
      }
    }

    rawIntegral = cleanZero(
      simpsonComposite((x) => Math.max(0, rawFn(x)), a, b, steps, options.signal, 'computeContinuousDistribution'),
    );
    if (rawIntegral <= 1e-12) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
        'computeContinuousDistribution',
        `PDF integral over [${a}, ${b}] must be > 0 (got ${rawIntegral}).`,
      );
    }

    const alreadyUnit = Math.abs(rawIntegral - 1) <= 2e-3;
    if (!alreadyUnit && !options.normalize) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.INVALID_INPUT,
        'computeContinuousDistribution',
        `PDF integral over [${a}, ${b}] is ${rawIntegral} (expected 1). Pass { normalize: true } to rescale automatically.`,
      );
    }

    normalizationFactor = options.normalize ? 1 / rawIntegral : 1;
    isNormalized = true;

    const scaledPdf = (x: number): number => {
      if (x < a || x > b) return 0;
      return normalizationFactor * Math.max(0, rawFn(x));
    };

    pdfFn = (x: number) => {
      const xv = validateFinite(x, 'computeContinuousDistribution', 'x');
      return scaledPdf(xv);
    };

    cdfFn = (x: number) => {
      const xv = validateFinite(x, 'computeContinuousDistribution', 'x');
      if (xv <= a) return 0;
      if (xv >= b) return 1;
      const frac = (xv - a) / (b - a);
      const subSteps = Math.max(20, Math.min(steps, Math.round((steps * frac) / 2) * 2));
      const val = simpsonComposite(scaledPdf, a, xv, subSteps, undefined, 'computeContinuousDistribution');
      return Math.max(0, Math.min(1, val));
    };

    quantileFn = (p: number) => {
      const pv = validateFinite(p, 'computeContinuousDistribution', 'quantile');
      if (pv < 0 || pv > 1) {
        throw new FastCalcError(
          FASTCALC_ERROR_CODES.INVALID_INPUT,
          'computeContinuousDistribution',
          'Quantile probability p must be in [0, 1].',
        );
      }
      if (pv === 0) return a;
      if (pv === 1) return b;
      let lo = a;
      let hi = b;
      for (let it = 0; it < 55; it += 1) {
        const mid = 0.5 * (lo + hi);
        const cmid = cdfFn(mid);
        if (Math.abs(cmid - pv) < 1e-10 || (hi - lo) * 0.5 < 1e-10) {
          return cleanZero(mid);
        }
        if (cmid < pv) lo = mid;
        else hi = mid;
      }
      return cleanZero(0.5 * (lo + hi));
    };

    mean = cleanZero(
      simpsonComposite((x) => x * scaledPdf(x), a, b, steps, options.signal, 'computeContinuousDistribution'),
    );
    secondMoment = cleanZero(
      simpsonComposite((x) => x * x * scaledPdf(x), a, b, steps, options.signal, 'computeContinuousDistribution'),
    );
    variance = cleanZero(Math.max(0, secondMoment - mean * mean));
    stdDev = cleanZero(Math.sqrt(variance));
    const thirdCentral = simpsonComposite(
      (x) => (x - mean) ** 3 * scaledPdf(x),
      a,
      b,
      steps,
      options.signal,
      'computeContinuousDistribution',
    );
    skewness = stdDev > 1e-12 ? cleanZero(thirdCentral / stdDev ** 3) : 0;
    median = quantileFn(0.5);

    // Mode search: dense grid + golden section around maximum
    const scanN = 200;
    let bestIdx = 0;
    let bestVal = -Infinity;
    for (let i = 0; i <= scanN; i += 1) {
      const x = i === scanN ? b : a + ((b - a) * i) / scanN;
      const v = scaledPdf(x);
      if (v > bestVal) {
        bestVal = v;
        bestIdx = i;
      }
    }
    const leftBracket = a + ((b - a) * Math.max(0, bestIdx - 1)) / scanN;
    const rightBracket = a + ((b - a) * Math.min(scanN, bestIdx + 1)) / scanN;
    const candidateMode =
      rightBracket > leftBracket
        ? goldenSectionMax(scaledPdf, leftBracket, rightBracket)
        : a;
    mode = cleanZero(scaledPdf(candidateMode) >= bestVal ? candidateMode : a + ((b - a) * bestIdx) / scanN);
  }

  const probability = (c: number, d: number): number => {
    const cv = validateFinite(c, 'computeContinuousDistribution', 'c');
    const dv = validateFinite(d, 'computeContinuousDistribution', 'd');
    if (dv < cv) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.INVALID_INPUT,
        'computeContinuousDistribution',
        `Probability interval [${cv}, ${dv}] requires c <= d.`,
      );
    }
    return cleanZero(Math.max(0, Math.min(1, cdfFn(dv) - cdfFn(cv))));
  };

  let intervalProbability: number | null = null;
  if (options.interval !== undefined) {
    const [c, d] = validateRange(options.interval, 'computeContinuousDistribution');
    intervalProbability = probability(c, d);
  }

  const cdfAt =
    options.at !== undefined
      ? cleanZero(cdfFn(validateFinite(options.at, 'computeContinuousDistribution', 'at')))
      : null;

  const quantileValue =
    options.quantile !== undefined ? quantileFn(options.quantile) : null;

  return deepFreeze({
    kind: 'continuous-distribution',
    family,
    support,
    rawIntegral,
    normalizationFactor,
    isNormalized,
    mean,
    secondMoment,
    variance,
    stdDev,
    median,
    mode,
    skewness,
    pdf: pdfFn,
    cdf: cdfFn,
    probability,
    quantile: quantileFn,
    intervalProbability,
    cdfAt,
    quantileValue,
  });
}
