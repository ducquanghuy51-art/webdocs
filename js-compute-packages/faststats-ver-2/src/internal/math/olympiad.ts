import {
  betaInc,
  bisectQuantile,
  chiSquareCdf,
  createDeterministicRng,
  fDistCdf,
  gammaP,
  logGamma,
  normalCdf,
  normalQuantile,
  solveLinearSystem,
  studentTCdf,
} from './continuous.js';
import { EPSILON, kahanSum, welfordStats } from './index.js';

/* ============================================================================
 * 1. Extended Regression (Polynomial, Multiple Linear & Logistic IRLS)
 * ========================================================================== */

export interface ExtendedRegressionResult {
  readonly kind: 'extended-regression';
  readonly type: 'polynomial' | 'multiple' | 'logistic';
  readonly coefficients: readonly number[];
  readonly intercept: number;
  readonly rSquared: number | null;
  readonly residuals: readonly number[];
  readonly accuracy: number | null;
  readonly predict: (x: number | readonly number[]) => number;
}

export function fitPolynomialRegression(
  xs: readonly number[],
  ys: readonly number[],
  degree: number,
): ExtendedRegressionResult {
  const n = xs.length;
  const p = degree + 1;
  const XtX: number[][] = Array.from({ length: p }, () => new Array<number>(p).fill(0));
  const XtY = new Array<number>(p).fill(0);

  for (let i = 0; i < n; i += 1) {
    const x = xs[i]!;
    const y = ys[i]!;
    const powers = new Array<number>(2 * degree + 1);
    powers[0] = 1;
    for (let k = 1; k <= 2 * degree; k += 1) {
      powers[k] = powers[k - 1]! * x;
    }
    for (let r = 0; r < p; r += 1) {
      XtY[r] = XtY[r]! + powers[r]! * y;
      for (let c = 0; c < p; c += 1) {
        XtX[r]![c] = XtX[r]![c]! + powers[r + c]!;
      }
    }
  }

  const coeffs = solveLinearSystem(XtX, XtY);
  const evalPoly = (x: number): number => {
    let val = 0;
    let xp = 1;
    for (let k = 0; k < coeffs.length; k += 1) {
      val += coeffs[k]! * xp;
      xp *= x;
    }
    return val;
  };

  const wy = welfordStats(ys);
  const residuals = ys.map((y, i) => y - evalPoly(xs[i]!));
  const ssRes = kahanSum(residuals.map((r) => r * r));
  const rSquared = wy.m2 > EPSILON ? Math.max(0, 1 - ssRes / wy.m2) : 1;

  return {
    kind: 'extended-regression',
    type: 'polynomial',
    coefficients: coeffs,
    intercept: coeffs[0] ?? 0,
    rSquared,
    residuals,
    accuracy: null,
    predict: (x) => evalPoly(typeof x === 'number' ? x : x[0] ?? 0),
  };
}

export function fitMultipleRegression(
  X: readonly (readonly number[])[],
  ys: readonly number[],
): ExtendedRegressionResult {
  const n = X.length;
  const k = X[0]?.length ?? 0;
  const p = k + 1;
  const XtX: number[][] = Array.from({ length: p }, () => new Array<number>(p).fill(0));
  const XtY = new Array<number>(p).fill(0);

  for (let i = 0; i < n; i += 1) {
    const row = [1, ...X[i]!];
    const y = ys[i]!;
    for (let r = 0; r < p; r += 1) {
      XtY[r] = XtY[r]! + row[r]! * y;
      for (let c = 0; c < p; c += 1) {
        XtX[r]![c] = XtX[r]![c]! + row[r]! * row[c]!;
      }
    }
  }

  const coeffs = solveLinearSystem(XtX, XtY);
  const evalRow = (row: readonly number[]): number => {
    let s = coeffs[0]!;
    for (let j = 0; j < k; j += 1) s += (coeffs[j + 1] ?? 0) * (row[j] ?? 0);
    return s;
  };

  const wy = welfordStats(ys);
  const residuals = ys.map((y, i) => y - evalRow(X[i]!));
  const ssRes = kahanSum(residuals.map((r) => r * r));
  const rSquared = wy.m2 > EPSILON ? Math.max(0, 1 - ssRes / wy.m2) : 1;

  return {
    kind: 'extended-regression',
    type: 'multiple',
    coefficients: coeffs,
    intercept: coeffs[0] ?? 0,
    rSquared,
    residuals,
    accuracy: null,
    predict: (x) => evalRow(typeof x === 'number' ? [x] : x),
  };
}

