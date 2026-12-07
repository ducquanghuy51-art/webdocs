type IndexFn = string | ((n: number) => number);
type ScalarTarget = string | ((x: number) => number) | {
    readonly evaluate: (x: number) => number;
};
export type TestVerdict = 'convergent' | 'divergent' | 'inconclusive';
export interface InfiniteSeriesOptions {
    readonly startIndex?: number | undefined;
    readonly partialTerms?: number | undefined;
    readonly variable?: string | undefined;
}
export interface InfiniteSeriesResult {
    readonly kind: 'infinite-series';
    readonly startIndex: number;
    readonly partialTerms: number;
    readonly partialSum: number;
    readonly partialSums: readonly number[];
    readonly acceleratedEstimate: number | null;
    readonly convergence: 'convergent' | 'conditionally-convergent' | 'divergent' | 'inconclusive';
    readonly tests: {
        readonly nthTermPasses: boolean;
        readonly dAlembertRatio: number | null;
        readonly dAlembertVerdict: TestVerdict;
        readonly cauchyRoot: number | null;
        readonly cauchyVerdict: TestVerdict;
        readonly raabeValue: number | null;
        readonly raabeVerdict: TestVerdict;
        readonly leibnizAlternating: boolean;
    };
}
/** Evaluate partial sums S_N and convergence tests (nth-term, d'Alembert, Cauchy, Raabe, Leibniz) for Σ a_n. */
export declare function computeInfiniteSeries(termExprOrFn: IndexFn, options?: InfiniteSeriesOptions): InfiniteSeriesResult;
export interface PowerSeriesOptions {
    readonly center?: number | undefined;
    readonly startIndex?: number | undefined;
    readonly x?: number | undefined;
    readonly termsCount?: number | undefined;
    readonly variable?: string | undefined;
}
export interface PowerSeriesResult {
    readonly kind: 'power-series';
    readonly center: number;
    readonly radius: number;
    readonly intervalNotation: string;
    readonly valueAtX?: number | undefined;
}
/** Compute radius and interval of convergence for power series Σ c_n (x - x_0)^n. */
export declare function computePowerSeries(coeffExprOrFn: IndexFn, options?: PowerSeriesOptions): PowerSeriesResult;
export interface FourierSeriesOptions {
    readonly range?: readonly [number, number] | undefined;
    readonly harmonics?: number | undefined;
    readonly integrationSteps?: number | undefined;
}
export interface FourierSeriesResult {
    readonly kind: 'fourier-series';
    readonly range: readonly [number, number];
    readonly period: number;
    readonly harmonics: number;
    readonly a0: number;
    readonly an: readonly number[];
    readonly bn: readonly number[];
    readonly evaluate: (x: number) => number;
}
/** Compute Fourier series coefficients (a0, a_n, b_n) and partial sum evaluator S_N(x) on [a, b]. */
export declare function computeFourierSeries(target: ScalarTarget, options?: FourierSeriesOptions): FourierSeriesResult;
export interface InfiniteProductOptions {
    readonly startIndex?: number | undefined;
    readonly partialTerms?: number | undefined;
    readonly variable?: string | undefined;
    readonly mode?: 'one-plus-an' | 'direct' | undefined;
}
export interface InfiniteProductResult {
    readonly kind: 'infinite-product';
    readonly startIndex: number;
    readonly partialTerms: number;
    readonly partialProduct: number;
    readonly partialProducts: readonly number[];
    readonly logSeriesSum: number | null;
    readonly converges: boolean;
}
/** Evaluate partial products Π (1 + a_n) and check convergence via Σ ln(1 + a_n). */
export declare function computeInfiniteProduct(termOrFactor: IndexFn, options?: InfiniteProductOptions): InfiniteProductResult;
export {};
