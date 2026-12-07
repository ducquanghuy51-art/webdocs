import { type FunctionEntity } from '../core/factories.js';
import { type ExprNode } from '../internal/parser/index.js';
import type { AntiderivativeResult, ComputeAntiderivativeOptions, ComputeCrossSectionVolumeOptions, CrossSectionVolumeResult, DeriveAntiderivativeOptions, IntegralEquationResult, SolveIntegralEquationOptions, SolveIntegralEquationSpec } from '../types/index.js';
import { type ScalarTarget } from './general-functions.js';
export declare function integrateAstCore(node: ExprNode, variable: string, depth?: number): ExprNode | null;
export declare function trySymbolicAntiderivativeAst(ast: ExprNode, variable: string): {
    readonly ast: ExprNode;
    readonly verified: boolean;
} | null;
/** Compute the symbolic (or numeric accumulation fallback) antiderivative ∫ f(x) dx = F(x) + C. */
export declare function computeAntiderivative(target: ScalarTarget, options?: ComputeAntiderivativeOptions): AntiderivativeResult;
/** Derive a new FunctionEntity representing an antiderivative F(x) = ∫ f(x) dx. */
export declare function deriveAntiderivative(target: ScalarTarget, options?: DeriveAntiderivativeOptions): FunctionEntity;
/** Compute the volume V = ∫_a^b S(x) dx of a solid with known cross-sectional area/dimension S(x). */
export declare function computeCrossSectionVolume(target: ScalarTarget, options: ComputeCrossSectionVolumeOptions): CrossSectionVolumeResult;
/** Solve Grade-12 hidden-function integral/differential equations and functional relations. */
export declare function solveIntegralEquation(specOrEquation: string | SolveIntegralEquationSpec, optionsArg?: SolveIntegralEquationOptions): IntegralEquationResult;
