import { type ExtendedRegressionResult, type HypothesisTestOutput } from '../internal/math/olympiad.js';
import type { AbortSignalLike } from '../types/index.js';
import { type BivariateDataset, type CategoricalDataset, type ContingencyDataset, type Dataset, type FreqDataset, type GroupedBin, type GroupedDataset, type RawDataset, type RVDataset, type SeriesDataset } from '../core/datasets.js';
export interface ComputeOptions {
    readonly signal?: AbortSignalLike | undefined;
}
export interface VarianceOptions extends ComputeOptions {
    readonly population?: boolean | undefined;
}
export interface MADOptions extends ComputeOptions {
    readonly scale?: number | undefined;
}
export interface OutlierOptions extends ComputeOptions {
    readonly method?: 'iqr' | 'zscore' | undefined;
    readonly k?: number | undefined;
}
export interface CorrelationOptions extends ComputeOptions {
    readonly method?: 'pearson' | 'spearman' | undefined;
}
export declare function statN(ds: Dataset, options?: ComputeOptions): number;
export declare function statMean(ds: Dataset, options?: ComputeOptions): number;
export declare function statQuantile(ds: Dataset, p: number, options?: ComputeOptions): number;
export declare function statMedian(ds: Dataset, options?: ComputeOptions): number;
export declare function statMode(ds: Dataset, options?: ComputeOptions): readonly number[];
export declare function statRange(ds: Dataset, options?: ComputeOptions): number;
export declare function statVariance(ds: Dataset, options?: VarianceOptions): number;
export declare function statStdDev(ds: Dataset, options?: VarianceOptions): number;
export declare function statSEM(ds: Dataset, options?: VarianceOptions): number;
export declare function statCV(ds: Dataset, options?: VarianceOptions): number;
export declare function statMAD(ds: Dataset, options?: MADOptions): number;
export declare function statIQR(ds: Dataset, options?: ComputeOptions): number;
export declare function statSkewness(ds: Dataset, options?: VarianceOptions): number;
export declare function statKurtosis(ds: Dataset, options?: VarianceOptions): number;
export interface StatSummaryResult {
    readonly kind: 'summary';
    readonly n: number;
    readonly min: number;
    readonly q1: number;
    readonly median: number;
    readonly q3: number;
    readonly max: number;
    readonly mean: number;
    readonly variance: number;
    readonly stdDev: number;
    readonly sem: number;
    readonly iqr: number;
    readonly range: number;
    readonly skewness: number | null;
    readonly kurtosis: number | null;
}
export declare function statSummary(ds: Dataset, options?: VarianceOptions): StatSummaryResult;
export interface BinMatch {
    readonly kind: 'bin-match';
    readonly index: number;
    readonly bin: GroupedBin;
    readonly relativeFreq: number;
}
export declare function statBinAt(ds: GroupedDataset, value: number, options?: ComputeOptions): BinMatch | null;
export declare function evalMathExpr(expr: string, scope?: Readonly<Record<string, number>>): number;
export interface SymbolicStepsResult {
    readonly kind: 'symbolic-steps';
    readonly operation: string;
    readonly steps: readonly string[];
    readonly result: number | string;
}
export declare function formatSymbolicSteps(operation: string, inputs: Readonly<Record<string, unknown>>, result: number | string): SymbolicStepsResult;
export interface OutliersResult {
    readonly kind: 'outliers';
    readonly method: 'iqr' | 'zscore';
    readonly lowerFence: number;
    readonly upperFence: number;
    readonly outliers: readonly number[];
    readonly indices: readonly number[];
    readonly inliers: readonly number[];
}
export declare function statOutliers(ds: Dataset, options?: OutlierOptions): OutliersResult;
export declare function statCovariance(dsOrX: BivariateDataset | SeriesDataset | RawDataset | readonly number[], yOrOpts?: RawDataset | readonly number[] | VarianceOptions, options?: VarianceOptions): number;
export declare function statCorrelation(dsOrX: BivariateDataset | SeriesDataset | RawDataset | readonly number[], yOrOpts?: RawDataset | readonly number[] | CorrelationOptions, options?: CorrelationOptions): number;
export interface RegressionResult {
    readonly kind: 'regression';
    readonly slope: number;
    readonly intercept: number;
    readonly r: number;
    readonly rSquared: number;
    readonly seEstimate: number;
    readonly n: number;
    readonly residuals: readonly number[];
    predict(x: number): number;
}
export interface RegressionOptions extends ComputeOptions {
    readonly type?: 'linear' | 'polynomial' | 'multiple' | 'logistic' | undefined;
    readonly degree?: number | undefined;
}
export declare function statRegression(ds: BivariateDataset | SeriesDataset, options?: ComputeOptions): RegressionResult;
export declare function statRegression(xs: readonly (readonly number[])[] | readonly number[] | BivariateDataset | SeriesDataset, ysOrOpts?: readonly number[] | RegressionOptions, options?: RegressionOptions): RegressionResult | ExtendedRegressionResult;
export interface ChiSquareResult {
    readonly kind: 'chi-square';
    readonly chiSquare: number;
    readonly df: number;
    readonly cramersV: number;
    readonly pValue: number;
    readonly expected: readonly (readonly number[])[];
    readonly n: number;
}
export declare function statChiSquare(ds: ContingencyDataset, options?: ComputeOptions): ChiSquareResult;
export type ProbCondition = {
    readonly eq: number;
} | {
    readonly lt: number;
} | {
    readonly lte: number;
} | {
    readonly gt: number;
} | {
    readonly gte: number;
} | {
    readonly between: readonly [number, number];
} | ((x: number) => boolean);
export declare function statProb(rv: RVDataset, condition: ProbCondition, options?: ComputeOptions): number;
export declare function statExpected(rv: RVDataset, fn?: (x: number) => number, options?: ComputeOptions): number;
export interface GrowthResult {
    readonly kind: 'growth';
    readonly absoluteChanges: readonly number[];
    readonly relativeRates: readonly (number | null)[];
    readonly meanRate: number | null;
    readonly cagr: number | null;
}
export declare function statGrowth(ds: SeriesDataset | RawDataset, options?: ComputeOptions): GrowthResult;
export type ClassicalEventInput = readonly (string | number)[] | ((outcome: string | number) => boolean) | {
    readonly union: readonly [ClassicalEventInput, ClassicalEventInput];
} | {
    readonly intersection: readonly [ClassicalEventInput, ClassicalEventInput];
} | {
    readonly complement: ClassicalEventInput;
} | {
    readonly difference: readonly [ClassicalEventInput, ClassicalEventInput];
};
export interface ClassicalProbResult {
    readonly kind: 'classical-prob';
    readonly omegaSize: number;
    readonly eventSize: number;
    readonly probability: number;
    readonly exact: string;
    readonly outcomes: readonly (string | number)[];
}
/**
 * Compute classical probability P(A) = |A| / |Omega| on an equiprobable sample space,
 * supporting outcome lists, predicates, and set operations (union, intersection, complement, difference).
 */
