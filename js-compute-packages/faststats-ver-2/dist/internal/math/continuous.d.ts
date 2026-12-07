/** Error function erf(x) via Abramowitz & Stegun 7.1.26 (~1.5e-7 accuracy). */
export declare function erfApprox(x: number): number;
export declare function normalPdf(x: number, mu?: number, sigma?: number): number;
export declare function normalCdf(x: number, mu?: number, sigma?: number): number;
/** Acklam's inverse standard normal CDF (~1.15e-9 accuracy). */
export declare function normalQuantile(p: number, mu?: number, sigma?: number): number;
export declare function multiplyMatrices(a: readonly (readonly number[])[], b: readonly (readonly number[])[]): number[][];
export declare function powerMatrix(mat: readonly (readonly number[])[], exp: number): number[][];
export declare function vecMulMat(vec: readonly number[], mat: readonly (readonly number[])[]): number[];
/** Solve pi * P = pi with sum(pi) = 1 using Gaussian elimination. */
export declare function solveStationaryDistribution(P: readonly (readonly number[])[]): number[] | null;
export declare function createDeterministicRng(seed?: number): () => number;
/** Lanczos approximation of ln(Gamma(z)) for z > 0. */
export declare function logGamma(z: number): number;
/** Regularized lower incomplete gamma P(a, x) = 1 - Q(a, x). */
export declare function gammaP(a: number, x: number): number;
/** Regularized upper incomplete gamma Q(a, x) via continued fraction. */
export declare function gammaQ(a: number, x: number): number;
/** Regularized incomplete beta I_x(a, b). */
export declare function betaInc(x: number, a: number, b: number): number;
export declare function studentTCdf(t: number, df: number): number;
export declare function studentTPdf(t: number, df: number): number;
export declare function chiSquareCdf(x: number, df: number): number;
export declare function chiSquarePdf(x: number, df: number): number;
export declare function fDistCdf(x: number, d1: number, d2: number): number;
export declare function fDistPdf(x: number, d1: number, d2: number): number;
export declare function bisectQuantile(cdfFn: (x: number) => number, p: number, loInit: number, hiInit: number): number;
/** Solve A * x = b via Gaussian elimination with partial pivoting. */
export declare function solveLinearSystem(A: readonly (readonly number[])[], b: readonly number[]): number[];
