import { FastStatsError, FASTSTATS_ERROR_CODES } from '../errors/index.js';
import {
  betaInc,
  bisectQuantile,
  chiSquareCdf,
  chiSquarePdf,
  createDeterministicRng,
  fDistCdf,
  fDistPdf,
  gammaP,
  normalCdf,
  normalPdf,
  normalQuantile,
  powerMatrix,
  solveStationaryDistribution,
  studentTCdf,
  studentTPdf,
  vecMulMat,
} from '../internal/math/continuous.js';
import {
  type ExtendedRegressionResult,
  type HypothesisTestOutput,
  computeAcfPacfMa,
  computeHypothesisTest,
  fitLogisticRegression,
  fitMultipleRegression,
  fitPolynomialRegression,
  simulateRandomWalk,
} from '../internal/math/olympiad.js';
import { EPSILON, kahanSum, welfordStats } from '../internal/math/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  checkAborted,
  rejectUnknownKeys,
  validateFinite,
} from '../internal/validation/index.js';
import type { AbortSignalLike } from '../types/index.js';
import {
  type BivariateDataset,
  type CategoricalDataset,
  type ContingencyDataset,
  type Dataset,
  type FreqDataset,
  type GroupedBin,
  type GroupedDataset,
  type RawDataset,
  type RVDataset,
  type SeriesDataset,
  expandToRaw,
  isValidDataset,
} from '../core/factories.js';

export interface ComputeOptions {
  readonly signal?: AbortSignalLike | undefined;
}

export interface VarianceOptions extends ComputeOptions {
  readonly population?: boolean | undefined;
}

export interface MADOptions extends ComputeOptions {
  readonly scale?: number | undefined;
}

export interface OutlierOptions extends ComputeOptions {
  readonly method?: 'iqr' | 'zscore' | undefined;
  readonly k?: number | undefined;
}

export interface CorrelationOptions extends ComputeOptions {
  readonly method?: 'pearson' | 'spearman' | undefined;
}

function assertDataset(ds: unknown, operation: string): asserts ds is Dataset {
  if (!isValidDataset(ds)) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.WRONG_KIND,
      operation,
      'Expected a valid faststats Dataset.',
      { reason: 'invalid-dataset' },
    );
  }
}

function checkComputeOpts(options: unknown, allowed: readonly string[], operation: string): ComputeOptions {
  if (options === undefined) return {};
  assertPlainObject(options, operation);
  rejectUnknownKeys(options, allowed, operation);
  const opts = options as ComputeOptions;
  checkAborted(opts.signal, operation);
  return opts;
}

function extractNumericValues(ds: Dataset, operation: string): readonly number[] {
  switch (ds.kind) {
    case 'raw':
      return ds.values;
    case 'freq':
    case 'grouped':
      return expandToRaw(ds).values;
    case 'series':
      return ds.points.map((p) => p.y);
    case 'bivariate':
      return ds.points.map((p) => p.y);
    case 'categorical':
      return ds.categories.map((c) => c.count);
    case 'rv':
      return ds.outcomes.map((o) => o.x);
    default:
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.WRONG_KIND,
        operation,
        `Operation "${operation}" does not support dataset kind "${ds.kind}".`,
        { reason: 'unsupported-kind', kind: ds.kind },
      );
  }
}

function getWeightedItems(
  ds: Dataset,
  operation: string,
): { readonly items: readonly { x: number; w: number }[]; readonly totalW: number } {
  switch (ds.kind) {
    case 'raw':
      return { items: ds.values.map((x) => ({ x, w: 1 })), totalW: ds.values.length };
    case 'freq': {
      const totalW = kahanSum(ds.entries.map((e) => e.freq));
      return { items: ds.entries.map((e) => ({ x: e.value, w: e.freq })), totalW };
    }
    case 'grouped': {
      const totalW = kahanSum(ds.bins.map((b) => b.freq));
      return { items: ds.bins.map((b) => ({ x: (b.min + b.max) / 2, w: b.freq })), totalW };
    }
    case 'series':
      return { items: ds.points.map((p) => ({ x: p.y, w: 1 })), totalW: ds.points.length };
    case 'rv': {
      const totalW = kahanSum(ds.outcomes.map((o) => o.p));
      return { items: ds.outcomes.map((o) => ({ x: o.x, w: o.p })), totalW };
    }
    default:
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.WRONG_KIND,
        operation,
        `Operation "${operation}" does not support dataset kind "${ds.kind}".`,
        { reason: 'unsupported-kind', kind: ds.kind },
      );
  }
}

// ---------------------------------------------------------------------------
// 3a: Univariate, Summary, Binning & Symbolic Math (18)
// ---------------------------------------------------------------------------

export function statN(ds: Dataset, options?: ComputeOptions): number {
  assertDataset(ds, 'statN');
  checkComputeOpts(options, ['signal'], 'statN');
  switch (ds.kind) {
    case 'raw':
      return ds.values.length;
    case 'freq':
      return kahanSum(ds.entries.map((e) => e.freq));
    case 'grouped':
      return kahanSum(ds.bins.map((b) => b.freq));
    case 'categorical':
      return kahanSum(ds.categories.map((c) => c.count));
    case 'bivariate':
      return ds.points.length;
    case 'contingency': {
      let total = 0;
      for (const row of ds.matrix) total += kahanSum(row);
      return total;
    }
    case 'series':
      return ds.points.length;
    case 'multi-series':
      return ds.series.reduce((acc, s) => acc + s.points.length, 0);
    case 'rv':
      return ds.outcomes.length;
  }
}

export function statMean(ds: Dataset, options?: ComputeOptions): number {
  assertDataset(ds, 'statMean');
  checkComputeOpts(options, ['signal'], 'statMean');
  if (ds.kind === 'raw') {
    if (ds.values.length === 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statMean', 'Cannot compute mean of empty dataset.');
    }
    return welfordStats(ds.values).mean;
  }
  const { items, totalW } = getWeightedItems(ds, 'statMean');
  if (totalW <= 0 || items.length === 0) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statMean', 'Cannot compute mean of empty dataset.');
  }
  return kahanSum(items.map((it) => it.x * it.w)) / totalW;
}

export function statQuantile(ds: Dataset, p: number, options?: ComputeOptions): number {
  assertDataset(ds, 'statQuantile');
  checkComputeOpts(options, ['signal'], 'statQuantile');
  const prob = validateFinite(p, 'statQuantile', 'p');
  if (prob < 0 || prob > 1) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      'statQuantile',
      `Quantile probability p must be in [0, 1] (received ${prob}).`,
    );
  }

  if (ds.kind === 'rv') {
    let cdf = 0;
    for (const o of ds.outcomes) {
      cdf += o.p;
      if (cdf + EPSILON >= prob) return o.x;
    }
    const last = ds.outcomes[ds.outcomes.length - 1];
    if (!last) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statQuantile', 'Empty RV.');
    }
    return last.x;
  }

  if (ds.kind === 'grouped') {
    const total = kahanSum(ds.bins.map((b) => b.freq));
    if (total <= 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statQuantile', 'Empty grouped dataset.');
    }
    const sortedBins = [...ds.bins].sort((a, b) => a.min - b.min);
    const target = prob * total;
    let cum = 0;
    for (const bin of sortedBins) {
      if (cum + bin.freq >= target) {
        if (bin.freq === 0) return bin.min;
        return bin.min + ((target - cum) / bin.freq) * (bin.max - bin.min);
      }
      cum += bin.freq;
    }
    const lastBin = sortedBins[sortedBins.length - 1];
    return lastBin ? lastBin.max : 0;
  }

  const values = extractNumericValues(ds, 'statQuantile');
  if (values.length === 0) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statQuantile', 'Cannot compute quantile of empty dataset.');
  }
  const sorted = [...values].sort((a, b) => a - b);
  if (sorted.length === 1) return sorted[0] ?? 0;
  const idx = prob * (sorted.length - 1);
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  const loVal = sorted[lo] ?? 0;
  const hiVal = sorted[hi] ?? 0;
  if (lo === hi) return loVal;
  return loVal + (hiVal - loVal) * (idx - lo);
}

export function statMedian(ds: Dataset, options?: ComputeOptions): number {
  assertDataset(ds, 'statMedian');
  checkComputeOpts(options, ['signal'], 'statMedian');
  return statQuantile(ds, 0.5, options);
}

/**
 * Nơi duy nhất định nghĩa Q1 và Q3 (không xuất ở điểm vào công khai). Mẫu số liệu: trung vị của nửa dưới và nửa trên
 * như sách giáo khoa, cỡ mẫu lẻ thì trung vị không thuộc nửa nào; mẫu một phần tử có Q1 = Q3 = giá trị đó.
 * Mẫu ghép nhóm (công thức ghép nhóm) và biến ngẫu nhiên lấy theo statQuantile.
 */
export function datasetQuartiles(ds: Dataset, operation: string): { readonly q1: number; readonly q3: number } {
  if (ds.kind === 'grouped' || ds.kind === 'rv') {
    return { q1: statQuantile(ds, 0.25), q3: statQuantile(ds, 0.75) };
  }
  const sorted = [...extractNumericValues(ds, operation)].sort((a, b) => a - b);
  if (sorted.length === 0) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, operation, 'Cannot compute quartiles of empty dataset.');
  }
  const half = Math.floor(sorted.length / 2);
  if (half === 0) return { q1: sorted[0] ?? 0, q3: sorted[0] ?? 0 };
  return { q1: medianOfSorted(sorted.slice(0, half)), q3: medianOfSorted(sorted.slice(-half)) };
}

function medianOfSorted(sorted: readonly number[]): number {
  const mid = (sorted.length - 1) / 2;
  return ((sorted[Math.floor(mid)] ?? 0) + (sorted[Math.ceil(mid)] ?? 0)) / 2;
}

export function statMode(ds: Dataset, options?: ComputeOptions): readonly number[] {
  assertDataset(ds, 'statMode');
  checkComputeOpts(options, ['signal'], 'statMode');

  if (ds.kind === 'rv') {
    let maxP = -1;
    for (const o of ds.outcomes) if (o.p > maxP) maxP = o.p;
    return deepFreeze(ds.outcomes.filter((o) => Math.abs(o.p - maxP) <= EPSILON).map((o) => o.x));
  }

  if (ds.kind === 'grouped') {
    if (ds.bins.length === 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statMode', 'Empty grouped dataset.');
    }
    let maxF = -1;
    for (const b of ds.bins) if (b.freq > maxF) maxF = b.freq;
    const modes: number[] = [];
    for (let i = 0; i < ds.bins.length; i += 1) {
      const b = ds.bins[i];
      if (!b || b.freq !== maxF) continue;
      const prevF = ds.bins[i - 1]?.freq ?? 0;
      const nextF = ds.bins[i + 1]?.freq ?? 0;
      const d1 = b.freq - prevF;
      const d2 = b.freq - nextF;
      const denom = d1 + d2;
      modes.push(denom > 0 ? b.min + (d1 / denom) * (b.max - b.min) : (b.min + b.max) / 2);
    }
    return deepFreeze(modes);
  }

  const counts = new Map<number, number>();
  if (ds.kind === 'freq') {
    for (const e of ds.entries) counts.set(e.value, (counts.get(e.value) ?? 0) + e.freq);
  } else {
    const vals = extractNumericValues(ds, 'statMode');
    if (vals.length === 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statMode', 'Empty dataset.');
    }
    for (const v of vals) counts.set(v, (counts.get(v) ?? 0) + 1);
  }

  let maxCount = -1;
  for (const c of counts.values()) if (c > maxCount) maxCount = c;
  const modes = [...counts.entries()]
    .filter(([, c]) => c === maxCount)
    .map(([v]) => v)
    .sort((a, b) => a - b);
  return deepFreeze(modes);
}

export function statRange(ds: Dataset, options?: ComputeOptions): number {
  assertDataset(ds, 'statRange');
  checkComputeOpts(options, ['signal'], 'statRange');
  if (ds.kind === 'grouped') {
    if (ds.bins.length === 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statRange', 'Empty grouped dataset.');
    }
    let min = Infinity;
    let max = -Infinity;
    for (const b of ds.bins) {
      if (b.min < min) min = b.min;
      if (b.max > max) max = b.max;
    }
    return max - min;
  }
  const vals = extractNumericValues(ds, 'statRange');
  if (vals.length === 0) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statRange', 'Empty dataset.');
  }
  let min = Infinity;
  let max = -Infinity;
  for (const v of vals) {
    if (v < min) min = v;
    if (v > max) max = v;
  }
  return max - min;
}