export function fitLogisticRegression(
  X: readonly (readonly number[])[],
  ys: readonly number[],
): ExtendedRegressionResult {
  const n = X.length;
  const k = X[0]?.length ?? 0;
  const p = k + 1;
  let beta = new Array<number>(p).fill(0);

  const sigmoid = (z: number): number => {
    if (z >= 0) return 1 / (1 + Math.exp(-z));
    const ez = Math.exp(z);
    return ez / (1 + ez);
  };

  for (let iter = 0; iter < 50; iter += 1) {
    const grad = new Array<number>(p).fill(0);
    const hess: number[][] = Array.from({ length: p }, () => new Array<number>(p).fill(0));
    for (let i = 0; i < p; i += 1) hess[i]![i] = 1e-6; // ridge regularization for stability

    for (let i = 0; i < n; i += 1) {
      const row = [1, ...X[i]!];
      let z = 0;
      for (let j = 0; j < p; j += 1) z += beta[j]! * row[j]!;
      const prob = sigmoid(z);
      const w = prob * (1 - prob);
      const diff = ys[i]! - prob;
      for (let r = 0; r < p; r += 1) {
        grad[r] = grad[r]! + row[r]! * diff;
        for (let c = 0; c < p; c += 1) {
          hess[r]![c] = hess[r]![c]! + w * row[r]! * row[c]!;
        }
      }
    }

    const delta = solveLinearSystem(hess, grad);
    let maxStep = 0;
    for (let j = 0; j < p; j += 1) {
      beta[j] = beta[j]! + delta[j]!;
      if (Math.abs(delta[j]!) > maxStep) maxStep = Math.abs(delta[j]!);
    }
    if (maxStep < 1e-8) break;
  }

  const predictRow = (row: readonly number[]): number => {
    let z = beta[0]!;
    for (let j = 0; j < k; j += 1) z += (beta[j + 1] ?? 0) * (row[j] ?? 0);
    return sigmoid(z);
  };

  let correct = 0;
  const residuals = ys.map((y, i) => {
    const pHat = predictRow(X[i]!);
    if ((pHat >= 0.5 ? 1 : 0) === (y >= 0.5 ? 1 : 0)) correct += 1;
    return y - pHat;
  });

  return {
    kind: 'extended-regression',
    type: 'logistic',
    coefficients: beta,
    intercept: beta[0] ?? 0,
    rSquared: null,
    residuals,
    accuracy: n > 0 ? correct / n : null,
    predict: (x) => predictRow(typeof x === 'number' ? [x] : x),
  };
}

/* ============================================================================
 * 2. Hypothesis Tests, Confidence Intervals, ANOVA & Non-Parametric Tests
 * ========================================================================== */

function rankValues(vals: readonly number[]): number[] {
  const indexed = vals.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v);
  const ranks = new Array<number>(vals.length).fill(0);
  let i = 0;
  while (i < indexed.length) {
    let j = i;
    while (j + 1 < indexed.length && indexed[j + 1]?.v === indexed[i]?.v) j += 1;
    const avg = (i + j) / 2 + 1;
    for (let k = i; k <= j; k += 1) ranks[indexed[k]!.i] = avg;
    i = j + 1;
  }
  return ranks;
}

export interface HypothesisTestOutput {
  readonly kind: 'hypothesis-test';
  readonly test: string;
  readonly statistic: number;
  readonly df: number | readonly [number, number] | null;
  readonly pValue: number;
  readonly alpha: number;
  readonly reject: boolean;
  readonly confidenceInterval: readonly [number, number] | null;
}

