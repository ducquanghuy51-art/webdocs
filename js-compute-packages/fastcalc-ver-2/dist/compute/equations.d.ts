import { type ExprNode } from '../internal/parser/index.js';
import type { BigRat, EquationSolutionStatus, EquationSolveResult, EquationType, EquationVietaResult, ExactScalar, InequalitySolveResult, IntervalSetEntity, LinearSystemMatrixSpec, PolynomialEntity, QuadraticSpec, RealInterval, SolveEquationOptions, SolveInequalityOptions, SolveSystemOptions, SystemSolveResult } from '../types/index.js';
export declare const DEFAULT_FALLBACK_RANGE: readonly [number, number];
export declare const DEFAULT_TOLERANCE = 1e-8;
export type AlgScalar = {
    readonly kind: 'rat';
    readonly r: BigRat;
} | {
    readonly kind: 'quad';
    readonly p: BigRat;
    readonly q: BigRat;
    readonly m: bigint;
} | {
    readonly kind: 'expr';
    readonly exact: string;
    readonly latex: string;
    readonly value: number;
    readonly isExact: boolean;
};
export declare function ratToLatex(r: BigRat): string;
export declare function algFromRat(r: BigRat): AlgScalar;
export declare function algFromQuad(p: BigRat, q: BigRat, m: bigint): AlgScalar;
export declare function algFromNumber(v: number): AlgScalar;
export declare function algValue(s: AlgScalar): number;
export declare function algToExactScalar(s: AlgScalar): ExactScalar;
export declare function algSign(s: AlgScalar): -1 | 0 | 1;
export declare function algNeg(s: AlgScalar): AlgScalar;
export declare function algAdd(a: AlgScalar, b: AlgScalar): AlgScalar | null;
export declare function algSub(a: AlgScalar, b: AlgScalar): AlgScalar | null;
export declare function algMul(a: AlgScalar, b: AlgScalar): AlgScalar | null;
export declare function algDivRat(a: AlgScalar, d: BigRat): AlgScalar | null;
export declare function algCompare(a: AlgScalar, b: AlgScalar): -1 | 0 | 1;
export declare function dedupeSortAlgScalars(list: readonly AlgScalar[]): AlgScalar[];
export declare function algEvalPoly(coeffs: readonly BigRat[], x: AlgScalar): AlgScalar | null;
export declare function sqrtOfAlgScalar(s: AlgScalar): AlgScalar | null;
export declare function findSingleVar(asts: readonly ExprNode[], explicitVar?: string, operation?: string): string;
export declare function substituteAstVar(node: ExprNode, varName: string, replacement: ExprNode): ExprNode;
export declare class NonAlgebraicSignal {
}
export interface RationalPoly {
    readonly num: readonly BigRat[];
    readonly den: readonly BigRat[];
}
export declare function toRationalPoly(node: ExprNode, varName: string, operation: string): RationalPoly;
export declare function evalAstWithAlg(node: ExprNode, varName: string, x: AlgScalar, tol?: number): {
    ok: boolean;
    value: number;
    exactZero: boolean | null;
};
export declare function evalExprStringWithAlg(node: ExprNode, varName: string, x: AlgScalar, tol?: number): boolean;
export declare function collectDomainConstraints(asts: readonly ExprNode[], varName: string, operation: string, depth: number): {
    domain: IntervalSetEntity;
    excludedValues: AlgScalar[];
};
export interface InternalEqResult {
    readonly equationType: EquationType;
    readonly status: EquationSolutionStatus;
    readonly algSolutions: readonly AlgScalar[];
    readonly algExtraneous: readonly AlgScalar[];
    readonly solutionIntervals?: readonly RealInterval[] | undefined;
    readonly discriminant?: ExactScalar | undefined;
    readonly vieta?: EquationVietaResult | undefined;
}
export type ExpLogEqHook = (lhsAst: ExprNode, rhsAst: ExprNode, varName: string, domain: IntervalSetEntity, excludedValues: readonly AlgScalar[], range: readonly [number, number], tolerance: number, signal: AbortSignal | {
    readonly aborted: boolean;
} | undefined, operation: string, depth: number) => (InternalEqResult & {
    readonly domain: IntervalSetEntity;
    readonly excludedValues: readonly AlgScalar[];
    readonly normalizedAst: ExprNode;
}) | null;
export declare function registerExpLogEquationHook(hook: ExpLogEqHook): void;
export declare function solveQuadraticRatCoeffs(c0: BigRat, c1: BigRat, c2: BigRat): {
    discriminant: ExactScalar;
    vieta: EquationVietaResult;
    roots: AlgScalar[];
};
export declare function solvePolyCoeffsExact(rawCoeffs: readonly BigRat[], operation: string): InternalEqResult;
export declare function solveEquationAst(lhsAst: ExprNode, rhsAst: ExprNode, varName: string, range: readonly [number, number], tolerance: number, signal: AbortSignal | {
    readonly aborted: boolean;
} | undefined, operation: string, depth: number): InternalEqResult & {
    readonly domain: IntervalSetEntity;
    readonly excludedValues: readonly AlgScalar[];
    readonly normalizedAst: ExprNode;
};
export declare function splitEquationSides(raw: string, operation: string): {
    lhs: string;
    rhs: string;
};
/**
 * Solve 1-variable THCS/THPT equations exactly when algebraic (linear, quadratic with Vieta,
 * biquadratic, product, rational with excluded values & extraneous root detection, absolute value, radical).
 */
export declare function solveEquation(target: string | PolynomialEntity | QuadraticSpec, options?: SolveEquationOptions): EquationSolveResult;
export type IneqOp = '<=' | '>=' | '<' | '>';
export interface ParsedIneqPart {
    readonly lhs: ExprNode;
    readonly op: IneqOp;
    readonly rhs: ExprNode;
}
export declare function parseInequalityString(raw: string, operation: string): ParsedIneqPart[];
export declare function solveSingleInequalityAst(lhsAst: ExprNode, op: IneqOp, rhsAst: ExprNode, varName: string, range: readonly [number, number], signal: AbortSignal | {
    readonly aborted: boolean;
} | undefined, operation: string, depth: number): InequalitySolveResult;
/**
 * Solve 1-variable inequalities, chained inequalities ("a <= expr < b"),
 * and systems of 1-variable inequalities over R (polynomial, rational, absolute, radical).
 */
export declare function solveInequality(input: string | readonly string[], options?: SolveInequalityOptions): InequalitySolveResult;
/**
 * Solve THCS systems of equations with exact rational & radical arithmetic:
 * linear 2x2 (with Cramer D, Dx, Dy), nxn Gauss-Jordan, substitution systems,
 * linear-quadratic systems, symmetric Type I & II systems, and homogeneous degree-2 systems.
 */
export declare function solveSystem(equations: readonly string[] | LinearSystemMatrixSpec, options?: SolveSystemOptions): SystemSolveResult;