export function statVariance(ds: Dataset, options?: VarianceOptions): number {
  assertDataset(ds, 'statVariance');
  checkComputeOpts(options, ['population', 'signal'], 'statVariance');
  const isPop = options?.population ?? (ds.kind === 'rv');

  if (ds.kind === 'raw') {
    if (ds.values.length === 0 || (!isPop && ds.values.length < 2)) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.COMPUTATION_FAILED,
        'statVariance',
        `Insufficient observations (n=${ds.values.length}) for variance.`,
      );
    }
    const w = welfordStats(ds.values);
    return isPop ? w.varPop : w.varSample;
  }

  const { items, totalW } = getWeightedItems(ds, 'statVariance');
  if (totalW <= 0 || (!isPop && totalW <= 1)) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.COMPUTATION_FAILED,
      'statVariance',
      `Insufficient total weight (${totalW}) for variance.`,
    );
  }
  const mean = kahanSum(items.map((it) => it.x * it.w)) / totalW;
  const sumSq = kahanSum(items.map((it) => it.w * (it.x - mean) ** 2));
  const denom = isPop ? totalW : totalW - 1;
  return sumSq / denom;
}

export function statStdDev(ds: Dataset, options?: VarianceOptions): number {
  assertDataset(ds, 'statStdDev');
  return Math.sqrt(statVariance(ds, options));
}

export function statSEM(ds: Dataset, options?: VarianceOptions): number {
  assertDataset(ds, 'statSEM');
  const n = statN(ds, options ? { signal: options.signal } : undefined);
  if (n <= 0) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statSEM', 'Cannot compute SEM for empty dataset.');
  }
  return statStdDev(ds, options) / Math.sqrt(n);
}

export function statCV(ds: Dataset, options?: VarianceOptions): number {
  assertDataset(ds, 'statCV');
  const mean = statMean(ds, options ? { signal: options.signal } : undefined);
  if (Math.abs(mean) <= EPSILON) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.COMPUTATION_FAILED,
      'statCV',
      'Coefficient of variation is undefined when mean is 0.',
    );
  }
  return statStdDev(ds, options) / Math.abs(mean);
}

export function statMAD(ds: Dataset, options?: MADOptions): number {
  assertDataset(ds, 'statMAD');
  checkComputeOpts(options, ['scale', 'signal'], 'statMAD');
  const scale = options?.scale !== undefined ? validateFinite(options.scale, 'statMAD', 'scale') : 1;
  const vals = extractNumericValues(ds, 'statMAD');
  if (vals.length === 0) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statMAD', 'Empty dataset.');
  }
  const med = statMedian(ds);
  const absDevs = vals.map((v) => Math.abs(v - med)).sort((a, b) => a - b);
  return medianOfSorted(absDevs) * scale;
}

export function statIQR(ds: Dataset, options?: ComputeOptions): number {
  assertDataset(ds, 'statIQR');
  checkComputeOpts(options, ['signal'], 'statIQR');
  const { q1, q3 } = datasetQuartiles(ds, 'statIQR');
  return q3 - q1;
}

export function statSkewness(ds: Dataset, options?: VarianceOptions): number {
  assertDataset(ds, 'statSkewness');
  checkComputeOpts(options, ['population', 'signal'], 'statSkewness');
  const isPop = options?.population ?? (ds.kind === 'rv');
  const { items, totalW } = getWeightedItems(ds, 'statSkewness');
  if (totalW <= 0 || (!isPop && totalW < 3)) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statSkewness', 'Insufficient data for skewness.');
  }
  const mean = kahanSum(items.map((it) => it.x * it.w)) / totalW;
  const sd = statStdDev(ds, { population: true });
  if (sd <= EPSILON) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statSkewness', 'Skewness undefined for zero variance.');
  }
  const m3 = kahanSum(items.map((it) => it.w * (it.x - mean) ** 3)) / totalW;
  const g1 = m3 / sd ** 3;
  if (isPop) return g1;
  const n = totalW;
  return (Math.sqrt(n * (n - 1)) / (n - 2)) * g1;
}

export function statKurtosis(ds: Dataset, options?: VarianceOptions): number {
  assertDataset(ds, 'statKurtosis');
  checkComputeOpts(options, ['population', 'signal'], 'statKurtosis');
  const isPop = options?.population ?? (ds.kind === 'rv');
  const { items, totalW } = getWeightedItems(ds, 'statKurtosis');
  if (totalW <= 0 || (!isPop && totalW < 4)) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statKurtosis', 'Insufficient data for kurtosis.');
  }
  const mean = kahanSum(items.map((it) => it.x * it.w)) / totalW;
  const varPop = kahanSum(items.map((it) => it.w * (it.x - mean) ** 2)) / totalW;
  if (varPop <= EPSILON) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statKurtosis', 'Kurtosis undefined for zero variance.');
  }
  const m4 = kahanSum(items.map((it) => it.w * (it.x - mean) ** 4)) / totalW;
  const g2 = m4 / varPop ** 2 - 3;
  if (isPop) return g2;
  const n = totalW;
  return ((n - 1) / ((n - 2) * (n - 3))) * ((n + 1) * g2 + 6);
}

export interface StatSummaryResult {
  readonly kind: 'summary';
  readonly n: number;
  readonly min: number;
  readonly q1: number;
  readonly median: number;
  readonly q3: number;
  readonly max: number;
  readonly mean: number;
  readonly variance: number;
  readonly stdDev: number;
  readonly sem: number;
  readonly iqr: number;
  readonly range: number;
  readonly skewness: number | null;
  readonly kurtosis: number | null;
}

export function statSummary(ds: Dataset, options?: VarianceOptions): StatSummaryResult {
  assertDataset(ds, 'statSummary');
  checkComputeOpts(options, ['population', 'signal'], 'statSummary');
  const n = statN(ds);
  const min = statQuantile(ds, 0);
  const { q1, q3 } = datasetQuartiles(ds, 'statSummary');
  const median = statQuantile(ds, 0.5);
  const max = statQuantile(ds, 1);
  const mean = statMean(ds);
  const isPop = options?.population ?? (ds.kind === 'rv' || n < 2);
  const variance = statVariance(ds, { population: isPop });
  const stdDev = Math.sqrt(variance);
  const sem = stdDev / Math.sqrt(n);
  const iqr = q3 - q1;
  const range = statRange(ds);

  let skewness: number | null = null;
  let kurtosis: number | null = null;
  if (stdDev > EPSILON) {
    if (isPop || n >= 3) {
      skewness = statSkewness(ds, { population: isPop });
    }
    if (isPop || n >= 4) {
      kurtosis = statKurtosis(ds, { population: isPop });
    }
  }

  return deepFreeze({
    kind: 'summary',
    n,
    min,
    q1,
    median,
    q3,
    max,
    mean,
    variance,
    stdDev,
    sem,
    iqr,
    range,
    skewness,
    kurtosis,
  });
}

export interface BinMatch {
  readonly kind: 'bin-match';
  readonly index: number;
  readonly bin: GroupedBin;
  readonly relativeFreq: number;
}

export function statBinAt(ds: GroupedDataset, value: number, options?: ComputeOptions): BinMatch | null {
  assertDataset(ds, 'statBinAt');
  checkComputeOpts(options, ['signal'], 'statBinAt');
  if (ds.kind !== 'grouped') {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.WRONG_KIND,
      'statBinAt',
      `statBinAt requires a grouped dataset (received "${ds.kind}").`,
    );
  }
  const v = validateFinite(value, 'statBinAt', 'value');
  const total = kahanSum(ds.bins.map((b) => b.freq));
  for (let i = 0; i < ds.bins.length; i += 1) {
    const b = ds.bins[i];
    if (!b) continue;
    const isLast = i === ds.bins.length - 1;
    if ((v >= b.min && v < b.max) || (isLast && v >= b.min && v <= b.max)) {
      return deepFreeze({
        kind: 'bin-match',
        index: i,
        bin: b,
        relativeFreq: total > 0 ? b.freq / total : 0,
      });
    }
  }
  return null;
}

// Safe recursive-descent math expression parser (0 eval / 0 new Function)
type Token =
  | { readonly type: 'num'; readonly value: number }
  | { readonly type: 'ident'; readonly value: string }
  | { readonly type: 'op'; readonly value: string }
  | { readonly type: 'paren'; readonly value: '(' | ')' }
  | { readonly type: 'comma' };

function tokenizeExpr(expr: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i] ?? '';
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if ((ch >= '0' && ch <= '9') || (ch === '.' && /[0-9]/.test(expr[i + 1] ?? ''))) {
      const start = i;
      while (i < expr.length && /[0-9.]/.test(expr[i] ?? '')) i += 1;
      if ((expr[i] === 'e' || expr[i] === 'E') && /[0-9+-]/.test(expr[i + 1] ?? '')) {
        i += 1;
        if (expr[i] === '+' || expr[i] === '-') i += 1;
        while (i < expr.length && /[0-9]/.test(expr[i] ?? '')) i += 1;
      }
      const num = Number(expr.slice(start, i));
      if (!Number.isFinite(num)) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.PARSE_ERROR, 'evalMathExpr', `Invalid number "${expr.slice(start, i)}".`);
      }
      tokens.push({ type: 'num', value: num });
      continue;
    }
    if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch === '_') {
      const start = i;
      while (i < expr.length && /[A-Za-z0-9_]/.test(expr[i] ?? '')) i += 1;
      tokens.push({ type: 'ident', value: expr.slice(start, i) });
      continue;
    }
    if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '%' || ch === '^') {
      tokens.push({ type: 'op', value: ch });
      i += 1;
      continue;
    }
    if (ch === '(' || ch === ')') {
      tokens.push({ type: 'paren', value: ch });
      i += 1;
      continue;
    }
    if (ch === ',') {
      tokens.push({ type: 'comma' });
      i += 1;
      continue;
    }
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.PARSE_ERROR,
      'evalMathExpr',
      `Unexpected character "${ch}" at position ${i}.`,
    );
  }
  return tokens;
}

const MATH_FUNCS: Readonly<Record<string, (...args: number[]) => number>> = {
  abs: Math.abs,
  sqrt: Math.sqrt,
  cbrt: Math.cbrt,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  asin: Math.asin,
  acos: Math.acos,
  atan: Math.atan,
  exp: Math.exp,
  ln: Math.log,
  log: Math.log,
  log10: Math.log10,
  log2: Math.log2,
  floor: Math.floor,
  ceil: Math.ceil,
  round: Math.round,
  min: Math.min,
  max: Math.max,
  pow: Math.pow,
};

export function evalMathExpr(
  expr: string,
  scope: Readonly<Record<string, number>> = {},
): number {
  if (typeof expr !== 'string' || expr.trim().length === 0) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.PARSE_ERROR, 'evalMathExpr', 'Expression must be a non-empty string.');
  }
  assertPlainObject(scope, 'evalMathExpr');
  const tokens = tokenizeExpr(expr);
  let pos = 0;

  const peek = (): Token | undefined => tokens[pos];
  const consume = (): Token | undefined => {
    const t = tokens[pos];
    pos += 1;
    return t;
  };

  function parseAddSub(): number {
    let left = parseMulDiv();
    while (true) {
      const t = peek();
      if (t?.type === 'op' && (t.value === '+' || t.value === '-')) {
        consume();
        const right = parseMulDiv();
        left = t.value === '+' ? left + right : left - right;
      } else {
        break;
      }
    }
    return left;
  }

  function parseMulDiv(): number {
    let left = parseUnary();
    while (true) {
      const t = peek();
      if (t?.type === 'op' && (t.value === '*' || t.value === '/' || t.value === '%')) {
        consume();
        const right = parseUnary();
        if ((t.value === '/' || t.value === '%') && right === 0) {
          throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'evalMathExpr', 'Division by zero.');
        }
        left = t.value === '*' ? left * right : t.value === '/' ? left / right : left % right;
      } else {
        break;
      }
    }
    return left;
  }

  function parseUnary(): number {
    const t = peek();
    if (t?.type === 'op' && (t.value === '+' || t.value === '-')) {
      consume();
      const v = parseUnary();
      return t.value === '-' ? -v : v;
    }
    return parsePow();
  }

  function parsePow(): number {
    const base = parsePrimary();
    const t = peek();
    if (t?.type === 'op' && t.value === '^') {
      consume();
      const exp = parseUnary();
      return base ** exp;
    }
    return base;
  }

  function parsePrimary(): number {
    const t = consume();
    if (!t) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.PARSE_ERROR, 'evalMathExpr', 'Unexpected end of expression.');
    }
    if (t.type === 'num') return t.value;
    if (t.type === 'paren' && t.value === '(') {
      const val = parseAddSub();
      const close = consume();
      if (close?.type !== 'paren' || close.value !== ')') {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.PARSE_ERROR, 'evalMathExpr', 'Expected closing parenthesis ")".');
      }
      return val;
    }
    if (t.type === 'ident') {
      const next = peek();
      if (next?.type === 'paren' && next.value === '(') {
        consume();
        const fn = MATH_FUNCS[t.value];
        if (!fn) {
          throw new FastStatsError(FASTSTATS_ERROR_CODES.PARSE_ERROR, 'evalMathExpr', `Unknown function "${t.value}".`);
        }
        const args: number[] = [];
        const maybeClose = peek();
        if (!(maybeClose?.type === 'paren' && maybeClose.value === ')')) {
          while (true) {
            args.push(parseAddSub());
            const sep = peek();
            if (sep?.type === 'comma') {
              consume();
              continue;
            }
            break;
          }
        }
        const close = consume();
        if (close?.type !== 'paren' || close.value !== ')') {
          throw new FastStatsError(FASTSTATS_ERROR_CODES.PARSE_ERROR, 'evalMathExpr', 'Expected closing ")" in function call.');
        }
        return fn(...args);
      }
      if (t.value === 'pi' || t.value === 'PI') return Math.PI;
      if (t.value === 'e' || t.value === 'E') return Math.E;
      if (Object.prototype.hasOwnProperty.call(scope, t.value)) {
        return validateFinite(scope[t.value], 'evalMathExpr', t.value);
      }
      throw new FastStatsError(FASTSTATS_ERROR_CODES.PARSE_ERROR, 'evalMathExpr', `Unknown identifier "${t.value}".`);
    }
    throw new FastStatsError(FASTSTATS_ERROR_CODES.PARSE_ERROR, 'evalMathExpr', 'Unexpected token in expression.');
  }

  const result = parseAddSub();
  if (pos < tokens.length) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.PARSE_ERROR, 'evalMathExpr', 'Unexpected trailing tokens in expression.');
  }
  if (!Number.isFinite(result)) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'evalMathExpr', 'Expression evaluated to non-finite value.');
  }
  return result;
}