export declare function statClassicalProb(sampleSpace: readonly (string | number)[] | RVDataset | number, event: ClassicalEventInput, options?: ComputeOptions): ClassicalProbResult;
export interface EmpiricalSimulationInput {
    readonly simulate: {
        readonly outcomes: readonly (string | number)[];
        readonly weights?: readonly number[] | undefined;
        readonly trials: number;
        readonly seed?: number | undefined;
    };
}
export interface EmpiricalProbResult {
    readonly kind: 'empirical-prob';
    readonly trials: number;
    readonly successes: number;
    readonly probability: number;
    readonly frequencies: Readonly<Record<string, number>>;
    readonly relativeFrequencies: Readonly<Record<string, number>>;
}
/**
 * Compute empirical probability P_n(A) = k / n from observed trial outcomes/datasets
 * or from a deterministic PRNG repeated-trial simulation.
 */
export declare function statEmpiricalProb(source: FreqDataset | CategoricalDataset | RawDataset | readonly (string | number | boolean)[] | EmpiricalSimulationInput, target: string | number | boolean | ((outcome: string | number | boolean) => boolean), options?: ComputeOptions): EmpiricalProbResult;
export type CombinatoricsOp = 'factorial' | 'perm' | 'comb' | 'rule-sum' | 'rule-product';
export interface CombinatoricsResult {
    readonly kind: 'combinatorics';
    readonly op: CombinatoricsOp;
    readonly value: number;
    readonly exact: string;
}
/**
 * Compute combinatorial counts: factorial (P_n), k-permutation (A_n^k),
 * combination (C_n^k), sum rule, and product rule.
 */
