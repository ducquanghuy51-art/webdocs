import type { ComponentType } from 'react';
import {
  VariationTableRenderer,
  SignTableRenderer,
  NumberLineRenderer,
  CoordinatePlaneRenderer,
  GeometryCanvasRenderer,
  GraphCanvasRenderer,
  UnitCircleRenderer,
  RiemannSumRenderer,
  StepDerivationBoardRenderer,
  VectorField2DRenderer,
  ProbabilityTreeRenderer,
  VennProbabilityRenderer,
} from './math.js';
import {
  BoxPlotRenderer,
  HistogramRenderer,
  ScatterRegressionRenderer,
  BarChartRenderer,
  LineChartRenderer,
  ConfidenceIntervalPlotRenderer,
  HypothesisTestStageRenderer,
  DiscretePMFChartRenderer,
  SummaryStatsPanelRenderer,
  ContingencyTableRenderer,
  HeatmapMatrixRenderer,
  RadarChartRenderer,
  PieDonutChartRenderer,
} from './charts.js';
import {
  ForceVectorRenderer,
  ElectricCircuitRenderer,
  EnergyLevelRenderer,
  RayOpticsBenchRenderer,
  ThermoCycleDiagramRenderer,
  WaveInterferenceRenderer,
  SpringOscillatorRenderer,
  CollisionTrackRenderer,
  PhasorDiagramRenderer,
  NuclearDecayCurveRenderer,
} from './physics.js';
import {
  BohrAtomRenderer,
  OrbitalBoxRenderer,
  EnergyProfileRenderer,
  PeriodicTableHighlightRenderer,
  MoleculeDiagramRenderer,
  TitrationBenchRenderer,
  ElectrochemicalCellRenderer,
  PhaseDiagramPTRenderer,
  ReactionKineticsPlotRenderer,
  HessCycleDiagramRenderer,
} from './chemistry.js';
import {
  CodeWindowRenderer,
  CodeDiffRenderer,
  TraceTableRenderer,
} from './code.js';

export {
  CoreSvgCanvas,
  resolveRendererContext,
  type CoreRendererContext,
  type CoreSvgCanvasProps,
} from './core.js';

export * from './math.js';
export * from './charts.js';
export * from './physics.js';
export * from './chemistry.js';
export * from './code.js';

export type CoreRendererDomain = 'math' | 'charts' | 'physics' | 'chemistry' | 'code';

export interface CoreRendererEntry {
  readonly id: string;
  readonly domain: CoreRendererDomain;
  readonly componentName: string;
  readonly renderer: ComponentType<any>;
}

/**
 * Canonical 48/48 stateless SVG renderer registry shared across slidekit, remotion, and mdx-book.
 */