export interface SymbolicStepsResult {
  readonly kind: 'symbolic-steps';
  readonly operation: string;
  readonly steps: readonly string[];
  readonly result: number | string;
}

export function formatSymbolicSteps(
  operation: string,
  inputs: Readonly<Record<string, unknown>>,
  result: number | string,
): SymbolicStepsResult {
  if (typeof operation !== 'string' || operation.trim().length === 0) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'formatSymbolicSteps', 'Operation must be non-empty.');
  }
  assertPlainObject(inputs, 'formatSymbolicSteps');
  const keys = Object.keys(inputs);
  const inputSummary = keys.map((k) => `${k} = ${JSON.stringify(inputs[k])}`).join(', ');
  const steps = [
    `Operation: ${operation}`,
    `Inputs: ${inputSummary || '(none)'}`,
    `Result: ${String(result)}`,
  ];
  return deepFreeze({
    kind: 'symbolic-steps',
    operation,
    steps,
    result,
  });
}

// ---------------------------------------------------------------------------
// 3b: Multivariate, Outliers, Regression, Chi-Square, Probability, Growth (8)
// ---------------------------------------------------------------------------

export interface OutliersResult {
  readonly kind: 'outliers';
  readonly method: 'iqr' | 'zscore';
  readonly lowerFence: number;
  readonly upperFence: number;
  readonly outliers: readonly number[];
  readonly indices: readonly number[];
  readonly inliers: readonly number[];
}

export function statOutliers(ds: Dataset, options: OutlierOptions = {}): OutliersResult {
  assertDataset(ds, 'statOutliers');
  checkComputeOpts(options, ['method', 'k', 'signal'], 'statOutliers');
  const method = options.method ?? 'iqr';
  if (method !== 'iqr' && method !== 'zscore') {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_OPTION,
      'statOutliers',
      `Method must be "iqr" or "zscore" (received "${String(method)}").`,
    );
  }
  const values = extractNumericValues(ds, 'statOutliers');
  if (values.length === 0) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statOutliers', 'Empty dataset.');
  }

  let lowerFence: number;
  let upperFence: number;

  if (method === 'iqr') {
    const k = options.k !== undefined ? validateFinite(options.k, 'statOutliers', 'k') : 1.5;
    const { q1, q3 } = datasetQuartiles(ds, 'statOutliers');
    const iqr = q3 - q1;
    lowerFence = q1 - k * iqr;
    upperFence = q3 + k * iqr;
  } else {
    const k = options.k !== undefined ? validateFinite(options.k, 'statOutliers', 'k') : 3;
    const w = welfordStats(values);
    const sd = Math.sqrt(w.varSample);
    lowerFence = w.mean - k * sd;
    upperFence = w.mean + k * sd;
  }

  const outliers: number[] = [];
  const indices: number[] = [];
  const inliers: number[] = [];
  for (let i = 0; i < values.length; i += 1) {
    const v = values[i];
    if (v === undefined) continue;
    if (v < lowerFence || v > upperFence) {
      outliers.push(v);
      indices.push(i);
    } else {
      inliers.push(v);
    }
  }

  return deepFreeze({
    kind: 'outliers',
    method,
    lowerFence,
    upperFence,
    outliers,
    indices,
    inliers,
  });
}

function resolveXYPairs(
  dsOrX: BivariateDataset | SeriesDataset | RawDataset | readonly number[],
  yOrOpts: RawDataset | readonly number[] | VarianceOptions | CorrelationOptions | undefined,
  maybeOpts: VarianceOptions | CorrelationOptions | undefined,
  operation: string,
): { readonly xs: readonly number[]; readonly ys: readonly number[]; readonly opts: Record<string, unknown> } {
  if (Array.isArray(dsOrX)) {
    const ysArr = Array.isArray(yOrOpts) ? yOrOpts : (yOrOpts as RawDataset | undefined)?.values;
    if (!Array.isArray(ysArr) || dsOrX.length !== ysArr.length) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, operation, 'X and Y arrays must have equal length.');
    }
    return { xs: dsOrX, ys: ysArr, opts: (maybeOpts as Record<string, unknown> | undefined) ?? {} };
  }
  if (isValidDataset(dsOrX)) {
    if (dsOrX.kind === 'bivariate') {
      return {
        xs: dsOrX.points.map((p) => p.x),
        ys: dsOrX.points.map((p) => p.y),
        opts: (yOrOpts as Record<string, unknown> | undefined) ?? {},
      };
    }
    if (dsOrX.kind === 'series') {
      return {
        xs: dsOrX.points.map((p) => p.t),
        ys: dsOrX.points.map((p) => p.y),
        opts: (yOrOpts as Record<string, unknown> | undefined) ?? {},
      };
    }
    if (dsOrX.kind === 'raw') {
      const ysArr = Array.isArray(yOrOpts) ? yOrOpts : isValidDataset(yOrOpts) && yOrOpts.kind === 'raw' ? yOrOpts.values : null;
      if (!ysArr || dsOrX.values.length !== ysArr.length) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, operation, 'X and Y datasets must have equal length.');
      }
      return { xs: dsOrX.values, ys: ysArr, opts: (maybeOpts as Record<string, unknown> | undefined) ?? {} };
    }
  }
  throw new FastStatsError(FASTSTATS_ERROR_CODES.WRONG_KIND, operation, 'Expected bivariate, series, or paired raw/array inputs.');
}

export function statCovariance(
  dsOrX: BivariateDataset | SeriesDataset | RawDataset | readonly number[],
  yOrOpts?: RawDataset | readonly number[] | VarianceOptions,
  options?: VarianceOptions,
): number {
  const { xs, ys, opts } = resolveXYPairs(dsOrX, yOrOpts, options, 'statCovariance');
  checkComputeOpts(opts, ['population', 'signal'], 'statCovariance');
  const isPop = (opts['population'] as boolean | undefined) ?? false;
  const n = xs.length;
  if (n === 0 || (!isPop && n < 2)) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statCovariance', 'Insufficient paired observations.');
  }
  const meanX = welfordStats(xs).mean;
  const meanY = welfordStats(ys).mean;
  const prods: number[] = [];
  for (let i = 0; i < n; i += 1) {
    prods.push(((xs[i] ?? 0) - meanX) * ((ys[i] ?? 0) - meanY));
  }
  return kahanSum(prods) / (isPop ? n : n - 1);
}

function rankArray(vals: readonly number[]): number[] {
  const indexed = vals.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v);
  const ranks = new Array<number>(vals.length);
  let i = 0;
  while (i < indexed.length) {
    let j = i;
    while (j + 1 < indexed.length && indexed[j + 1]?.v === indexed[i]?.v) j += 1;
    const avgRank = (i + j) / 2 + 1;
    for (let k = i; k <= j; k += 1) {
      const idx = indexed[k]?.i;
      if (idx !== undefined) ranks[idx] = avgRank;
    }
    i = j + 1;
  }
  return ranks;
}

export function statCorrelation(
  dsOrX: BivariateDataset | SeriesDataset | RawDataset | readonly number[],
  yOrOpts?: RawDataset | readonly number[] | CorrelationOptions,
  options?: CorrelationOptions,
): number {
  const { xs, ys, opts } = resolveXYPairs(dsOrX, yOrOpts, options, 'statCorrelation');
  checkComputeOpts(opts, ['method', 'signal'], 'statCorrelation');
  const method = (opts['method'] as 'pearson' | 'spearman' | undefined) ?? 'pearson';
  if (method !== 'pearson' && method !== 'spearman') {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_OPTION, 'statCorrelation', `Invalid correlation method "${String(method)}".`);
  }
  const xVec = method === 'spearman' ? rankArray(xs) : xs;
  const yVec = method === 'spearman' ? rankArray(ys) : ys;
  if (xVec.length < 2) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statCorrelation', 'At least 2 pairs required.');
  }
  const wx = welfordStats(xVec);
  const wy = welfordStats(yVec);
  if (wx.m2 <= EPSILON || wy.m2 <= EPSILON) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statCorrelation', 'Correlation undefined when variance is 0.');
  }
  const sxy = kahanSum(xVec.map((x, i) => (x - wx.mean) * ((yVec[i] ?? 0) - wy.mean)));
  const r = sxy / Math.sqrt(wx.m2 * wy.m2);
  return Math.max(-1, Math.min(1, r));
}

export interface RegressionResult {
  readonly kind: 'regression';
  readonly slope: number;
  readonly intercept: number;
  readonly r: number;
  readonly rSquared: number;
  readonly seEstimate: number;
  readonly n: number;
  readonly residuals: readonly number[];
  predict(x: number): number;
}

export interface RegressionOptions extends ComputeOptions {
  readonly type?: 'linear' | 'polynomial' | 'multiple' | 'logistic' | undefined;
  readonly degree?: number | undefined;
}

export function statRegression(
  ds: BivariateDataset | SeriesDataset,
  options?: ComputeOptions,
): RegressionResult;
export function statRegression(
  xs: readonly (readonly number[])[] | readonly number[] | BivariateDataset | SeriesDataset,
  ysOrOpts?: readonly number[] | RegressionOptions,
  options?: RegressionOptions,
): RegressionResult | ExtendedRegressionResult;
export function statRegression(
  dsOrX: BivariateDataset | SeriesDataset | readonly (readonly number[])[] | readonly number[],
  ysOrOpts?: readonly number[] | RegressionOptions,
  options?: RegressionOptions,
): RegressionResult | ExtendedRegressionResult {
  if (Array.isArray(dsOrX) && Array.isArray(ysOrOpts)) {
    const opts = options ?? {};
    assertPlainObject(opts, 'statRegression');
    rejectUnknownKeys(opts, ['type', 'degree', 'signal'], 'statRegression');
    checkAborted(opts.signal, 'statRegression');
    const regType = opts.type ?? (Array.isArray(dsOrX[0]) ? 'multiple' : 'polynomial');
    if (regType === 'multiple') {
      return deepFreeze(fitMultipleRegression(dsOrX as readonly (readonly number[])[], ysOrOpts));
    }
    if (regType === 'logistic') {
      const X = Array.isArray(dsOrX[0])
        ? (dsOrX as readonly (readonly number[])[])
        : (dsOrX as readonly number[]).map((v) => [v]);
      return deepFreeze(fitLogisticRegression(X, ysOrOpts));
    }
    const degree = opts.degree ?? 2;
    if (!Number.isInteger(degree) || degree < 1 || degree > 10) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statRegression', 'Polynomial degree must be an integer in [1, 10].');
    }
    return deepFreeze(fitPolynomialRegression(dsOrX as readonly number[], ysOrOpts, degree));
  }

  const ds = dsOrX as BivariateDataset | SeriesDataset;
  const opts = (ysOrOpts as RegressionOptions | undefined) ?? {};
  assertDataset(ds, 'statRegression');
  checkComputeOpts(opts, ['type', 'degree', 'signal'], 'statRegression');
  const { xs, ys } = resolveXYPairs(ds, undefined, undefined, 'statRegression');
  const regType = opts.type ?? 'linear';
  if (regType === 'polynomial') {
    const degree = opts.degree ?? 2;
    return deepFreeze(fitPolynomialRegression(xs, ys, degree));
  }
  if (regType === 'logistic') {
    return deepFreeze(fitLogisticRegression(xs.map((v) => [v]), ys));
  }
  const n = xs.length;
  if (n < 2) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statRegression', 'At least 2 points required for OLS regression.');
  }
  const wx = welfordStats(xs);
  const wy = welfordStats(ys);
  if (wx.m2 <= EPSILON) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statRegression', 'Cannot regress when X has zero variance.');
  }
  const sxy = kahanSum(xs.map((x, i) => (x - wx.mean) * ((ys[i] ?? 0) - wy.mean)));
  const slope = sxy / wx.m2;
  const intercept = wy.mean - slope * wx.mean;
  const r = wy.m2 > EPSILON ? Math.max(-1, Math.min(1, sxy / Math.sqrt(wx.m2 * wy.m2))) : 0;
  const rSquared = r * r;
  const residuals = xs.map((x, i) => (ys[i] ?? 0) - (slope * x + intercept));
  const sse = kahanSum(residuals.map((e) => e * e));
  const seEstimate = n > 2 ? Math.sqrt(sse / (n - 2)) : 0;

  return deepFreeze({
    kind: 'regression',
    slope,
    intercept,
    r,
    rSquared,
    seEstimate,
    n,
    residuals,
    predict(x: number): number {
      return slope * validateFinite(x, 'statRegression.predict', 'x') + intercept;
    },
  });
}

