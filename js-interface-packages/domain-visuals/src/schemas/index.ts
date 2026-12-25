import { variationTableSchema } from '../math/variation-table/schema.js';
import { signTableSchema } from '../math/sign-table/schema.js';
import { numberLineSchema } from '../math/number-line/schema.js';
import { coordinatePlaneSchema } from '../math/coordinate-plane/schema.js';
import { geometryCanvasSchema } from '../math/geometry-canvas/schema.js';
import { graphCanvasSchema } from '../math/graph-canvas/schema.js';
import { forceVectorSchema } from '../physics/force-vector/schema.js';
import { electricCircuitSchema } from '../physics/electric-circuit/schema.js';
import { energyLevelSchema } from '../physics/energy-level/schema.js';
import { rayOpticsBenchSchema } from '../physics/ray-optics-bench/schema.js';
import { thermoCycleDiagramSchema } from '../physics/thermo-cycle-diagram/schema.js';
import { bohrAtomFieldSpecs } from '../chemistry/bohr-atom/schema.js';
import { orbitalBoxFieldSpecs } from '../chemistry/orbital-box/schema.js';
import { energyProfileFieldSpecs } from '../chemistry/energy-profile/schema.js';
import { periodicTableHighlightFieldSpecs } from '../chemistry/periodic-table-highlight/schema.js';
import { moleculeDiagramFieldSpecs } from '../chemistry/molecule-diagram/schema.js';
import { titrationBenchFieldSpecs } from '../chemistry/titration-bench/schema.js';
import { electrochemicalCellFieldSpecs } from '../chemistry/electrochemical-cell/schema.js';
import { boxPlotSchema } from '../charts/box-plot/schema.js';
import { histogramSchema } from '../charts/histogram/schema.js';
import { scatterRegressionSchema } from '../charts/scatter-regression/schema.js';
import { barChartSchema } from '../charts/bar-chart/schema.js';
import { lineChartSchema } from '../charts/line-chart/schema.js';
import { confidenceIntervalPlotSchema } from '../charts/confidence-interval-plot/schema.js';
import { hypothesisTestStageSchema } from '../charts/hypothesis-test-stage/schema.js';
import { discretePMFChartSchema } from '../charts/discrete-pmf-chart/schema.js';
import { summaryStatsPanelSchema } from '../charts/summary-stats-panel/schema.js';
import { contingencyTableSchema } from '../charts/contingency-table/schema.js';
import { unitCircleSchema } from '../math/unit-circle/schema.js';
import { riemannSumSchema } from '../math/riemann-sum/schema.js';
import { stepDerivationBoardSchema } from '../math/step-derivation-board/schema.js';
import { vectorField2DSchema } from '../math/vector-field-2d/schema.js';
import { waveInterferenceSchema } from '../physics/wave-interference/schema.js';
import { springOscillatorSchema } from '../physics/spring-oscillator/schema.js';
import { collisionTrackSchema } from '../physics/collision-track/schema.js';
import { phaseDiagramPTFieldSpecs } from '../chemistry/phase-diagram-pt/schema.js';
import { reactionKineticsPlotFieldSpecs } from '../chemistry/reaction-kinetics-plot/schema.js';
import { codeWindowFieldSpecs } from '../code/code-window/schema.js';
import { codeDiffFieldSpecs } from '../code/code-diff/schema.js';
import { traceTableFieldSpecs } from '../code/trace-table/schema.js';
import { probabilityTreeSchema } from '../math/probability-tree/schema.js';
import { vennProbabilitySchema } from '../math/venn-probability/schema.js';
import { phasorDiagramSchema } from '../physics/phasor-diagram/schema.js';
import { nuclearDecayCurveSchema } from '../physics/nuclear-decay-curve/schema.js';
import { hessCycleDiagramFieldSpecs } from '../chemistry/hess-cycle-diagram/schema.js';
import { heatmapMatrixSchema } from '../charts/heatmap-matrix/schema.js';
import { radarChartSchema } from '../charts/radar-chart/schema.js';
import { pieDonutChartSchema } from '../charts/pie-donut-chart/schema.js';

export type DomainFieldKind = 'string' | 'number' | 'boolean' | 'array' | 'object';

export interface DomainFieldSpec {
  readonly name: string;
  readonly kind: DomainFieldKind;
  readonly required: boolean;
}

