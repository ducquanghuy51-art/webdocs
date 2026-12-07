import { type FunctionEntity, type PiecewiseEntity, type ScalarFn } from '../core/factories.js';
import { type ExprNode } from '../internal/parser/index.js';
import type { ComputeRangeOptions, DomainCondition, ExactScalar, IntervalSetEntity, IntervalSetInput, RangeResult } from '../types/index.js';
import { type AlgScalar } from './equations.js';
export type ScalarTarget = string | ScalarFn | FunctionEntity | PiecewiseEntity;
export interface ResolvedTargetInfo {
    readonly fn: ScalarFn;
    readonly ast: ExprNode | null;
    readonly rawExpr: string | undefined;
    readonly variable: string;
    readonly boundedDomain: readonly [number, number] | undefined;
    readonly piecewise: PiecewiseEntity | undefined;
}
export declare function resolveTargetInfo(target: ScalarTarget, explicitVar: string | undefined, operation: string): ResolvedTargetInfo;
export interface ExactDomainAnalysis {
    readonly domainSet: IntervalSetEntity | null;
    readonly inequalityDomainSet: IntervalSetEntity | null;
    readonly isExact: boolean;
    readonly hasPeriodicAsymptotes: boolean;
    readonly exactExcludedPoints: readonly ExactScalar[];
    readonly excludedAlgValues: readonly AlgScalar[];
    readonly conditions: readonly DomainCondition[];
    readonly notation: string;
    readonly latex: string;
    readonly isAllReal: boolean;
}
export declare function analyzeExactDomain(target: ScalarTarget, options?: {
    readonly variable?: string | undefined;
    readonly operation?: string | undefined;
}): ExactDomainAnalysis;
/**
 * Compute the range (image set / tập giá trị) of a function over its natural or restricted domain.
 */
export declare function computeRange(target: ScalarTarget, options?: ComputeRangeOptions): RangeResult;
export declare function isIntervalSetSymmetricAboutZero(domainSet: IntervalSetEntity): boolean;
export interface SymbolicInverseAnalysis {
    readonly isOneToOne: boolean;
    readonly isMonotonic: boolean;
    readonly direction: 'increasing' | 'decreasing' | 'non-monotonic';
    readonly isExact: boolean;
    readonly inverseExpr: string | null;
    readonly inverseLatex: string | null;
    readonly inverseFunction: FunctionEntity | null;
    readonly inverseDomain: IntervalSetEntity | null;
    readonly inverseRange: IntervalSetEntity | null;
}
export declare function analyzeSymbolicInverse(target: ScalarTarget, options?: {
    readonly range?: readonly [number, number] | undefined;
    readonly domain?: IntervalSetInput | readonly [number, number] | undefined;
    readonly variable?: string | undefined;
}): SymbolicInverseAnalysis | null;
