import type {ProbabilityNode} from '@lib/math';
import type {
  BoxPlotGroup,
  ConfidenceIntervalItem,
  StatContingencyTableViewProps,
  StatHypothesisTestStageProps,
  StatSummaryMetricItem,
} from '@lib/charts';
import {
  statOutliers,
  statSummary,
  statRegression,
  type BivariateDataset,
  type ChiSquareResult,
  type CombinatoricsResult,
  type ContingencyDataset,
  type ContinuousDistKind,
  type ContinuousDistResult,
  type EmpiricalProbResult,
  type GrowthResult,
  type JointRVResult,
  type MarkovChainResult,
  type MonteCarloResult,
  type OutliersResult,
  type ProbBoundResult,
  type RawDataset,
  type StatSummaryResult,
  type SymbolicStepsResult,
} from 'faststats';
import {buildScene as buildFastStatsIrScene, type BuildSceneInput} from 'faststats/ir';
import type {SceneIR} from '@webdocs/scene-renderer';
import {
  adaptStatsRegressionToScatterProps,
  adaptStatsSummaryToBoxGroup,
} from '@webdocs/domain-visuals/adapters';
import type {
  BoxPlotGroup as DomainBoxPlotGroup,
  ScatterRegressionViewProps as DomainScatterRegressionViewProps,
} from '@webdocs/domain-visuals';

// ============================================================================
// 1. Data Adapters (fromFastStats*)
// ============================================================================

/**
 * Năm số và điểm ngoại lai để vẽ biểu đồ hộp. Đầu râu là giá trị dữ liệu xa nhất còn
 * trong hàng rào Tukey (không phải chính hàng rào) và không lùi vào trong hộp khi
 * tứ phân vị nội suy nằm ngoài mọi giá trị còn lại.
 */
function boxNumbers(dataset: RawDataset) {
  const { q1, median, q3 } = statSummary(dataset);
  const { inliers, outliers } = statOutliers(dataset);
  return {
    min: Math.min(q1, ...inliers),
    q1,
    median,
    q3,
    max: Math.max(q3, ...inliers),
    outliers: [...outliers],
  };
}

/**
 * Convert a `faststats` `RawDataset` into a `@lib/charts` `BoxPlotGroup`
 * using `statSummary` and `statOutliers` (no duplicated math in UI).
 */
export function fromFastStatsBoxGroup(id: string, label: string, ds: RawDataset): BoxPlotGroup {
  return {
    id,
    label,
    stats: { ...boxNumbers(ds), mean: statSummary(ds).mean },
  };
}

/** Convert `faststats` `statSummary` output into `<StatSummaryPanel />` metrics. */
export function fromFastStatsSummary(
  summary:
    | StatSummaryResult
    | {
        mean: number;
        median: number;
        variance: number;
        stdDev: number;
        iqr?: number;
        n?: number;
        skewness?: number | null;
        kurtosis?: number | null;
      },
): StatSummaryMetricItem[] {
  const items: StatSummaryMetricItem[] = [
    {label: 'Trung bình', symbolLatex: '\\bar{x}', value: summary.mean.toFixed(2), tone: 'accent'},
    {label: 'Trung vị', symbolLatex: 'M_e', value: summary.median.toFixed(2), tone: 'success'},
    {label: 'Độ lệch chuẩn', symbolLatex: 's', value: summary.stdDev.toFixed(2), tone: 'warning'},
    {label: 'Phương sai', symbolLatex: 's^2', value: summary.variance.toFixed(2)},
  ];
  if (summary.iqr !== undefined) {
    items.push({label: 'IQR', symbolLatex: '\\text{IQR}', value: summary.iqr.toFixed(2)});
  }
  if (summary.n !== undefined) {
    items.push({label: 'Cỡ mẫu', symbolLatex: 'n', value: String(summary.n)});
  }
  if (summary.skewness !== undefined && summary.skewness !== null) {
    items.push({label: 'Độ lệch', symbolLatex: '\\gamma_1', value: summary.skewness.toFixed(2)});
  }
  if (summary.kurtosis !== undefined && summary.kurtosis !== null) {
    items.push({label: 'Độ nhọn', symbolLatex: '\\gamma_2', value: summary.kurtosis.toFixed(2)});
  }
  return items;
}

/** Convert grouped histogram bins into `<StatHistogram />` bin entries. */
export function fromFastStatsHistogram(
  bins: ReadonlyArray<{from: number; to: number; count: number}>,
) {
  return bins.map((b) => ({
    label: `[${b.from}; ${b.to})`,
    from: b.from,
    to: b.to,
    count: b.count,
  }));
}

/** Normalize a recursive tree into `<StatProbabilityTree />` `ProbabilityNode`. */
export function fromFastStatsProbabilityTree(
  node: ProbabilityNode,
): ProbabilityNode {
  return node;
}