function logGamma(z: number): number {
  const g = 7;
  const p = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) {
    return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  }
  const zm1 = z - 1;
  let x = p[0] ?? 0;
  for (let i = 1; i < g + 2; i += 1) {
    x += (p[i] ?? 0) / (zm1 + i);
  }
  const t = zm1 + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (zm1 + 0.5) * Math.log(t) - t + Math.log(x);
}

function chiSquarePValue(chiSq: number, df: number): number {
  if (chiSq <= 0 || df <= 0) return 1;
  const a = df / 2;
  const x = chiSq / 2;
  if (x < a + 1) {
    let ap = a;
    let sum = 1 / a;
    let del = sum;
    for (let n = 1; n <= 200; n += 1) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * 1e-12) break;
    }
    const pLower = sum * Math.exp(-x + a * Math.log(x) - logGamma(a));
    return Math.max(0, Math.min(1, 1 - pLower));
  }
  let b = x + 1 - a;
  let c = 1 / 1e-30;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i <= 200; i += 1) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < 1e-30) d = 1e-30;
    c = b + an / c;
    if (Math.abs(c) < 1e-30) c = 1e-30;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-12) break;
  }
  return Math.max(0, Math.min(1, Math.exp(-x + a * Math.log(x) - logGamma(a)) * h));
}

export interface ChiSquareResult {
  readonly kind: 'chi-square';
  readonly chiSquare: number;
  readonly df: number;
  readonly cramersV: number;
  readonly pValue: number;
  readonly expected: readonly (readonly number[])[];
  readonly n: number;
}

export function statChiSquare(ds: ContingencyDataset, options?: ComputeOptions): ChiSquareResult {
  assertDataset(ds, 'statChiSquare');
  checkComputeOpts(options, ['signal'], 'statChiSquare');
  if (ds.kind !== 'contingency') {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.WRONG_KIND,
      'statChiSquare',
      `statChiSquare requires a contingency dataset (received "${ds.kind}").`,
    );
  }
  const rows = ds.matrix.length;
  const cols = ds.colLabels.length;
  if (rows < 2 || cols < 2) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.COMPUTATION_FAILED,
      'statChiSquare',
      'Contingency table must be at least 2x2.',
    );
  }

  const rowSums = ds.matrix.map((r) => kahanSum(r));
  const colSums = new Array<number>(cols).fill(0);
  for (let r = 0; r < rows; r += 1) {
    const row = ds.matrix[r];
    if (!row) continue;
    for (let c = 0; c < cols; c += 1) {
      colSums[c] = (colSums[c] ?? 0) + (row[c] ?? 0);
    }
  }
  const n = kahanSum(rowSums);
  if (n <= 0) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statChiSquare', 'Contingency table total cannot be 0.');
  }

  const expected: number[][] = [];
  const terms: number[] = [];
  for (let r = 0; r < rows; r += 1) {
    const expRow: number[] = [];
    for (let c = 0; c < cols; c += 1) {
      const e = ((rowSums[r] ?? 0) * (colSums[c] ?? 0)) / n;
      if (e <= 0) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.COMPUTATION_FAILED,
          'statChiSquare',
          `Expected frequency at (${r}, ${c}) is 0.`,
        );
      }
      expRow.push(e);
      const o = ds.matrix[r]?.[c] ?? 0;
      terms.push((o - e) ** 2 / e);
    }
    expected.push(expRow);
  }

  const chiSquare = kahanSum(terms);
  const df = (rows - 1) * (cols - 1);
  const cramersV = Math.sqrt(chiSquare / (n * Math.min(rows - 1, cols - 1)));
  const pValue = chiSquarePValue(chiSquare, df);

  return deepFreeze({
    kind: 'chi-square',
    chiSquare,
    df,
    cramersV,
    pValue,
    expected,
    n,
  });
}

export type ProbCondition =
  | { readonly eq: number }
  | { readonly lt: number }
  | { readonly lte: number }
  | { readonly gt: number }
  | { readonly gte: number }
  | { readonly between: readonly [number, number] }
  | ((x: number) => boolean);

export function statProb(
  rv: RVDataset,
  condition: ProbCondition,
  options?: ComputeOptions,
): number {
  assertDataset(rv, 'statProb');
  checkComputeOpts(options, ['signal'], 'statProb');
  if (rv.kind !== 'rv') {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.WRONG_KIND,
      'statProb',
      `statProb requires an RVDataset (received "${rv.kind}").`,
    );
  }

  let pred: (x: number) => boolean;
  if (typeof condition === 'function') {
    pred = condition;
  } else {
    assertPlainObject(condition, 'statProb');
    rejectUnknownKeys(condition, ['eq', 'lt', 'lte', 'gt', 'gte', 'between'], 'statProb');
    const c = condition as Record<string, unknown>;
    if ('eq' in c) {
      const target = validateFinite(c['eq'], 'statProb', 'eq');
      pred = (x) => Math.abs(x - target) <= EPSILON;
    } else if ('lt' in c) {
      const target = validateFinite(c['lt'], 'statProb', 'lt');
      pred = (x) => x < target;
    } else if ('lte' in c) {
      const target = validateFinite(c['lte'], 'statProb', 'lte');
      pred = (x) => x <= target;
    } else if ('gt' in c) {
      const target = validateFinite(c['gt'], 'statProb', 'gt');
      pred = (x) => x > target;
    } else if ('gte' in c) {
      const target = validateFinite(c['gte'], 'statProb', 'gte');
      pred = (x) => x >= target;
    } else if ('between' in c && Array.isArray(c['between']) && c['between'].length === 2) {
      const lo = validateFinite(c['between'][0], 'statProb', 'between[0]');
      const hi = validateFinite(c['between'][1], 'statProb', 'between[1]');
      pred = (x) => x >= lo && x <= hi;
    } else {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_OPTION, 'statProb', 'Invalid probability condition.');
    }
  }

  return kahanSum(rv.outcomes.filter((o) => pred(o.x)).map((o) => o.p));
}

export function statExpected(
  rv: RVDataset,
  fn: (x: number) => number = (x) => x,
  options?: ComputeOptions,
): number {
  assertDataset(rv, 'statExpected');
  checkComputeOpts(options, ['signal'], 'statExpected');
  if (rv.kind !== 'rv') {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.WRONG_KIND,
      'statExpected',
      `statExpected requires an RVDataset (received "${rv.kind}").`,
    );
  }
  if (typeof fn !== 'function') {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statExpected', 'Expected transform function.');
  }
  return kahanSum(rv.outcomes.map((o) => validateFinite(fn(o.x), 'statExpected', 'fn(x)') * o.p));
}

export interface GrowthResult {
  readonly kind: 'growth';
  readonly absoluteChanges: readonly number[];
  readonly relativeRates: readonly (number | null)[];
  readonly meanRate: number | null;
  readonly cagr: number | null;
}

export function statGrowth(ds: SeriesDataset | RawDataset, options?: ComputeOptions): GrowthResult {
  assertDataset(ds, 'statGrowth');
  checkComputeOpts(options, ['signal'], 'statGrowth');
  if (ds.kind !== 'series' && ds.kind !== 'raw') {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.WRONG_KIND,
      'statGrowth',
      `statGrowth requires a series or raw dataset (received "${(ds as { kind: string }).kind}").`,
    );
  }
  const ys = ds.kind === 'series' ? ds.points.map((p) => p.y) : ds.values;
  if (ys.length < 2) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.COMPUTATION_FAILED,
      'statGrowth',
      'At least 2 points required to compute growth.',
    );
  }
  const absoluteChanges: number[] = [];
  const relativeRates: (number | null)[] = [];
  const validRates: number[] = [];

  for (let i = 1; i < ys.length; i += 1) {
    const prev = ys[i - 1] ?? 0;
    const curr = ys[i] ?? 0;
    absoluteChanges.push(curr - prev);
    if (Math.abs(prev) <= EPSILON) {
      relativeRates.push(null);
    } else {
      const rate = (curr - prev) / prev;
      relativeRates.push(rate);
      validRates.push(rate);
    }
  }

  const meanRate = validRates.length > 0 ? kahanSum(validRates) / validRates.length : null;
  const first = ys[0] ?? 0;
  const last = ys[ys.length - 1] ?? 0;
  const cagr = first > 0 && last > 0 ? (last / first) ** (1 / (ys.length - 1)) - 1 : null;

  return deepFreeze({
    kind: 'growth',
    absoluteChanges,
    relativeRates,
    meanRate,
    cagr,
  });
}

export type ClassicalEventInput =
  | readonly (string | number)[]
  | ((outcome: string | number) => boolean)
  | { readonly union: readonly [ClassicalEventInput, ClassicalEventInput] }
  | { readonly intersection: readonly [ClassicalEventInput, ClassicalEventInput] }
  | { readonly complement: ClassicalEventInput }
  | { readonly difference: readonly [ClassicalEventInput, ClassicalEventInput] };

export interface ClassicalProbResult {
  readonly kind: 'classical-prob';
  readonly omegaSize: number;
  readonly eventSize: number;
  readonly probability: number;
  readonly exact: string;
  readonly outcomes: readonly (string | number)[];
}

function gcdPositive(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0 ? 1 : x;
}

function resolveEventPredicate(
  ev: ClassicalEventInput,
): (outcome: string | number) => boolean {
  if (typeof ev === 'function') return ev;
  if (Array.isArray(ev)) {
    const set = new Set<string | number>(ev);
    return (o) => set.has(o);
  }
  assertPlainObject(ev, 'statClassicalProb');
  rejectUnknownKeys(ev, ['union', 'intersection', 'complement', 'difference'], 'statClassicalProb');
  const rec = ev as Record<string, unknown>;
  if ('union' in rec && Array.isArray(rec['union']) && rec['union'].length === 2) {
    const pA = resolveEventPredicate(rec['union'][0] as ClassicalEventInput);
    const pB = resolveEventPredicate(rec['union'][1] as ClassicalEventInput);
    return (o) => pA(o) || pB(o);
  }
  if ('intersection' in rec && Array.isArray(rec['intersection']) && rec['intersection'].length === 2) {
    const pA = resolveEventPredicate(rec['intersection'][0] as ClassicalEventInput);
    const pB = resolveEventPredicate(rec['intersection'][1] as ClassicalEventInput);
    return (o) => pA(o) && pB(o);
  }
  if ('complement' in rec) {
    const pA = resolveEventPredicate(rec['complement'] as ClassicalEventInput);
    return (o) => !pA(o);
  }
  if ('difference' in rec && Array.isArray(rec['difference']) && rec['difference'].length === 2) {
    const pA = resolveEventPredicate(rec['difference'][0] as ClassicalEventInput);
    const pB = resolveEventPredicate(rec['difference'][1] as ClassicalEventInput);
    return (o) => pA(o) && !pB(o);
  }
  throw new FastStatsError(
    FASTSTATS_ERROR_CODES.INVALID_OPTION,
    'statClassicalProb',
    'Invalid event specification.',
  );
}

/**
 * Compute classical probability P(A) = |A| / |Omega| on an equiprobable sample space,
 * supporting outcome lists, predicates, and set operations (union, intersection, complement, difference).
 */