export declare function statCombinatorics(op: CombinatoricsOp, nOrCounts: number | readonly number[], k?: number): CombinatoricsResult;
export type ConditionalProbInput = {
    readonly pA: number;
    readonly pB: number;
    readonly pAAndB?: number | undefined;
    readonly pAGivenB?: number | undefined;
    readonly pBGivenA?: number | undefined;
} | {
    readonly contingency: ContingencyDataset;
    readonly row: string | number;
    readonly col: string | number;
} | {
    readonly priors: readonly number[];
    readonly likelihoods: readonly number[];
    readonly labels?: readonly string[] | undefined;
};
export interface ConditionalProbResult {
    readonly kind: 'conditional-prob';
    readonly mode: 'events' | 'contingency' | 'bayes';
    readonly pA: number | null;
    readonly pB: number | null;
    readonly pAAndB: number | null;
    readonly pAUnionB: number | null;
    readonly pAGivenB: number | null;
    readonly pBGivenA: number | null;
    readonly isMutuallyExclusive: boolean | null;
    readonly isIndependent: boolean | null;
    readonly totalProbability: number | null;
    readonly posteriors: readonly {
        readonly label: string;
        readonly prior: number;
        readonly likelihood: number;
        readonly posterior: number;
    }[];
}
/**
 * Compute event algebra (union, intersection, mutual exclusivity, independence),
 * conditional probability P(A|B), Law of Total Probability, and Bayes' Theorem.
 */
export declare function statConditionalProb(input: ConditionalProbInput, options?: ComputeOptions): ConditionalProbResult;
export interface ProbTreeNode {
    readonly label: string;
    readonly p: number;
    readonly children?: readonly ProbTreeNode[] | undefined;
}
export interface ProbTreePath {
    readonly path: readonly string[];
    readonly leaf: string;
    readonly probability: number;
}
export interface ProbabilityTreeResult {
    readonly kind: 'probability-tree';
    readonly leaves: readonly ProbTreePath[];
    readonly totalProbability: number;
    readonly marginalProbabilities: Readonly<Record<string, number>>;
}
/**
 * Evaluate a multi-stage Probability Tree Diagram, returning all root-to-leaf
 * path probabilities (product rule) and marginal probabilities (sum rule).
 */
export declare function statProbabilityTree(branches: readonly ProbTreeNode[], options?: ComputeOptions): ProbabilityTreeResult;
export type ContinuousDistKind = 'normal' | 'uniform' | 'exponential' | 'student-t' | 'chi-square' | 'f' | 'gamma' | 'beta';
export interface ContinuousDistQuery {
    readonly pdf?: number | undefined;
    readonly cdf?: number | undefined;
    readonly quantile?: number | undefined;
    readonly between?: readonly [number, number] | undefined;
}
export interface ContinuousDistResult {
    readonly kind: 'continuous-dist';
    readonly dist: ContinuousDistKind;
    readonly params: Readonly<Record<string, number>>;
    readonly mean: number;
    readonly variance: number;
    readonly stdDev: number;
    readonly pdf: number | null;
    readonly cdf: number | null;
    readonly quantile: number | null;
    readonly betweenProb: number | null;
}
/**
 * Evaluate continuous probability distributions: Normal N(mu, sigma^2),
 * Continuous Uniform U(a, b), and Exponential Exp(lambda) — PDF, CDF, quantile, and moments.
 */
export declare function statContinuousDist(dist: ContinuousDistKind, params?: Readonly<Record<string, number>>, query?: ContinuousDistQuery, options?: ComputeOptions): ContinuousDistResult;
export interface MarkovChainOptions extends ComputeOptions {
    readonly initial?: readonly number[] | undefined;
    readonly steps?: number | undefined;
}
export interface MarkovChainResult {
    readonly kind: 'markov-chain';
    readonly stateCount: number;
    readonly steps: number;
    readonly transitionMatrixPower: readonly (readonly number[])[];
    readonly distributionAfterSteps: readonly number[] | null;
    readonly stationaryDistribution: readonly number[] | null;
    readonly isIrreducible: boolean;
}
/**
 * Analyze a finite discrete-time Markov Chain: k-step transition matrix P^k,
 * state distribution after k steps, stationary distribution pi*P = pi, and irreducibility.
 */
export declare function statMarkovChain(transitionMatrix: readonly (readonly number[])[], options?: MarkovChainOptions): MarkovChainResult;
export interface MonteCarloInput {
    readonly fn: (rng: () => number) => number;
    readonly trials: number;
    readonly seed?: number | undefined;
    readonly trueMean?: number | undefined;
}
export interface MonteCarloResult {
    readonly kind: 'monte-carlo';
    readonly trials: number;
    readonly estimateMean: number;
    readonly sampleVariance: number;
    readonly sampleStdDev: number;
    readonly standardError: number;
    readonly absError: number | null;
    readonly checkpoints: readonly {
        readonly n: number;
        readonly mean: number;
    }[];
}
/**
 * Deterministic Monte Carlo simulation demonstrating the Law of Large Numbers (LLN).
 */
