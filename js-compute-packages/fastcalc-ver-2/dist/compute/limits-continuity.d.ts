import type { ComputeIntervalContinuityOptions, ComputeSequenceLimitOptions, ExactScalar, IntermediateValueResult, IntervalContinuityResult, SequenceLimitResult, SequenceTarget, VerifyIntermediateValueOptions } from '../types/index.js';
import { type ScalarTarget } from './general-functions.js';
export type LimitStatus = 'finite' | 'infinite' | 'oscillating' | 'does-not-exist' | 'undefined';
export interface ComputeLimitOptions {
    readonly at: number;
    readonly direction?: 'both' | 'left' | 'right' | undefined;
    readonly tolerance?: number | undefined;
    readonly variable?: string | undefined;
}
export interface LimitResult {
    readonly exists: boolean;
    readonly value: number | null;
    readonly left: number | null;
    readonly right: number | null;
    readonly at: number;
    readonly direction: 'both' | 'left' | 'right';
    readonly status?: LimitStatus | undefined;
    readonly method?: 'symbolic' | 'asymptotic' | 'numeric' | undefined;
    readonly exactValue?: ExactScalar | null | undefined;
    readonly latex?: string | null | undefined;
    readonly indeterminateForm?: string | null | undefined;
}
export interface ComputeContinuityOptions {
    readonly at: number;
    readonly tolerance?: number | undefined;
    readonly variable?: string | undefined;
}
export interface ContinuityResult {
    readonly continuous: boolean;
    readonly at: number;
    readonly value: number | null;
    readonly leftLimit: number | null;
    readonly rightLimit: number | null;
    readonly discontinuityType: 'none' | 'removable' | 'jump' | 'infinite' | 'missing';
}
export declare function computeLimit(target: ScalarTarget, options: ComputeLimitOptions): LimitResult;
export declare function computeContinuity(target: ScalarTarget, options: ComputeContinuityOptions): ContinuityResult;
/** Compute the discrete sequence limit lim_{n -> +∞} u_n using symbolic, asymptotic, and numeric analysis. */
export declare function computeSequenceLimit(target: SequenceTarget, options?: ComputeSequenceLimitOptions): SequenceLimitResult;
/**
 * Analyze whether a function is continuous on an open or closed interval (a, b) / [a, b],
 * identifying all interior discontinuities, domain gaps, and endpoint one-sided limits.
 */
export declare function computeIntervalContinuity(target: ScalarTarget, options: ComputeIntervalContinuityOptions): IntervalContinuityResult;
/**
 * Verify the Intermediate Value Theorem / Bolzano-Cauchy root-existence theorem
 * for f(x) = targetValue (or f(x) = rhs(x)) on closed interval [a, b].
 */
export declare function verifyIntermediateValue(target: ScalarTarget, options: VerifyIntermediateValueOptions): IntermediateValueResult;