export function statClassicalProb(
  sampleSpace: readonly (string | number)[] | RVDataset | number,
  event: ClassicalEventInput,
  options?: ComputeOptions,
): ClassicalProbResult {
  checkComputeOpts(options, ['signal'], 'statClassicalProb');

  let omega: readonly (string | number)[];
  if (typeof sampleSpace === 'number') {
    if (!Number.isInteger(sampleSpace) || sampleSpace < 1 || sampleSpace > 100000) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'statClassicalProb',
        'Numeric sampleSpace size must be an integer in [1, 100000].',
      );
    }
    omega = Array.from({ length: sampleSpace }, (_, i) => i + 1);
  } else if (Array.isArray(sampleSpace)) {
    if (sampleSpace.length === 0) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'statClassicalProb',
        'Sample space cannot be empty.',
      );
    }
    omega = sampleSpace;
  } else {
    assertDataset(sampleSpace as Dataset, 'statClassicalProb');
    const rv = sampleSpace as RVDataset;
    if (rv.kind !== 'rv' || rv.outcomes.length === 0) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.WRONG_KIND,
        'statClassicalProb',
        'Expected a non-empty RVDataset or sample space array.',
      );
    }
    omega = rv.outcomes.map((o) => o.x);
  }

  const pred = resolveEventPredicate(event);
  const outcomes = omega.filter((o) => pred(o));
  const omegaSize = omega.length;
  const eventSize = outcomes.length;
  const g = gcdPositive(eventSize, omegaSize);
  const exact =
    eventSize === 0
      ? '0'
      : eventSize === omegaSize
        ? '1'
        : `${eventSize / g}/${omegaSize / g}`;

  return deepFreeze({
    kind: 'classical-prob',
    omegaSize,
    eventSize,
    probability: eventSize / omegaSize,
    exact,
    outcomes,
  });
}

export interface EmpiricalSimulationInput {
  readonly simulate: {
    readonly outcomes: readonly (string | number)[];
    readonly weights?: readonly number[] | undefined;
    readonly trials: number;
    readonly seed?: number | undefined;
  };
}

export interface EmpiricalProbResult {
  readonly kind: 'empirical-prob';
  readonly trials: number;
  readonly successes: number;
  readonly probability: number;
  readonly frequencies: Readonly<Record<string, number>>;
  readonly relativeFrequencies: Readonly<Record<string, number>>;
}

/**
 * Compute empirical probability P_n(A) = k / n from observed trial outcomes/datasets
 * or from a deterministic PRNG repeated-trial simulation.
 */
export function statEmpiricalProb(
  source:
    | FreqDataset
    | CategoricalDataset
    | RawDataset
    | readonly (string | number | boolean)[]
    | EmpiricalSimulationInput,
  target: string | number | boolean | ((outcome: string | number | boolean) => boolean),
  options?: ComputeOptions,
): EmpiricalProbResult {
  checkComputeOpts(options, ['signal'], 'statEmpiricalProb');

  const pred: (outcome: string | number | boolean) => boolean =
    typeof target === 'function' ? target : (o) => o === target;

  const frequencies: Record<string, number> = {};
  let trials = 0;
  let successes = 0;

  if (Array.isArray(source)) {
    if (source.length === 0) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'statEmpiricalProb',
        'Trial list cannot be empty.',
      );
    }
    for (const item of source) {
      const key = String(item);
      frequencies[key] = (frequencies[key] ?? 0) + 1;
      trials += 1;
      if (pred(item)) successes += 1;
    }
  } else if (typeof source === 'object' && source !== null && 'simulate' in source) {
    const sim = (source as EmpiricalSimulationInput).simulate;
    if (!sim || !Array.isArray(sim.outcomes) || sim.outcomes.length === 0) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'statEmpiricalProb',
        'Simulation outcomes must be a non-empty array.',
      );
    }
    if (!Number.isInteger(sim.trials) || sim.trials < 1 || sim.trials > 1000000) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'statEmpiricalProb',
        'Simulation trials must be an integer in [1, 1000000].',
      );
    }
    const m = sim.outcomes.length;
    const weights = sim.weights ?? new Array<number>(m).fill(1);
    if (weights.length !== m) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'statEmpiricalProb',
        'Simulation weights length must match outcomes length.',
      );
    }
    const cdf: number[] = [];
    let totalW = 0;
    for (const w of weights) {
      if (!Number.isFinite(w) || w < 0) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.INVALID_INPUT,
          'statEmpiricalProb',
          'Simulation weights must be non-negative finite numbers.',
        );
      }
      totalW += w;
      cdf.push(totalW);
    }
    if (totalW <= 0) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'statEmpiricalProb',
        'Total simulation weight must be > 0.',
      );
    }
    let state = (sim.seed ?? 42) % 2147483647;
    if (state <= 0) state += 2147483646;
    const nextRand = (): number => {
      state = (state * 48271) % 2147483647;
      return (state - 1) / 2147483646;
    };

    for (let t = 0; t < sim.trials; t += 1) {
      const r = nextRand() * totalW;
      let picked: string | number = sim.outcomes[m - 1]!;
      for (let i = 0; i < m; i += 1) {
        if (r <= cdf[i]!) {
          picked = sim.outcomes[i]!;
          break;
        }
      }
      const key = String(picked);
      frequencies[key] = (frequencies[key] ?? 0) + 1;
      trials += 1;
      if (pred(picked)) successes += 1;
    }
  } else {
    const ds = source as Dataset;
    assertDataset(ds, 'statEmpiricalProb');
    if (ds.kind === 'raw') {
      if (ds.values.length === 0) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statEmpiricalProb', 'RawDataset cannot be empty.');
      }
      for (const v of ds.values) {
        const key = String(v);
        frequencies[key] = (frequencies[key] ?? 0) + 1;
        trials += 1;
        if (pred(v)) successes += 1;
      }
    } else if (ds.kind === 'freq') {
      for (const e of ds.entries) {
        const key = String(e.value);
        frequencies[key] = (frequencies[key] ?? 0) + e.freq;
        trials += e.freq;
        if (pred(e.value)) successes += e.freq;
      }
    } else if (ds.kind === 'categorical') {
      for (const c of ds.categories) {
        frequencies[c.label] = (frequencies[c.label] ?? 0) + c.count;
        trials += c.count;
        if (pred(c.label)) successes += c.count;
      }
    } else {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.WRONG_KIND,
        'statEmpiricalProb',
        `statEmpiricalProb does not support dataset kind "${ds.kind}".`,
      );
    }
    if (trials === 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statEmpiricalProb', 'Total trials must be > 0.');
    }
  }

  const relativeFrequencies: Record<string, number> = {};
  for (const [k, cnt] of Object.entries(frequencies)) {
    relativeFrequencies[k] = cnt / trials;
  }

  return deepFreeze({
    kind: 'empirical-prob',
    trials,
    successes,
    probability: successes / trials,
    frequencies,
    relativeFrequencies,
  });
}

export type CombinatoricsOp = 'factorial' | 'perm' | 'comb' | 'rule-sum' | 'rule-product';

export interface CombinatoricsResult {
  readonly kind: 'combinatorics';
  readonly op: CombinatoricsOp;
  readonly value: number;
  readonly exact: string;
}

function factorialBig(n: number): bigint {
  let res = 1n;
  for (let i = 2n; i <= BigInt(n); i += 1n) res *= i;
  return res;
}

/**
 * Compute combinatorial counts: factorial (P_n), k-permutation (A_n^k),
 * combination (C_n^k), sum rule, and product rule.
 */
export function statCombinatorics(
  op: CombinatoricsOp,
  nOrCounts: number | readonly number[],
  k?: number,
): CombinatoricsResult {
  if (op === 'rule-sum' || op === 'rule-product') {
    if (!Array.isArray(nOrCounts) || nOrCounts.length === 0) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'statCombinatorics',
        `Operation "${op}" requires a non-empty array of counts.`,
      );
    }
    let bigRes = op === 'rule-sum' ? 0n : 1n;
    for (const c of nOrCounts) {
      if (!Number.isInteger(c) || c < 0) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.INVALID_INPUT,
          'statCombinatorics',
          'Counts must be non-negative integers.',
        );
      }
      bigRes = op === 'rule-sum' ? bigRes + BigInt(c) : bigRes * BigInt(c);
    }
    return deepFreeze({
      kind: 'combinatorics',
      op,
      value: Number(bigRes),
      exact: bigRes.toString(),
    });
  }

  if (typeof nOrCounts !== 'number' || !Number.isInteger(nOrCounts) || nOrCounts < 0 || nOrCounts > 1000) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      'statCombinatorics',
      'n must be an integer in [0, 1000].',
    );
  }
  const n = nOrCounts;
  let bigRes = 1n;

  if (op === 'factorial') {
    bigRes = factorialBig(n);
  } else if (op === 'perm') {
    const kv = k ?? n;
    if (!Number.isInteger(kv) || kv < 0 || kv > n) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statCombinatorics', 'perm requires 0 <= k <= n.');
    }
    for (let i = n - kv + 1; i <= n; i += 1) bigRes *= BigInt(i);
  } else if (op === 'comb') {
    if (k === undefined || !Number.isInteger(k) || k < 0 || k > n) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statCombinatorics', 'comb requires 0 <= k <= n.');
    }
    const r = Math.min(k, n - k);
    for (let i = 1; i <= r; i += 1) {
      bigRes = (bigRes * BigInt(n - r + i)) / BigInt(i);
    }
  } else {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_OPTION,
      'statCombinatorics',
      `Unsupported combinatorics op "${String(op)}".`,
    );
  }

  return deepFreeze({
    kind: 'combinatorics',
    op,
    value: Number(bigRes),
    exact: bigRes.toString(),
  });
}

export type ConditionalProbInput =
  | {
      readonly pA: number;
      readonly pB: number;
      readonly pAAndB?: number | undefined;
      readonly pAGivenB?: number | undefined;
      readonly pBGivenA?: number | undefined;
    }
  | {
      readonly contingency: ContingencyDataset;
      readonly row: string | number;
      readonly col: string | number;
    }
  | {
      readonly priors: readonly number[];
      readonly likelihoods: readonly number[];
      readonly labels?: readonly string[] | undefined;
    };

export interface ConditionalProbResult {
  readonly kind: 'conditional-prob';
  readonly mode: 'events' | 'contingency' | 'bayes';
  readonly pA: number | null;
  readonly pB: number | null;
  readonly pAAndB: number | null;
  readonly pAUnionB: number | null;
  readonly pAGivenB: number | null;
  readonly pBGivenA: number | null;
  readonly isMutuallyExclusive: boolean | null;
  readonly isIndependent: boolean | null;
  readonly totalProbability: number | null;
  readonly posteriors: readonly { readonly label: string; readonly prior: number; readonly likelihood: number; readonly posterior: number }[];
}

function validateProbValue(v: unknown, op: string, field: string): number {
  const num = validateFinite(v, op, field);
  if (num < -EPSILON || num > 1 + EPSILON) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      op,
      `Probability "${field}" must be in [0, 1] (received ${num}).`,
    );
  }
  return Math.max(0, Math.min(1, num));
}

/**
 * Compute event algebra (union, intersection, mutual exclusivity, independence),
 * conditional probability P(A|B), Law of Total Probability, and Bayes' Theorem.
 */
