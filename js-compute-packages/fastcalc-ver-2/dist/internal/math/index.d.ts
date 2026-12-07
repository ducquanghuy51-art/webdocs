import type { BigRat, MathValue } from '../../types/index.js';
export declare const EPSILON = 1e-12;
export declare function gcdBigInt(a: bigint, b: bigint): bigint;
export declare function lcmBigInt(a: bigint, b: bigint): bigint;
export declare function ratNormalize(num: bigint, den: bigint): BigRat;
export declare function ratParse(input: string | number | bigint | BigRat): BigRat;
export declare function ratAdd(a: BigRat, b: BigRat): BigRat;
export declare function ratSub(a: BigRat, b: BigRat): BigRat;
export declare function ratMul(a: BigRat, b: BigRat): BigRat;
export declare function ratDiv(a: BigRat, b: BigRat): BigRat;
export declare function ratPow(base: BigRat, exp: number | bigint): BigRat;
export declare function ratAbs(a: BigRat): BigRat;
export declare function ratNeg(a: BigRat): BigRat;
export declare function ratEquals(a: BigRat, b: BigRat): boolean;
export declare function ratCompare(a: BigRat, b: BigRat): -1 | 0 | 1;
export declare function ratToNumber(r: BigRat): number;
export declare function ratToString(r: BigRat): string;
export declare function ratToMixed(r: BigRat): string;
/** Compensated Neumaier-Kahan summation for IEEE-754 stability. */
export declare function kahanSum(values: readonly number[]): number;
/** Single-pass Welford algorithm avoiding catastrophic cancellation. */
export declare function welfordStats(values: readonly number[]): Readonly<{
    n: number;
    mean: number;
    m2: number;
    varPop: number;
    varSample: number;
}>;
export declare function toMathValue(value: number, exact?: string, display?: string): MathValue;
