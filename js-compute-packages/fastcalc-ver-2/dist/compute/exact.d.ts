import { gcdBigInt, kahanSum, lcmBigInt, ratAbs, ratAdd, ratCompare, ratDiv, ratEquals, ratMul, ratNeg, ratNormalize, ratParse, ratPow, ratSub, ratToMixed, ratToNumber, ratToString, welfordStats } from '../internal/math/index.js';
import { type ExprNode } from '../internal/parser/index.js';
import type { ExactEvalResult, NumberClassificationResult, NumberInput, NumberSetId, RadicalResult, SimplifyRadicalOptions } from '../types/index.js';
/** Public exact rational & numerically compensated math namespace. */
export declare const BigRatMath: Readonly<{
    parse: typeof ratParse;
    normalize: typeof ratNormalize;
    add: typeof ratAdd;
    sub: typeof ratSub;
    mul: typeof ratMul;
    div: typeof ratDiv;
    pow: typeof ratPow;
    abs: typeof ratAbs;
    neg: typeof ratNeg;
    compare: typeof ratCompare;
    equals: typeof ratEquals;
    gcd: typeof gcdBigInt;
    lcm: typeof lcmBigInt;
    toNumber: typeof ratToNumber;
    toString: typeof ratToString;
    toMixed: typeof ratToMixed;
    kahanSum: typeof kahanSum;
    welfordStats: typeof welfordStats;
}>;
/** Evaluate an expression using exact BigRat rational arithmetic when possible. */
export declare function evaluateExact(exprOrAst: string | ExprNode, vars?: Readonly<Record<string, NumberInput>>): ExactEvalResult;
/** Simplify a square root or cube root of an integer or rational number, rationalizing denominators. */
export declare function simplifyRadical(radicand: NumberInput, options?: SimplifyRadicalOptions): RadicalResult;
/** Classify a number or numeric expression across standard number sets (N, N*, Z, Q, R, I). */
export declare function classifyNumber(input: NumberInput): NumberClassificationResult;
/** Check whether a number or numeric expression belongs to a given number set (N, N*, Z, Q, R, I). */
export declare function isInNumberSet(input: NumberInput, set: NumberSetId): boolean;
