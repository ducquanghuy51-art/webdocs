import { type FunctionEntity, type ScalarFn } from '../core/factories.js';
import { type ExprNode } from '../internal/parser/index.js';
import type { BigRat, ComputeDerivativeOptions, ComputeDifferentialOptions, DerivativeResult, DeriveDerivativeOptions, DifferentialResult, ParametricCalculusResult, ParametricCalculusSpec, Point2D, SolveParametricCalculusOptions, SolveTangentLinesOptions, SymmetryAxisInfo, SymmetryCenterInfo, TangentLinesResult } from '../types/index.js';
import { type ScalarTarget } from './general-functions.js';
export declare function polyCoeffsToAst(coeffs: readonly BigRat[], variable: string): ExprNode;
export declare function polyDerivCoeffs(coeffs: readonly BigRat[]): readonly BigRat[];
export declare function simplifyCalculusAst(node: ExprNode): ExprNode;
export declare function differentiateAstNode(node: ExprNode, variable: string): ExprNode;
export declare function trySymbolicDerivativeAst(ast: ExprNode, variable: string, order: number): ExprNode | null;
export declare function numericNthDerivative(fn: ScalarFn, x: number, order: number, customStep?: number): number;
/** Compute the symbolic and/or numeric n-th derivative f^(n)(x) of a function or expression. */
export declare function computeDerivative(target: ScalarTarget, options?: ComputeDerivativeOptions): DerivativeResult;
/** Derive a new FunctionEntity representing f^(n)(x) (symbolic when AST is available). */
export declare function deriveDerivative(target: ScalarTarget, options?: DeriveDerivativeOptions): FunctionEntity;
/** Compute symbolic differential dy = f'(x) dx, numeric differential, and linear approximation L(x). */
export declare function computeDifferential(target: ScalarTarget, options?: ComputeDifferentialOptions): DifferentialResult;
/**
 * Solve tangent line problems:
 * - at x0 (`at`)
 * - at y0 (`atY`)
 * - given slope k (`slope`)
 * - parallel to line d (`parallelTo`)
 * - perpendicular to line d (`perpendicularTo`)
 * - passing through point A(xA, yA) (`through`)
 */
export declare function solveTangentLines(target: ScalarTarget, options: SolveTangentLinesOptions): TangentLinesResult;
export interface GeneralSymmetryDetails {
    readonly hasSymmetryAxis: boolean;
    readonly symmetryAxis: SymmetryAxisInfo | null;
    readonly hasSymmetryCenter: boolean;
    readonly symmetryCenter: SymmetryCenterInfo | null;
}
export declare function analyzeGeneralSymmetry(target: ScalarTarget, options?: {
    readonly range?: readonly [number, number] | undefined;
    readonly variable?: string | undefined;
    readonly tolerance?: number | undefined;
    readonly isEven?: boolean | undefined;
    readonly isOdd?: boolean | undefined;
    readonly axis?: number | undefined;
    readonly center?: Point2D | undefined;
}): GeneralSymmetryDetails;
/**
 * Analytically solve Vietnamese THPT Grade 11–12 parametric calculus problems:
 * - monotonicity (`increasing` / `decreasing` on R or interval K)
 * - extremum (`extremumCount`, `extremumKind`, `extremumAt`, Vieta/location `extremumCondition`)
 * - root-count (`f(x) = g(m)` or parametric quadratic root counting)
 */
export declare function solveParametricCalculus(target: string | ParametricCalculusSpec, options?: SolveParametricCalculusOptions): ParametricCalculusResult;
