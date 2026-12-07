import { betaInc, chiSquareCdf, fDistCdf, gammaP, logGamma, studentTCdf } from './continuous.js';
export interface ExtendedRegressionResult {
    readonly kind: 'extended-regression';
    readonly type: 'polynomial' | 'multiple' | 'logistic';
    readonly coefficients: readonly number[];
    readonly intercept: number;
    readonly rSquared: number | null;
    readonly residuals: readonly number[];
    readonly accuracy: number | null;
    readonly predict: (x: number | readonly number[]) => number;
}
export declare function fitPolynomialRegression(xs: readonly number[], ys: readonly number[], degree: number): ExtendedRegressionResult;
export declare function fitMultipleRegression(X: readonly (readonly number[])[], ys: readonly number[]): ExtendedRegressionResult;
export declare function fitLogisticRegression(X: readonly (readonly number[])[], ys: readonly number[]): ExtendedRegressionResult;
export interface HypothesisTestOutput {
    readonly kind: 'hypothesis-test';
    readonly test: string;
    readonly statistic: number;
    readonly df: number | readonly [number, number] | null;
    readonly pValue: number;
    readonly alpha: number;
    readonly reject: boolean;
    readonly confidenceInterval: readonly [number, number] | null;
}
export declare function computeHypothesisTest(test: string, input: Record<string, unknown>, alpha: number): HypothesisTestOutput;
export declare function computeAcfPacfMa(values: readonly number[], maxLag: number, maWindow: number): {
    readonly acf: readonly number[];
    readonly pacf: readonly number[];
    readonly movingAverage: readonly (number | null)[];
};
export declare function simulateRandomWalk(steps: number, pUp: number, seed: number, barrier?: number): {
    readonly trajectory: readonly number[];
    readonly finalPosition: number;
    readonly stoppingTime: number | null;
};
export { betaInc, chiSquareCdf, fDistCdf, gammaP, logGamma, studentTCdf };