export function computeHypothesisTest(
  test: string,
  input: Record<string, unknown>,
  alpha: number,
): HypothesisTestOutput {
  if (test === 'z-test') {
    const sample = input['sample'] as number[];
    const mu0 = Number(input['mu0'] ?? 0);
    const sigma = Number(input['sigma']);
    const n = sample.length;
    const w = welfordStats(sample);
    const se = sigma / Math.sqrt(n);
    const z = (w.mean - mu0) / se;
    const pValue = 2 * (1 - normalCdf(Math.abs(z), 0, 1));
    const zCrit = normalQuantile(1 - alpha / 2, 0, 1);
    return {
      kind: 'hypothesis-test',
      test,
      statistic: z,
      df: null,
      pValue,
      alpha,
      reject: pValue < alpha,
      confidenceInterval: [w.mean - zCrit * se, w.mean + zCrit * se],
    };
  }

  if (test === 't-test-1') {
    const sample = input['sample'] as number[];
    const mu0 = Number(input['mu0'] ?? 0);
    const n = sample.length;
    const df = n - 1;
    const w = welfordStats(sample);
    const s = Math.sqrt(w.m2 / df);
    const se = s / Math.sqrt(n);
    const t = (w.mean - mu0) / se;
    const pValue = 2 * (1 - studentTCdf(Math.abs(t), df));
    const tCrit = bisectQuantile((x) => studentTCdf(x, df), 1 - alpha / 2, 0, 100);
    return {
      kind: 'hypothesis-test',
      test,
      statistic: t,
      df,
      pValue,
      alpha,
      reject: pValue < alpha,
      confidenceInterval: [w.mean - tCrit * se, w.mean + tCrit * se],
    };
  }

  if (test === 't-test-2') {
    const a = input['sampleA'] as number[];
    const b = input['sampleB'] as number[];
    const wa = welfordStats(a);
    const wb = welfordStats(b);
    const va = wa.m2 / (a.length - 1);
    const vb = wb.m2 / (b.length - 1);
    const se = Math.sqrt(va / a.length + vb / b.length);
    const t = (wa.mean - wb.mean) / se;
    // Welch-Satterthwaite df
    const num = (va / a.length + vb / b.length) ** 2;
    const den = (va / a.length) ** 2 / (a.length - 1) + (vb / b.length) ** 2 / (b.length - 1);
    const df = num / den;
    const pValue = 2 * (1 - studentTCdf(Math.abs(t), df));
    const tCrit = bisectQuantile((x) => studentTCdf(x, df), 1 - alpha / 2, 0, 100);
    const diff = wa.mean - wb.mean;
    return {
      kind: 'hypothesis-test',
      test,
      statistic: t,
      df,
      pValue,
      alpha,
      reject: pValue < alpha,
      confidenceInterval: [diff - tCrit * se, diff + tCrit * se],
    };
  }

  if (test === 't-test-paired') {
    const a = input['sampleA'] as number[];
    const b = input['sampleB'] as number[];
    const diffs = a.map((v, i) => v - b[i]!);
    return computeHypothesisTest('t-test-1', { sample: diffs, mu0: 0 }, alpha);
  }

  if (test === 'anova') {
    const groups = input['groups'] as number[][];
    const k = groups.length;
    const all = groups.flat();
    const N = all.length;
    const grandMean = welfordStats(all).mean;
    let ssb = 0;
    let ssw = 0;
    for (const g of groups) {
      const wg = welfordStats(g);
      ssb += g.length * (wg.mean - grandMean) ** 2;
      ssw += wg.m2;
    }
    const df1 = k - 1;
    const df2 = N - k;
    const msb = ssb / df1;
    const msw = ssw / df2;
    const fStat = msw > EPSILON ? msb / msw : 0;
    const pValue = 1 - fDistCdf(fStat, df1, df2);
    return {
      kind: 'hypothesis-test',
      test,
      statistic: fStat,
      df: [df1, df2],
      pValue,
      alpha,
      reject: pValue < alpha,
      confidenceInterval: null,
    };
  }

  if (test === 'ci-mean') {
    const sample = input['sample'] as number[];
    const sigma = input['sigma'] as number | undefined;
    const n = sample.length;
    const w = welfordStats(sample);
    if (sigma !== undefined) {
      const se = sigma / Math.sqrt(n);
      const zCrit = normalQuantile(1 - alpha / 2, 0, 1);
      return {
        kind: 'hypothesis-test',
        test,
        statistic: w.mean,
        df: null,
        pValue: 1,
        alpha,
        reject: false,
        confidenceInterval: [w.mean - zCrit * se, w.mean + zCrit * se],
      };
    }
    const df = n - 1;
    const se = Math.sqrt(w.m2 / df) / Math.sqrt(n);
    const tCrit = bisectQuantile((x) => studentTCdf(x, df), 1 - alpha / 2, 0, 100);
    return {
      kind: 'hypothesis-test',
      test,
      statistic: w.mean,
      df,
      pValue: 1,
      alpha,
      reject: false,
      confidenceInterval: [w.mean - tCrit * se, w.mean + tCrit * se],
    };
  }

  if (test === 'ci-prop') {
    const successes = Number(input['successes']);
    const n = Number(input['trials']);
    const pHat = successes / n;
    const se = Math.sqrt((pHat * (1 - pHat)) / n);
    const zCrit = normalQuantile(1 - alpha / 2, 0, 1);
    return {
      kind: 'hypothesis-test',
      test,
      statistic: pHat,
      df: null,
      pValue: 1,
      alpha,
      reject: false,
      confidenceInterval: [Math.max(0, pHat - zCrit * se), Math.min(1, pHat + zCrit * se)],
    };
  }

  if (test === 'mann-whitney') {
    const a = input['sampleA'] as number[];
    const b = input['sampleB'] as number[];
    const n1 = a.length;
    const n2 = b.length;
    const combined = [...a, ...b];
    const ranks = rankValues(combined);
    let r1 = 0;
    for (let i = 0; i < n1; i += 1) r1 += ranks[i]!;
    const u1 = r1 - (n1 * (n1 + 1)) / 2;
    const u2 = n1 * n2 - u1;
    const u = Math.min(u1, u2);
    const meanU = (n1 * n2) / 2;
    const sdU = Math.sqrt((n1 * n2 * (n1 + n2 + 1)) / 12);
    const z = sdU > EPSILON ? (u - meanU) / sdU : 0;
    const pValue = 2 * (1 - normalCdf(Math.abs(z), 0, 1));
    return {
      kind: 'hypothesis-test',
      test,
      statistic: u,
      df: null,
      pValue,
      alpha,
      reject: pValue < alpha,
      confidenceInterval: null,
    };
  }

  if (test === 'wilcoxon') {
    const a = input['sampleA'] as number[];
    const b = input['sampleB'] as number[];
    const diffs = a.map((v, i) => v - b[i]!).filter((d) => Math.abs(d) > EPSILON);
    const n = diffs.length;
    const ranks = rankValues(diffs.map(Math.abs));
    let wPos = 0;
    let wNeg = 0;
    for (let i = 0; i < n; i += 1) {
      if (diffs[i]! > 0) wPos += ranks[i]!;
      else wNeg += ranks[i]!;
    }
    const wStat = Math.min(wPos, wNeg);
    const meanW = (n * (n + 1)) / 4;
    const sdW = Math.sqrt((n * (n + 1) * (2 * n + 1)) / 24);
    const z = sdW > EPSILON ? (wStat - meanW) / sdW : 0;
    const pValue = 2 * (1 - normalCdf(Math.abs(z), 0, 1));
    return {
      kind: 'hypothesis-test',
      test,
      statistic: wStat,
      df: null,
      pValue,
      alpha,
      reject: pValue < alpha,
      confidenceInterval: null,
    };
  }

  if (test === 'kruskal-wallis') {
    const groups = input['groups'] as number[][];
    const all = groups.flat();
    const N = all.length;
    const ranks = rankValues(all);
    let offset = 0;
    let sumTerm = 0;
    for (const g of groups) {
      let rSum = 0;
      for (let i = 0; i < g.length; i += 1) rSum += ranks[offset + i]!;
      offset += g.length;
      sumTerm += (rSum * rSum) / g.length;
    }
    const hStat = (12 / (N * (N + 1))) * sumTerm - 3 * (N + 1);
    const df = groups.length - 1;
    const pValue = 1 - chiSquareCdf(hStat, df);
    return {
      kind: 'hypothesis-test',
      test,
      statistic: hStat,
      df,
      pValue,
      alpha,
      reject: pValue < alpha,
      confidenceInterval: null,
    };
  }

  // ks-test (1-sample against normal(mu, sigma) or 2-sample)
  const a = [...(input['sampleA'] as number[])].sort((x, y) => x - y);
  const b = [...(input['sampleB'] as number[])].sort((x, y) => x - y);
  const n1 = a.length;
  const n2 = b.length;
  const allPts = [...new Set([...a, ...b])].sort((x, y) => x - y);
  let dMax = 0;
  let ia = 0;
  let ib = 0;
  for (const x of allPts) {
    while (ia < n1 && a[ia]! <= x) ia += 1;
    while (ib < n2 && b[ib]! <= x) ib += 1;
    const d = Math.abs(ia / n1 - ib / n2);
    if (d > dMax) dMax = d;
  }
  const en = Math.sqrt((n1 * n2) / (n1 + n2));
  const lam = (en + 0.12 + 0.11 / en) * dMax;
  let sumKs = 0;
  for (let k = 1; k <= 50; k += 1) {
    sumKs += 2 * ((-1) ** (k - 1)) * Math.exp(-2 * k * k * lam * lam);
  }
  const pValue = Math.min(1, Math.max(0, sumKs));
  return {
    kind: 'hypothesis-test',
    test: 'ks-test',
    statistic: dMax,
    df: null,
    pValue,
    alpha,
    reject: pValue < alpha,
    confidenceInterval: null,
  };
}

