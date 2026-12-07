import type { ComplexAnalysisResult, ComplexInput, ComplexLocusResult, ComputeComplexLocusOptions, ComputeComplexOptions } from '../types/index.js';
export declare function computeComplex(input: ComplexInput, options?: ComputeComplexOptions): ComplexAnalysisResult;
export type ComplexLocusInput = string | Readonly<{
    readonly type: 'circle';
    readonly center: ComplexInput;
    readonly radius: number;
}> | Readonly<{
    readonly type: 'line';
    readonly a: number;
    readonly b: number;
    readonly c: number;
}> | Readonly<{
    readonly type: 'ellipse';
    readonly foci: readonly [ComplexInput, ComplexInput];
    readonly majorSum: number;
}>;
export declare function computeComplexLocus(locusInput: ComplexLocusInput, options?: ComputeComplexLocusOptions): ComplexLocusResult;