/**
 * Pure TypeScript field schemas for all 40 Wave 1 + Wave 2 + Wave 3 @webdocs/domain-visuals components.
 * Kept dependency-free so compilers (like mdx-book-studio) can validate JSON payloads at build time.
 */
export const DOMAIN_VISUAL_SCHEMAS: Readonly<Record<string, readonly DomainFieldSpec[]>> = {
  // Math (6)
  VariationTableView: variationTableSchema,
  SignTableView: signTableSchema,
  NumberLineView: numberLineSchema,
  CoordinatePlaneView: coordinatePlaneSchema,
  GeometryCanvasView: geometryCanvasSchema,
  GraphCanvasView: graphCanvasSchema,
  // Physics (5)
  ForceVectorView: forceVectorSchema,
  ElectricCircuitView: electricCircuitSchema,
  EnergyLevelView: energyLevelSchema,
  RayOpticsBenchView: rayOpticsBenchSchema,
  ThermoCycleDiagramView: thermoCycleDiagramSchema,
  // Chemistry (7)
  BohrAtomView: bohrAtomFieldSpecs,
  OrbitalBoxView: orbitalBoxFieldSpecs,
  EnergyProfileView: energyProfileFieldSpecs,
  PeriodicTableHighlightView: periodicTableHighlightFieldSpecs,
  MoleculeDiagramView: moleculeDiagramFieldSpecs,
  TitrationBenchView: titrationBenchFieldSpecs,
  ElectrochemicalCellView: electrochemicalCellFieldSpecs,
  // Charts (5)
  BoxPlotView: boxPlotSchema,
  HistogramView: histogramSchema,
  ScatterRegressionView: scatterRegressionSchema,
  BarChartView: barChartSchema,
  LineChartView: lineChartSchema,
  // Wave 3 — Charts/FastStats (+5)
  ConfidenceIntervalPlotView: confidenceIntervalPlotSchema,
  HypothesisTestStageView: hypothesisTestStageSchema,
  DiscretePMFChartView: discretePMFChartSchema,
  SummaryStatsPanelView: summaryStatsPanelSchema,
  ContingencyTableView: contingencyTableSchema,
  // Wave 3 — Math (+4)
  UnitCircleView: unitCircleSchema,
  RiemannSumView: riemannSumSchema,
  StepDerivationBoardView: stepDerivationBoardSchema,
  VectorField2DView: vectorField2DSchema,
  // Wave 3 — Physics (+3)
  WaveInterferenceView: waveInterferenceSchema,
  SpringOscillatorView: springOscillatorSchema,
  CollisionTrackView: collisionTrackSchema,
  // Wave 3 — Chemistry (+2)
  PhaseDiagramPTView: phaseDiagramPTFieldSpecs,
  ReactionKineticsPlotView: reactionKineticsPlotFieldSpecs,
  // Code (3)
  CodeWindowView: codeWindowFieldSpecs,
  CodeDiffView: codeDiffFieldSpecs,
  TraceTableView: traceTableFieldSpecs,
  // Wave 4 — Math (+2), Physics (+2), Chemistry (+1), Charts (+3)
  ProbabilityTreeView: probabilityTreeSchema,
  VennProbabilityView: vennProbabilitySchema,
  PhasorDiagramView: phasorDiagramSchema,
  NuclearDecayCurveView: nuclearDecayCurveSchema,
  HessCycleDiagramView: hessCycleDiagramFieldSpecs,
  HeatmapMatrixView: heatmapMatrixSchema,
  RadarChartView: radarChartSchema,
  PieDonutChartView: pieDonutChartSchema,
};

function matchesFieldKind(value: unknown, kind: DomainFieldKind): boolean {
  switch (kind) {
    case 'string':
      return typeof value === 'string';
    case 'number':
      return typeof value === 'number' && Number.isFinite(value);
    case 'boolean':
      return typeof value === 'boolean';
    case 'array':
      return Array.isArray(value);
    case 'object':
      return value !== null && typeof value === 'object' && !Array.isArray(value);
  }
}

/**
 * Validate a JSON payload against the schema for a given @webdocs/domain-visuals component.
 */
