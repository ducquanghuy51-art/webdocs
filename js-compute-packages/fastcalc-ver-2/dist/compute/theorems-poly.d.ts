import type { BigRat, Point2D } from '../types/index.js';
type ScalarTarget = string | ((x: number) => number) | {
    readonly evaluate: (x: number) => number;
};
export interface MeanValueTheoremOptions {
    readonly range: readonly [number, number];
    readonly type?: 'rolle' | 'lagrange' | 'cauchy' | undefined;
    readonly secondFn?: ScalarTarget | undefined;
    readonly steps?: number | undefined;
}
export interface MeanValueTheoremResult {
    readonly kind: 'mean-value-theorem';
    readonly theorem: 'rolle' | 'lagrange' | 'cauchy';
    readonly range: readonly [number, number];
    readonly targetSlope: number;
    readonly satisfied: boolean;
    readonly pointsC: readonly number[];
}
/** Verify Rolle, Lagrange (MVT), or Cauchy Mean Value Theorem and find c in (a, b). */
export declare function verifyMeanValueTheorem(target: ScalarTarget, options: MeanValueTheoremOptions): MeanValueTheoremResult;
export interface DarbouxOptions {
    readonly range: readonly [number, number];
    readonly targetSlope: number;
    readonly steps?: number | undefined;
}
export interface DarbouxResult {
    readonly kind: 'darboux-property';
    readonly leftDerivative: number;
    readonly rightDerivative: number;
    readonly targetSlope: number;
    readonly inInterval: boolean;
    readonly pointsC: readonly number[];
}
/** Verify Darboux intermediate value property for f' on [a, b] and locate c with f'(c) = targetSlope. */
export declare function verifyDarbouxProperty(target: ScalarTarget, options: DarbouxOptions): DarbouxResult;
export interface TaylorRemainderOptions {
    readonly at?: number | undefined;
    readonly x: number;
    readonly degree?: number | undefined;
}
export interface TaylorRemainderResult {
    readonly kind: 'taylor-remainder';
    readonly at: number;
    readonly x: number;
    readonly degree: number;
    readonly polynomialExpr: string;
    readonly approximation: number;
    readonly exactValue: number;
    readonly actualError: number;
    readonly lagrangeBound: number;
    readonly integralRemainder: number;
}
/** Compute Taylor polynomial string, Lagrange remainder upper bound, and exact integral remainder. */
export declare function computeTaylorRemainder(target: ScalarTarget, options: TaylorRemainderOptions): TaylorRemainderResult;
export interface LhopitalStep {
    readonly order: number;
    readonly numExpr: string;
    readonly denExpr: string;
    readonly numAt: number;
    readonly denAt: number;
    readonly indeterminateForm: '0/0' | 'inf/inf' | 'none';
}
export interface LhopitalStepsResult {
    readonly kind: 'lhopital-steps';
    readonly at: number;
    readonly steps: readonly LhopitalStep[];
    readonly limitValue: number | null;
}
/** Generate step-by-step symbolic L'Hopital differentiation trace for f(x)/g(x) as x -> at. */
export declare function computeLhopitalSteps(numExpr: string, denExpr: string, options?: {
    readonly at?: number | undefined;
    readonly maxOrder?: number | undefined;
}): LhopitalStepsResult;
export type PolyInterpSpec = {
    readonly method?: 'lagrange' | 'newton' | undefined;
    readonly points: readonly Point2D[];
} | {
    readonly family: 'chebyshev-t' | 'chebyshev-u' | 'legendre';
    readonly degree: number;
};
export interface PolyInterpResult {
    readonly kind: 'polynomial-interpolation';
    readonly mode: string;
    readonly degree: number;
    readonly coefficients: readonly number[];
    readonly expr: string;
    readonly evaluate: (x: number) => number;
}
/** Lagrange/Newton polynomial interpolation and Chebyshev T_n, U_n / Legendre P_n orthogonal polynomials. */
export declare function computePolynomialInterpolation(spec: PolyInterpSpec): PolyInterpResult;
export interface SturmRootsResult {
    readonly kind: 'sturm-roots-count';
    readonly range: readonly [number, number];
    readonly rootCount: number;
    readonly signChangesA: number;
    readonly signChangesB: number;
    readonly chainLength: number;
}
/** Exact count of distinct real roots of polynomial (coeffs ascending) on half-open interval (a, b] via Sturm's theorem. */
export declare function computeSturmRootsCount(coeffsAscending: readonly (number | string | BigRat)[], range: readonly [number, number]): SturmRootsResult;
export interface ComplexRoot {
    readonly re: number;
    readonly im: number;
}
export interface GaussLucasResult {
    readonly kind: 'gauss-lucas';
    readonly polynomialRoots: readonly ComplexRoot[];
    readonly derivativeRoots: readonly ComplexRoot[];
    readonly convexHull: readonly ComplexRoot[];
    readonly allInsideConvexHull: boolean;
}
/** Verify Gauss-Lucas theorem: all complex roots of P'(z) lie inside the convex hull of roots of P(z). */
export declare function verifyGaussLucasTheorem(coeffsAscending: readonly number[]): GaussLucasResult;
export {};