export const CORE_RENDERER_REGISTRY: readonly CoreRendererEntry[] = [
  // Math (12)
  { id: 'VariationTableView', domain: 'math', componentName: 'VariationTableRenderer', renderer: VariationTableRenderer },
  { id: 'SignTableView', domain: 'math', componentName: 'SignTableRenderer', renderer: SignTableRenderer },
  { id: 'NumberLineView', domain: 'math', componentName: 'NumberLineRenderer', renderer: NumberLineRenderer },
  { id: 'CoordinatePlaneView', domain: 'math', componentName: 'CoordinatePlaneRenderer', renderer: CoordinatePlaneRenderer },
  { id: 'GeometryCanvasView', domain: 'math', componentName: 'GeometryCanvasRenderer', renderer: GeometryCanvasRenderer },
  { id: 'GraphCanvasView', domain: 'math', componentName: 'GraphCanvasRenderer', renderer: GraphCanvasRenderer },
  { id: 'UnitCircleView', domain: 'math', componentName: 'UnitCircleRenderer', renderer: UnitCircleRenderer },
  { id: 'RiemannSumView', domain: 'math', componentName: 'RiemannSumRenderer', renderer: RiemannSumRenderer },
  { id: 'StepDerivationBoardView', domain: 'math', componentName: 'StepDerivationBoardRenderer', renderer: StepDerivationBoardRenderer },
  { id: 'VectorField2DView', domain: 'math', componentName: 'VectorField2DRenderer', renderer: VectorField2DRenderer },
  { id: 'ProbabilityTreeView', domain: 'math', componentName: 'ProbabilityTreeRenderer', renderer: ProbabilityTreeRenderer },
  { id: 'VennProbabilityView', domain: 'math', componentName: 'VennProbabilityRenderer', renderer: VennProbabilityRenderer },

  // Charts & Stats (13)
  { id: 'BoxPlotView', domain: 'charts', componentName: 'BoxPlotRenderer', renderer: BoxPlotRenderer },
  { id: 'HistogramView', domain: 'charts', componentName: 'HistogramRenderer', renderer: HistogramRenderer },
  { id: 'ScatterRegressionView', domain: 'charts', componentName: 'ScatterRegressionRenderer', renderer: ScatterRegressionRenderer },
  { id: 'BarChartView', domain: 'charts', componentName: 'BarChartRenderer', renderer: BarChartRenderer },
  { id: 'LineChartView', domain: 'charts', componentName: 'LineChartRenderer', renderer: LineChartRenderer },
  { id: 'ConfidenceIntervalPlotView', domain: 'charts', componentName: 'ConfidenceIntervalPlotRenderer', renderer: ConfidenceIntervalPlotRenderer },
  { id: 'HypothesisTestStageView', domain: 'charts', componentName: 'HypothesisTestStageRenderer', renderer: HypothesisTestStageRenderer },
  { id: 'DiscretePMFChartView', domain: 'charts', componentName: 'DiscretePMFChartRenderer', renderer: DiscretePMFChartRenderer },
  { id: 'SummaryStatsPanelView', domain: 'charts', componentName: 'SummaryStatsPanelRenderer', renderer: SummaryStatsPanelRenderer },
  { id: 'ContingencyTableView', domain: 'charts', componentName: 'ContingencyTableRenderer', renderer: ContingencyTableRenderer },
  { id: 'HeatmapMatrixView', domain: 'charts', componentName: 'HeatmapMatrixRenderer', renderer: HeatmapMatrixRenderer },
  { id: 'RadarChartView', domain: 'charts', componentName: 'RadarChartRenderer', renderer: RadarChartRenderer },
  { id: 'PieDonutChartView', domain: 'charts', componentName: 'PieDonutChartRenderer', renderer: PieDonutChartRenderer },

  // Physics (10)
  { id: 'ForceVectorView', domain: 'physics', componentName: 'ForceVectorRenderer', renderer: ForceVectorRenderer },
  { id: 'ElectricCircuitView', domain: 'physics', componentName: 'ElectricCircuitRenderer', renderer: ElectricCircuitRenderer },
  { id: 'EnergyLevelView', domain: 'physics', componentName: 'EnergyLevelRenderer', renderer: EnergyLevelRenderer },
  { id: 'RayOpticsBenchView', domain: 'physics', componentName: 'RayOpticsBenchRenderer', renderer: RayOpticsBenchRenderer },
  { id: 'ThermoCycleDiagramView', domain: 'physics', componentName: 'ThermoCycleDiagramRenderer', renderer: ThermoCycleDiagramRenderer },
  { id: 'WaveInterferenceView', domain: 'physics', componentName: 'WaveInterferenceRenderer', renderer: WaveInterferenceRenderer },
  { id: 'SpringOscillatorView', domain: 'physics', componentName: 'SpringOscillatorRenderer', renderer: SpringOscillatorRenderer },
  { id: 'CollisionTrackView', domain: 'physics', componentName: 'CollisionTrackRenderer', renderer: CollisionTrackRenderer },
  { id: 'PhasorDiagramView', domain: 'physics', componentName: 'PhasorDiagramRenderer', renderer: PhasorDiagramRenderer },
  { id: 'NuclearDecayCurveView', domain: 'physics', componentName: 'NuclearDecayCurveRenderer', renderer: NuclearDecayCurveRenderer },

  // Chemistry (10)
  { id: 'BohrAtomView', domain: 'chemistry', componentName: 'BohrAtomRenderer', renderer: BohrAtomRenderer },
  { id: 'OrbitalBoxView', domain: 'chemistry', componentName: 'OrbitalBoxRenderer', renderer: OrbitalBoxRenderer },
  { id: 'EnergyProfileView', domain: 'chemistry', componentName: 'EnergyProfileRenderer', renderer: EnergyProfileRenderer },
  { id: 'PeriodicTableHighlightView', domain: 'chemistry', componentName: 'PeriodicTableHighlightRenderer', renderer: PeriodicTableHighlightRenderer },
  { id: 'MoleculeDiagramView', domain: 'chemistry', componentName: 'MoleculeDiagramRenderer', renderer: MoleculeDiagramRenderer },
  { id: 'TitrationBenchView', domain: 'chemistry', componentName: 'TitrationBenchRenderer', renderer: TitrationBenchRenderer },
  { id: 'ElectrochemicalCellView', domain: 'chemistry', componentName: 'ElectrochemicalCellRenderer', renderer: ElectrochemicalCellRenderer },
  { id: 'PhaseDiagramPTView', domain: 'chemistry', componentName: 'PhaseDiagramPTRenderer', renderer: PhaseDiagramPTRenderer },
  { id: 'ReactionKineticsPlotView', domain: 'chemistry', componentName: 'ReactionKineticsPlotRenderer', renderer: ReactionKineticsPlotRenderer },
  { id: 'HessCycleDiagramView', domain: 'chemistry', componentName: 'HessCycleDiagramRenderer', renderer: HessCycleDiagramRenderer },

  // Code (3)
  { id: 'CodeWindowView', domain: 'code', componentName: 'CodeWindowRenderer', renderer: CodeWindowRenderer },
  { id: 'CodeDiffView', domain: 'code', componentName: 'CodeDiffRenderer', renderer: CodeDiffRenderer },
  { id: 'TraceTableView', domain: 'code', componentName: 'TraceTableRenderer', renderer: TraceTableRenderer },
];

export function getCoreRenderer(name: string): ComponentType<any> | undefined {
  return CORE_RENDERER_REGISTRY.find(
    (entry) => entry.id === name || entry.componentName === name,
  )?.renderer;
}
