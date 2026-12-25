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
  VariationTableView: [
    { name: 'xValues', kind: 'array', required: true },
    { name: 'derivativeSigns', kind: 'array', required: true },
    { name: 'yValues', kind: 'array', required: true },
  ],
  SignTableView: [
    { name: 'xValues', kind: 'array', required: true },
    { name: 'rows', kind: 'array', required: true },
  ],
  NumberLineView: [
    { name: 'min', kind: 'number', required: true },
    { name: 'max', kind: 'number', required: true },
  ],
  CoordinatePlaneView: [
    { name: 'xMin', kind: 'number', required: true },
    { name: 'xMax', kind: 'number', required: true },
    { name: 'yMin', kind: 'number', required: true },
    { name: 'yMax', kind: 'number', required: true },
    { name: 'curves', kind: 'array', required: true },
  ],
  GeometryCanvasView: [{ name: 'points', kind: 'array', required: true }],
  GraphCanvasView: [
    { name: 'nodes', kind: 'array', required: true },
    { name: 'edges', kind: 'array', required: true },
  ],

  // Physics (5)
  ForceVectorView: [{ name: 'vectors', kind: 'array', required: true }],
  ElectricCircuitView: [{ name: 'elements', kind: 'array', required: true }],
  EnergyLevelView: [{ name: 'levels', kind: 'array', required: true }],
  RayOpticsBenchView: [
    { name: 'focalLength', kind: 'number', required: true },
    { name: 'objectDistance', kind: 'number', required: true },
    { name: 'objectHeight', kind: 'number', required: true },
  ],
  ThermoCycleDiagramView: [{ name: 'states', kind: 'array', required: true }],

  // Chemistry (7)
  BohrAtomView: [
    { name: 'symbol', kind: 'string', required: true },
    { name: 'atomicNumber', kind: 'number', required: true },
    { name: 'shells', kind: 'array', required: true },
  ],
  OrbitalBoxView: [{ name: 'orbitals', kind: 'array', required: true }],
  EnergyProfileView: [
    { name: 'reactantsEnergy', kind: 'number', required: true },
    { name: 'activationEnergy', kind: 'number', required: true },
    { name: 'productsEnergy', kind: 'number', required: true },
  ],
  PeriodicTableHighlightView: [{ name: 'highlighted', kind: 'array', required: true }],
  MoleculeDiagramView: [
    { name: 'atoms', kind: 'array', required: true },
    { name: 'bonds', kind: 'array', required: true },
  ],
  TitrationBenchView: [{ name: 'points', kind: 'array', required: true }],
  ElectrochemicalCellView: [
    { name: 'anodeLabel', kind: 'string', required: true },
    { name: 'cathodeLabel', kind: 'string', required: true },
  ],

  // Charts (5)
  BoxPlotView: [{ name: 'groups', kind: 'array', required: true }],
  HistogramView: [{ name: 'bins', kind: 'array', required: true }],
  ScatterRegressionView: [{ name: 'points', kind: 'array', required: true }],
  BarChartView: [{ name: 'bars', kind: 'array', required: true }],
  LineChartView: [{ name: 'series', kind: 'array', required: true }],

  // Wave 3 — Charts/FastStats (+5)
  ConfidenceIntervalPlotView: [{ name: 'intervals', kind: 'array', required: true }],
  HypothesisTestStageView: [
    { name: 'h0', kind: 'string', required: true },
    { name: 'h1', kind: 'string', required: true },
    { name: 'statisticValue', kind: 'number', required: true },
    { name: 'criticalValue', kind: 'number', required: true },
  ],
  DiscretePMFChartView: [{ name: 'points', kind: 'array', required: true }],
  SummaryStatsPanelView: [{ name: 'stats', kind: 'array', required: true }],
  ContingencyTableView: [
    { name: 'rowLabels', kind: 'array', required: true },
    { name: 'columnLabels', kind: 'array', required: true },
    { name: 'counts', kind: 'array', required: true },
  ],

  // Wave 3 — Math (+4)
  UnitCircleView: [{ name: 'angleDeg', kind: 'number', required: true }],
  RiemannSumView: [
    { name: 'a', kind: 'number', required: true },
    { name: 'b', kind: 'number', required: true },
    { name: 'n', kind: 'number', required: true },
  ],
  StepDerivationBoardView: [{ name: 'steps', kind: 'array', required: true }],
  VectorField2DView: [],

  // Wave 3 — Physics (+3)
  WaveInterferenceView: [],
  SpringOscillatorView: [
    { name: 'amplitude', kind: 'number', required: true },
    { name: 'period', kind: 'number', required: true },
  ],
  CollisionTrackView: [{ name: 'bodies', kind: 'array', required: true }],

  // Wave 3 — Chemistry (+2)
  PhaseDiagramPTView: [
    { name: 'triplePoint', kind: 'object', required: true },
    { name: 'criticalPoint', kind: 'object', required: true },
  ],
  ReactionKineticsPlotView: [{ name: 'series', kind: 'array', required: true }],

  // Code (3)
  CodeWindowView: [{ name: 'code', kind: 'string', required: true }],
  CodeDiffView: [{ name: 'lines', kind: 'array', required: true }],
  TraceTableView: [
    { name: 'columns', kind: 'array', required: true },
    { name: 'steps', kind: 'array', required: true },
  ],

  // Wave 4 — Math (+2), Physics (+2), Chemistry (+1), Charts (+3)
  ProbabilityTreeView: [{ name: 'root', kind: 'object', required: true }],
  VennProbabilityView: [{ name: 'sets', kind: 'array', required: true }],
  PhasorDiagramView: [{ name: 'phasors', kind: 'array', required: true }],
  NuclearDecayCurveView: [{ name: 'halfLife', kind: 'number', required: true }],
  HessCycleDiagramView: [
    { name: 'states', kind: 'array', required: true },
    { name: 'steps', kind: 'array', required: true },
  ],
  HeatmapMatrixView: [
    { name: 'rowLabels', kind: 'array', required: true },
    { name: 'columnLabels', kind: 'array', required: true },
    { name: 'values', kind: 'array', required: true },
  ],
  RadarChartView: [
    { name: 'axes', kind: 'array', required: true },
    { name: 'series', kind: 'array', required: true },
  ],
  PieDonutChartView: [{ name: 'slices', kind: 'array', required: true }],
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
