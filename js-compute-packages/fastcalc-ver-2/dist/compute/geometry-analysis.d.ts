import type { ConicEntity, ImplicitEntity, PolarEntity } from '../core/factories.js';
import type { AbortSignalLike, Bounds, ComputeConicOptions, ComputeImplicitAnalysisOptions, ComputePolarAnalysisOptions, ConicLineEquation, ImplicitAnalysisResult, Point2D, PolarAnalysisResult } from '../types/index.js';
export declare function buildConicLineEquation(aRaw: number, bRaw: number, cRaw: number): ConicLineEquation;
export interface FullConicAnalysisResult {
    readonly conicType: string;
    readonly discriminant: number;
    readonly center: Point2D;
    readonly eccentricity: number | null;
    readonly foci: readonly Point2D[];
    readonly vertices: readonly Point2D[];
    readonly rotationAngleRad: number;
    readonly rotationAngleDeg: number;
    readonly semiMajor: number | null;
    readonly semiMinor: number | null;
    readonly focalHalfDistance: number | null;
    readonly parameter: number | null;
    readonly latusRectum: number | null;
    readonly isDegenerate: boolean;
    readonly canonicalEquation: string;
    readonly canonicalLatex: string;
    readonly directrices: readonly ConicLineEquation[];
    readonly asymptotes: readonly ConicLineEquation[];
    readonly tangents: readonly ConicLineEquation[];
}
export declare function analyzeConicFull(conic: ConicEntity, options?: ComputeConicOptions): FullConicAnalysisResult;
export declare function sampleConicCurvePath(conic: ConicEntity, options?: {
    readonly bounds?: Bounds | undefined;
    readonly samples?: number | undefined;
}): readonly Point2D[];
export declare function extractMarchingSquares(fn: (x: number, y: number) => number, bounds: Bounds, resolution: number, level?: number, signal?: AbortSignalLike, operation?: string): {
    readonly segments: readonly (readonly [Point2D, Point2D])[];
    readonly contours: readonly (readonly Point2D[])[];
    readonly totalArcLength: number;
};
export declare function computeImplicitAnalysis(target: ImplicitEntity | string, options?: ComputeImplicitAnalysisOptions): ImplicitAnalysisResult;
export declare function computePolarAnalysis(polar: PolarEntity, options?: ComputePolarAnalysisOptions): PolarAnalysisResult;
export declare function polarTangentAtLineEquation(polar: PolarEntity, theta: number, operation: string): {
    readonly point: Point2D;
    readonly slope: number;
    readonly intercept: number;
    readonly equation: string;
    readonly evaluate: (x: number) => number;
};
