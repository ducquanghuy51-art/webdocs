import { type ConicEntity, type FunctionEntity, type ImplicitEntity, type ParametricEntity, type PiecewiseEntity, type PolarEntity, type ScalarFn, type SplineEntity } from '../core/factories.js';
import type { AbortSignalLike, Bounds, ComputeConicOptions, DomainCondition, ExactScalar, IntervalSetEntity, IntervalSetInput, Point2D, SymmetryAxisInfo, SymmetryCenterInfo } from '../types/index.js';
import { computeDerivative, computeDifferential, deriveDerivative, solveParametricCalculus, solveTangentLines } from './calculus-analysis.js';
import { type FullConicAnalysisResult } from './geometry-analysis.js';
import { computeRange } from './general-functions.js';
import { computeContinuity, computeIntervalContinuity, computeLimit, computeSequenceLimit, verifyIntermediateValue, type ComputeContinuityOptions, type ComputeLimitOptions, type ContinuityResult, type LimitResult, type LimitStatus } from './limits-continuity.js';
export { computeRange, computeDerivative, deriveDerivative, computeDifferential, solveTangentLines, solveParametricCalculus, computeLimit, computeContinuity, computeSequenceLimit, computeIntervalContinuity, verifyIntermediateValue, type LimitStatus, type ComputeLimitOptions, type LimitResult, type ComputeContinuityOptions, type ContinuityResult, };
export type EvaluableTarget = string | ScalarFn | FunctionEntity | PiecewiseEntity;
export interface ComputeAreaOptions {
    readonly range?: readonly [number, number] | undefined;
    readonly second?: EvaluableTarget | PolarEntity | undefined;
    readonly signed?: boolean | undefined;
    readonly steps?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface AreaResult {
    readonly area: number;
    readonly range: readonly [number, number];
    readonly signed: boolean;
}
export declare function computeArea(target: EvaluableTarget | PolarEntity, options: ComputeAreaOptions): AreaResult;
export interface ComputeDomainOptions {
    readonly range?: readonly [number, number] | undefined;
    readonly variable?: string | undefined;
    readonly samples?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface DomainResult {
    readonly kind: 'domain-analysis';
    readonly isExact: boolean;
    readonly domainSet: IntervalSetEntity | null;
    readonly notation: string;
    readonly latex: string;
    readonly isAllReal: boolean;
    readonly exactExcludedPoints: readonly ExactScalar[];
    readonly conditions: readonly DomainCondition[];
    readonly contains: (x: number) => boolean;
    readonly intervals: readonly (readonly [number, number])[];
    readonly excludedPoints: readonly number[];
    readonly isAllRealInRange: boolean;
}
export declare function computeDomain(target: EvaluableTarget, options?: ComputeDomainOptions): DomainResult;
export interface LineSpec {
    readonly slope: number;
    readonly intercept: number;
}
export interface ComputeLineRelationOptions {
    readonly line: LineSpec;
    readonly range?: readonly [number, number] | undefined;
    readonly otherLine?: LineSpec | undefined;
}
export interface LineRelationResult {
    readonly relation: 'parallel' | 'perpendicular' | 'coincident' | 'intersecting' | 'tangent' | 'disjoint';
    readonly intersections: readonly Point2D[];
    readonly angleDeg?: number | undefined;
}
export declare function computeLineRelation(target: EvaluableTarget | LineSpec, options: ComputeLineRelationOptions): LineRelationResult;
export interface ComputeValueTableOptions {
    readonly range?: readonly [number, number] | undefined;
    readonly steps?: number | undefined;
    readonly xValues?: readonly number[] | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface ValueTableRow {
    readonly x: number;
    readonly y: number | null;
}
export interface ValueTableResult {
    readonly rows: readonly ValueTableRow[];
}
export declare function computeValueTable(target: EvaluableTarget, options?: ComputeValueTableOptions): ValueTableResult;
export interface ComputeSymmetryOptions {
    readonly range?: readonly [number, number] | undefined;
    readonly variable?: string | undefined;
    readonly samples?: number | undefined;
    readonly tolerance?: number | undefined;
    readonly axis?: number | undefined;
    readonly center?: Point2D | undefined;
}
export interface SymmetryResult {
    readonly symmetry: 'even' | 'odd' | 'neither';
    readonly isEven: boolean;
    readonly isOdd: boolean;
    readonly hasSymmetryAxis: boolean;
    readonly symmetryAxis: SymmetryAxisInfo | null;
    readonly hasSymmetryCenter: boolean;
    readonly symmetryCenter: SymmetryCenterInfo | null;
}
export declare function computeSymmetry(target: EvaluableTarget, options?: ComputeSymmetryOptions): SymmetryResult;
export interface ComputeSummaryOptions {
    readonly range?: readonly [number, number] | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface SummaryResult {
    readonly range: readonly [number, number];
    readonly symmetry: 'even' | 'odd' | 'neither';
    readonly roots: readonly number[];
    readonly yIntercept: number | null;
    readonly min: Point2D | null;
    readonly max: Point2D | null;
    readonly area: number | null;
}
export declare function computeSummary(target: EvaluableTarget, options?: ComputeSummaryOptions): SummaryResult;
export interface ComputeIntegralOptions {
    readonly range: readonly [number, number];
    readonly steps?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface IntegralResult {
    readonly value: number;
    readonly range: readonly [number, number];
    readonly steps: number;
}
export declare function computeIntegral(target: EvaluableTarget, options: ComputeIntegralOptions): IntegralResult;
export type RiemannMethod = 'left' | 'right' | 'midpoint' | 'trapezoid';
export interface ComputeRiemannOptions {
    readonly range: readonly [number, number];
    readonly steps?: number | undefined;
    readonly method?: RiemannMethod | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface RiemannInterval {
    readonly index: number;
    readonly x0: number;
    readonly x1: number;
    readonly sampleX: number;
    readonly height: number;
    readonly area: number;
}
export interface RiemannResult {
    readonly range: readonly [number, number];
    readonly steps: number;
    readonly method: RiemannMethod;
    readonly dx: number;
    readonly sum: number;
    readonly left: number;
    readonly right: number;
    readonly midpoint: number;
    readonly trapezoid: number;
    readonly exactIntegral: number;
    readonly error: number;
    readonly intervals: readonly RiemannInterval[];
}
export declare function computeRiemann(target: EvaluableTarget, options: ComputeRiemannOptions): RiemannResult;
export interface ComputeArcLengthOptions {
    readonly range?: readonly [number, number] | undefined;
    readonly steps?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface ArcLengthResult {
    readonly length: number;
    readonly range: readonly [number, number];
}
export declare function computeArcLength(target: EvaluableTarget | ParametricEntity | PolarEntity, options?: ComputeArcLengthOptions): ArcLengthResult;
export interface ComputeAsymptotesOptions {
    readonly range?: readonly [number, number] | undefined;
    readonly samples?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface ObliqueAsymptote {
    readonly slope: number;
    readonly intercept: number;
}
export interface AsymptotesResult {
    readonly vertical: readonly number[];
    readonly horizontal: readonly number[];
    readonly oblique: readonly ObliqueAsymptote[];
}
export declare function computeAsymptotes(target: EvaluableTarget, options?: ComputeAsymptotesOptions): AsymptotesResult;
export interface ComputeCentroidOptions {
    readonly range: readonly [number, number];
    readonly steps?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface CentroidResult {
    readonly centroid: Point2D;
    readonly area: number;
}
export declare function computeCentroid(target: EvaluableTarget, options: ComputeCentroidOptions): CentroidResult;
export interface ConcavityInterval {
    readonly range: readonly [number, number];
    readonly concavity: 'up' | 'down' | 'linear';
}
export interface ComputeConcavityOptions {
    readonly range: readonly [number, number];
    readonly samples?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface ConcavityResult {
    readonly intervals: readonly ConcavityInterval[];
    readonly inflectionPoints: readonly Point2D[];
}
export declare function computeConcavity(target: EvaluableTarget, options: ComputeConcavityOptions): ConcavityResult;
export type ConicAnalysisResult = FullConicAnalysisResult;
export declare function computeConic(conic: ConicEntity, options?: ComputeConicOptions): ConicAnalysisResult;
export interface ComputeCurveIntersectionsOptions {
    readonly range: readonly [number, number];
    readonly samples?: number | undefined;
    readonly tolerance?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export declare function computeCurveIntersections(fTarget: EvaluableTarget, gTarget: EvaluableTarget, options: ComputeCurveIntersectionsOptions): readonly Point2D[];
export interface ComputeCurvePathOptions {
    readonly range?: readonly [number, number] | undefined;
    readonly samples?: number | undefined;
    readonly bounds?: Bounds | undefined;
    readonly resolution?: number | undefined;
    readonly level?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export declare function computeCurvePath(target: EvaluableTarget | ParametricEntity | PolarEntity | SplineEntity | ImplicitEntity | ConicEntity, options?: ComputeCurvePathOptions): readonly Point2D[];
export interface ComputeDifferentiabilityOptions {
    readonly at: number;
    readonly tolerance?: number | undefined;
}
export interface DifferentiabilityResult {
    readonly differentiable: boolean;
    readonly at: number;
    readonly derivative: number | null;
    readonly leftDerivative: number | null;
    readonly rightDerivative: number | null;
}
export declare function computeDifferentiability(target: EvaluableTarget, options: ComputeDifferentiabilityOptions): DifferentiabilityResult;
export interface ComputeInverseOptions {
    readonly range?: readonly [number, number] | undefined;
    readonly domain?: IntervalSetInput | readonly [number, number] | undefined;
    readonly variable?: string | undefined;
    readonly samples?: number | undefined;
}
export interface InverseResult {
    readonly isMonotonic: boolean;
    readonly isOneToOne: boolean;
    readonly direction: 'increasing' | 'decreasing' | 'non-monotonic';
    readonly isExact: boolean;
    readonly inverseExpr: string | null;
    readonly inverseLatex: string | null;
    readonly inverseFunction: FunctionEntity | null;
    readonly inverseDomain: IntervalSetEntity | null;
    readonly inverseRange: IntervalSetEntity | null;
    readonly points: readonly Point2D[];
    readonly evaluateInverse: (y: number) => number | null;
}
export declare function computeInverse(target: EvaluableTarget, options?: ComputeInverseOptions): InverseResult;
export interface ComputeKinematicsOptions {
    readonly at: number;
}
export interface KinematicsResult {
    readonly t: number;
    readonly position: Point2D;
    readonly velocity: Point2D;
    readonly acceleration: Point2D;
    readonly speed: number;
    readonly curvature: number;
}
export declare function computeKinematics(target: ParametricEntity | EvaluableTarget, options: ComputeKinematicsOptions): KinematicsResult;
export interface ComputeNormalOptions {
    readonly at: number;
}
export interface LineEquationResult {
    readonly point: Point2D;
    readonly slope: number;
    readonly intercept: number;
    readonly equation: string;
    readonly evaluate: (x: number) => number;
}
export declare function computeNormal(target: EvaluableTarget, options: ComputeNormalOptions): LineEquationResult;
export interface ComputeOptimumOptions {
    readonly range: readonly [number, number];
    readonly samples?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface OptimumResult {
    readonly min: Point2D | null;
    readonly max: Point2D | null;
    readonly localMinima: readonly Point2D[];
    readonly localMaxima: readonly Point2D[];
}
export declare function computeOptimum(target: EvaluableTarget, options: ComputeOptimumOptions): OptimumResult;
export interface ComputeParamConditionOptions {
    readonly paramName: string;
    readonly paramRange: readonly [number, number];
    readonly xRange: readonly [number, number];
    readonly predicate: (rootsCount: number, values: readonly number[]) => boolean;
    readonly paramSteps?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface ParamConditionResult {
    readonly paramName: string;
    readonly matchingValues: readonly number[];
    readonly totalTested: number;
}
export declare function computeParamCondition(exprOrFn: string | ScalarFn | FunctionEntity, options: ComputeParamConditionOptions): ParamConditionResult;
export interface ComputeParametricAnalysisOptions {
    readonly range?: readonly [number, number] | undefined;
    readonly steps?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface ParametricAnalysisResult {
    readonly tRange: readonly [number, number];
    readonly arcLength: number;
    readonly bounds: Readonly<{
        x: readonly [number, number];
        y: readonly [number, number];
    }>;
    readonly startPoint: Point2D;
    readonly endPoint: Point2D;
}
export declare function computeParametricAnalysis(entity: ParametricEntity, options?: ComputeParametricAnalysisOptions): ParametricAnalysisResult;
export interface ComputeSolidOptions {
    readonly range: readonly [number, number];
    readonly second?: EvaluableTarget | undefined;
    readonly axis?: 'x' | 'y' | undefined;
    readonly steps?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface SolidResult {
    readonly volume: number;
    readonly axis: 'x' | 'y';
    readonly range: readonly [number, number];
}
export declare function computeSolid(target: EvaluableTarget, options: ComputeSolidOptions): SolidResult;
export interface ComputeSolutionsAtOptions {
    readonly range: readonly [number, number];
    readonly y?: number | undefined;
    readonly samples?: number | undefined;
    readonly tolerance?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export declare function computeSolutionsAt(target: EvaluableTarget, options: ComputeSolutionsAtOptions): readonly number[];
export interface ComputeSpecialPointsOptions {
    readonly range: readonly [number, number];
    readonly signal?: AbortSignalLike | undefined;
}
export interface SpecialPointsResult {
    readonly xIntercepts: readonly Point2D[];
    readonly yIntercept: Point2D | null;
    readonly extrema: readonly Point2D[];
    readonly inflectionPoints: readonly Point2D[];
}
export declare function computeSpecialPoints(target: EvaluableTarget, options: ComputeSpecialPointsOptions): SpecialPointsResult;
export interface ComputeSurfaceAreaOptions {
    readonly range: readonly [number, number];
    readonly steps?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface SurfaceAreaResult {
    readonly surfaceArea: number;
    readonly range: readonly [number, number];
}
export declare function computeSurfaceArea(target: EvaluableTarget, options: ComputeSurfaceAreaOptions): SurfaceAreaResult;
export interface ComputeTangentsOptions {
    readonly at: number;
}
export declare function computeTangents(target: EvaluableTarget | PolarEntity, options: ComputeTangentsOptions): LineEquationResult;
export interface ComputeTaylorOptions {
    readonly at?: number | undefined;
    readonly degree?: number | undefined;
}
export interface TaylorResult {
    readonly at: number;
    readonly degree: number;
    readonly coefficients: readonly number[];
    readonly polynomial: FunctionEntity;
    readonly evaluate: (x: number) => number;
}
export declare function computeTaylor(target: EvaluableTarget, options?: ComputeTaylorOptions): TaylorResult;
export interface VariationInterval {
    readonly range: readonly [number, number];
    readonly derivativeSign: '+' | '-' | '0' | 'undef';
    readonly trend: 'increasing' | 'decreasing' | 'constant' | 'undefined';
    readonly inDomain?: boolean | undefined;
}
export interface VariationPoint {
    readonly x: number;
    readonly xLatex?: string | undefined;
    readonly y: number | null;
    readonly yLatex?: string | undefined;
    readonly leftLimit?: number | null | undefined;
    readonly leftLimitLatex?: string | undefined;
    readonly rightLimit?: number | null | undefined;
    readonly rightLimitLatex?: string | undefined;
    readonly derivative: number | null;
    readonly kind: 'boundary' | 'extremum' | 'stationary' | 'discontinuity';
    readonly doubleBar?: boolean | undefined;
}
export interface ComputeVariationTableOptions {
    readonly range?: readonly [number, number] | undefined;
    readonly variable?: string | undefined;
    readonly samples?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface VariationTableResult {
    readonly range: readonly [number, number];
    readonly points: readonly VariationPoint[];
    readonly intervals: readonly VariationInterval[];
    readonly derivativeExpr?: string | null | undefined;
    readonly domain?: IntervalSetEntity | undefined;
    readonly excludedPoints?: readonly number[] | undefined;
}
export declare function computeVariationTable(target: EvaluableTarget, options?: ComputeVariationTableOptions): VariationTableResult;
export type OdeRhs = string | ((x: number, y: number) => number);
export interface SlopeFieldOptions {
    readonly xSteps?: number | undefined;
    readonly ySteps?: number | undefined;
    readonly xRange?: readonly [number, number] | undefined;
    readonly yRange?: readonly [number, number] | undefined;
}
export interface SlopeFieldPoint {
    readonly x: number;
    readonly y: number;
    readonly slope: number;
    readonly angle: number;
}
export interface SolveOdeRk4Options {
    readonly x0: number;
    readonly y0: number;
    readonly xEnd: number;
    readonly steps?: number | undefined;
    readonly slopeField?: boolean | SlopeFieldOptions | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface OdeResult {
    readonly method: 'rk4' | 'euler';
    readonly points: readonly Point2D[];
    readonly finalPoint: Point2D;
    readonly steps: number;
    readonly slopeField?: readonly SlopeFieldPoint[] | undefined;
}
export declare function solveOdeRk4(rhs: OdeRhs, options: SolveOdeRk4Options): OdeResult;
export interface SolveOdeOptions extends SolveOdeRk4Options {
    readonly method?: 'rk4' | 'euler' | undefined;
}
export declare function solveOde(rhs: OdeRhs, options: SolveOdeOptions): OdeResult;
export { computeAntiderivative, deriveAntiderivative, computeCrossSectionVolume, solveIntegralEquation, } from './integral-analysis.js';
export { computePolarAnalysis, computeImplicitAnalysis, } from './geometry-analysis.js';
