import type { ExpLogEquationOptions, ExpLogEquationResult, ExpLogInequalityOptions, ExpLogInequalityResult } from '../types/index.js';
/**
 * Solve Grade 11–12 exponential and logarithmic equations symbolically with exact domain
 * filtering, extraneous root tracking, same-base reduction, logarithmization, substitution,
 * homogeneous/conjugate forms, and monotonicity uniqueness.
 */
export declare function solveExpLogEquation(target: string, options?: ExpLogEquationOptions): ExpLogEquationResult;
/**
 * Solve Grade 11–12 exponential and logarithmic inequalities (single, chained, or system)
 * over R with exact base-reversal (0 < a < 1), domain conditions, and variable-base splitting.
 */
export declare function solveExpLogInequality(input: string | readonly string[], options?: ExpLogInequalityOptions): ExpLogInequalityResult;