export function statConditionalProb(
  input: ConditionalProbInput,
  options?: ComputeOptions,
): ConditionalProbResult {
  checkComputeOpts(options, ['signal'], 'statConditionalProb');
  assertPlainObject(input, 'statConditionalProb');

  if ('priors' in input && 'likelihoods' in input) {
    if (!Array.isArray(input.priors) || !Array.isArray(input.likelihoods) || input.priors.length === 0 || input.priors.length !== input.likelihoods.length) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'statConditionalProb',
        'Bayes mode requires non-empty equal-length "priors" and "likelihoods".',
      );
    }
    const priors = input.priors.map((p, i) => validateProbValue(p, 'statConditionalProb', `priors[${i}]`));
    const likelihoods = input.likelihoods.map((l, i) => validateProbValue(l, 'statConditionalProb', `likelihoods[${i}]`));
    const priorSum = kahanSum(priors);
    if (Math.abs(priorSum - 1) > 1e-6) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'statConditionalProb',
        `Priors must sum to 1 (got ${priorSum}).`,
      );
    }
    const joints = priors.map((p, i) => p * likelihoods[i]!);
    const totalProbability = kahanSum(joints);
    if (totalProbability <= EPSILON) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.COMPUTATION_FAILED,
        'statConditionalProb',
        'Total probability P(B) is 0; posterior is undefined.',
      );
    }
    const posteriors = priors.map((p, i) => ({
      label: input.labels?.[i] ?? `H${i + 1}`,
      prior: p,
      likelihood: likelihoods[i]!,
      posterior: joints[i]! / totalProbability,
    }));
    return deepFreeze({
      kind: 'conditional-prob',
      mode: 'bayes',
      pA: null,
      pB: totalProbability,
      pAAndB: null,
      pAUnionB: null,
      pAGivenB: null,
      pBGivenA: null,
      isMutuallyExclusive: null,
      isIndependent: null,
      totalProbability,
      posteriors,
    });
  }

  if ('contingency' in input) {
    const ds = input.contingency;
    assertDataset(ds, 'statConditionalProb');
    if (ds.kind !== 'contingency') {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.WRONG_KIND, 'statConditionalProb', 'Expected a ContingencyDataset.');
    }
    const rIdx = typeof input.row === 'number' ? input.row : ds.rowLabels.indexOf(input.row);
    const cIdx = typeof input.col === 'number' ? input.col : ds.colLabels.indexOf(input.col);
    if (rIdx < 0 || rIdx >= ds.rowLabels.length || cIdx < 0 || cIdx >= ds.colLabels.length) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.NOT_FOUND, 'statConditionalProb', 'Row or column label not found.');
    }
    let total = 0;
    let rowSum = 0;
    let colSum = 0;
    for (let r = 0; r < ds.matrix.length; r += 1) {
      for (let c = 0; c < (ds.matrix[r]?.length ?? 0); c += 1) {
        const val = ds.matrix[r]![c]!;
        total += val;
        if (r === rIdx) rowSum += val;
        if (c === cIdx) colSum += val;
      }
    }
    if (total <= 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statConditionalProb', 'Contingency total must be > 0.');
    }
    const joint = ds.matrix[rIdx]![cIdx]!;
    const pA = rowSum / total;
    const pB = colSum / total;
    const pAAndB = joint / total;
    const pAUnionB = Math.min(1, pA + pB - pAAndB);
    const pAGivenB = pB > EPSILON ? pAAndB / pB : null;
    const pBGivenA = pA > EPSILON ? pAAndB / pA : null;
    return deepFreeze({
      kind: 'conditional-prob',
      mode: 'contingency',
      pA,
      pB,
      pAAndB,
      pAUnionB,
      pAGivenB,
      pBGivenA,
      isMutuallyExclusive: pAAndB <= EPSILON,
      isIndependent: Math.abs(pAAndB - pA * pB) <= 1e-9,
      totalProbability: null,
      posteriors: [],
    });
  }

  const pA = validateProbValue(input.pA, 'statConditionalProb', 'pA');
  const pB = validateProbValue(input.pB, 'statConditionalProb', 'pB');
  let pAAndB: number;
  if (input.pAAndB !== undefined) {
    pAAndB = validateProbValue(input.pAAndB, 'statConditionalProb', 'pAAndB');
  } else if (input.pAGivenB !== undefined) {
    pAAndB = validateProbValue(input.pAGivenB, 'statConditionalProb', 'pAGivenB') * pB;
  } else if (input.pBGivenA !== undefined) {
    pAAndB = validateProbValue(input.pBGivenA, 'statConditionalProb', 'pBGivenA') * pA;
  } else {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.MISSING_FIELD,
      'statConditionalProb',
      'Provide one of "pAAndB", "pAGivenB", or "pBGivenA".',
    );
  }

  const pAUnionB = Math.max(0, Math.min(1, pA + pB - pAAndB));
  const pAGivenB = pB > EPSILON ? pAAndB / pB : null;
  const pBGivenA = pA > EPSILON ? pAAndB / pA : null;
  return deepFreeze({
    kind: 'conditional-prob',
    mode: 'events',
    pA,
    pB,
    pAAndB,
    pAUnionB,
    pAGivenB,
    pBGivenA,
    isMutuallyExclusive: pAAndB <= EPSILON,
    isIndependent: Math.abs(pAAndB - pA * pB) <= 1e-9,
    totalProbability: null,
    posteriors: [],
  });
}

export interface ProbTreeNode {
  readonly label: string;
  readonly p: number;
  readonly children?: readonly ProbTreeNode[] | undefined;
}

export interface ProbTreePath {
  readonly path: readonly string[];
  readonly leaf: string;
  readonly probability: number;
}

export interface ProbabilityTreeResult {
  readonly kind: 'probability-tree';
  readonly leaves: readonly ProbTreePath[];
  readonly totalProbability: number;
  readonly marginalProbabilities: Readonly<Record<string, number>>;
}

/**
 * Evaluate a multi-stage Probability Tree Diagram, returning all root-to-leaf
 * path probabilities (product rule) and marginal probabilities (sum rule).
 */
export function statProbabilityTree(
  branches: readonly ProbTreeNode[],
  options?: ComputeOptions,
): ProbabilityTreeResult {
  checkComputeOpts(options, ['signal'], 'statProbabilityTree');
  if (!Array.isArray(branches) || branches.length === 0) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      'statProbabilityTree',
      'Root branches must be a non-empty array.',
    );
  }

  const leaves: ProbTreePath[] = [];
  const marginalProbabilities: Record<string, number> = {};

  const walk = (nodes: readonly ProbTreeNode[], prefix: string[], prefixProb: number): void => {
    const sumP = kahanSum(nodes.map((nd, idx) => validateProbValue(nd.p, 'statProbabilityTree', `node[${idx}].p`)));
    if (Math.abs(sumP - 1) > 1e-6) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'statProbabilityTree',
        `Branch probabilities at level [${prefix.join(' -> ') || 'root'}] must sum to 1 (got ${sumP}).`,
      );
    }
    for (const nd of nodes) {
      const nextPath = [...prefix, nd.label];
      const nextProb = prefixProb * nd.p;
      marginalProbabilities[nd.label] = (marginalProbabilities[nd.label] ?? 0) + nextProb;
      if (nd.children && nd.children.length > 0) {
        walk(nd.children, nextPath, nextProb);
      } else {
        leaves.push({ path: nextPath, leaf: nd.label, probability: nextProb });
      }
    }
  };

  walk(branches, [], 1);
  const totalProbability = kahanSum(leaves.map((l) => l.probability));

  return deepFreeze({
    kind: 'probability-tree',
    leaves,
    totalProbability,
    marginalProbabilities,
  });
}

export type ContinuousDistKind =
  | 'normal'
  | 'uniform'
  | 'exponential'
  | 'student-t'
  | 'chi-square'
  | 'f'
  | 'gamma'
  | 'beta';

export interface ContinuousDistQuery {
  readonly pdf?: number | undefined;
  readonly cdf?: number | undefined;
  readonly quantile?: number | undefined;
  readonly between?: readonly [number, number] | undefined;
}

export interface ContinuousDistResult {
  readonly kind: 'continuous-dist';
  readonly dist: ContinuousDistKind;
  readonly params: Readonly<Record<string, number>>;
  readonly mean: number;
  readonly variance: number;
  readonly stdDev: number;
  readonly pdf: number | null;
  readonly cdf: number | null;
  readonly quantile: number | null;
  readonly betweenProb: number | null;
}

/**
 * Evaluate continuous probability distributions: Normal N(mu, sigma^2),
 * Continuous Uniform U(a, b), and Exponential Exp(lambda) — PDF, CDF, quantile, and moments.
 */
export function statContinuousDist(
  dist: ContinuousDistKind,
  params: Readonly<Record<string, number>> = {},
  query: ContinuousDistQuery = {},
  options?: ComputeOptions,
): ContinuousDistResult {
  checkComputeOpts(options, ['signal'], 'statContinuousDist');
  assertPlainObject(params, 'statContinuousDist');
  assertPlainObject(query, 'statContinuousDist');
  rejectUnknownKeys(query, ['pdf', 'cdf', 'quantile', 'between'], 'statContinuousDist');

  let mean = 0;
  let variance = 0;
  let pdfFn: (x: number) => number;
  let cdfFn: (x: number) => number;
  let quantFn: (p: number) => number;
  let normParams: Record<string, number>;

  if (dist === 'normal') {
    rejectUnknownKeys(params, ['mu', 'sigma'], 'statContinuousDist');
    const mu = params['mu'] !== undefined ? validateFinite(params['mu'], 'statContinuousDist', 'mu') : 0;
    const sigma = params['sigma'] !== undefined ? validateFinite(params['sigma'], 'statContinuousDist', 'sigma') : 1;
    if (sigma <= 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statContinuousDist', 'Normal sigma must be > 0.');
    }
    normParams = { mu, sigma };
    mean = mu;
    variance = sigma * sigma;
    pdfFn = (x) => normalPdf(x, mu, sigma);
    cdfFn = (x) => normalCdf(x, mu, sigma);
    quantFn = (p) => normalQuantile(p, mu, sigma);
  } else if (dist === 'uniform') {
    rejectUnknownKeys(params, ['a', 'b'], 'statContinuousDist');
    const a = params['a'] !== undefined ? validateFinite(params['a'], 'statContinuousDist', 'a') : 0;
    const b = params['b'] !== undefined ? validateFinite(params['b'], 'statContinuousDist', 'b') : 1;
    if (b <= a) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statContinuousDist', 'Uniform requires b > a.');
    }
    normParams = { a, b };
    mean = (a + b) / 2;
    variance = ((b - a) * (b - a)) / 12;
    pdfFn = (x) => (x >= a && x <= b ? 1 / (b - a) : 0);
    cdfFn = (x) => (x <= a ? 0 : x >= b ? 1 : (x - a) / (b - a));
    quantFn = (p) => a + p * (b - a);
  } else if (dist === 'exponential') {
    rejectUnknownKeys(params, ['lambda'], 'statContinuousDist');
    const lambda = validateFinite(params['lambda'], 'statContinuousDist', 'lambda');
    if (lambda <= 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statContinuousDist', 'Exponential lambda must be > 0.');
    }
    normParams = { lambda };
    mean = 1 / lambda;
    variance = 1 / (lambda * lambda);
    pdfFn = (x) => (x < 0 ? 0 : lambda * Math.exp(-lambda * x));
    cdfFn = (x) => (x <= 0 ? 0 : 1 - Math.exp(-lambda * x));
    quantFn = (p) => (p <= 0 ? 0 : p >= 1 ? Infinity : -Math.log(1 - p) / lambda);
  } else if (dist === 'student-t') {
    rejectUnknownKeys(params, ['df'], 'statContinuousDist');
    const df = validateFinite(params['df'], 'statContinuousDist', 'df');
    if (df <= 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statContinuousDist', 'Student-t df must be > 0.');
    }
    normParams = { df };
    mean = df > 1 ? 0 : NaN;
    variance = df > 2 ? df / (df - 2) : Infinity;
    pdfFn = (x) => studentTPdf(x, df);
    cdfFn = (x) => studentTCdf(x, df);
    quantFn = (p) => bisectQuantile(cdfFn, p, -Infinity, Infinity);
  } else if (dist === 'chi-square') {
    rejectUnknownKeys(params, ['df'], 'statContinuousDist');
    const df = validateFinite(params['df'], 'statContinuousDist', 'df');
    if (df <= 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statContinuousDist', 'Chi-square df must be > 0.');
    }
    normParams = { df };
    mean = df;
    variance = 2 * df;
    pdfFn = (x) => chiSquarePdf(x, df);
    cdfFn = (x) => chiSquareCdf(x, df);
    quantFn = (p) => bisectQuantile(cdfFn, p, 0, Infinity);
  } else if (dist === 'f') {
    rejectUnknownKeys(params, ['d1', 'd2'], 'statContinuousDist');
    const d1 = validateFinite(params['d1'], 'statContinuousDist', 'd1');
    const d2 = validateFinite(params['d2'], 'statContinuousDist', 'd2');
    if (d1 <= 0 || d2 <= 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statContinuousDist', 'F-distribution requires d1 > 0 and d2 > 0.');
    }
    normParams = { d1, d2 };
    mean = d2 > 2 ? d2 / (d2 - 2) : Infinity;
    variance =
      d2 > 4
        ? (2 * d2 * d2 * (d1 + d2 - 2)) / (d1 * (d2 - 2) * (d2 - 2) * (d2 - 4))
        : Infinity;
    pdfFn = (x) => fDistPdf(x, d1, d2);
    cdfFn = (x) => fDistCdf(x, d1, d2);
    quantFn = (p) => bisectQuantile(cdfFn, p, 0, Infinity);
  } else if (dist === 'gamma') {
    rejectUnknownKeys(params, ['alpha', 'beta'], 'statContinuousDist');
    const alpha = validateFinite(params['alpha'], 'statContinuousDist', 'alpha');
    const beta = params['beta'] !== undefined ? validateFinite(params['beta'], 'statContinuousDist', 'beta') : 1;
    if (alpha <= 0 || beta <= 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statContinuousDist', 'Gamma requires alpha > 0 and beta > 0 (rate).');
    }
    normParams = { alpha, beta };
    mean = alpha / beta;
    variance = alpha / (beta * beta);
    pdfFn = (x) =>
      x <= 0 ? 0 : Math.exp(alpha * Math.log(beta) - logGamma(alpha) + (alpha - 1) * Math.log(x) - beta * x);
    cdfFn = (x) => (x <= 0 ? 0 : gammaP(alpha, beta * x));
    quantFn = (p) => bisectQuantile(cdfFn, p, 0, Infinity);
  } else if (dist === 'beta') {
    rejectUnknownKeys(params, ['alpha', 'beta'], 'statContinuousDist');
    const alpha = validateFinite(params['alpha'], 'statContinuousDist', 'alpha');
    const beta = validateFinite(params['beta'], 'statContinuousDist', 'beta');
    if (alpha <= 0 || beta <= 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statContinuousDist', 'Beta requires alpha > 0 and beta > 0.');
    }
    normParams = { alpha, beta };
    mean = alpha / (alpha + beta);
    variance = (alpha * beta) / ((alpha + beta) * (alpha + beta) * (alpha + beta + 1));
    pdfFn = (x) =>
      x <= 0 || x >= 1
        ? 0
        : Math.exp(logGamma(alpha + beta) - logGamma(alpha) - logGamma(beta) + (alpha - 1) * Math.log(x) + (beta - 1) * Math.log(1 - x));
    cdfFn = (x) => betaInc(x, alpha, beta);
    quantFn = (p) => bisectQuantile(cdfFn, p, 0, 1);
  } else {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_OPTION,
      'statContinuousDist',
      `Unsupported continuous distribution "${String(dist)}".`,
    );
  }

  const pdf = query.pdf !== undefined ? pdfFn(validateFinite(query.pdf, 'statContinuousDist', 'query.pdf')) : null;
  const cdf = query.cdf !== undefined ? cdfFn(validateFinite(query.cdf, 'statContinuousDist', 'query.cdf')) : null;
  let quantile: number | null = null;
  if (query.quantile !== undefined) {
    const p = validateProbValue(query.quantile, 'statContinuousDist', 'query.quantile');
    quantile = quantFn(p);
  }
  let betweenProb: number | null = null;
  if (query.between !== undefined) {
    if (!Array.isArray(query.between) || query.between.length !== 2) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statContinuousDist', 'query.between must be [lo, hi].');
    }
    const lo = validateFinite(query.between[0], 'statContinuousDist', 'between[0]');
    const hi = validateFinite(query.between[1], 'statContinuousDist', 'between[1]');
    betweenProb = Math.max(0, cdfFn(hi) - cdfFn(lo));
  }

  return deepFreeze({
    kind: 'continuous-dist',
    dist,
    params: normParams,
    mean,
    variance,
    stdDev: Math.sqrt(variance),
    pdf,
    cdf,
    quantile,
    betweenProb,
  });
}

