import type { CoreRendererDomain } from './renderers/index.js';
import { variationTableCatalog } from './math/variation-table/catalog.js';
import { signTableCatalog } from './math/sign-table/catalog.js';
import { numberLineCatalog } from './math/number-line/catalog.js';
import { coordinatePlaneCatalog } from './math/coordinate-plane/catalog.js';
import { geometryCanvasCatalog } from './math/geometry-canvas/catalog.js';
import { graphCanvasCatalog } from './math/graph-canvas/catalog.js';
import { unitCircleCatalog } from './math/unit-circle/catalog.js';
import { riemannSumCatalog } from './math/riemann-sum/catalog.js';
import { stepDerivationBoardCatalog } from './math/step-derivation-board/catalog.js';
import { vectorField2DCatalog } from './math/vector-field-2d/catalog.js';
import { boxPlotCatalog } from './charts/box-plot/catalog.js';
import { histogramCatalog } from './charts/histogram/catalog.js';
import { scatterRegressionCatalog } from './charts/scatter-regression/catalog.js';
import { barChartCatalog } from './charts/bar-chart/catalog.js';
import { lineChartCatalog } from './charts/line-chart/catalog.js';
import { confidenceIntervalPlotCatalog } from './charts/confidence-interval-plot/catalog.js';
import { hypothesisTestStageCatalog } from './charts/hypothesis-test-stage/catalog.js';
import { discretePMFChartCatalog } from './charts/discrete-pmf-chart/catalog.js';
import { summaryStatsPanelCatalog } from './charts/summary-stats-panel/catalog.js';
import { contingencyTableCatalog } from './charts/contingency-table/catalog.js';
import { forceVectorCatalog } from './physics/force-vector/catalog.js';
import { electricCircuitCatalog } from './physics/electric-circuit/catalog.js';
import { energyLevelCatalog } from './physics/energy-level/catalog.js';
import { rayOpticsBenchCatalog } from './physics/ray-optics-bench/catalog.js';
import { thermoCycleDiagramCatalog } from './physics/thermo-cycle-diagram/catalog.js';
import { waveInterferenceCatalog } from './physics/wave-interference/catalog.js';
import { springOscillatorCatalog } from './physics/spring-oscillator/catalog.js';
import { collisionTrackCatalog } from './physics/collision-track/catalog.js';
import { bohrAtomCatalog } from './chemistry/bohr-atom/catalog.js';
import { orbitalBoxCatalog } from './chemistry/orbital-box/catalog.js';
import { energyProfileCatalog } from './chemistry/energy-profile/catalog.js';
import { periodicTableHighlightCatalog } from './chemistry/periodic-table-highlight/catalog.js';
import { moleculeDiagramCatalog } from './chemistry/molecule-diagram/catalog.js';
import { titrationBenchCatalog } from './chemistry/titration-bench/catalog.js';
import { electrochemicalCellCatalog } from './chemistry/electrochemical-cell/catalog.js';
import { phaseDiagramPTCatalog } from './chemistry/phase-diagram-pt/catalog.js';
import { reactionKineticsPlotCatalog } from './chemistry/reaction-kinetics-plot/catalog.js';
import { codeWindowCatalog } from './code/code-window/catalog.js';
import { codeDiffCatalog } from './code/code-diff/catalog.js';
import { traceTableCatalog } from './code/trace-table/catalog.js';
import { probabilityTreeCatalog } from './math/probability-tree/catalog.js';
import { vennProbabilityCatalog } from './math/venn-probability/catalog.js';
import { phasorDiagramCatalog } from './physics/phasor-diagram/catalog.js';
import { nuclearDecayCurveCatalog } from './physics/nuclear-decay-curve/catalog.js';
import { hessCycleDiagramCatalog } from './chemistry/hess-cycle-diagram/catalog.js';
import { heatmapMatrixCatalog } from './charts/heatmap-matrix/catalog.js';
import { radarChartCatalog } from './charts/radar-chart/catalog.js';
import { pieDonutChartCatalog } from './charts/pie-donut-chart/catalog.js';

export interface DomainCatalogPropDoc {
  readonly name: string;
  readonly type: string;
  readonly required: boolean;
  readonly description: string;
}

export interface DomainCatalogItem {
  readonly id: string;
  readonly baseName: string;
  readonly domain: CoreRendererDomain;
  readonly domainLabelVi: string;
  readonly titleVi: string;
  readonly descriptionVi: string;
  readonly computePackages: readonly string[];
  readonly defaultProps: Record<string, unknown>;
  readonly props: readonly DomainCatalogPropDoc[];
}

export const DOMAIN_CATALOG_METADATA: readonly DomainCatalogItem[] = [
  // ── Math (10) ──
  variationTableCatalog,
  signTableCatalog,
  numberLineCatalog,
  coordinatePlaneCatalog,
  geometryCanvasCatalog,
  graphCanvasCatalog,
  unitCircleCatalog,
  riemannSumCatalog,
  stepDerivationBoardCatalog,
  vectorField2DCatalog,
  // ── Charts & Stats (10) ──
  boxPlotCatalog,
  histogramCatalog,
  scatterRegressionCatalog,
  barChartCatalog,
  lineChartCatalog,
  confidenceIntervalPlotCatalog,
  hypothesisTestStageCatalog,
  discretePMFChartCatalog,
  summaryStatsPanelCatalog,
  contingencyTableCatalog,
  // ── Physics (8) ──
  forceVectorCatalog,
  electricCircuitCatalog,
  energyLevelCatalog,
  rayOpticsBenchCatalog,
  thermoCycleDiagramCatalog,
  waveInterferenceCatalog,
  springOscillatorCatalog,
  collisionTrackCatalog,
  // ── Chemistry (9) ──
  bohrAtomCatalog,
  orbitalBoxCatalog,
  energyProfileCatalog,
  periodicTableHighlightCatalog,
  moleculeDiagramCatalog,
  titrationBenchCatalog,
  electrochemicalCellCatalog,
  phaseDiagramPTCatalog,
  reactionKineticsPlotCatalog,
  // ── Code (3) ──
  codeWindowCatalog,
  codeDiffCatalog,
  traceTableCatalog,
  // ── Wave 4 (8) ──
  probabilityTreeCatalog,
  vennProbabilityCatalog,
  phasorDiagramCatalog,
  nuclearDecayCurveCatalog,
  hessCycleDiagramCatalog,
  heatmapMatrixCatalog,
  radarChartCatalog,
  pieDonutChartCatalog,
];

export function getDomainCatalogItem(id: string): DomainCatalogItem | undefined {
  return DOMAIN_CATALOG_METADATA.find((item) => item.id === id || item.baseName === id);
}

export function getDomainCatalogByDomain(domain: CoreRendererDomain): readonly DomainCatalogItem[] {
  return DOMAIN_CATALOG_METADATA.filter((item) => item.domain === domain);
}
