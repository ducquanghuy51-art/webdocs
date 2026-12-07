import type { ComputePeriodOptions, ConvertAngleOptions, ConvertAngleResult, NumberInput, PeriodResult, TrigEquationOptions, TrigEquationResult, TrigTransformOptions, TrigTransformResult } from '../types/index.js';
import { type ScalarTarget } from './general-functions.js';
/**
 * Convert between radians, degrees, and gradians with exact pi-multiple form,
 * DMS breakdown, principal-angle normalization, quadrant classification, and exact trig values.
 */
export declare function convertAngle(input: NumberInput | string, options?: ConvertAngleOptions): ConvertAngleResult;
/**
 * Determine the exact fundamental period of a trigonometric or periodic function.
 */
export declare function computePeriod(target: ScalarTarget, options?: ComputePeriodOptions): PeriodResult;
/**
 * Transform or simplify trigonometric expressions using standard Grade 10-11 identities
 * (special angles, parity/phase shifts, addition, double/triple angle, power reduction,
 * product-to-sum, sum-to-product, and Fourier trig polynomial canonicalization).
 */
export declare function transformTrig(expr: string, options?: TrigTransformOptions): TrigTransformResult;
/**
 * Solve basic and classical Grade 10-11 trigonometric equations symbolically,
 * returning general solution families (x = alpha + k*T) with domain filtering
 * and optional interval evaluation.
 */
export declare function solveTrigEquation(target: string, options?: TrigEquationOptions): TrigEquationResult;