export interface MarkovChainOptions extends ComputeOptions {
  readonly initial?: readonly number[] | undefined;
  readonly steps?: number | undefined;
}

export interface MarkovChainResult {
  readonly kind: 'markov-chain';
  readonly stateCount: number;
  readonly steps: number;
  readonly transitionMatrixPower: readonly (readonly number[])[];
  readonly distributionAfterSteps: readonly number[] | null;
  readonly stationaryDistribution: readonly number[] | null;
  readonly isIrreducible: boolean;
}

/**
 * Analyze a finite discrete-time Markov Chain: k-step transition matrix P^k,
 * state distribution after k steps, stationary distribution pi*P = pi, and irreducibility.
 */
export function statMarkovChain(
  transitionMatrix: readonly (readonly number[])[],
  options: MarkovChainOptions = {},
): MarkovChainResult {
  assertPlainObject(options, 'statMarkovChain');
  rejectUnknownKeys(options, ['initial', 'steps', 'signal'], 'statMarkovChain');
  checkAborted(options.signal, 'statMarkovChain');

  if (!Array.isArray(transitionMatrix) || transitionMatrix.length === 0) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statMarkovChain', 'Transition matrix must be a non-empty square matrix.');
  }
  const n = transitionMatrix.length;
  for (let i = 0; i < n; i += 1) {
    const row = transitionMatrix[i];
    if (!Array.isArray(row) || row.length !== n) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statMarkovChain', 'Transition matrix must be square.');
    }
    const rowSum = kahanSum(row.map((v, j) => validateProbValue(v, 'statMarkovChain', `P[${i}][${j}]`)));
    if (Math.abs(rowSum - 1) > 1e-6) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'statMarkovChain',
        `Row ${i} of transition matrix must sum to 1 (got ${rowSum}).`,
      );
    }
  }

  const steps = options.steps ?? 1;
  if (!Number.isInteger(steps) || steps < 0 || steps > 100000) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statMarkovChain', 'steps must be an integer in [0, 100000].');
  }

  let distributionAfterSteps: number[] | null = null;
  const pPower = powerMatrix(transitionMatrix, steps);
  if (options.initial !== undefined) {
    if (!Array.isArray(options.initial) || options.initial.length !== n) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statMarkovChain', 'Initial distribution length must match matrix size.');
    }
    const init = options.initial.map((v, i) => validateProbValue(v, 'statMarkovChain', `initial[${i}]`));
    if (Math.abs(kahanSum(init) - 1) > 1e-6) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statMarkovChain', 'Initial distribution must sum to 1.');
    }
    distributionAfterSteps = vecMulMat(init, pPower);
  }

  // Irreducibility check via BFS from each state
  let isIrreducible = true;
  for (let s = 0; s < n && isIrreducible; s += 1) {
    const vis = new Set<number>([s]);
    const q = [s];
    let qh = 0;
    while (qh < q.length) {
      const u = q[qh++]!;
      for (let v = 0; v < n; v += 1) {
        if (transitionMatrix[u]![v]! > EPSILON && !vis.has(v)) {
          vis.add(v);
          q.push(v);
        }
      }
    }
    if (vis.size !== n) isIrreducible = false;
  }

  const stationaryDistribution = solveStationaryDistribution(transitionMatrix);

  return deepFreeze({
    kind: 'markov-chain',
    stateCount: n,
    steps,
    transitionMatrixPower: pPower,
    distributionAfterSteps,
    stationaryDistribution,
    isIrreducible,
  });
}

export interface MonteCarloInput {
  readonly fn: (rng: () => number) => number;
  readonly trials: number;
  readonly seed?: number | undefined;
  readonly trueMean?: number | undefined;
}

export interface MonteCarloResult {
  readonly kind: 'monte-carlo';
  readonly trials: number;
  readonly estimateMean: number;
  readonly sampleVariance: number;
  readonly sampleStdDev: number;
  readonly standardError: number;
  readonly absError: number | null;
  readonly checkpoints: readonly { readonly n: number; readonly mean: number }[];
}

/**
 * Deterministic Monte Carlo simulation demonstrating the Law of Large Numbers (LLN).
 */
export function statMonteCarlo(
  input: MonteCarloInput,
  options?: ComputeOptions,
): MonteCarloResult {
  checkComputeOpts(options, ['signal'], 'statMonteCarlo');
  assertPlainObject(input, 'statMonteCarlo');
  rejectUnknownKeys(input, ['fn', 'trials', 'seed', 'trueMean'], 'statMonteCarlo');

  if (typeof input.fn !== 'function') {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statMonteCarlo', 'Expected sampling function "fn(rng)".');
  }
  if (!Number.isInteger(input.trials) || input.trials < 1 || input.trials > 1000000) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statMonteCarlo', 'trials must be an integer in [1, 1000000].');
  }

  const rng = createDeterministicRng(input.seed ?? 42);
  let mean = 0;
  let m2 = 0;
  const checkpoints: { n: number; mean: number }[] = [];
  const stepCheck = Math.max(1, Math.floor(input.trials / 5));

  for (let i = 1; i <= input.trials; i += 1) {
    const x = validateFinite(input.fn(rng), 'statMonteCarlo', 'fn(rng)');
    const delta = x - mean;
    mean += delta / i;
    m2 += delta * (x - mean);
    if (i % stepCheck === 0 || i === input.trials) {
      checkpoints.push({ n: i, mean });
    }
  }

  const sampleVariance = input.trials > 1 ? m2 / (input.trials - 1) : 0;
  const sampleStdDev = Math.sqrt(sampleVariance);
  const standardError = sampleStdDev / Math.sqrt(input.trials);
  const absError =
    input.trueMean !== undefined
      ? Math.abs(mean - validateFinite(input.trueMean, 'statMonteCarlo', 'trueMean'))
      : null;

  return deepFreeze({
    kind: 'monte-carlo',
    trials: input.trials,
    estimateMean: mean,
    sampleVariance,
    sampleStdDev,
    standardError,
    absError,
    checkpoints,
  });
}

export type ProbBoundInput =
  | { readonly inequality: 'markov'; readonly mean: number; readonly threshold: number }
  | {
      readonly inequality: 'chebyshev';
      readonly mean?: number | undefined;
      readonly stdDev?: number | undefined;
      readonly variance?: number | undefined;
      readonly epsilon?: number | undefined;
      readonly k?: number | undefined;
    };

export interface ProbBoundResult {
  readonly kind: 'prob-bound';
  readonly inequality: 'markov' | 'chebyshev';
  readonly upperTailBound: number;
  readonly lowerInsideBound: number | null;
}

/**
 * Compute probability bounds from Markov's inequality P(X >= a) <= E[X]/a
 * and Chebyshev's inequality P(|X - mu| >= eps) <= sigma^2 / eps^2 = 1 / k^2.
 */
export function statProbBound(
  input: ProbBoundInput,
  options?: ComputeOptions,
): ProbBoundResult {
  checkComputeOpts(options, ['signal'], 'statProbBound');
  assertPlainObject(input, 'statProbBound');

  if (input.inequality === 'markov') {
    rejectUnknownKeys(input, ['inequality', 'mean', 'threshold'], 'statProbBound');
    const mean = validateFinite(input.mean, 'statProbBound', 'mean');
    const threshold = validateFinite(input.threshold, 'statProbBound', 'threshold');
    if (mean < 0 || threshold <= 0) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'statProbBound',
        'Markov inequality requires mean >= 0 and threshold > 0.',
      );
    }
    const upperTailBound = Math.min(1, mean / threshold);
    return deepFreeze({
      kind: 'prob-bound',
      inequality: 'markov',
      upperTailBound,
      lowerInsideBound: null,
    });
  }

  if (input.inequality === 'chebyshev') {
    rejectUnknownKeys(input, ['inequality', 'mean', 'stdDev', 'variance', 'epsilon', 'k'], 'statProbBound');
    let bound: number;
    if (input.k !== undefined) {
      const k = validateFinite(input.k, 'statProbBound', 'k');
      if (k <= 0) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statProbBound', 'Chebyshev k must be > 0.');
      }
      bound = Math.min(1, 1 / (k * k));
    } else {
      const variance =
        input.variance !== undefined
          ? validateFinite(input.variance, 'statProbBound', 'variance')
          : input.stdDev !== undefined
            ? validateFinite(input.stdDev, 'statProbBound', 'stdDev') ** 2
            : NaN;
      const eps = input.epsilon !== undefined ? validateFinite(input.epsilon, 'statProbBound', 'epsilon') : NaN;
      if (!Number.isFinite(variance) || variance < 0 || !Number.isFinite(eps) || eps <= 0) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.INVALID_INPUT,
          'statProbBound',
          'Chebyshev requires either positive "k" or ("variance"/"stdDev" >= 0 and "epsilon" > 0).',
        );
      }
      bound = Math.min(1, variance / (eps * eps));
    }
    return deepFreeze({
      kind: 'prob-bound',
      inequality: 'chebyshev',
      upperTailBound: bound,
      lowerInsideBound: 1 - bound,
    });
  }

  throw new FastStatsError(
    FASTSTATS_ERROR_CODES.INVALID_OPTION,
    'statProbBound',
    `Unsupported inequality "${String((input as { inequality?: unknown }).inequality)}".`,
  );
}

/* ============================================================================
 * Olympiad & University Inference: Hypothesis Tests, Inference, JointRV, Stochastic
 * ========================================================================== */

export type HypothesisTestKind =
  | 'z-test'
  | 't-test-1'
  | 't-test-2'
  | 't-test-paired'
  | 'anova'
  | 'ci-mean'
  | 'ci-prop'
  | 'mann-whitney'
  | 'wilcoxon'
  | 'kruskal-wallis'
  | 'ks-test';

export interface HypothesisTestOptions extends ComputeOptions {
  readonly alpha?: number | undefined;
}

/**
 * Run parametric (Z, 1/2/paired t-test, ANOVA), confidence interval (mean/proportion),
 * or non-parametric (Mann-Whitney U, Wilcoxon, Kruskal-Wallis, Kolmogorov-Smirnov) tests.
 */
export function statHypothesisTest(
  testKind: HypothesisTestKind,
  input: Readonly<Record<string, unknown>>,
  options: HypothesisTestOptions = {},
): HypothesisTestOutput {
  assertPlainObject(input, 'statHypothesisTest');
  assertPlainObject(options, 'statHypothesisTest');
  rejectUnknownKeys(options, ['alpha', 'signal'], 'statHypothesisTest');
  checkAborted(options.signal, 'statHypothesisTest');

  const alpha = options.alpha ?? 0.05;
  if (!Number.isFinite(alpha) || alpha <= 0 || alpha >= 1) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statHypothesisTest', 'alpha must be in (0, 1).');
  }
  return deepFreeze(computeHypothesisTest(testKind, input as Record<string, unknown>, alpha));
}

export type InferenceMode =
  | 'pgf'
  | 'mgf'
  | 'mle'
  | 'bayes-conjugate'
  | 'entropy'
  | 'cross-entropy'
  | 'kl';

export interface InferenceResult {
  readonly kind: 'inference';
  readonly mode: InferenceMode;
  readonly value: number | null;
  readonly params: Readonly<Record<string, number>>;
}