/** Convert contingency counts & optional expected counts into `<StatContingencyTableView />` props. */
export function fromFastStatsContingency(
  rowLabelsOrDataset: string[] | ContingencyDataset,
  colLabelsOrChiSquare?: string[] | ChiSquareResult,
  observed?: number[][],
  expected?: number[][],
): StatContingencyTableViewProps {
  if (!Array.isArray(rowLabelsOrDataset)) {
    const ds = rowLabelsOrDataset;
    const chi = colLabelsOrChiSquare as ChiSquareResult | undefined;
    return {
      rowLabels: [...ds.rowLabels],
      colLabels: [...ds.colLabels],
      observed: ds.matrix.map((r) => [...r]),
      expected: chi ? chi.expected.map((r) => [...r]) : undefined,
    };
  }
  return {
    rowLabels: rowLabelsOrDataset,
    colLabels: (colLabelsOrChiSquare as string[]) ?? [],
    observed: observed ?? [],
    expected,
  };
}

/** Convert hypothesis test result into `<StatHypothesisTestStage />` props. */
export function fromFastStatsHypothesis(res: {
  observedStat: number;
  criticalValue?: number;
  pValue?: number;
  alpha?: number;
  tailMode?: 'two-tailed' | 'right-tailed' | 'left-tailed';
}): StatHypothesisTestStageProps {
  return {
    observedStat: res.observedStat,
    criticalValue: res.criticalValue,
    pValue: res.pValue,
    alpha: res.alpha,
    tailMode: res.tailMode,
  };
}

/** Convert confidence interval results into `<StatConfidenceIntervalPlot />` items. */
export function fromFastStatsInference(
  items: ReadonlyArray<{
    label: string;
    estimate: number;
    lower: number;
    upper: number;
  }>,
): ConfidenceIntervalItem[] {
  return items.map((i) => ({...i}));
}

/** Convert `faststats` `formatSymbolicSteps` result into `<StatSymbolicStepsCard />` props. */
export function fromFastStatsSymbolicSteps(res: SymbolicStepsResult): {
  operation: string;
  steps: string[];
  result: string;
} {
  return {
    operation: res.operation,
    steps: [...res.steps],
    result: String(res.result),
  };
}

/** Convert `faststats` `RawDataset` + `statOutliers` into `<StatOutlierFencePlot />` props. */
export function fromFastStatsOutliers(
  ds: RawDataset,
  outliersRes?: OutliersResult,
): {
  values: number[];
  q1: number;
  median: number;
  q3: number;
  lowerFence: number;
  upperFence: number;
  outliers: number[];
  inliers: number[];
} {
  const s = statSummary(ds);
  const out = outliersRes ?? statOutliers(ds);
  return {
    values: [...ds.values],
    q1: s.q1,
    median: s.median,
    q3: s.q3,
    lowerFence: out.lowerFence,
    upperFence: out.upperFence,
    outliers: [...out.outliers],
    inliers: [...out.inliers],
  };
}

/** Convert `faststats` `statJointRV` result into `<StatJointRVMatrixView />` props. */
export function fromFastStatsJointRV(
  res: JointRVResult,
  options?: {
    xLabels?: string[];
    yLabels?: string[];
    jointMatrix?: number[][];
  },
): {
  xLabels: string[];
  yLabels: string[];
  marginalX: number[];
  marginalY: number[];
  jointMatrix: number[][];
  meanX: number;
  meanY: number;
  covariance: number;
  correlation: number;
} {
  const xLabels =
    options?.xLabels ?? res.marginalX.map((_, i) => `x_${i + 1}`);
  const yLabels =
    options?.yLabels ?? res.marginalY.map((_, j) => `y_${j + 1}`);
  const jointMatrix =
    options?.jointMatrix ??
    res.marginalX.map((px) => res.marginalY.map((py) => Number((px * py).toFixed(4))));
  return {
    xLabels,
    yLabels,
    marginalX: [...res.marginalX],
    marginalY: [...res.marginalY],
    jointMatrix,
    meanX: res.meanX,
    meanY: res.meanY,
    covariance: res.covariance,
    correlation: res.correlation,
  };
}

/** Convert `faststats` `statContinuousDist` result into `<StatContinuousDistExplorer />` props. */
export function fromFastStatsContinuousDist(
  res: ContinuousDistResult,
  shadeRange?: [number, number],
): {
  dist: ContinuousDistKind;
  params: Record<string, number>;
  mean: number;
  stdDev: number;
  variance: number;
  pdf: number | null;
  cdf: number | null;
  quantile: number | null;
  betweenProb: number | null;
  shadeRange?: [number, number];
} {
  return {
    dist: res.dist,
    params: {...res.params},
    mean: res.mean,
    stdDev: res.stdDev,
    variance: res.variance,
    pdf: res.pdf,
    cdf: res.cdf,
    quantile: res.quantile,
    betweenProb: res.betweenProb,
    shadeRange,
  };
}