/* ============================================================================
 * 3. Stochastic Processes & Time Series (Poisson, Random Walk, ACF/PACF/MA)
 * ========================================================================== */

export function computeAcfPacfMa(
  values: readonly number[],
  maxLag: number,
  maWindow: number,
): {
  readonly acf: readonly number[];
  readonly pacf: readonly number[];
  readonly movingAverage: readonly (number | null)[];
} {
  const n = values.length;
  const w = welfordStats(values);
  const mean = w.mean;
  const denom = w.m2;

  const acf: number[] = [1];
  for (let lag = 1; lag <= maxLag; lag += 1) {
    let num = 0;
    for (let i = lag; i < n; i += 1) {
      num += (values[i]! - mean) * (values[i - lag]! - mean);
    }
    acf.push(denom > EPSILON ? num / denom : 0);
  }

  // Durbin-Levinson for PACF
  const pacf: number[] = [1];
  const phi: number[][] = Array.from({ length: maxLag + 1 }, () => new Array<number>(maxLag + 1).fill(0));
  for (let k = 1; k <= maxLag; k += 1) {
    let num = acf[k]!;
    let den = 1;
    for (let j = 1; j < k; j += 1) {
      num -= phi[k - 1]![j]! * acf[k - j]!;
      den -= phi[k - 1]![j]! * acf[j]!;
    }
    const pk = Math.abs(den) > EPSILON ? num / den : 0;
    phi[k]![k] = pk;
    for (let j = 1; j < k; j += 1) {
      phi[k]![j] = phi[k - 1]![j]! - pk * phi[k - 1]![k - j]!;
    }
    pacf.push(pk);
  }

  const movingAverage: (number | null)[] = [];
  for (let i = 0; i < n; i += 1) {
    if (i + 1 < maWindow) {
      movingAverage.push(null);
    } else {
      let s = 0;
      for (let j = i - maWindow + 1; j <= i; j += 1) s += values[j]!;
      movingAverage.push(s / maWindow);
    }
  }

  return { acf, pacf, movingAverage };
}

export function simulateRandomWalk(
  steps: number,
  pUp: number,
  seed: number,
  barrier?: number,
): {
  readonly trajectory: readonly number[];
  readonly finalPosition: number;
  readonly stoppingTime: number | null;
} {
  const rng = createDeterministicRng(seed);
  const trajectory: number[] = [0];
  let pos = 0;
  let stoppingTime: number | null = null;
  for (let t = 1; t <= steps; t += 1) {
    pos += rng() < pUp ? 1 : -1;
    trajectory.push(pos);
    if (barrier !== undefined && stoppingTime === null && Math.abs(pos) >= barrier) {
      stoppingTime = t;
    }
  }
  return { trajectory, finalPosition: pos, stoppingTime };
}

export { betaInc, chiSquareCdf, fDistCdf, gammaP, logGamma, studentTCdf };
