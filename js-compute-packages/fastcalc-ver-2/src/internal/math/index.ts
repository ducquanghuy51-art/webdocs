import { FastCalcError, FASTCALC_ERROR_CODES } from '../../errors/index.js';
import type { BigRat, MathValue } from '../../types/index.js';
import { deepFreeze } from '../utils/freeze.js';

export const EPSILON = 1e-12;

export function gcdBigInt(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0n ? 1n : x;
}

export function lcmBigInt(a: bigint, b: bigint): bigint {
  const x = a < 0n ? -a : a;
  const y = b < 0n ? -b : b;
  if (x === 0n || y === 0n) return 0n;
  return (x / gcdBigInt(x, y)) * y;
}

export function ratNormalize(num: bigint, den: bigint): BigRat {
  if (den === 0n) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
      'ratNormalize',
      'Division by zero in exact rational arithmetic.',
      { reason: 'division-by-zero' },
    );
  }
  if (num === 0n) {
    return Object.freeze({ num: 0n, den: 1n });
  }
  const sign = den < 0n ? -1n : 1n;
  const g = gcdBigInt(num, den);
  return Object.freeze({ num: (num * sign) / g, den: (den * sign) / g });
}

function parseDecimalOrSci(s: string): BigRat {
  const match = s.match(/^([+-]?)(\d+)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/) ??
    s.match(/^([+-]?)\.(\d+)(?:[eE]([+-]?\d+))?$/);
  if (!match) {
    throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'ratParse', `Invalid rational literal "${s}".`);
  }
  let signStr = '';
  let intPart = '0';
  let fracPart = '';
  let expVal = 0;
  if (s.match(/^([+-]?)\.(\d+)/)) {
    signStr = match[1] ?? '';
    fracPart = match[2] ?? '';
    expVal = match[3] ? Number(match[3]) : 0;
  } else {
    signStr = match[1] ?? '';
    intPart = match[2] ?? '0';
    fracPart = match[3] ?? '';
    expVal = match[4] ? Number(match[4]) : 0;
  }
  if (!Number.isSafeInteger(expVal) || Math.abs(expVal) > 1000) {
    throw new FastCalcError(FASTCALC_ERROR_CODES.LIMIT_EXCEEDED, 'ratParse', `Exponent out of bounds in "${s}".`);
  }
  const sign = signStr === '-' ? -1n : 1n;
  const digits = BigInt(`${intPart}${fracPart}`);
  const totalShift = expVal - fracPart.length;
  if (totalShift >= 0) {
    return ratNormalize(sign * digits * 10n ** BigInt(totalShift), 1n);
  }
  return ratNormalize(sign * digits, 10n ** BigInt(-totalShift));
}

export function ratParse(input: string | number | bigint | BigRat): BigRat {
  if (typeof input === 'bigint') return ratNormalize(input, 1n);
  if (typeof input === 'number') {
    if (!Number.isFinite(input)) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.INVALID_INPUT,
        'ratParse',
        'Cannot convert non-finite number to BigRat.',
        { reason: 'non-finite-number' },
      );
    }
    if (Number.isSafeInteger(input)) return ratNormalize(BigInt(input), 1n);
    return ratParse(input.toString());
  }
  if (typeof input === 'object' && input !== null && 'num' in input && 'den' in input) {
    return ratNormalize(input.num, input.den);
  }
  const s = String(input).trim();
  if (s.length === 0) {
    throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'ratParse', 'Rational string cannot be empty.');
  }
  if (s.includes('/')) {
    const parts = s.split('/');
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'ratParse', `Invalid fraction "${s}".`);
    }
    const numRat = parseDecimalOrSci(parts[0].trim());
    const denRat = parseDecimalOrSci(parts[1].trim());
    return ratDiv(numRat, denRat);
  }
  return parseDecimalOrSci(s);
}

export function ratAdd(a: BigRat, b: BigRat): BigRat {
  return ratNormalize(a.num * b.den + b.num * a.den, a.den * b.den);
}

export function ratSub(a: BigRat, b: BigRat): BigRat {
  return ratNormalize(a.num * b.den - b.num * a.den, a.den * b.den);
}

export function ratMul(a: BigRat, b: BigRat): BigRat {
  return ratNormalize(a.num * b.num, a.den * b.den);
}

