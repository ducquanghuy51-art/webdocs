import type { BigRat, MathValue, ValueFormatKind } from '../../types/index.js';
export declare const EPSILON = 1e-12;
export declare function ratNormalize(num: bigint, den: bigint): BigRat;
export declare function ratParse(input: string | number | bigint | BigRat): BigRat;
export declare function ratAdd(a: BigRat, b: BigRat): BigRat;
export declare function ratSub(a: BigRat, b: BigRat): BigRat;
export declare function ratMul(a: BigRat, b: BigRat): BigRat;
export declare function ratDiv(a: BigRat, b: BigRat): BigRat;
export declare function ratCompare(a: BigRat, b: BigRat): -1 | 0 | 1;
export declare function ratToNumber(r: BigRat): number;
export declare function ratToString(r: BigRat): string;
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
export declare function approximateFraction(x: number, maxDenominator?: number, tol?: number): {
    readonly num: number;
    readonly den: number;
} | null;
export declare function formatSurd(x: number, maxDenominator?: number, tol?: number): string | null;
export declare function formatNumericValue(value: number, options?: {
    readonly format?: ValueFormatKind | undefined;
    readonly precision?: number | undefined;
    readonly parenthesized?: boolean | undefined;
    readonly maxDenominator?: number | undefined;
    readonly exact?: string | undefined;
}): string;