export function validateDomainVisualData(
  component: string,
  data: Record<string, unknown>,
): { readonly ok: boolean; readonly errors: readonly string[] } {
  const specs = DOMAIN_VISUAL_SCHEMAS[component];
  if (!specs) {
    return {
      ok: false,
      errors: [`Không có schema cho component "${component}".`],
    };
  }

  const errors: string[] = [];
  for (const field of specs) {
    const val = data[field.name];
    if (val === undefined) {
      if (field.required) {
        errors.push(`thiếu trường bắt buộc "${field.name}" (${field.kind})`);
      }
      continue;
    }
    if (!matchesFieldKind(val, field.kind)) {
      errors.push(`trường "${field.name}" phải có kiểu ${field.kind}`);
    }
  }

  return { ok: errors.length === 0, errors };
}

export const FAST_TABLE_SCHEMA: readonly DomainFieldSpec[] = [
  { name: 'headers', kind: 'array', required: true },
  { name: 'rows', kind: 'array', required: true },
  { name: 'alignments', kind: 'array', required: false },
  { name: 'caption', kind: 'string', required: false },
];

export function validateFastTableData(
  data: Record<string, unknown>,
): { readonly ok: boolean; readonly errors: readonly string[] } {
  const errors: string[] = [];
  for (const field of FAST_TABLE_SCHEMA) {
    const val = data[field.name];
    if (val === undefined) {
      if (field.required) {
        errors.push(`thiếu trường bắt buộc "${field.name}" (${field.kind})`);
      }
      continue;
    }
    if (!matchesFieldKind(val, field.kind)) {
      errors.push(`trường "${field.name}" phải có kiểu ${field.kind}`);
    }
  }
  return { ok: errors.length === 0, errors };
}

export interface ComputeVisualContract {
  readonly version: string;
  readonly computePackages: readonly string[];
  readonly domainComponents: readonly string[];
  readonly requiredComputeDirs: readonly string[];
  readonly requiredComputeFiles: readonly string[];
  readonly requiredComputeExports: readonly string[];
  readonly forbiddenComputeExports: readonly string[];
  readonly forbidAdapterReexports: boolean;
  readonly forbidReexports: boolean;
  readonly forbidDeprecated: boolean;
}

/**
 * Canonical capability contract v3 shared across all js-interface-packages studios:
 * 12 js-compute packages, 40 domain visual components, 4-dir compute structure,
 * and strict prohibition of legacy aliases, re-exports, or @deprecated symbols.
 */
export const COMPUTE_VISUAL_CONTRACT: ComputeVisualContract = {
  version: '3.0.0',
  computePackages: [
    'fastcalc',
    'fastgeo',
    'fastgraph',
    'faststats',
    'fastmechanicdynamics',
    'fastthermodynamics',
    'fastelectromagnetics',
    'fastnuclearquantum',
    'fastgeneralchemistry',
    'fastinorganicchemistry',
    'fastorganicchemistry',
    'fastappliedchemistry',
  ],
  domainComponents: Object.keys(DOMAIN_VISUAL_SCHEMAS),
  requiredComputeDirs: ['views', 'engines', 'theme', 'runtime'],
  requiredComputeFiles: [
    'index.ts',
    'views/fast-scene-view.tsx',
    'views/fast-table-view.tsx',
    'engines/math.ts',
    'engines/physics.ts',
    'engines/chemistry.ts',
  ],
  requiredComputeExports: ['FastSceneView', 'FastTableView'],
  forbiddenComputeExports: [
    'FastSceneInteractive',
    'FastSceneSvg',
    'FastSceneCanvas',
    'SceneIRCanvas',
  ],
  forbidAdapterReexports: true,
  forbidReexports: true,
  forbidDeprecated: true,
};

export type TemplatePurposeGroup = 'opening' | 'theory' | 'analysis' | 'practice' | 'stem';

export interface CanonicalTemplatePurposeSpec {
  readonly id: string;
  readonly pascalName: string;
  readonly group: TemplatePurposeGroup;
  readonly labelVi: string;
}