export function ratDiv(a: BigRat, b: BigRat): BigRat {
  if (b.num === 0n) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
      'ratDiv',
      'Division by zero in exact rational division.',
      { reason: 'division-by-zero' },
    );
  }
  return ratNormalize(a.num * b.den, a.den * b.num);
}

export function ratPow(base: BigRat, exp: number | bigint): BigRat {
  let e: bigint;
  if (typeof exp === 'bigint') {
    e = exp;
  } else {
    if (!Number.isSafeInteger(exp)) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.INVALID_INPUT,
        'ratPow',
        'Exponent must be a safe integer.',
        { exp },
      );
    }
    e = BigInt(exp);
  }
  if (e < -1000n || e > 1000n) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.LIMIT_EXCEEDED,
      'ratPow',
      `Exponent (${e}) exceeds exact rational power limit [-1000, 1000].`,
    );
  }
  if (e === 0n) {
    return Object.freeze({ num: 1n, den: 1n });
  }
  const n = ratNormalize(base.num, base.den);
  if (e < 0n) {
    if (n.num === 0n) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
        'ratPow',
        'Zero cannot be raised to a negative power.',
        { reason: 'division-by-zero' },
      );
    }
    const pos = -e;
    return ratNormalize(n.den ** pos, n.num ** pos);
  }
  return ratNormalize(n.num ** e, n.den ** e);
}

export function ratAbs(a: BigRat): BigRat {
  return ratNormalize(a.num < 0n ? -a.num : a.num, a.den);
}

export function ratNeg(a: BigRat): BigRat {
  return ratNormalize(-a.num, a.den);
}

export function ratEquals(a: BigRat, b: BigRat): boolean {
  return a.num * b.den === b.num * a.den;
}

export function ratCompare(a: BigRat, b: BigRat): -1 | 0 | 1 {
  const lhs = a.num * b.den;
  const rhs = b.num * a.den;
  if (lhs < rhs) return -1;
  if (lhs > rhs) return 1;
  return 0;
}

export function ratToNumber(r: BigRat): number {
  return Number(r.num) / Number(r.den);
}

export function ratToString(r: BigRat): string {
  const n = ratNormalize(r.num, r.den);
  return n.den === 1n ? n.num.toString() : `${n.num.toString()}/${n.den.toString()}`;
}

export function ratToMixed(r: BigRat): string {
  const n = ratNormalize(r.num, r.den);
  if (n.den === 1n) return n.num.toString();
  const absNum = n.num < 0n ? -n.num : n.num;
  if (absNum < n.den) return ratToString(n);
  const whole = n.num / n.den;
  const rem = absNum % n.den;
  return rem === 0n ? whole.toString() : `${whole.toString()} ${rem.toString()}/${n.den.toString()}`;
}

/** Compensated Neumaier-Kahan summation for IEEE-754 stability. */
export function kahanSum(values: readonly number[]): number {
  let sum = 0;
  let c = 0;
  for (let i = 0; i < values.length; i += 1) {
    const v = values[i];
    if (v === undefined) continue;
    const t = sum + v;
    if (Math.abs(sum) >= Math.abs(v)) {
      c += sum - t + v;
    } else {
      c += v - t + sum;
    }
    sum = t;
  }
  return sum + c;
}

/** Single-pass Welford algorithm avoiding catastrophic cancellation. */
export function welfordStats(values: readonly number[]): Readonly<{
  n: number;
  mean: number;
  m2: number;
  varPop: number;
  varSample: number;
}> {
  let n = 0;
  let mean = 0;
  let m2 = 0;
  for (let i = 0; i < values.length; i += 1) {
    const x = values[i];
    if (x === undefined) continue;
    n += 1;
    const delta = x - mean;
    mean += delta / n;
    const delta2 = x - mean;
    m2 += delta * delta2;
  }
  const varPop = n > 0 ? m2 / n : 0;
  const varSample = n > 1 ? m2 / (n - 1) : 0;
  return Object.freeze({ n, mean, m2, varPop, varSample });
}

export function toMathValue(value: number, exact?: string, display?: string): MathValue {
  const finite = Number.isFinite(value);
  return deepFreeze({
    value: finite ? value : null,
    exact,
    display: display ?? (finite ? String(value) : String(value)),
  });
}