export declare function statMonteCarlo(input: MonteCarloInput, options?: ComputeOptions): MonteCarloResult;
export type ProbBoundInput = {
    readonly inequality: 'markov';
    readonly mean: number;
    readonly threshold: number;
} | {
    readonly inequality: 'chebyshev';
    readonly mean?: number | undefined;
    readonly stdDev?: number | undefined;
    readonly variance?: number | undefined;
    readonly epsilon?: number | undefined;
    readonly k?: number | undefined;
};
export interface ProbBoundResult {
    readonly kind: 'prob-bound';
    readonly inequality: 'markov' | 'chebyshev';
    readonly upperTailBound: number;
    readonly lowerInsideBound: number | null;
}
/**
 * Compute probability bounds from Markov's inequality P(X >= a) <= E[X]/a
 * and Chebyshev's inequality P(|X - mu| >= eps) <= sigma^2 / eps^2 = 1 / k^2.
 */
export declare function statProbBound(input: ProbBoundInput, options?: ComputeOptions): ProbBoundResult;
export type HypothesisTestKind = 'z-test' | 't-test-1' | 't-test-2' | 't-test-paired' | 'anova' | 'ci-mean' | 'ci-prop' | 'mann-whitney' | 'wilcoxon' | 'kruskal-wallis' | 'ks-test';
export interface HypothesisTestOptions extends ComputeOptions {
    readonly alpha?: number | undefined;
}
/**
 * Run parametric (Z, 1/2/paired t-test, ANOVA), confidence interval (mean/proportion),
 * or non-parametric (Mann-Whitney U, Wilcoxon, Kruskal-Wallis, Kolmogorov-Smirnov) tests.
 */
export declare function statHypothesisTest(testKind: HypothesisTestKind, input: Readonly<Record<string, unknown>>, options?: HypothesisTestOptions): HypothesisTestOutput;
export type InferenceMode = 'pgf' | 'mgf' | 'mle' | 'bayes-conjugate' | 'entropy' | 'cross-entropy' | 'kl';
export interface InferenceResult {
    readonly kind: 'inference';
    readonly mode: InferenceMode;
    readonly value: number | null;
    readonly params: Readonly<Record<string, number>>;
}
/**
 * Compute PGF/MGF, Maximum Likelihood Estimation (MLE), Conjugate Bayesian
 * posterior updates, and information-theoretic measures (Shannon Entropy, Cross-Entropy, KL).
 */
export declare function statInference(mode: InferenceMode, input: Readonly<Record<string, unknown>>, options?: ComputeOptions): InferenceResult;
export interface JointRVInput {
    readonly xs: readonly number[];
    readonly ys: readonly number[];
    readonly probs: readonly (readonly number[])[];
}
export interface JointRVResult {
    readonly kind: 'joint-rv';
    readonly marginalX: readonly number[];
    readonly marginalY: readonly number[];
    readonly meanX: number;
    readonly meanY: number;
    readonly varX: number;
    readonly varY: number;
    readonly covariance: number;
    readonly correlation: number;
    readonly conditionalMeanYGivenX: readonly (number | null)[];
    readonly conditionalMeanXGivenY: readonly (number | null)[];
}
/**
 * Analyze a 2D discrete Joint Random Variable (X, Y): marginals, moments,
 * covariance, correlation, and conditional expectations E[Y|X] and E[X|Y].
 */
export declare function statJointRV(input: JointRVInput, options?: ComputeOptions): JointRVResult;
export type StochasticMode = 'poisson-process' | 'random-walk' | 'time-series';
export interface StochasticResult {
    readonly kind: 'stochastic';
    readonly mode: StochasticMode;
    readonly poisson?: {
        readonly lambda: number;
        readonly t: number;
        readonly meanEvents: number;
        readonly probExactK: number | null;
        readonly interArrivalMean: number;
    } | undefined;
    readonly randomWalk?: {
        readonly trajectory: readonly number[];
        readonly finalPosition: number;
        readonly stoppingTime: number | null;
    } | undefined;
    readonly timeSeries?: {
        readonly acf: readonly number[];
        readonly pacf: readonly number[];
        readonly movingAverage: readonly (number | null)[];
    } | undefined;
}
/**
 * Analyze stochastic processes (Poisson Process, Random Walk with Stopping Time)
 * and advanced Time Series (ACF, PACF via Durbin-Levinson, Moving Average).
 */
export declare function statStochastic(mode: StochasticMode, input: Readonly<Record<string, unknown>>, options?: ComputeOptions): StochasticResult;
