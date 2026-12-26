/**
 * Mẫu dữ liệu chuẩn hóa cho đủ 40/40 component trong CORE_RENDERER_REGISTRY
 * phục vụ kiểm định hình học trình duyệt (SlideGeometryAuditHarness).
 */
export const DOMAIN_AUDIT_SAMPLES: Readonly<Record<string, Record<string, unknown>>> = {
  // Math (10)
  VariationTableView: {
    xValues: ['-∞', '-1', '1', '+∞'],
    derivativeSigns: ['+', '0', '-', '0', '+'],
    yValues: ['-∞', '2', '-2', '+∞'],
  },
  SignTableView: {
    xValues: ['-∞', '1', '3', '+∞'],
    rows: [
      { label: 'x - 1', signs: ['-', '0', '+', '+', '+'] },
      { label: 'x - 3', signs: ['-', '-', '-', '0', '+'] },
      { label: 'f(x)', signs: ['+', '0', '-', '0', '+'], role: 'result' },
    ],
  },
  NumberLineView: {
    min: -5,
    max: 5,
    intervals: [{ start: -2, end: 3, startInclusive: true, endInclusive: false, label: '[-2; 3)' }],
  },
  CoordinatePlaneView: {
    xMin: -3,
    xMax: 3,
    yMin: -1,
    yMax: 5,
    curves: [{ kind: 'curve', label: 'y = x²', expression: 'x^2' }],
  },
  GeometryCanvasView: {
    points: [
      { id: 'A', x: 0, y: 0, label: 'A' },
      { id: 'B', x: 4, y: 0, label: 'B' },
      { id: 'C', x: 2, y: 3, label: 'C' },
    ],
    segments: [
      { from: 'A', to: 'B' },
      { from: 'B', to: 'C' },
      { from: 'C', to: 'A' },
    ],
  },
  GraphCanvasView: {
    nodes: [
      { id: 'S', label: 'S', x: 100, y: 120 },
      { id: 'M', label: 'M', x: 260, y: 60 },
      { id: 'T', label: 'T', x: 420, y: 120 },
    ],
    edges: [
      { from: 'S', to: 'M', weight: '2' },
      { from: 'M', to: 'T', weight: '3' },
      { from: 'S', to: 'T', weight: '9' },
    ],
  },
  UnitCircleView: { angleDeg: 120, showSin: true, showCos: true, showTan: true },
  RiemannSumView: { fn: (x: number) => x * x, a: 0, b: 2, n: 6, rule: 'midpoint', exactValue: 8 / 3 },
  StepDerivationBoardView: {
    steps: [
      { expression: '2x + 3 = 7', reason: 'Phương trình ban đầu' },
      { expression: '2x = 4', reason: 'Trừ 3 hai vế' },
      { expression: 'x = 2', reason: 'Chia 2 hai vế' },
    ],
  },
  VectorField2DView: { field: (x: number, y: number) => [-y, x] as const, density: 9 },

  // Charts & Stats (10)
  BoxPlotView: {
    xLabel: 'Lớp',
    yLabel: 'Điểm kiểm tra (thang điểm 10)',
    groups: [
      { label: 'Lớp A', min: 4, q1: 6, median: 7.5, q3: 8.5, max: 10 },
      { label: 'Lớp B', min: 3, q1: 5.5, median: 7, q3: 8, max: 9.5 },
    ],
  },
  HistogramView: {
    xLabel: 'Thời gian tự học (giờ/tuần)',
    yLabel: 'Tần số (học sinh)',
    bins: [
      { from: 0, to: 2, count: 3 },
      { from: 2, to: 4, count: 8 },
      { from: 4, to: 6, count: 14 },
      { from: 6, to: 8, count: 9 },
    ],
  },
  ScatterRegressionView: {
    xLabel: 'Thời gian t (s)',
    yLabel: 'Quãng đường s (m)',
    points: [{ x: 1, y: 2.1 }, { x: 2, y: 3.9 }, { x: 3, y: 6.2 }, { x: 4, y: 8.0 }],
    slope: 2,
    intercept: 0.05,
    rSquared: 0.998,
  },
  BarChartView: {
    xLabel: 'Quý',
    yLabel: 'Doanh thu (tỷ đồng)',
    bars: [
      { label: 'Q1', value: 42 },
      { label: 'Q2', value: 68 },
      { label: 'Q3', value: 55 },
    ],
  },
  LineChartView: {
    series: [
      {
        label: 'y(t)',
        points: [{ x: 0, y: 1 }, { x: 1, y: 2.5 }, { x: 2, y: 4.1 }, { x: 3, y: 6.2 }],
      },
    ],
  },
  ConfidenceIntervalPlotView: {
    referenceValue: 0,
    intervals: [
      { label: 'Nhóm A', estimate: 1.2, lower: 0.4, upper: 2.0 },
      { label: 'Nhóm B', estimate: -0.3, lower: -1.1, upper: 0.5 },
    ],
  },
  HypothesisTestStageView: {
    h0: 'μ = 0',
    h1: 'μ ≠ 0',
    statisticValue: 2.3,
    criticalValue: 1.96,
    pValue: 0.021,
  },
  DiscretePMFChartView: {
    highlightKs: [2],
    showCumulative: true,
    points: [
      { k: 0, probability: 0.1 },
      { k: 1, probability: 0.3 },
      { k: 2, probability: 0.4 },
      { k: 3, probability: 0.2 },
    ],
  },
  SummaryStatsPanelView: {
    divisor: 'n-1',
    stats: [
      { label: 'n', value: 30 },
      { label: 'Trung bình', value: 4.25 },
      { label: 'Độ lệch chuẩn', value: 1.2 },
    ],
  },
  ContingencyTableView: {
    rowLabels: ['Nam', 'Nữ'],
    columnLabels: ['Đạt', 'Chưa đạt'],
    counts: [[30, 10], [25, 15]],
  },

  // Physics (8)
  ForceVectorView: {
    vectors: [
      { label: 'F₁', angleDeg: 0, magnitude: 30 },
      { label: 'F₂', angleDeg: 90, magnitude: 40 },
    ],
  },
  ElectricCircuitView: {
    elements: [
      { id: 'u', kind: 'source', label: 'U', value: '12V' },
      { id: 'r1', kind: 'resistor', label: 'R₁', value: '4Ω' },
      { id: 'r2', kind: 'resistor', label: 'R₂', value: '2Ω' },
    ],
  },
  EnergyLevelView: {
    levels: [
      { label: 'n = 1', energyEv: -13.6 },
      { label: 'n = 2', energyEv: -3.4 },
      { label: 'n = 3', energyEv: -1.51 },
    ],
  },
  RayOpticsBenchView: { focalLength: 100, objectDistance: 160, objectHeight: 45 },
  ThermoCycleDiagramView: {
    states: [
      { label: '1', volume: 1, pressure: 4 },
      { label: '2', volume: 3, pressure: 4 },
      { label: '3', volume: 3, pressure: 1.5 },
      { label: '4', volume: 1, pressure: 1.5 },
    ],
  },
  WaveInterferenceView: { phaseShift: Math.PI / 2 },
  SpringOscillatorView: { amplitude: 0.1, period: 2 },
  CollisionTrackView: {
    elastic: true,
    bodies: [
      { label: 'A', mass: 2, velocityBefore: 3, velocityAfter: 0 },
      { label: 'B', mass: 2, velocityBefore: 0, velocityAfter: 3 },
    ],
  },

  // Chemistry (9)
  BohrAtomView: { symbol: 'C', atomicNumber: 6, shells: [2, 4] },
  OrbitalBoxView: {
    orbitals: [
      { subshell: '1s', boxes: ['both'] },
      { subshell: '2s', boxes: ['both'] },
      { subshell: '2p', boxes: ['up', 'up', 'empty'] },
    ],
  },
  EnergyProfileView: { reactantsEnergy: 40, activationEnergy: 85, productsEnergy: 20 },
  PeriodicTableHighlightView: { highlighted: [{ symbol: 'C', atomicNumber: 6, group: 14, period: 2 }] },
  MoleculeDiagramView: {
    atoms: [
      { id: 'O', element: 'O', x: 240, y: 110 },
      { id: 'H1', element: 'H', x: 157, y: 174.25 },
      { id: 'H2', element: 'H', x: 323, y: 174.25 },
    ],
    bonds: [{ from: 'O', to: 'H1', order: 1 }, { from: 'O', to: 'H2', order: 1 }],
  },
  TitrationBenchView: {
    setup: { kind: 'strong-acid-strong-base', analyteVolumeMl: 25, analyteConcentrationM: 0.1, titrantConcentrationM: 0.1 },
  },
  ElectrochemicalCellView: { anodeLabel: 'Zn | Zn²⁺', cathodeLabel: 'Cu²⁺ | Cu', anodePotentialV: -0.76, cathodePotentialV: 0.34 },
  PhaseDiagramPTView: {
    substance: 'H₂O',
    triplePoint: { t: 0.35, p: 0.2 },
    criticalPoint: { t: 0.85, p: 0.75 },
    state: { t: 0.6, p: 0.5, label: 'A' },
  },
  ReactionKineticsPlotView: {
    order: 1,
    halfLife: 3,
    series: [
      {
        label: '[A]',
        points: [{ time: 0, concentration: 1 }, { time: 3, concentration: 0.5 }, { time: 6, concentration: 0.25 }],
      },
    ],
  },

  // Code (3)
  CodeWindowView: { code: 'function sum(a: number, b: number) {\n  return a + b;\n}', language: 'ts' },
  CodeDiffView: {
    lines: [
      { type: 'remove', text: 'while (lo < hi) {' },
      { type: 'add', text: 'while (lo <= hi) {' },
    ],
  },
  TraceTableView: {
    columns: ['lo', 'hi'],
    steps: [
      { step: 1, values: { lo: 0, hi: 7 } },
      { step: 2, values: { lo: 4, hi: 7 } },
    ],
  },

  // Dữ liệu `typical` của hồ sơ hình
  ProbabilityTreeView: { root: { id: 'root', label: 'Ω', children: [{ id: 'A', label: 'A', probability: '0.6', children: [{ id: 'AB', label: 'B', outcome: 'P(A∩B)=0.42', probability: '0.7', emphasis: true }, { id: 'ABc', label: 'B̄', outcome: 'P(A∩B̄)=0.18', probability: '0.3' }] }, { id: 'Ac', label: 'Ā', probability: '0.4', children: [{ id: 'AcB', label: 'B', outcome: 'P(Ā∩B)=0.08', probability: '0.2' }, { id: 'AcBc', label: 'B̄', outcome: 'P(Ā∩B̄)=0.32', probability: '0.8' }] }] } },
  VennProbabilityView: { sets: [{ label: 'A', value: 'P(A)=0.5' }, { label: 'B', value: 'P(B)=0.4' }], intersectionLabel: 'P(A∩B)=0.15' },
  HeatmapMatrixView: { rowLabels: ['Chiều cao', 'Cân nặng', 'Thời gian chạy'], columnLabels: ['Chiều cao', 'Cân nặng', 'Thời gian chạy'], values: [[1, 0.78, -0.35], [0.78, 1, -0.18], [-0.35, -0.18, 1]], min: -1, max: 1 },
  RadarChartView: { axes: ['Tốc độ', 'Độ chính xác', 'Bộ nhớ', 'Ổn định', 'Mở rộng'], series: [{ label: 'Thuật toán A', values: [88, 92, 74, 90, 82] }, { label: 'Thuật toán B', values: [72, 80, 91, 78, 86] }], maxValue: 100 },
  PieDonutChartView: { slices: [{ label: 'Toán', value: 42 }, { label: 'Vật lý', value: 28 }, { label: 'Hóa học', value: 18 }, { label: 'Tin học', value: 12 }], centerLabel: '100%' },
  PhasorDiagramView: { phasors: [{ label: 'U_R', magnitude: 80, angleDeg: 0 }, { label: 'U_L', magnitude: 90, angleDeg: 90 }, { label: 'U_C', magnitude: 30, angleDeg: -90 }, { label: 'U', magnitude: 100, angleDeg: 36.87 }], phaseAngleLabel: 'φ = 36,9°' },
  NuclearDecayCurveView: { halfLife: 5.27, initialAmount: 100, unit: '%', timeUnit: 'năm', maxHalfLives: 4 },
  HessCycleDiagramView: { states: ['C(s) + O₂(g)', 'CO₂(g)', 'CO(g) + ½O₂(g)'], steps: [{ from: 0, to: 1, label: 'ΔH₁', enthalpy: -393.5, emphasis: true }, { from: 0, to: 2, label: 'ΔH₂', enthalpy: -110.5 }, { from: 2, to: 1, label: 'ΔH₃', enthalpy: -283 }] },
};
