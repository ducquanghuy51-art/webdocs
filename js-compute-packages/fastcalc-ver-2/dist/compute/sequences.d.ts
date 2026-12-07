import type { BigRat, CreateSequenceOptions, ProgressionOptions, ProgressionResult, ProgressionSpec, SequenceAnalysisOptions, SequenceAnalysisResult, SequenceEntity, SequenceSpec, SequenceTarget } from '../types/index.js';
/**
 * Create an immutable mathematical sequence entity supporting explicit general terms,
 * order-k recurrence relations, arithmetic progressions, and geometric progressions.
 */
export declare function createSequence(spec: SequenceSpec, options?: CreateSequenceOptions): SequenceEntity;
export declare function computeSequenceAnalysis(target: SequenceTarget, options?: SequenceAnalysisOptions): SequenceAnalysisResult;
/**
 * Solve and compute Grade 11 Arithmetic Progressions (Cấp số cộng) and
 * Geometric Progressions (Cấp số nhân & CSN lùi vô hạn), supporting both forward
 * calculation from (u1, d/q) and inverse solving from arbitrary term/sum clues.
 */
export declare function computeProgression(spec: ProgressionSpec, options?: ProgressionOptions): ProgressionResult;
export interface FiniteDifferencesOptions {
    readonly order?: number | undefined;
    readonly startIndex?: number | undefined;
    readonly count?: number | undefined;
}
export interface FiniteDifferencesResult {
    readonly kind: 'finite-differences';
    readonly startIndex: number;
    readonly values: readonly number[];
    readonly layers: readonly (readonly BigRat[])[];
    readonly polynomialDegree: number | null;
    readonly newtonCoefficients: readonly BigRat[];
    readonly evaluate: (n: number) => number;
}
/** Compute finite difference table Δ^k u_i and Newton forward interpolation polynomial. */
export declare function computeFiniteDifferences(targetOrValues: SequenceEntity | readonly (number | string | BigRat)[], options?: FiniteDifferencesOptions): FiniteDifferencesResult;
export type SequenceTransformSpec = {
    readonly mode: 'even' | 'odd';
} | {
    readonly mode: 'shift';
    readonly offset: number;
} | {
    readonly mode: 'add' | 'mul';
    readonly other: SequenceEntity | number;
} | {
    readonly mode: 'map';
    readonly fn: (value: number, n: number) => number;
};
/** Derive a new SequenceEntity by transforming indices or values (even, odd, shift, add, mul, map). */
export declare function transformSequence(seq: SequenceEntity, spec: SequenceTransformSpec): SequenceEntity;
export interface RepeatingDecimalResult {
    readonly input: string;
    readonly rat: BigRat;
    readonly exact: string;
    readonly latex: string;
    readonly value: number;
}
/** Convert a repeating decimal string such as "0.(36)" or "1.2(345)" into an exact reduced BigRat. */
export declare function convertRepeatingDecimal(input: string): RepeatingDecimalResult;
export interface CheckProgressionResult {
    readonly isArithmetic: boolean;
    readonly isGeometric: boolean;
    readonly kind: 'arithmetic' | 'geometric' | 'constant' | 'none' | 'parametric';
    readonly diff?: number | undefined;
    readonly ratio?: number | undefined;
    readonly arithmeticParams?: readonly number[] | undefined;
    readonly geometricParams?: readonly number[] | undefined;
}
/** Check whether numeric terms form an AP/GP, or solve parameter m for 3 string expressions to form AP/GP. */
export declare function checkProgression(items: readonly (number | string)[], options?: {
    readonly variable?: string | undefined;
}): CheckProgressionResult;
export type SequenceSumSpec = {
    readonly kind: 'faulhaber';
    readonly power: 0 | 1 | 2 | 3 | 4 | 5;
    readonly n: number;
} | {
    readonly kind: 'agp';
    readonly u1: number | string | BigRat;
    readonly d: number | string | BigRat;
    readonly q: number | string | BigRat;
    readonly n: number;
} | {
    readonly kind: 'telescoping';
    readonly seq: SequenceEntity;
    readonly from?: number | undefined;
    readonly to: number;
};
export interface SequenceSumResult {
    readonly kind: string;
    readonly sumExact: BigRat;
    readonly exact: string;
    readonly value: number;
}
/** Closed-form exact BigRat summation: Faulhaber Σk^p (p=0..5), AP×GP, and telescoping sums. */
export declare function computeSequenceSum(spec: SequenceSumSpec): SequenceSumResult;
export interface FindSequenceIndexOptions {
    readonly targetField?: 'term' | 'sum' | undefined;
    readonly op: '<' | '<=' | '>' | '>=' | '==';
    readonly value: number;
    readonly startIndex?: number | undefined;
    readonly maxIndex?: number | undefined;
    readonly tolerance?: number | undefined;
}
/** Find the smallest index n >= startIndex satisfying an inequality/equality on u_n or S_n. */
export declare function findSequenceIndex(seq: SequenceEntity, options: FindSequenceIndexOptions): number | null;
export type InductionSpec = {
    readonly kind: 'sum';
    readonly term: (n: number) => number;
    readonly formula: (n: number) => number;
    readonly baseCase?: number | undefined;
    readonly checkUpTo?: number | undefined;
} | {
    readonly kind: 'div';
    readonly expr: (n: number) => bigint | number;
    readonly divisor: bigint | number;
    readonly baseCase?: number | undefined;
    readonly checkUpTo?: number | undefined;
} | {
    readonly kind: 'ineq' | 'strong';
    readonly predicate: (n: number) => boolean;
    readonly baseCase?: number | undefined;
    readonly checkUpTo?: number | undefined;
};
export interface InductionResult {
    readonly kind: string;
    readonly valid: boolean;
    readonly basePassed: boolean;
    readonly checkedCount: number;
    readonly failedAt: number | null;
}
/** Empirically verify mathematical induction base case and inductive steps up to `checkUpTo`. */
export declare function verifyInduction(spec: InductionSpec): InductionResult;
export interface IterativeSequenceOptions {
    readonly u0: number;
    readonly steps?: number | undefined;
    readonly fixedPointGuess?: number | undefined;
}
export interface CobwebSegment {
    readonly from: readonly [number, number];
    readonly to: readonly [number, number];
}
export interface IterativeSequenceResult {
    readonly kind: 'iterative-sequence';
    readonly u0: number;
    readonly steps: number;
    readonly orbit: readonly number[];
    readonly cobwebSegments: readonly CobwebSegment[];
    readonly fixedPoint: number | null;
    readonly derivativeAtFixedPoint: number | null;
    readonly isContraction: boolean | null;
    readonly convergenceType: 'monotone' | 'oscillating' | 'divergent' | 'constant';
}
/** Analyze iterative sequence u_{n+1} = f(u_n), cobweb segments, fixed point, and contraction |f'(x*)| < 1. */
export declare function computeIterativeSequence(fnOrExpr: string | ((x: number) => number), options: IterativeSequenceOptions): IterativeSequenceResult;
export interface LinearFractionalSeqSpec {
    readonly a: number;
    readonly b: number;
    readonly c: number;
    readonly d: number;
    readonly u0: number;
}
export interface LinearFractionalSeqResult {
    readonly kind: 'linear-fractional-sequence';
    readonly caseType: 'linear' | 'distinct-real-roots' | 'double-root' | 'complex-roots';
    readonly discriminant: number;
    readonly fixedPoints: readonly number[];
    readonly terms: readonly number[];
    readonly closedFormExpr: string | null;
    readonly limit: number | null;
}
/** Solve linear fractional recurrence u_{n+1} = (a*u_n + b)/(c*u_n + d) via characteristic equation. */
export declare function solveLinearFractionalSequence(spec: LinearFractionalSeqSpec, options?: {
    readonly count?: number | undefined;
}): LinearFractionalSeqResult;
export interface StolzLimitResult {
    readonly kind: 'stolz-limit';
    readonly exists: boolean;
    readonly value: number | null;
    readonly ratioSequenceTail: readonly number[];
}
/** Approximate lim (a_n / b_n) via Stolz–Cesaro difference ratios (a_{n+1} - a_n) / (b_{n+1} - b_n). */
export declare function computeStolzLimit(aSeqOrFn: SequenceEntity | ((n: number) => number), bSeqOrFn: SequenceEntity | ((n: number) => number), options?: {
    readonly nValues?: readonly number[] | undefined;
    readonly tolerance?: number | undefined;
}): StolzLimitResult;
export interface RiemannLimitResult {
    readonly kind: 'riemann-limit';
    readonly range: readonly [number, number];
    readonly value: number;
    readonly sampleValues: readonly number[];
}
/** Evaluate lim_{n -> ∞} ((b-a)/n) * Σ_{k=1}^n f(a + k*(b-a)/n) as definite integral ∫_a^b f(x) dx. */
export declare function computeRiemannLimit(fExprOrFn: string | ((x: number) => number), options?: {
    readonly range?: readonly [number, number] | undefined;
    readonly steps?: number | undefined;
}): RiemannLimitResult;
export interface SequenceAsymptoticResult {
    readonly kind: 'sequence-asymptotic';
    readonly alpha: number | null;
    readonly coefficient: number | null;
    readonly expr: string | null;
    readonly growthClass: 'decaying' | 'constant' | 'polynomial' | 'superpolynomial' | 'indeterminate';
}
/** Estimate asymptotic power-law order u_n ~ c * n^alpha as n -> ∞. */
export declare function computeSequenceAsymptotic(target: SequenceEntity | string, options?: {
    readonly n1?: number | undefined;
    readonly n2?: number | undefined;
}): SequenceAsymptoticResult;
