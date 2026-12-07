import type { AngleUnit, BaseEntity, ContextStore, CoreEntityKind, Identifier, Point2D, TransformInput } from '../types/index.js';
export type ScalarFn = (x: number, params?: Readonly<Record<string, number>>) => number;
export interface FunctionEntity extends BaseEntity<'function'> {
    readonly expr?: string | undefined;
    readonly variable: string;
    readonly params: Readonly<Record<string, number>>;
    readonly domain?: readonly [number, number] | undefined;
    readonly evaluate: ScalarFn;
}
export interface PiecewiseBranch {
    readonly condition?: ((x: number) => boolean) | undefined;
    readonly range?: readonly [number, number] | undefined;
    readonly expr?: string | undefined;
    readonly evaluate: ScalarFn;
}
export interface PiecewiseEntity extends BaseEntity<'piecewise'> {
    readonly branches: readonly PiecewiseBranch[];
    readonly evaluate: ScalarFn;
}
export interface ParametricEntity extends BaseEntity<'parametric'> {
    readonly xExpr?: string | undefined;
    readonly yExpr?: string | undefined;
    readonly tRange: readonly [number, number];
    readonly params: Readonly<Record<string, number>>;
    readonly evaluate: (t: number, params?: Readonly<Record<string, number>>) => Point2D;
}
export interface PolarEntity extends BaseEntity<'polar'> {
    readonly rExpr?: string | undefined;
    readonly thetaRange: readonly [number, number];
    readonly params: Readonly<Record<string, number>>;
    readonly evaluateRadius: ScalarFn;
    readonly evaluate: (theta: number, params?: Readonly<Record<string, number>>) => Point2D;
}
export interface ImplicitEntity extends BaseEntity<'implicit'> {
    readonly expr?: string | undefined;
    readonly params: Readonly<Record<string, number>>;
    readonly bounds: Readonly<{
        x: readonly [number, number];
        y: readonly [number, number];
    }>;
    readonly evaluate: (x: number, y: number, params?: Readonly<Record<string, number>>) => number;
}
export type ConicType = 'circle' | 'ellipse' | 'hyperbola' | 'parabola' | 'general';
export interface ConicEntity extends BaseEntity<'conic'> {
    readonly conicType: ConicType;
    readonly coeffs: Readonly<{
        A: number;
        B: number;
        C: number;
        D: number;
        E: number;
        F: number;
    }>;
    readonly center?: Point2D | undefined;
    readonly a?: number | undefined;
    readonly b?: number | undefined;
    readonly radius?: number | undefined;
    readonly p?: number | undefined;
    readonly rotation?: number | undefined;
    readonly orientation?: 'vertical' | 'horizontal' | undefined;
    readonly evaluate: (x: number, y: number) => number;
}
export interface PolylineEntity extends BaseEntity<'polyline'> {
    readonly points: readonly Point2D[];
    readonly closed: boolean;
}
export type SplineMode = 'catmull-rom' | 'hermite';
export interface SplineEntity extends BaseEntity<'spline'> {
    readonly points: readonly Point2D[];
    readonly tension: number;
    readonly closed: boolean;
    readonly mode: SplineMode;
    readonly slopes?: readonly number[] | undefined;
    readonly evaluate: (t: number) => Point2D;
}
export interface CreateFunctionOptions {
    readonly id?: Identifier | undefined;
    readonly variable?: string | undefined;
    readonly params?: Readonly<Record<string, number>> | undefined;
    readonly domain?: readonly [number, number] | undefined;
    readonly angleUnit?: AngleUnit | undefined;
    readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export declare function createFunction(exprOrFn: string | ScalarFn, options?: CreateFunctionOptions): FunctionEntity;
export interface PiecewiseBranchInput {
    readonly condition?: ((x: number) => boolean) | undefined;
    readonly range?: readonly [number, number] | undefined;
    readonly expr: string | ScalarFn;
}
export interface CreatePiecewiseOptions {
    readonly id?: Identifier | undefined;
    readonly params?: Readonly<Record<string, number>> | undefined;
    readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export declare function createPiecewise(branches: readonly PiecewiseBranchInput[], options?: CreatePiecewiseOptions): PiecewiseEntity;
export interface CreateParametricOptions {
    readonly id?: Identifier | undefined;
    readonly tRange?: readonly [number, number] | undefined;
    readonly params?: Readonly<Record<string, number>> | undefined;
    readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export declare function createParametric(xExprOrFn: string | ScalarFn, yExprOrFn: string | ScalarFn, options?: CreateParametricOptions): ParametricEntity;
export interface CreatePolarOptions {
    readonly id?: Identifier | undefined;
    readonly thetaRange?: readonly [number, number] | undefined;
    readonly params?: Readonly<Record<string, number>> | undefined;
    readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export declare function createPolar(rExprOrFn: string | ScalarFn, options?: CreatePolarOptions): PolarEntity;
export interface CreateImplicitOptions {
    readonly id?: Identifier | undefined;
    readonly params?: Readonly<Record<string, number>> | undefined;
    readonly bounds?: Readonly<{
        x: readonly [number, number];
        y: readonly [number, number];
    }> | undefined;
    readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export declare function createImplicit(exprOrFn: string | ((x: number, y: number, params?: Readonly<Record<string, number>>) => number), options?: CreateImplicitOptions): ImplicitEntity;
export interface CreateConicSpec {
    readonly type?: ConicType | undefined;
    readonly center?: Point2D | undefined;
    readonly radius?: number | undefined;
    readonly a?: number | undefined;
    readonly b?: number | undefined;
    readonly p?: number | undefined;
    readonly rotation?: number | undefined;
    readonly orientation?: 'vertical' | 'horizontal' | undefined;
    readonly coeffs?: Readonly<{
        A?: number;
        B?: number;
        C?: number;
        D?: number;
        E?: number;
        F?: number;
    }> | undefined;
}
export interface CreateConicOptions {
    readonly id?: Identifier | undefined;
    readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export declare function createConic(spec: CreateConicSpec, options?: CreateConicOptions): ConicEntity;
export interface CreatePolylineOptions {
    readonly id?: Identifier | undefined;
    readonly closed?: boolean | undefined;
    readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export declare function createPolyline(points: readonly Point2D[], options?: CreatePolylineOptions): PolylineEntity;
export interface CreateSplineOptions {
    readonly id?: Identifier | undefined;
    readonly tension?: number | undefined;
    readonly closed?: boolean | undefined;
    readonly mode?: SplineMode | undefined;
    readonly slopes?: readonly number[] | undefined;
    readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export declare function createSpline(points: readonly Point2D[], options?: CreateSplineOptions): SplineEntity;
export interface CreateAccumulationOptions {
    readonly id?: Identifier | undefined;
    readonly lowerBound?: number | undefined;
    readonly steps?: number | undefined;
    readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
/** Create an accumulation function entity A(x) = ∫_a^x f(t) dt. */
export declare function createAccumulation(integrand: string | ScalarFn | FunctionEntity | PiecewiseEntity, options?: CreateAccumulationOptions): FunctionEntity;
export interface CreateCompositeOptions {
    readonly id?: Identifier | undefined;
    readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
/** Create a composite function entity (f ∘ g)(x) = f(g(x)). */
export declare function createComposite(outer: string | ScalarFn | FunctionEntity | PiecewiseEntity, inner: string | ScalarFn | FunctionEntity | PiecewiseEntity, options?: CreateCompositeOptions): FunctionEntity;
export type TransformKind = 'absY' | 'absX' | 'reflectX' | 'reflectY' | 'reflectOrigin' | 'translate' | 'scale' | 'affine';
export interface CreateTransformOptions {
    readonly id?: Identifier | undefined;
    readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
    readonly dx?: number | undefined;
    readonly dy?: number | undefined;
    readonly kx?: number | undefined;
    readonly ky?: number | undefined;
    readonly xScale?: number | undefined;
    readonly xShift?: number | undefined;
    readonly yScale?: number | undefined;
    readonly yShift?: number | undefined;
    readonly wrapAbs?: 'none' | 'absY' | 'absX' | undefined;
}
/**
 * Create a transformed function entity supporting absolute value, reflections,
 * translations f(x - dx) + dy, scaling ky*f(kx*x), affine transformations, and multi-step pipelines.
 */
export declare function createTransform(target: string | ScalarFn | FunctionEntity | PiecewiseEntity, transform: TransformInput, options?: CreateTransformOptions): FunctionEntity;
export interface DerivePiecewiseBranchOptions {
    readonly id?: Identifier | undefined;
    readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
/** Extract a single branch from a PiecewiseEntity as a standalone FunctionEntity. */
export declare function derivePiecewiseBranch(piecewise: PiecewiseEntity, branchIndex: number, options?: DerivePiecewiseBranchOptions): FunctionEntity;
export interface DerivedParamsResult {
    readonly names: readonly string[];
    readonly values: Readonly<Record<string, number>>;
    readonly unbound: readonly string[];
}
/** Derive parameter names and bound/unbound status from an expression or entity. */
export declare function deriveParams(target: string | FunctionEntity | ParametricEntity | PolarEntity | ImplicitEntity, provided?: Readonly<Record<string, number>>, excludeVars?: readonly string[]): DerivedParamsResult;
export interface FormatNumberOptions {
    readonly decimals?: number | undefined;
    readonly trimTrailingZeros?: boolean | undefined;
    readonly locale?: 'vi' | 'en' | undefined;
}
/** Format a number cleanly, normalizing -0 to 0 and handling non-finite values. */
export declare function formatNumber(value: number, options?: FormatNumberOptions): string;
