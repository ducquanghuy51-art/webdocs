// Canonical Slot 4: Domain-Specific Components (40 Book* + DomainFigureView dispatcher)
export {
  BOOK_TO_DOMAIN_THEME,
  BookCoreRendererShell,
  DomainFigureView,
  type BookCoreRendererShellProps,
  type DomainFigureViewProps,
} from "./dispatcher/domain-figure-view.tsx";
export {
  type BookDomainBaseProps,
  useResolvedBookDomainTheme,
} from "./shared/theme.ts";
export {
  BookVariationTable,
  BookSignTable,
  BookNumberLine,
  BookCoordinatePlane,
  BookGeometryCanvas,
  BookGraphCanvas,
  type BookVariationTableProps,
  type BookSignTableProps,
  type BookNumberLineProps,
  type BookCoordinatePlaneProps,
  type BookGeometryCanvasProps,
  type BookGraphCanvasProps,
} from "./math/index.ts";
export {
  BookForceVector,
  BookElectricCircuit,
  BookEnergyLevel,
  BookRayOpticsBench,
  BookThermoCycleDiagram,
  type BookForceVectorProps,
  type BookElectricCircuitProps,
  type BookEnergyLevelProps,
  type BookRayOpticsBenchProps,
  type BookThermoCycleDiagramProps,
} from "./physics/index.ts";
export {
  BookBohrAtom,
  BookOrbitalBox,
  BookEnergyProfile,
  BookPeriodicTableHighlight,
  BookMoleculeDiagram,
  BookTitrationBench,
  BookElectrochemicalCell,
  type BookBohrAtomProps,
  type BookOrbitalBoxProps,
  type BookEnergyProfileProps,
  type BookPeriodicTableHighlightProps,
  type BookMoleculeDiagramProps,
  type BookTitrationBenchProps,
  type BookElectrochemicalCellProps,
} from "./chemistry/index.ts";
export {
  BookBoxPlot,
  BookHistogram,
  BookScatterRegression,
  BookBarChart,
  BookLineChart,
  type BookBoxPlotProps,
  type BookHistogramProps,
  type BookScatterRegressionProps,
  type BookBarChartProps,
  type BookLineChartProps,
} from "./charts/index.ts";
export {
  BookCodeWindow,
  BookCodeDiff,
  BookTraceTable,
  type BookCodeWindowProps,
  type BookCodeDiffProps,
  type BookTraceTableProps,
} from "./code/index.ts";
export {
  BookConfidenceIntervalPlot,
  BookHypothesisTestStage,
  BookDiscretePMFChart,
  BookSummaryStatsPanel,
  BookContingencyTable,
  BookHeatmapMatrix,
  BookRadarChart,
  BookPieDonutChart,
  type BookConfidenceIntervalPlotProps,
  type BookHypothesisTestStageProps,
  type BookDiscretePMFChartProps,
  type BookSummaryStatsPanelProps,
  type BookContingencyTableProps,
  type BookHeatmapMatrixProps,
  type BookRadarChartProps,
  type BookPieDonutChartProps,
} from "./charts/index.ts";
export {
  BookUnitCircle,
  BookRiemannSum,
  BookStepDerivationBoard,
  BookVectorField2D,
  BookProbabilityTree,
  BookVennProbability,
  type BookUnitCircleProps,
  type BookRiemannSumProps,
  type BookStepDerivationBoardProps,
  type BookVectorField2DProps,
  type BookProbabilityTreeProps,
  type BookVennProbabilityProps,
} from "./math/index.ts";
export {
  BookWaveInterference,
  BookSpringOscillator,
  BookCollisionTrack,
  BookPhasorDiagram,
  BookNuclearDecayCurve,
  type BookWaveInterferenceProps,
  type BookSpringOscillatorProps,
  type BookCollisionTrackProps,
  type BookPhasorDiagramProps,
  type BookNuclearDecayCurveProps,
} from "./physics/index.ts";
export {
  BookPhaseDiagramPT,
  BookReactionKineticsPlot,
  BookHessCycleDiagram,
  type BookPhaseDiagramPTProps,
  type BookReactionKineticsPlotProps,
  type BookHessCycleDiagramProps,
} from "./chemistry/index.ts";
export * as MathDomain from "./math/index.ts";
export * as PhysicsDomain from "./physics/index.ts";
export * as ChemistryDomain from "./chemistry/index.ts";
export * as ChartsDomain from "./charts/index.ts";
export * as CodeDomain from "./code/index.ts";