export const CANONICAL_TEMPLATE_PURPOSES: readonly CanonicalTemplatePurposeSpec[] = [
  // opening (4)
  { id: 'lesson-intro', pascalName: 'LessonIntro', group: 'opening', labelVi: 'Mở đầu bài học' },
  { id: 'agenda-roadmap', pascalName: 'AgendaRoadmap', group: 'opening', labelVi: 'Lộ trình & Mục tiêu' },
  { id: 'section-divider', pascalName: 'SectionDivider', group: 'opening', labelVi: 'Phân tách chương mục' },
  { id: 'narrative-hook', pascalName: 'NarrativeHook', group: 'opening', labelVi: 'Tình huống dẫn nhập' },
  // theory (6)
  { id: 'concept-definition', pascalName: 'ConceptDefinition', group: 'theory', labelVi: 'Định nghĩa khái niệm' },
  { id: 'intuition-analogy', pascalName: 'IntuitionAnalogy', group: 'theory', labelVi: 'Trực giác & Tương đồng' },
  { id: 'key-takeaway-quote', pascalName: 'KeyTakeawayQuote', group: 'theory', labelVi: 'Điểm nhấn cốt lõi' },
  { id: 'theorem-proof', pascalName: 'TheoremProof', group: 'theory', labelVi: 'Định lý & Chứng minh' },
  { id: 'theorem-corollary-edge', pascalName: 'TheoremCorollary', group: 'theory', labelVi: 'Hệ quả, Điều kiện & Phản ví dụ' },
  { id: 'property-axioms', pascalName: 'PropertyAxioms', group: 'theory', labelVi: 'Hệ tiên đề & Tính chất' },
  // analysis (6)
  { id: 'split-comparison', pascalName: 'SplitComparison', group: 'analysis', labelVi: 'So sánh đối chiếu' },
  { id: 'pillar-grid', pascalName: 'PillarGrid', group: 'analysis', labelVi: 'Lưới trụ cột' },
  { id: 'visual-spotlight', pascalName: 'VisualSpotlight', group: 'analysis', labelVi: 'Tiêu điểm trực quan' },
  { id: 'timeline-evolution', pascalName: 'TimelineEvolution', group: 'analysis', labelVi: 'Dòng thời gian tiến hóa' },
  { id: 'data-story-chart', pascalName: 'DataStoryChart', group: 'analysis', labelVi: 'Biểu đồ & Số liệu' },
  { id: 'process-framework', pascalName: 'ProcessFramework', group: 'analysis', labelVi: 'Quy trình & Khung phương pháp' },
  // practice (6)
  { id: 'step-derivation', pascalName: 'StepDerivation', group: 'practice', labelVi: 'Biến đổi từng bước' },
  { id: 'code-walkthrough', pascalName: 'CodeWalkthrough', group: 'practice', labelVi: 'Giải thích mã nguồn' },
  { id: 'worked-example', pascalName: 'WorkedExample', group: 'practice', labelVi: 'Ví dụ minh họa có lời giải' },
  { id: 'summary-checklist', pascalName: 'SummaryChecklist', group: 'practice', labelVi: 'Tổng kết & Checklist' },
  { id: 'closing-qa', pascalName: 'ClosingQa', group: 'practice', labelVi: 'Kết thúc & Hỏi đáp' },
  { id: 'system-architecture', pascalName: 'SystemArchitecture', group: 'practice', labelVi: 'Kiến trúc hệ thống' },
  // stem (6)
  { id: 'function-analysis', pascalName: 'FunctionAnalysis', group: 'stem', labelVi: 'Khảo sát hàm số' },
  { id: 'physics-force-diagram', pascalName: 'PhysicsForceDiagram', group: 'stem', labelVi: 'Phân tích lực Vật lý' },
  { id: 'physics-experiment-lab', pascalName: 'PhysicsExperimentLab', group: 'stem', labelVi: 'Thí nghiệm Vật lý' },
  { id: 'chemistry-reaction', pascalName: 'ChemistryReaction', group: 'stem', labelVi: 'Phản ứng & Năng lượng Hóa học' },
  { id: 'chemistry-molecular', pascalName: 'ChemistryMolecular', group: 'stem', labelVi: 'Cấu trúc phân tử & Bohr' },
  { id: 'algorithm-trace', pascalName: 'AlgorithmTrace', group: 'stem', labelVi: 'Vết thực thi thuật toán' },
];

export const CANONICAL_TEMPLATE_PURPOSE_IDS = CANONICAL_TEMPLATE_PURPOSES.map((p) => p.id);
