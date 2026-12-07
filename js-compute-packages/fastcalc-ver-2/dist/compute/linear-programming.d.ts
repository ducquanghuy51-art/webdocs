import type { LinearConstraintInput, LinearFeasibleRegionOptions, LinearFeasibleRegionResult, LinearProgram2DOptions, LinearProgram2DResult, LinearProgram2DSpec, QuadraticSignConditionOptions, QuadraticSignConditionResult, QuadraticSignTarget } from '../types/index.js';
/**
 * Determine parameter values (or boolean status) such that a quadratic expression
 * satisfies ax^2 + bx + c > 0 (>= 0, < 0, <= 0) for all real x.
 * Automatically checks both the quadratic branch (a(m) != 0, sign(a), Delta <= 0 or < 0)
 * and degenerate linear/constant cases where a(m) = 0.
 */
export declare function computeQuadraticSignCondition(target: QuadraticSignTarget, options?: QuadraticSignConditionOptions): QuadraticSignConditionResult;
/**
 * Compute the exact feasible polygon / unbounded region of a 2D system of linear inequalities.
 */
export declare function computeLinearFeasibleRegion(constraints: readonly LinearConstraintInput[], options?: LinearFeasibleRegionOptions): LinearFeasibleRegionResult;
/**
 * Solve a 2-variable linear programming problem (maximize and/or minimize F = a*x + b*y + c)
 * over the exact feasible polygon / polyhedron of linear constraints.
 */
export declare function solveLinearProgram2D(spec: LinearProgram2DSpec, options?: LinearProgram2DOptions): LinearProgram2DResult;
