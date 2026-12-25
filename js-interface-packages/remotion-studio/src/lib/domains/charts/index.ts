// Native Remotion charts extensions; ưu tiên các wrapper chuẩn `Video*` trong `./Video*.tsx` cho thành phần dùng chung đa studio.
export {DataTable} from './general/DataTable';
export type {DataTableProps, DataTableColumn} from './general/DataTable';
export {BarChart} from './general/BarChart';
export type {BarChartProps, BarChartDatum} from './general/BarChart';
export {LineChart} from './general/LineChart';
export type {LineChartProps, LineChartSeries} from './general/LineChart';
export {PieDonutChart} from './general/PieDonutChart';
export type {PieDonutChartProps, PieSlice} from './general/PieDonutChart';
export {ComparisonMatrix} from './general/ComparisonMatrix';
export type {ComparisonMatrixProps, ComparisonItem} from './general/ComparisonMatrix';
export {StatHistogram} from './faststats/StatHistogram';
export type {StatHistogramProps, HistogramMetric} from './faststats/StatHistogram';
export {StatBoxPlot} from './faststats/StatBoxPlot';
export type {
  StatBoxPlotProps,
  BoxPlotGroup,
  BoxPlotStatsInput,
  BoxPlotReferenceLine,
} from './faststats/StatBoxPlot';
export {StatScatterRegression} from './faststats/StatScatterRegression';
export type {
  StatScatterRegressionProps,
  ScatterPoint,
  ScatterSeries,
  RegressionType,
} from './faststats/StatScatterRegression';
export {TraceTruthTable} from './general/TraceTruthTable';
export type {
  TraceTruthTableProps,
  TraceTableColumn,
  TraceTableRow,
  TraceColumnGroup,
  TraceCellState,
} from './general/TraceTruthTable';
export {HeatmapMatrix} from './general/HeatmapMatrix';
export type {
  HeatmapMatrixProps,
  HeatmapColorScale,
  HeatmapAxisItem,
  HeatmapHighlightCell,
} from './general/HeatmapMatrix';
export {ComboChart} from './general/ComboChart';
export type {
  ComboChartProps,
  ComboBarSeries,
  ComboLineSeries,
  ComboAxisConfig,
} from './general/ComboChart';
export {RadarChart} from './general/RadarChart';
export type {
  RadarChartProps,
  RadarAxis,
  RadarSeries,
} from './general/RadarChart';
export {WaterfallChart} from './general/WaterfallChart';
export type {
  WaterfallChartProps,
  WaterfallItem,
  WaterfallItemKind,
} from './general/WaterfallChart';
export {FunnelChart} from './general/FunnelChart';
export type {
  FunnelChartProps,
  FunnelStage,
} from './general/FunnelChart';
export {KpiStatCard} from './general/KpiStatCard';
export type {KpiStatCardProps} from './general/KpiStatCard';
export {StatSummaryPanel} from './faststats/StatSummaryPanel';
export type {
  StatSummaryPanelProps,
  StatSummaryMetricItem,
} from './faststats/StatSummaryPanel';
export {StatDiscretePMFChart} from './faststats/StatDiscretePMFChart';
export type {
  StatDiscretePMFChartProps,
  DiscretePMFOutcome,
} from './faststats/StatDiscretePMFChart';
export {StatContingencyTableView} from './faststats/StatContingencyTableView';
export type {StatContingencyTableViewProps} from './faststats/StatContingencyTableView';
export {StatHypothesisTestStage} from './faststats/StatHypothesisTestStage';
export type {
  StatHypothesisTestStageProps,
  HypothesisTailMode,
} from './faststats/StatHypothesisTestStage';
export {StatConfidenceIntervalPlot} from './faststats/StatConfidenceIntervalPlot';
export type {
  StatConfidenceIntervalPlotProps,
  ConfidenceIntervalItem,
} from './faststats/StatConfidenceIntervalPlot';
export {StatMarkovChainView} from './faststats/StatMarkovChainView';
export type {StatMarkovChainViewProps} from './faststats/StatMarkovChainView';
export {StatMonteCarloPlot} from './faststats/StatMonteCarloPlot';
export type {
  StatMonteCarloPlotProps,
  MonteCarloSamplePoint,
} from './faststats/StatMonteCarloPlot';
export {StatGrowthRatePlot} from './faststats/StatGrowthRatePlot';
export type {
  StatGrowthRatePlotProps,
  GrowthRatePoint,
} from './faststats/StatGrowthRatePlot';
export {VideoBoxPlot} from './VideoBoxPlot';
export type {VideoBoxPlotProps} from './VideoBoxPlot';
export {VideoHistogram} from './VideoHistogram';
export type {VideoHistogramProps} from './VideoHistogram';
export {VideoScatterRegression} from './VideoScatterRegression';
export type {VideoScatterRegressionProps} from './VideoScatterRegression';
export {VideoBarChart} from './VideoBarChart';
export type {VideoBarChartProps} from './VideoBarChart';
export {VideoLineChart} from './VideoLineChart';
export type {VideoLineChartProps} from './VideoLineChart';
export {StatSymbolicStepsCard} from './faststats/StatSymbolicStepsCard';
export type {StatSymbolicStepsCardProps} from './faststats/StatSymbolicStepsCard';
export {StatJointRVMatrixView} from './faststats/StatJointRVMatrixView';
export type {StatJointRVMatrixViewProps} from './faststats/StatJointRVMatrixView';
export {StatContinuousDistExplorer} from './faststats/StatContinuousDistExplorer';
export type {StatContinuousDistExplorerProps} from './faststats/StatContinuousDistExplorer';
export {StatOutlierFencePlot} from './faststats/StatOutlierFencePlot';
export type {StatOutlierFencePlotProps} from './faststats/StatOutlierFencePlot';
export {StatEmpiricalConvergencePlot} from './faststats/StatEmpiricalConvergencePlot';
export type {StatEmpiricalConvergencePlotProps} from './faststats/StatEmpiricalConvergencePlot';
export {VideoConfidenceIntervalPlot} from './VideoConfidenceIntervalPlot';
export type {VideoConfidenceIntervalPlotProps} from './VideoConfidenceIntervalPlot';
export {VideoHypothesisTestStage} from './VideoHypothesisTestStage';
export type {VideoHypothesisTestStageProps} from './VideoHypothesisTestStage';
export {VideoDiscretePMFChart} from './VideoDiscretePMFChart';
export type {VideoDiscretePMFChartProps} from './VideoDiscretePMFChart';
export {VideoSummaryStatsPanel} from './VideoSummaryStatsPanel';
export type {VideoSummaryStatsPanelProps} from './VideoSummaryStatsPanel';
export {VideoContingencyTable} from './VideoContingencyTable';
export type {VideoContingencyTableProps} from './VideoContingencyTable';
export {VideoHeatmapMatrix} from './VideoHeatmapMatrix';
export type {VideoHeatmapMatrixProps} from './VideoHeatmapMatrix';
export {VideoRadarChart} from './VideoRadarChart';
export type {VideoRadarChartProps} from './VideoRadarChart';
export {VideoPieDonutChart} from './VideoPieDonutChart';
export type {VideoPieDonutChartProps} from './VideoPieDonutChart';