/** Convert `faststats` `statEmpiricalProb` (+ optional `statProbBound`) into `<StatEmpiricalConvergencePlot />` props. */
export function fromFastStatsEmpiricalProb(
  emp: EmpiricalProbResult,
  options?: {
    theoreticalProb?: number;
    bound?: ProbBoundResult;
  },
): {
  trials: number;
  successes: number;
  probability: number;
  theoreticalProb?: number;
  upperTailBound?: number;
  lowerInsideBound?: number | null;
} {
  return {
    trials: emp.trials,
    successes: emp.successes,
    probability: emp.probability,
    theoreticalProb: options?.theoreticalProb,
    upperTailBound: options?.bound?.upperTailBound,
    lowerInsideBound: options?.bound?.lowerInsideBound,
  };
}

/** Convert `faststats` `statCombinatorics` result into summary badge/props. */
export function fromFastStatsCombinatorics(res: CombinatoricsResult): {
  op: CombinatoricsResult['op'];
  value: number;
  exact: string;
} {
  return {
    op: res.op,
    value: res.value,
    exact: res.exact,
  };
}

/** Convert `faststats` `statMarkovChain` result into `<StatMarkovChainView />` distribution props. */
export function fromFastStatsMarkov(
  res: MarkovChainResult,
  stateLabels?: string[],
): {
  stateLabels: string[];
  steps: number;
  distributionAfterSteps: number[];
  stationaryDistribution: number[] | null;
  isIrreducible: boolean;
} {
  return {
    stateLabels:
      stateLabels ??
      Array.from({length: res.stateCount}, (_, i) => `S_${i + 1}`),
    steps: res.steps,
    distributionAfterSteps: res.distributionAfterSteps
      ? [...res.distributionAfterSteps]
      : [],
    stationaryDistribution: res.stationaryDistribution
      ? [...res.stationaryDistribution]
      : null,
    isIrreducible: res.isIrreducible,
  };
}

/** Convert `faststats` `statMonteCarlo` result into `<StatMonteCarloPlot />` props. */
export function fromFastStatsMonteCarlo(
  res: MonteCarloResult,
  targetValue?: number,
): {
  trials: number;
  estimateMean: number;
  standardError: number;
  targetValue?: number;
  checkpoints: Array<{n: number; mean: number}>;
} {
  return {
    trials: res.trials,
    estimateMean: res.estimateMean,
    standardError: res.standardError,
    targetValue,
    checkpoints: res.checkpoints.map((c) => ({n: c.n, mean: c.mean})),
  };
}

/** Convert `faststats` `statGrowth` result into `<StatGrowthRatePlot />` series props. */
export function fromFastStatsGrowth(
  res: GrowthResult,
  labels?: string[],
): {
  labels: string[];
  absoluteChanges: number[];
  relativeRates: Array<number | null>;
  meanRate: number | null;
  cagr: number | null;
} {
  return {
    labels:
      labels ??
      res.absoluteChanges.map((_, i) => `Kỳ ${i + 1}`),
    absoluteChanges: [...res.absoluteChanges],
    relativeRates: [...res.relativeRates],
    meanRate: res.meanRate,
    cagr: res.cagr,
  };
}

// ============================================================================
// 2. Domain Visual Adapters (fromFastStats*ToDomain)
// ============================================================================

/** Convert faststats RawDataset into @webdocs/domain-visuals BoxPlotGroup. */
export function fromFastStatsBoxToDomain(
  label: string,
  dataset: RawDataset,
): DomainBoxPlotGroup {
  return adaptStatsSummaryToBoxGroup(label, boxNumbers(dataset));
}

/** Convert faststats BivariateDataset into @webdocs/domain-visuals ScatterRegressionViewProps. */
export function fromFastStatsRegressionToDomain(
  dataset: BivariateDataset,
): DomainScatterRegressionViewProps {
  const reg = statRegression(dataset);
  return adaptStatsRegressionToScatterProps(dataset.points, {
    slope: reg.slope,
    intercept: reg.intercept,
    rSquared: reg.rSquared,
  });
}

// ============================================================================
// 3. SceneIR Builders (buildFastStatsScene)
// ============================================================================

/** Build `SceneIR` via `faststats/ir` `buildScene` for `<FastSceneView />`. */
export function buildFastStatsScene(
  input: BuildSceneInput = [],
  options?: {theme?: string; title?: string},
): SceneIR {
  return buildFastStatsIrScene(input, {
    theme: (options?.theme ?? 'cinema-dark') as never,
    title: options?.title ?? 'FastStats Scene',
  });
}
