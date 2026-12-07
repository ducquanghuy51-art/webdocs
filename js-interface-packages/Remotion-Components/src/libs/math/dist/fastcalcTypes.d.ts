export type ScalarFnInput = ((x: number) => number) | {
    readonly evaluate: (x: number) => number;
    readonly domain?: readonly [number, number] | undefined;
    readonly expr?: string | null | undefined;
    readonly latex?: string | null | undefined;
};
export type ParametricFnInput = ((t: number) => readonly [number, number]) | {
    readonly evaluate: (t: number) => readonly [number, number];
    readonly range?: readonly [number, number] | undefined;
    readonly tDomain?: readonly [number, number] | undefined;
};
export type Point2DInput = readonly [number, number] | {
    readonly x: number;
    readonly y: number;
};
export interface IntervalEndpointInput {
    readonly start: number;
    readonly end: number;
    readonly startOpen?: boolean | undefined;
    readonly endOpen?: boolean | undefined;
    readonly leftClosed?: boolean | undefined;
    readonly rightClosed?: boolean | undefined;
}
export interface IntervalSetInput {
    readonly intervals: ReadonlyArray<IntervalEndpointInput>;
    readonly notation?: string | undefined;
    readonly latex?: string | undefined;
}
export interface AsymptotesInput {
    readonly vertical?: readonly number[] | undefined;
    readonly horizontal?: readonly number[] | undefined;
    readonly oblique?: ReadonlyArray<{
        readonly slope: number;
        readonly intercept: number;
    }> | undefined;
}
/** Normalize a plain callback or fastcalc Function/Polynomial/Derivative/Fourier entity to `(x) => number`. */
export declare function normalizeScalarFn(input: ScalarFnInput): (x: number) => number;
/** Extract optional `[min, max]` domain from a fastcalc entity if available. */
export declare function getScalarFnDomain(input?: ScalarFnInput): readonly [number, number] | undefined;
/** Normalize a parametric callback or fastcalc ParametricEntity to `(t) => [number, number]`. */
export declare function normalizeParametricFn(input: ParametricFnInput): (t: number) => [number, number];
/** Extract optional `[tMin, tMax]` range from a fastcalc ParametricEntity if available. */
export declare function getParametricRange(input?: ParametricFnInput): readonly [number, number] | undefined;
/** Normalize a tuple `[x, y]` or `{x, y}` point object to `[number, number]`. */
export declare function normalizePoint2D(pt: Point2DInput): [number, number];
/** Extract vertical asymptote x-coordinates from either `number[]` or `AsymptotesResult`. */
export declare function normalizeVerticalAsymptotes(input?: readonly number[] | AsymptotesInput): number[] | undefined;
