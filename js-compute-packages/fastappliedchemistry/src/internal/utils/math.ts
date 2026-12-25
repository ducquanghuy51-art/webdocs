import type { BigRat, MathValue } from '../../types/index.js';
import { deepFreeze } from './freeze.js';

export function makeMathValue(
  value: number | null,
  unit = '',
  precision = 2,
  exact?: string
): MathValue {
  if (value === null || !Number.isFinite(value)) {
    return deepFreeze({
      value: null,
      ...(exact !== undefined ? { exact } : {}),
      display: exact ?? 'N/A',
    });
  }
  const rounded = Number(value.toFixed(precision));
  const suffix = unit ? ` ${unit}` : '';
  return deepFreeze({
    value: rounded,
    ...(exact !== undefined ? { exact } : {}),
    display: `${rounded.toFixed(precision)}${suffix}`,
  });
}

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
  if (a === 0n || b === 0n) return 0n;
  const g = gcdBigInt(a, b);
  const res = (a / g) * b;
  return res < 0n ? -res : res;
}

export function normRat(num: bigint, den: bigint): BigRat {
  if (den === 0n) {
    throw new Error('Division by zero in BigRat');
  }
  if (num === 0n) {
    return { num: 0n, den: 1n };
  }
  const sign = den < 0n ? -1n : 1n;
  const n = num * sign;
  const d = den * sign;
  const g = gcdBigInt(n, d);
  return { num: n / g, den: d / g };
}

export function addRat(a: BigRat, b: BigRat): BigRat {
  return normRat(a.num * b.den + b.num * a.den, a.den * b.den);
}

export function subRat(a: BigRat, b: BigRat): BigRat {
  return normRat(a.num * b.den - b.num * a.den, a.den * b.den);
}

export function mulRat(a: BigRat, b: BigRat): BigRat {
  return normRat(a.num * b.num, a.den * b.den);
}

export function divRat(a: BigRat, b: BigRat): BigRat {
  return normRat(a.num * b.den, a.den * b.num);
}