/**
 * Compute PGF/MGF, Maximum Likelihood Estimation (MLE), Conjugate Bayesian
 * posterior updates, and information-theoretic measures (Shannon Entropy, Cross-Entropy, KL).
 */
export function statInference(
  mode: InferenceMode,
  input: Readonly<Record<string, unknown>>,
  options?: ComputeOptions,
): InferenceResult {
  checkComputeOpts(options, ['signal'], 'statInference');
  assertPlainObject(input, 'statInference');

  if (mode === 'pgf' || mode === 'mgf') {
    const rv = input['rv'] as RVDataset;
    assertDataset(rv, 'statInference');
    if (rv.kind !== 'rv') {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.WRONG_KIND, 'statInference', 'PGF/MGF requires an RVDataset.');
    }
    const arg = validateFinite(mode === 'pgf' ? input['s'] : input['t'], 'statInference', mode === 'pgf' ? 's' : 't');
    const val = kahanSum(
      rv.outcomes.map((o) => o.p * (mode === 'pgf' ? Math.pow(arg, o.x) : Math.exp(arg * o.x))),
    );
    return deepFreeze({ kind: 'inference', mode, value: val, params: { [mode === 'pgf' ? 's' : 't']: arg } });
  }

  if (mode === 'mle') {
    const dist = String(input['dist'] ?? 'normal');
    const raw = input['data'] as RawDataset | readonly number[];
    const values: readonly number[] = Array.isArray(raw)
      ? (raw as readonly number[])
      : expandToRaw(raw as RawDataset).values;
    if (values.length === 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statInference', 'MLE data cannot be empty.');
    }
    const w = welfordStats(values);
    if (dist === 'normal') {
      return deepFreeze({
        kind: 'inference',
        mode,
        value: w.mean,
        params: { mu: w.mean, sigma: Math.sqrt(w.m2 / values.length) },
      });
    }
    if (dist === 'bernoulli' || dist === 'poisson') {
      return deepFreeze({
        kind: 'inference',
        mode,
        value: w.mean,
        params: { [dist === 'bernoulli' ? 'p' : 'lambda']: w.mean },
      });
    }
    if (dist === 'exponential') {
      if (w.mean <= 0) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'statInference', 'Exponential MLE requires positive mean.');
      }
      const lambda = 1 / w.mean;
      return deepFreeze({ kind: 'inference', mode, value: lambda, params: { lambda } });
    }
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_OPTION, 'statInference', `Unsupported MLE dist "${dist}".`);
  }

  if (mode === 'bayes-conjugate') {
    const family = String(input['family'] ?? 'beta-binomial');
    if (family === 'beta-binomial') {
      const alpha0 = validateFinite(input['alpha'], 'statInference', 'alpha');
      const beta0 = validateFinite(input['beta'], 'statInference', 'beta');
      const k = validateFinite(input['successes'], 'statInference', 'successes');
      const n = validateFinite(input['trials'], 'statInference', 'trials');
      const alphaPost = alpha0 + k;
      const betaPost = beta0 + (n - k);
      const mean = alphaPost / (alphaPost + betaPost);
      return deepFreeze({
        kind: 'inference',
        mode,
        value: mean,
        params: { alpha: alphaPost, beta: betaPost, mean },
      });
    }
    if (family === 'gamma-poisson') {
      const alpha0 = validateFinite(input['alpha'], 'statInference', 'alpha');
      const beta0 = validateFinite(input['beta'], 'statInference', 'beta');
      const sumX = validateFinite(input['sumX'], 'statInference', 'sumX');
      const n = validateFinite(input['n'], 'statInference', 'n');
      const alphaPost = alpha0 + sumX;
      const betaPost = beta0 + n;
      const mean = alphaPost / betaPost;
      return deepFreeze({
        kind: 'inference',
        mode,
        value: mean,
        params: { alpha: alphaPost, beta: betaPost, mean },
      });
    }
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_OPTION, 'statInference', `Unsupported conjugate family "${family}".`);
  }

  const p = input['p'] as readonly number[];
  const q = input['q'] as readonly number[] | undefined;
  const base = input['base'] !== undefined ? validateFinite(input['base'], 'statInference', 'base') : Math.E;
  if (!Array.isArray(p) || p.length === 0) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statInference', 'Distribution p must be non-empty.');
  }
  const logBase = Math.log(base);
  if (mode === 'entropy') {
    const h = kahanSum(p.map((pi) => (pi > 0 ? -pi * (Math.log(pi) / logBase) : 0)));
    return deepFreeze({ kind: 'inference', mode, value: h, params: { base } });
  }
  if (!Array.isArray(q) || q.length !== p.length) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statInference', 'Distributions p and q must have equal length.');
  }
  if (mode === 'cross-entropy') {
    const ce = kahanSum(p.map((pi, i) => (pi > 0 ? -pi * (Math.log(q[i]!) / logBase) : 0)));
    return deepFreeze({ kind: 'inference', mode, value: ce, params: { base } });
  }
  if (mode === 'kl') {
    const kl = kahanSum(p.map((pi, i) => (pi > 0 ? pi * (Math.log(pi / q[i]!) / logBase) : 0)));
    return deepFreeze({ kind: 'inference', mode, value: kl, params: { base } });
  }

  throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_OPTION, 'statInference', `Unsupported inference mode "${String(mode)}".`);
}

export interface JointRVInput {
  readonly xs: readonly number[];
  readonly ys: readonly number[];
  readonly probs: readonly (readonly number[])[];
}

export interface JointRVResult {
  readonly kind: 'joint-rv';
  readonly marginalX: readonly number[];
  readonly marginalY: readonly number[];
  readonly meanX: number;
  readonly meanY: number;
  readonly varX: number;
  readonly varY: number;
  readonly covariance: number;
  readonly correlation: number;
  readonly conditionalMeanYGivenX: readonly (number | null)[];
  readonly conditionalMeanXGivenY: readonly (number | null)[];
}

/**
 * Analyze a 2D discrete Joint Random Variable (X, Y): marginals, moments,
 * covariance, correlation, and conditional expectations E[Y|X] and E[X|Y].
 */
export function statJointRV(
  input: JointRVInput,
  options?: ComputeOptions,
): JointRVResult {
  checkComputeOpts(options, ['signal'], 'statJointRV');
  assertPlainObject(input, 'statJointRV');
  rejectUnknownKeys(input, ['xs', 'ys', 'probs'], 'statJointRV');

  const { xs, ys, probs } = input;
  const nx = xs.length;
  const ny = ys.length;
  if (nx === 0 || ny === 0 || probs.length !== nx) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statJointRV', 'Invalid joint probability table dimensions.');
  }

  let totalP = 0;
  const marginalX = new Array<number>(nx).fill(0);
  const marginalY = new Array<number>(ny).fill(0);

  for (let i = 0; i < nx; i += 1) {
    const row = probs[i];
    if (!row || row.length !== ny) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statJointRV', 'Each row of probs must match ys.length.');
    }
    for (let j = 0; j < ny; j += 1) {
      const p = validateProbValue(row[j], 'statJointRV', `probs[${i}][${j}]`);
      marginalX[i] = marginalX[i]! + p;
      marginalY[j] = marginalY[j]! + p;
      totalP += p;
    }
  }
  if (Math.abs(totalP - 1) > 1e-6) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statJointRV', `Joint probabilities must sum to 1 (got ${totalP}).`);
  }

  const meanX = kahanSum(xs.map((x, i) => x * marginalX[i]!));
  const meanY = kahanSum(ys.map((y, j) => y * marginalY[j]!));
  const varX = kahanSum(xs.map((x, i) => (x - meanX) ** 2 * marginalX[i]!));
  const varY = kahanSum(ys.map((y, j) => (y - meanY) ** 2 * marginalY[j]!));

  let cov = 0;
  for (let i = 0; i < nx; i += 1) {
    for (let j = 0; j < ny; j += 1) {
      cov += (xs[i]! - meanX) * (ys[j]! - meanY) * probs[i]![j]!;
    }
  }
  const denom = Math.sqrt(varX * varY);
  const correlation = denom > EPSILON ? cov / denom : 0;

  const conditionalMeanYGivenX = xs.map((_, i) => {
    const px = marginalX[i]!;
    if (px <= EPSILON) return null;
    return kahanSum(ys.map((y, j) => y * (probs[i]![j]! / px)));
  });
  const conditionalMeanXGivenY = ys.map((_, j) => {
    const py = marginalY[j]!;
    if (py <= EPSILON) return null;
    return kahanSum(xs.map((x, i) => x * (probs[i]![j]! / py)));
  });

  return deepFreeze({
    kind: 'joint-rv',
    marginalX,
    marginalY,
    meanX,
    meanY,
    varX,
    varY,
    covariance: cov,
    correlation,
    conditionalMeanYGivenX,
    conditionalMeanXGivenY,
  });
}

export type StochasticMode = 'poisson-process' | 'random-walk' | 'time-series';

export interface StochasticResult {
  readonly kind: 'stochastic';
  readonly mode: StochasticMode;
  readonly poisson?: {
    readonly lambda: number;
    readonly t: number;
    readonly meanEvents: number;
    readonly probExactK: number | null;
    readonly interArrivalMean: number;
  } | undefined;
  readonly randomWalk?: {
    readonly trajectory: readonly number[];
    readonly finalPosition: number;
    readonly stoppingTime: number | null;
  } | undefined;
  readonly timeSeries?: {
    readonly acf: readonly number[];
    readonly pacf: readonly number[];
    readonly movingAverage: readonly (number | null)[];
  } | undefined;
}

/**
 * Analyze stochastic processes (Poisson Process, Random Walk with Stopping Time)
 * and advanced Time Series (ACF, PACF via Durbin-Levinson, Moving Average).
 */
export function statStochastic(
  mode: StochasticMode,
  input: Readonly<Record<string, unknown>>,
  options?: ComputeOptions,
): StochasticResult {
  checkComputeOpts(options, ['signal'], 'statStochastic');
  assertPlainObject(input, 'statStochastic');

  if (mode === 'poisson-process') {
    const lambda = validateFinite(input['lambda'], 'statStochastic', 'lambda');
    const t = validateFinite(input['t'], 'statStochastic', 't');
    if (lambda <= 0 || t < 0) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statStochastic', 'Poisson process requires lambda > 0 and t >= 0.');
    }
    const mu = lambda * t;
    let probExactK: number | null = null;
    if (input['k'] !== undefined) {
      const k = validateFinite(input['k'], 'statStochastic', 'k');
      if (!Number.isInteger(k) || k < 0) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statStochastic', 'k must be a non-negative integer.');
      }
      probExactK = mu === 0 ? (k === 0 ? 1 : 0) : Math.exp(-mu + k * Math.log(mu) - logGamma(k + 1));
    }
    return deepFreeze({
      kind: 'stochastic',
      mode,
      poisson: {
        lambda,
        t,
        meanEvents: mu,
        probExactK,
        interArrivalMean: 1 / lambda,
      },
    });
  }

  if (mode === 'random-walk') {
    const steps = validateFinite(input['steps'], 'statStochastic', 'steps');
    if (!Number.isInteger(steps) || steps < 1 || steps > 100000) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statStochastic', 'steps must be an integer in [1, 100000].');
    }
    const pUp = input['pUp'] !== undefined ? validateProbValue(input['pUp'], 'statStochastic', 'pUp') : 0.5;
    const seed = input['seed'] !== undefined ? validateFinite(input['seed'], 'statStochastic', 'seed') : 42;
    const barrier = input['barrier'] !== undefined ? validateFinite(input['barrier'], 'statStochastic', 'barrier') : undefined;
    const rw = simulateRandomWalk(steps, pUp, seed, barrier);
    return deepFreeze({
      kind: 'stochastic',
      mode,
      randomWalk: rw,
    });
  }

  if (mode === 'time-series') {
    const data = input['data'] as SeriesDataset | RawDataset | readonly number[];
    const values: readonly number[] = Array.isArray(data)
      ? (data as readonly number[])
      : (data as Dataset).kind === 'series'
        ? (data as SeriesDataset).points.map((p) => p.y)
        : expandToRaw(data as RawDataset).values;
    if (values.length < 2) {
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'statStochastic', 'Time series requires at least 2 observations.');
    }
    const maxLag =
      input['maxLag'] !== undefined
        ? validateFinite(input['maxLag'], 'statStochastic', 'maxLag')
        : Math.min(5, values.length - 1);
    const maWindow =
      input['maWindow'] !== undefined
        ? validateFinite(input['maWindow'], 'statStochastic', 'maWindow')
        : Math.min(3, values.length);
    const ts = computeAcfPacfMa(values, maxLag, maWindow);
    return deepFreeze({
      kind: 'stochastic',
      mode,
      timeSeries: ts,
    });
  }

  throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_OPTION, 'statStochastic', `Unsupported stochastic mode "${String(mode)}".`);
}
