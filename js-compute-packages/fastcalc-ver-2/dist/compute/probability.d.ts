import { welfordStats } from '../internal/math/index.js';
import type { ComputeContinuousDistributionOptions, ContinuousDistributionFamilySpec, ContinuousDistributionResult } from '../types/index.js';
import type { FunctionEntity, PiecewiseEntity, ScalarFn } from '../core/factories.js';
type ProbabilityTarget = string | ScalarFn | FunctionEntity | PiecewiseEntity;
export { welfordStats };
/**
 * STT 90: Continuous Random Variable & Probability Distributions (Uniform, Exponential, Normal, Custom PDF).
 */
export declare function computeContinuousDistribution(spec: ProbabilityTarget | ContinuousDistributionFamilySpec, options?: ComputeContinuousDistributionOptions): ContinuousDistributionResult;
