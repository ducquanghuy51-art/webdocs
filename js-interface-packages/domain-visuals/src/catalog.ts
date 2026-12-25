import type { CoreRendererDomain } from './renderers/index.js';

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
  {
    id: 'VariationTableView',
    baseName: 'VariationTable',
    domain: 'math',
    domainLabelVi: 'Toán học',
    titleVi: 'Bảng biến thiên hàm số',
    descriptionVi: 'Hiển thị các khoảng đồng biến, nghịch biến, cực trị và giới hạn theo biến x.',
    computePackages: ['fastcalc'],
    defaultProps: {
      xValues: ['-∞', '-1', '1', '+∞'],
      derivativeSigns: ['+', '0', '-', '0', '+'],
      yValues: ['-∞', '2', '-2', '+∞'],
    },
    props: [
      { name: 'xValues', type: 'readonly string[]', required: true, description: 'Các mốc giá trị trên trục x.' },
      { name: 'derivativeSigns', type: 'readonly VariationSign[]', required: true, description: "Dấu của f'(x) (+, -, 0, ||)." },
      { name: 'yValues', type: 'readonly string[]', required: true, description: 'Giá trị tương ứng của f(x).' },
    ],
  },
  {
    id: 'SignTableView',
    baseName: 'SignTable',
    domain: 'math',
    domainLabelVi: 'Toán học',
    titleVi: 'Bảng xét dấu biểu thức',
    descriptionVi: 'Bảng xét dấu nhiều nhân tử và dấu tích/thương của biểu thức đại số.',
    computePackages: ['fastcalc'],
    defaultProps: {
      xValues: ['-∞', '1', '3', '+∞'],
      rows: [
        { label: 'x - 1', signs: ['-', '0', '+', '+', '+'] },
        { label: 'f(x)', signs: ['+', '0', '-', '0', '+'] },
      ],
    },
    props: [
      { name: 'xValues', type: 'readonly string[]', required: true, description: 'Các nghiệm và biên khoảng.' },
      { name: 'rows', type: 'readonly SignTableRow[]', required: true, description: 'Danh sách dòng nhân tử và dấu.' },
    ],
  },
  {
    id: 'NumberLineView',
    baseName: 'NumberLine',
    domain: 'math',
    domainLabelVi: 'Toán học',
    titleVi: 'Trục số & Khoảng nghiệm',
    descriptionVi: 'Biểu diễn tập hợp số, khoảng/đoạn đóng mở và điểm mốc trên trục số thực.',
    computePackages: ['fastcalc'],
    defaultProps: {
      min: -5,
      max: 5,
      intervals: [{ start: -2, end: 3, startInclusive: true, endInclusive: false, label: '[-2, 3)' }],
    },
    props: [
      { name: 'min', type: 'number', required: true, description: 'Giá trị nhỏ nhất trên trục.' },
      { name: 'max', type: 'number', required: true, description: 'Giá trị lớn nhất trên trục.' },
      { name: 'intervals', type: 'readonly NumberLineInterval[]', required: false, description: 'Các khoảng cần tô nhấn.' },
    ],
  },
  {
    id: 'CoordinatePlaneView',
    baseName: 'CoordinatePlane',
    domain: 'math',
    domainLabelVi: 'Toán học',
    titleVi: 'Mặt phẳng tọa độ Oxy',
    descriptionVi: 'Hệ trục tọa độ Descartes vẽ một hoặc nhiều đường cong hàm số.',
    computePackages: ['fastcalc', 'fastgeo'],
    defaultProps: {
      xMin: -3,
      xMax: 3,
      yMin: -1,
      yMax: 5,
      curves: [{ label: 'y = x²', points: [{ x: -2, y: 4 }, { x: 0, y: 0 }, { x: 2, y: 4 }] }],
    },
    props: [
      { name: 'xMin', type: 'number', required: true, description: 'Cận trái trục Ox.' },
      { name: 'xMax', type: 'number', required: true, description: 'Cận phải trục Ox.' },
      { name: 'yMin', type: 'number', required: true, description: 'Cận dưới trục Oy.' },
      { name: 'yMax', type: 'number', required: true, description: 'Cận trên trục Oy.' },
      { name: 'curves', type: 'readonly CoordinateCurveItem[]', required: true, description: 'Danh sách đường cong.' },
    ],
  },
  {
    id: 'GeometryCanvasView',
    baseName: 'GeometryCanvas',
    domain: 'math',
    domainLabelVi: 'Toán học',
    titleVi: 'Khung hình học phẳng',
    descriptionVi: 'Dựng điểm, đoạn thẳng và đường tròn hình học Euclid trên mặt phẳng.',
    computePackages: ['fastgeo'],
    defaultProps: {
      points: [
        { id: 'A', x: 0, y: 0, label: 'A' },
        { id: 'B', x: 4, y: 0, label: 'B' },
        { id: 'C', x: 2, y: 3, label: 'C' },
      ],
      segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }],
    },
    props: [
      { name: 'points', type: 'readonly GeometryPoint[]', required: true, description: 'Các điểm hình học có tọa độ.' },
      { name: 'segments', type: 'readonly { from: string; to: string }[]', required: false, description: 'Các đoạn nối.' },
      { name: 'circles', type: 'readonly { cx: number; cy: number; r: number }[]', required: false, description: 'Các đường tròn.' },
    ],
  },
  {
    id: 'GraphCanvasView',
    baseName: 'GraphCanvas',
    domain: 'math',
    domainLabelVi: 'Toán học',
    titleVi: 'Đồ thị đỉnh & cạnh',
    descriptionVi: 'Trực quan hóa đồ thị có hướng/vô hướng, trọng số cạnh và đường đi.',
    computePackages: ['fastgraph'],
    defaultProps: {
      nodes: [
        { id: 'S', label: 'S', x: 100, y: 120 },
        { id: 'M', label: 'M', x: 260, y: 60 },
        { id: 'T', label: 'T', x: 420, y: 120 },
      ],
      edges: [
        { from: 'S', to: 'M', label: '2' },
        { from: 'M', to: 'T', label: '3' },
        { from: 'S', to: 'T', label: '9' },
      ],
    },
    props: [
      { name: 'nodes', type: 'readonly GraphNodeItem[]', required: true, description: 'Danh sách đỉnh đồ thị.' },
      { name: 'edges', type: 'readonly GraphEdgeItem[]', required: true, description: 'Danh sách cạnh nối.' },
    ],
  },
  {
    id: 'UnitCircleView',
    baseName: 'UnitCircle',
    domain: 'math',
    domainLabelVi: 'Toán học',
    titleVi: 'Đường tròn đơn vị',
    descriptionVi: 'Minh họa góc lượng giác θ và các giá trị sin θ, cos θ, tan θ trực quan.',
    computePackages: ['fastcalc'],
    defaultProps: { angleDeg: 120, showSin: true, showCos: true, showTan: true },
    props: [
      { name: 'angleDeg', type: 'number', required: true, description: 'Góc hiển thị theo độ.' },
      { name: 'showSin', type: 'boolean', required: false, description: 'Hiển thị đoạn sin θ.' },
      { name: 'showCos', type: 'boolean', required: false, description: 'Hiển thị đoạn cos θ.' },
      { name: 'showTan', type: 'boolean', required: false, description: 'Hiển thị đoạn tan θ.' },
    ],
  },
  {
    id: 'RiemannSumView',
    baseName: 'RiemannSum',
    domain: 'math',
    domainLabelVi: 'Toán học',
    titleVi: 'Tổng tích phân Riemann',
    descriptionVi: 'Xấp xỉ diện tích dưới đường cong bằng n hình chữ nhật (trái/phải/giữa).',
    computePackages: ['fastcalc'],
    defaultProps: { fn: (x: number) => x * x, a: 0, b: 2, n: 6, rule: 'midpoint', exactValue: 8 / 3 },
    props: [
      { name: 'fn', type: '(x: number) => number', required: true, description: 'Hàm số f(x).' },
      { name: 'a', type: 'number', required: true, description: 'Cận dưới tích phân.' },
      { name: 'b', type: 'number', required: true, description: 'Cận trên tích phân.' },
      { name: 'n', type: 'number', required: true, description: 'Số phân hoạch.' },
    ],
  },
  {
    id: 'StepDerivationBoardView',
    baseName: 'StepDerivationBoard',
    domain: 'math',
    domainLabelVi: 'Toán học',
    titleVi: 'Bảng biến đổi từng bước',
    descriptionVi: 'Trình bày chuỗi biến đổi đại số/giải tích kèm lý do cho từng dòng.',
    computePackages: ['fastcalc'],
    defaultProps: {
      steps: [
        { expression: '2x + 3 = 7', reason: 'Phương trình ban đầu' },
        { expression: '2x = 4', reason: 'Trừ 3 hai vế' },
        { expression: 'x = 2', reason: 'Chia 2 hai vế' },
      ],
    },
    props: [
      { name: 'steps', type: 'readonly DerivationBoardStep[]', required: true, description: 'Các bước biểu thức & lý do.' },
      { name: 'activeStep', type: 'number', required: false, description: 'Chỉ số bước đang nhấn mạnh.' },
    ],
  },
  {
    id: 'VectorField2DView',
    baseName: 'VectorField2D',
    domain: 'math',
    domainLabelVi: 'Toán học',
    titleVi: 'Trường vector 2D',
    descriptionVi: 'Lấy mẫu trường vector F(x, y) trên lưới tọa độ với màu theo độ lớn.',
    computePackages: ['fastcalc', 'fastgeo'],
    defaultProps: { field: (x: number, y: number) => [-y, x] as const, density: 9 },
    props: [
      { name: 'field', type: '(x: number, y: number) => readonly [number, number]', required: true, description: 'Hàm trường vector.' },
      { name: 'density', type: 'number', required: false, description: 'Mật độ lưới lấy mẫu.' },
    ],
  },

  // ── Charts & Stats (10) ──
  {
    id: 'BoxPlotView',
    baseName: 'BoxPlot',
    domain: 'charts',
    domainLabelVi: 'Thống kê & Biểu đồ',
    titleVi: 'Biểu đồ hộp (Box Plot)',
    descriptionVi: 'Biểu đồ tứ phân vị (min, Q1, median, Q3, max) cho một hoặc nhiều nhóm.',
    computePackages: ['faststats'],
    defaultProps: {
      groups: [
        { label: 'Lớp A', min: 4, q1: 6, median: 7.5, q3: 8.5, max: 10 },
        { label: 'Lớp B', min: 3, q1: 5.5, median: 7, q3: 8, max: 9.5 },
      ],
    },
    props: [{ name: 'groups', type: 'readonly BoxPlotGroup[]', required: true, description: 'Các nhóm tứ phân vị.' }],
  },
  {
    id: 'HistogramView',
    baseName: 'Histogram',
    domain: 'charts',
    domainLabelVi: 'Thống kê & Biểu đồ',
    titleVi: 'Biểu đồ tần số (Histogram)',
    descriptionVi: 'Biểu đồ phân bố tần số theo các khoảng lớp dữ liệu liên tục.',
    computePackages: ['faststats'],
    defaultProps: {
      bins: [
        { label: '0-2', count: 3 },
        { label: '2-4', count: 8 },
        { label: '4-6', count: 14 },
        { label: '6-8', count: 9 },
      ],
    },
    props: [{ name: 'bins', type: 'readonly HistogramBin[]', required: true, description: 'Các khoảng và tần số.' }],
  },
  {
    id: 'ScatterRegressionView',
    baseName: 'ScatterRegression',
    domain: 'charts',
    domainLabelVi: 'Thống kê & Biểu đồ',
    titleVi: 'Biểu đồ phân tán & Hồi quy',
    descriptionVi: 'Biểu đồ điểm (x, y) kèm đường hồi quy tuyến tính và hệ số R².',
    computePackages: ['faststats'],
    defaultProps: {
      points: [{ x: 1, y: 2.1 }, { x: 2, y: 3.9 }, { x: 3, y: 6.2 }, { x: 4, y: 8.0 }],
      slope: 1.98,
      intercept: 0.1,
      rSquared: 0.996,
    },
    props: [
      { name: 'points', type: 'readonly ScatterPoint[]', required: true, description: 'Tập điểm quan sát.' },
      { name: 'slope', type: 'number', required: false, description: 'Hệ số góc hồi quy.' },
      { name: 'intercept', type: 'number', required: false, description: 'Tung độ gốc hồi quy.' },
    ],
  },
  {
    id: 'BarChartView',
    baseName: 'BarChart',
    domain: 'charts',
    domainLabelVi: 'Thống kê & Biểu đồ',
    titleVi: 'Biểu đồ cột',
    descriptionVi: 'Biểu đồ cột đứng so sánh giá trị rời rạc giữa các hạng mục.',
    computePackages: ['faststats'],
    defaultProps: {
      bars: [{ label: 'Q1', value: 42 }, { label: 'Q2', value: 68 }, { label: 'Q3', value: 55 }],
    },
    props: [{ name: 'bars', type: 'readonly BarChartItem[]', required: true, description: 'Các cột dữ liệu.' }],
  },
  {
    id: 'LineChartView',
    baseName: 'LineChart',
    domain: 'charts',
    domainLabelVi: 'Thống kê & Biểu đồ',
    titleVi: 'Biểu đồ đường đa chuỗi',
    descriptionVi: 'Biểu đồ đường biểu diễn xu hướng theo thời gian hoặc biến liên tục.',
    computePackages: ['faststats'],
    defaultProps: {
      series: [{ label: 'y(t)', points: [{ x: 0, y: 1 }, { x: 1, y: 2.5 }, { x: 2, y: 4.1 }, { x: 3, y: 6.2 }] }],
    },
    props: [{ name: 'series', type: 'readonly LineChartSeries[]', required: true, description: 'Các chuỗi điểm.' }],
  },
  {
    id: 'ConfidenceIntervalPlotView',
    baseName: 'ConfidenceIntervalPlot',
    domain: 'charts',
    domainLabelVi: 'Thống kê & Biểu đồ',
    titleVi: 'Biểu đồ khoảng tin cậy',
    descriptionVi: 'Forest plot hiển thị ước lượng điểm, biên khoảng tin cậy và giá trị tham chiếu.',
    computePackages: ['faststats'],
    defaultProps: {
      referenceValue: 0,
      intervals: [
        { label: 'Nhóm A', estimate: 1.2, lower: 0.4, upper: 2.0 },
        { label: 'Nhóm B', estimate: -0.3, lower: -1.1, upper: 0.5 },
      ],
    },
    props: [
      { name: 'intervals', type: 'readonly ConfidenceIntervalItem[]', required: true, description: 'Danh sách khoảng tin cậy.' },
      { name: 'referenceValue', type: 'number', required: false, description: 'Giá trị tham chiếu H₀.' },
    ],
  },
  {
    id: 'HypothesisTestStageView',
    baseName: 'HypothesisTestStage',
    domain: 'charts',
    domainLabelVi: 'Thống kê & Biểu đồ',
    titleVi: 'Kiểm định giả thuyết thống kê',
    descriptionVi: 'Phân phối chuẩn kèm miền bác bỏ, giá trị thống kê kiểm định và p-value.',
    computePackages: ['faststats'],
    defaultProps: { h0: 'μ = 0', h1: 'μ ≠ 0', statisticValue: 2.3, criticalValue: 1.96, pValue: 0.021 },
    props: [
      { name: 'h0', type: 'string', required: true, description: 'Giả thuyết không H₀.' },
      { name: 'h1', type: 'string', required: true, description: 'Đối thuyết H₁.' },
      { name: 'statisticValue', type: 'number', required: true, description: 'Giá trị thống kê kiểm định.' },
      { name: 'criticalValue', type: 'number', required: true, description: 'Ngưỡng tới hạn.' },
    ],
  },
  {
    id: 'DiscretePMFChartView',
    baseName: 'DiscretePMFChart',
    domain: 'charts',
    domainLabelVi: 'Thống kê & Biểu đồ',
    titleVi: 'Hàm khối xác suất (PMF)',
    descriptionVi: 'Biểu đồ lollipop xác suất biến ngẫu nhiên rời rạc kèm đường tích lũy CDF.',
    computePackages: ['faststats'],
    defaultProps: {
      highlightKs: [2],
      showCumulative: true,
      points: [
        { k: 0, probability: 0.1 },
        { k: 1, probability: 0.3 },
        { k: 2, probability: 0.4 },
        { k: 3, probability: 0.2 },
      ],
    },
    props: [{ name: 'points', type: 'readonly PmfPoint[]', required: true, description: 'Các giá trị k và P(X=k).' }],
  },
  {
    id: 'SummaryStatsPanelView',
    baseName: 'SummaryStatsPanel',
    domain: 'charts',
    domainLabelVi: 'Thống kê & Biểu đồ',
    titleVi: 'Bảng chỉ số thống kê mô tả',
    descriptionVi: 'Lưới thẻ tóm tắt các chỉ số mẫu (n, trung bình, độ lệch chuẩn, phương sai...).',
    computePackages: ['faststats'],
    defaultProps: {
      stats: [
        { label: 'n', value: 30 },
        { label: 'Trung bình', value: 4.25 },
        { label: 'Độ lệch chuẩn', value: 1.2 },
      ],
    },
    props: [{ name: 'stats', type: 'readonly SummaryStatItem[]', required: true, description: 'Danh sách chỉ số.' }],
  },
  {
    id: 'ContingencyTableView',
    baseName: 'ContingencyTable',
    domain: 'charts',
    domainLabelVi: 'Thống kê & Biểu đồ',
    titleVi: 'Bảng tần số chéo (Chi-square)',
    descriptionVi: 'Ma trận tần số quan sát, tổng lề hàng/cột và tần số kỳ vọng.',
    computePackages: ['faststats'],
    defaultProps: { rowLabels: ['Nam', 'Nữ'], columnLabels: ['Đạt', 'Chưa đạt'], counts: [[30, 10], [25, 15]] },
    props: [
      { name: 'rowLabels', type: 'readonly string[]', required: true, description: 'Nhãn các hàng.' },
      { name: 'columnLabels', type: 'readonly string[]', required: true, description: 'Nhãn các cột.' },
      { name: 'counts', type: 'readonly (readonly number[])[]', required: true, description: 'Ma trận tần số quan sát.' },
    ],
  },

  // ── Physics (8) ──
  {
    id: 'ForceVectorView',
    baseName: 'ForceVector',
    domain: 'physics',
    domainLabelVi: 'Vật lý',
    titleVi: 'Sơ đồ vector lực',
    descriptionVi: 'Biểu diễn các vector lực tác dụng lên vật và hợp lực tổng hợp.',
    computePackages: ['fastmechanicdynamics'],
    defaultProps: {
      vectors: [
        { label: 'F₁', angleDeg: 0, magnitude: 30 },
        { label: 'F₂', angleDeg: 90, magnitude: 40 },
      ],
    },
    props: [{ name: 'vectors', type: 'readonly ForceVectorItem[]', required: true, description: 'Danh sách vector lực.' }],
  },
  {
    id: 'ElectricCircuitView',
    baseName: 'ElectricCircuit',
    domain: 'physics',
    domainLabelVi: 'Vật lý',
    titleVi: 'Sơ đồ mạch điện',
    descriptionVi: 'Vẽ mạch điện gồm nguồn, điện trở, tụ điện, cuộn cảm và chiều dòng điện.',
    computePackages: ['fastelectromagnetics'],
    defaultProps: {
      elements: [
        { id: 'u', kind: 'source', label: 'U', value: '12V' },
        { id: 'r1', kind: 'resistor', label: 'R₁', value: '4Ω' },
        { id: 'r2', kind: 'resistor', label: 'R₂', value: '2Ω' },
      ],
    },
    props: [{ name: 'elements', type: 'readonly CircuitElement[]', required: true, description: 'Các phần tử mạch.' }],
  },
  {
    id: 'EnergyLevelView',
    baseName: 'EnergyLevel',
    domain: 'physics',
    domainLabelVi: 'Vật lý',
    titleVi: 'Giản đồ mức năng lượng lượng tử',
    descriptionVi: 'Các mức năng lượng dừng và chuyển dời bức xạ/hấp thụ photon.',
    computePackages: ['fastnuclearquantum'],
    defaultProps: {
      levels: [
        { label: 'n = 1', energyEv: -13.6 },
        { label: 'n = 2', energyEv: -3.4 },
        { label: 'n = 3', energyEv: -1.51 },
      ],
    },
    props: [{ name: 'levels', type: 'readonly EnergyLevelItem[]', required: true, description: 'Các mức năng lượng.' }],
  },
  {
    id: 'RayOpticsBenchView',
    baseName: 'RayOpticsBench',
    domain: 'physics',
    domainLabelVi: 'Vật lý',
    titleVi: 'Bàn quang học thấu kính',
    descriptionVi: 'Vẽ đường truyền tia sáng qua thấu kính hội tụ/phân kỳ và ảnh tạo thành.',
    computePackages: ['fastelectromagnetics'],
    defaultProps: { focalLength: 100, objectDistance: 160, objectHeight: 45 },
    props: [
      { name: 'focalLength', type: 'number', required: true, description: 'Tiêu cự thấu kính.' },
      { name: 'objectDistance', type: 'number', required: true, description: 'Khoảng cách vật.' },
      { name: 'objectHeight', type: 'number', required: true, description: 'Chiều cao vật.' },
    ],
  },
  {
    id: 'ThermoCycleDiagramView',
    baseName: 'ThermoCycleDiagram',
    domain: 'physics',
    domainLabelVi: 'Vật lý',
    titleVi: 'Chu trình nhiệt động P–V',
    descriptionVi: 'Biểu diễn các trạng thái và chu trình biến đổi khí lý tưởng trên đồ thị P–V.',
    computePackages: ['fastthermodynamics'],
    defaultProps: {
      states: [
        { label: '1', volume: 1, pressure: 4 },
        { label: '2', volume: 3, pressure: 4 },
        { label: '3', volume: 3, pressure: 1.5 },
        { label: '4', volume: 1, pressure: 1.5 },
      ],
    },
    props: [{ name: 'states', type: 'readonly ThermoStatePoint[]', required: true, description: 'Các điểm trạng thái.' }],
  },
  {
    id: 'WaveInterferenceView',
    baseName: 'WaveInterference',
    domain: 'physics',
    domainLabelVi: 'Vật lý',
    titleVi: 'Giao thoa hai sóng sin',
    descriptionVi: 'Chồng chất hai sóng thành phần và dạng sóng tổng hợp theo độ lệch pha.',
    computePackages: ['fastmechanicdynamics'],
    defaultProps: { phaseShift: Math.PI / 2 },
    props: [
      { name: 'phaseShift', type: 'number', required: false, description: 'Độ lệch pha Δφ (rad).' },
      { name: 'amplitude1', type: 'number', required: false, description: 'Biên độ sóng 1.' },
      { name: 'amplitude2', type: 'number', required: false, description: 'Biên độ sóng 2.' },
    ],
  },
  {
    id: 'SpringOscillatorView',
    baseName: 'SpringOscillator',
    domain: 'physics',
    domainLabelVi: 'Vật lý',
    titleVi: 'Con lắc lò xo & Đồ thị x(t)',
    descriptionVi: 'Mô phỏng con lắc lò xo ngang đồng bộ cùng đồ thị dao động điều hòa.',
    computePackages: ['fastmechanicdynamics'],
    defaultProps: { amplitude: 0.1, period: 2 },
    props: [
      { name: 'amplitude', type: 'number', required: true, description: 'Biên độ dao động A.' },
      { name: 'period', type: 'number', required: true, description: 'Chu kỳ dao động T (s).' },
    ],
  },
  {
    id: 'CollisionTrackView',
    baseName: 'CollisionTrack',
    domain: 'physics',
    domainLabelVi: 'Vật lý',
    titleVi: 'Bàn va chạm 1 chiều',
    descriptionVi: 'Đối chiếu trạng thái trước/sau va chạm kèm bảo toàn động lượng và động năng.',
    computePackages: ['fastmechanicdynamics'],
    defaultProps: {
      elastic: true,
      bodies: [
        { label: 'A', mass: 2, velocityBefore: 3, velocityAfter: 0 },
        { label: 'B', mass: 2, velocityBefore: 0, velocityAfter: 3 },
      ],
    },
    props: [
      { name: 'bodies', type: 'readonly [CollisionBody, CollisionBody]', required: true, description: 'Hai vật va chạm.' },
      { name: 'elastic', type: 'boolean', required: false, description: 'Va chạm đàn hồi hay không.' },
    ],
  },

  // ── Chemistry (9) ──
  {
    id: 'BohrAtomView',
    baseName: 'BohrAtom',
    domain: 'chemistry',
    domainLabelVi: 'Hóa học',
    titleVi: 'Mô hình nguyên tử Bohr',
    descriptionVi: 'Hiển thị hạt nhân và phân bố electron trên các lớp vỏ K, L, M, N.',
    computePackages: ['fastgeneralchemistry'],
    defaultProps: { symbol: 'C', atomicNumber: 6, shells: [2, 4] },
    props: [
      { name: 'symbol', type: 'string', required: true, description: 'Ký hiệu nguyên tố.' },
      { name: 'atomicNumber', type: 'number', required: true, description: 'Số hiệu nguyên tử Z.' },
      { name: 'shells', type: 'readonly number[]', required: true, description: 'Số electron từng lớp.' },
    ],
  },
  {
    id: 'OrbitalBoxView',
    baseName: 'OrbitalBox',
    domain: 'chemistry',
    domainLabelVi: 'Hóa học',
    titleVi: 'Ô lượng tử (Orbital Box)',
    descriptionVi: 'Biểu diễn cấu hình electron theo ô lượng tử và quy tắc Hund/Pauli.',
    computePackages: ['fastgeneralchemistry'],
    defaultProps: {
      orbitals: [
        { subshell: '1s', boxes: ['both'] },
        { subshell: '2s', boxes: ['both'] },
        { subshell: '2p', boxes: ['up', 'up', 'empty'] },
      ],
    },
    props: [{ name: 'orbitals', type: 'readonly OrbitalBoxItem[]', required: true, description: 'Danh sách phân lớp orbital.' }],
  },
  {
    id: 'EnergyProfileView',
    baseName: 'EnergyProfile',
    domain: 'chemistry',
    domainLabelVi: 'Hóa học',
    titleVi: 'Giản đồ năng lượng phản ứng',
    descriptionVi: 'Biến thiên enthalpy ΔH và năng lượng hoạt hóa Ea của phản ứng hóa học.',
    computePackages: ['fastgeneralchemistry', 'fastappliedchemistry'],
    defaultProps: { reactantsEnergy: 40, activationEnergy: 85, productsEnergy: 20 },
    props: [
      { name: 'reactantsEnergy', type: 'number', required: true, description: 'Năng lượng chất đầu.' },
      { name: 'activationEnergy', type: 'number', required: true, description: 'Năng lượng hoạt hóa.' },
      { name: 'productsEnergy', type: 'number', required: true, description: 'Năng lượng sản phẩm.' },
    ],
  },
  {
    id: 'PeriodicTableHighlightView',
    baseName: 'PeriodicTableHighlight',
    domain: 'chemistry',
    domainLabelVi: 'Hóa học',
    titleVi: 'Bảng tuần hoàn thu gọn',
    descriptionVi: 'Đánh dấu vị trí các nguyên tố theo chu kỳ và nhóm trên bảng tuần hoàn.',
    computePackages: ['fastgeneralchemistry', 'fastinorganicchemistry'],
    defaultProps: { highlighted: [{ symbol: 'C', atomicNumber: 6, group: 14, period: 2 }] },
    props: [{ name: 'highlighted', type: 'readonly PeriodicHighlightElement[]', required: true, description: 'Nguyên tố cần tô nhấn.' }],
  },
  {
    id: 'MoleculeDiagramView',
    baseName: 'MoleculeDiagram',
    domain: 'chemistry',
    domainLabelVi: 'Hóa học',
    titleVi: 'Công thức cấu tạo phân tử 2D',
    descriptionVi: 'Vẽ nguyên tử, liên kết đơn/đôi/ba và phức chất phối trí 2D.',
    computePackages: ['fastorganicchemistry', 'fastinorganicchemistry'],
    defaultProps: {
      atoms: [
        { id: 'O', element: 'O', x: 240, y: 110 },
        { id: 'H1', element: 'H', x: 170, y: 170 },
        { id: 'H2', element: 'H', x: 310, y: 170 },
      ],
      bonds: [
        { from: 'O', to: 'H1', order: 1 },
        { from: 'O', to: 'H2', order: 1 },
      ],
    },
    props: [
      { name: 'atoms', type: 'readonly MoleculeAtomNode[]', required: true, description: 'Các nguyên tử.' },
      { name: 'bonds', type: 'readonly MoleculeBondEdge[]', required: true, description: 'Các liên kết.' },
    ],
  },
  {
    id: 'TitrationBenchView',
    baseName: 'TitrationBench',
    domain: 'chemistry',
    domainLabelVi: 'Hóa học',
    titleVi: 'Đường cong chuẩn độ pH',
    descriptionVi: 'Đồ thị pH theo thể tích dung dịch chuẩn kèm điểm tương đương.',
    computePackages: ['fastappliedchemistry'],
    defaultProps: {
      points: [
        { volumeMl: 0, ph: 1.0 },
        { volumeMl: 12.5, ph: 2.2 },
        { volumeMl: 25.0, ph: 7.0 },
        { volumeMl: 35.0, ph: 12.0 },
      ],
      equivalencePoint: { volumeMl: 25.0, ph: 7.0 },
    },
    props: [{ name: 'points', type: 'readonly TitrationPoint[]', required: true, description: 'Chuỗi điểm (V, pH).' }],
  },
  {
    id: 'ElectrochemicalCellView',
    baseName: 'ElectrochemicalCell',
    domain: 'chemistry',
    domainLabelVi: 'Hóa học',
    titleVi: 'Pin điện hóa (Galvani)',
    descriptionVi: 'Sơ đồ bán pin cực âm (Anode), cực dương (Cathode), cầu muối và suất điện động.',
    computePackages: ['fastappliedchemistry'],
    defaultProps: { anodeLabel: 'Zn | Zn²⁺', cathodeLabel: 'Cu²⁺ | Cu', cellPotentialV: 1.1 },
    props: [
      { name: 'anodeLabel', type: 'string', required: true, description: 'Nhãn điện cực Anode.' },
      { name: 'cathodeLabel', type: 'string', required: true, description: 'Nhãn điện cực Cathode.' },
      { name: 'cellPotentialV', type: 'number', required: false, description: 'Suất điện động E°pin (V).' },
    ],
  },
  {
    id: 'PhaseDiagramPTView',
    baseName: 'PhaseDiagramPT',
    domain: 'chemistry',
    domainLabelVi: 'Hóa học',
    titleVi: 'Giản đồ pha P–T',
    descriptionVi: 'Biểu diễn vùng Rắn–Lỏng–Khí, điểm ba, điểm tới hạn và trạng thái chất.',
    computePackages: ['fastgeneralchemistry', 'fastthermodynamics'],
    defaultProps: {
      substance: 'H₂O',
      triplePoint: { t: 0.35, p: 0.2 },
      criticalPoint: { t: 0.85, p: 0.75 },
      state: { t: 0.6, p: 0.5, label: 'Lỏng' },
    },
    props: [
      { name: 'triplePoint', type: '{ t: number; p: number; label?: string }', required: true, description: 'Tọa độ điểm ba (0..1).' },
      { name: 'criticalPoint', type: '{ t: number; p: number; label?: string }', required: true, description: 'Tọa độ điểm tới hạn (0..1).' },
    ],
  },
  {
    id: 'ReactionKineticsPlotView',
    baseName: 'ReactionKineticsPlot',
    domain: 'chemistry',
    domainLabelVi: 'Hóa học',
    titleVi: 'Đồ thị động học phản ứng',
    descriptionVi: 'Đường cong nồng độ [C] theo thời gian, bậc phản ứng và thời gian bán hủy t½.',
    computePackages: ['fastappliedchemistry', 'fastgeneralchemistry'],
    defaultProps: {
      order: 1,
      halfLife: 3,
      series: [
        {
          label: '[A]',
          points: [
            { time: 0, concentration: 1 },
            { time: 3, concentration: 0.5 },
            { time: 6, concentration: 0.25 },
          ],
        },
      ],
    },
    props: [
      { name: 'series', type: 'readonly KineticsSeries[]', required: true, description: 'Chuỗi nồng độ theo thời gian.' },
      { name: 'order', type: '0 | 1 | 2', required: false, description: 'Bậc phản ứng.' },
      { name: 'halfLife', type: 'number', required: false, description: 'Thời gian bán hủy t½.' },
    ],
  },

  // ── Code (3) ──
  {
    id: 'CodeWindowView',
    baseName: 'CodeWindow',
    domain: 'code',
    domainLabelVi: 'Lập trình & Thuật toán',
    titleVi: 'Cửa sổ mã nguồn',
    descriptionVi: 'Khung hiển thị đoạn mã có đánh số dòng, ngôn ngữ và tô sáng dòng đang chạy.',
    computePackages: [],
    defaultProps: { code: 'function sum(a: number, b: number) {\n  return a + b;\n}', language: 'ts' },
    props: [
      { name: 'code', type: 'string', required: true, description: 'Nội dung mã nguồn.' },
      { name: 'language', type: 'string', required: false, description: 'Tên ngôn ngữ hiển thị.' },
    ],
  },
  {
    id: 'CodeDiffView',
    baseName: 'CodeDiff',
    domain: 'code',
    domainLabelVi: 'Lập trình & Thuật toán',
    titleVi: 'So sánh thay đổi mã (Diff)',
    descriptionVi: 'Hiển thị các dòng thêm (+), xóa (-) và giữ nguyên khi tái cấu trúc mã.',
    computePackages: [],
    defaultProps: {
      lines: [
        { type: 'remove', text: 'while (lo < hi) {' },
        { type: 'add', text: 'while (lo <= hi) {' },
      ],
    },
    props: [{ name: 'lines', type: 'readonly CodeDiffLine[]', required: true, description: 'Danh sách dòng diff.' }],
  },
  {
    id: 'TraceTableView',
    baseName: 'TraceTable',
    domain: 'code',
    domainLabelVi: 'Lập trình & Thuật toán',
    titleVi: 'Bảng vết thuật toán (Trace Table)',
    descriptionVi: 'Theo dõi giá trị biến và hàng đợi ưu tiên qua từng bước chạy thuật toán.',
    computePackages: ['fastgraph'],
    defaultProps: {
      columns: ['step', 'lo', 'hi'],
      steps: [
        { step: 1, values: { step: 1, lo: 0, hi: 7 } },
        { step: 2, values: { step: 2, lo: 4, hi: 7 } },
      ],
    },
    props: [
      { name: 'columns', type: 'readonly string[]', required: true, description: 'Danh sách cột biến.' },
      { name: 'steps', type: 'readonly TraceTableStep[]', required: true, description: 'Các bước thực thi.' },
    ],
  },

  // ── Wave 4 (8) ──
  {
    id: 'ProbabilityTreeView',
    baseName: 'ProbabilityTree',
    domain: 'math',
    domainLabelVi: 'Toán học',
    titleVi: 'Cây xác suất phân nhánh',
    descriptionVi: 'Biểu diễn không gian mẫu nhiều giai đoạn với xác suất điều kiện trên từng nhánh.',
    computePackages: ['faststats'],
    defaultProps: {
      root: {
        id: 'root',
        label: 'Ω',
        children: [
          {
            id: 'A',
            label: 'A',
            probability: '0.6',
            children: [
              { id: 'AB', label: 'P(A∩B)=0.42', probability: '0.7', highlight: true },
              { id: 'ABc', label: '0.18', probability: '0.3' },
            ],
          },
          {
            id: 'Ac',
            label: 'Ā',
            probability: '0.4',
            children: [
              { id: 'AcB', label: '0.08', probability: '0.2' },
              { id: 'AcBc', label: '0.32', probability: '0.8' },
            ],
          },
        ],
      },
    },
    props: [{ name: 'root', type: 'ProbabilityTreeNode', required: true, description: 'Nút gốc của cây xác suất.' }],
  },
  {
    id: 'VennProbabilityView',
    baseName: 'VennProbability',
    domain: 'math',
    domainLabelVi: 'Toán học',
    titleVi: 'Biểu đồ Venn xác suất',
    descriptionVi: 'Minh họa quan hệ hợp, giao và phần bù giữa các biến cố trên không gian mẫu Ω.',
    computePackages: ['faststats'],
    defaultProps: {
      sets: [
        { label: 'A', value: 'P(A)=0.5' },
        { label: 'B', value: 'P(B)=0.4' },
      ],
      intersectionLabel: 'P(A∩B)=0.15',
    },
    props: [{ name: 'sets', type: 'readonly VennSetSpec[]', required: true, description: 'Danh sách tập hợp (2 hoặc 3).' }],
  },
  {
    id: 'PhasorDiagramView',
    baseName: 'PhasorDiagram',
    domain: 'physics',
    domainLabelVi: 'Vật lý',
    titleVi: 'Giản đồ vector quay (Phasor)',
    descriptionVi: 'Biểu diễn biên độ và độ lệch pha giữa các đại lượng điều hòa hoặc mạch RLC.',
    computePackages: ['fastelectromagnetics'],
    defaultProps: {
      phasors: [
        { label: 'UR', magnitude: 80, angleDeg: 0 },
        { label: 'UL', magnitude: 90, angleDeg: 90 },
        { label: 'UC', magnitude: 30, angleDeg: -90 },
        { label: 'U', magnitude: 100, angleDeg: 36.87 },
      ],
      phaseAngleLabel: 'φ = 36.9°',
    },
    props: [{ name: 'phasors', type: 'readonly PhasorVectorSpec[]', required: true, description: 'Danh sách vector quay.' }],
  },
  {
    id: 'NuclearDecayCurveView',
    baseName: 'NuclearDecayCurve',
    domain: 'physics',
    domainLabelVi: 'Vật lý',
    titleVi: 'Đường cong phân rã phóng xạ',
    descriptionVi: 'Đồ thị số hạt nhân còn lại N(t) = N₀ · 2^(-t/T) theo các chu kỳ bán rã.',
    computePackages: ['fastnuclearquantum'],
    defaultProps: {
      halfLife: 5.27,
      initialAmount: 100,
      unit: '%',
      timeUnit: 'năm',
      maxHalfLives: 4,
    },
    props: [{ name: 'halfLife', type: 'number', required: true, description: 'Chu kỳ bán rã T½.' }],
  },
  {
    id: 'HessCycleDiagramView',
    baseName: 'HessCycleDiagram',
    domain: 'chemistry',
    domainLabelVi: 'Hóa học',
    titleVi: 'Chu trình nhiệt hóa học Hess',
    descriptionVi: 'Minh họa định luật Hess: tổng biến thiên enthalpy độc lập với lộ trình trung gian.',
    computePackages: ['fastthermodynamics', 'fastgeneralchemistry'],
    defaultProps: {
      states: ['C(r) + O₂(k)', 'CO₂(k)', 'CO(k) + ½O₂(k)'],
      steps: [
        { from: 0, to: 1, label: 'ΔH₁', enthalpy: '-393.5 kJ', highlight: true },
        { from: 0, to: 2, label: 'ΔH₂', enthalpy: '-110.5 kJ' },
        { from: 2, to: 1, label: 'ΔH₃', enthalpy: '-283.0 kJ' },
      ],
    },
    props: [
      { name: 'states', type: 'readonly string[]', required: true, description: 'Các trạng thái nhiệt động.' },
      { name: 'steps', type: 'readonly HessStepArrow[]', required: true, description: 'Các bước chuyển trạng thái.' },
    ],
  },
  {
    id: 'HeatmapMatrixView',
    baseName: 'HeatmapMatrix',
    domain: 'charts',
    domainLabelVi: 'Biểu đồ & Thống kê',
    titleVi: 'Bản đồ nhiệt ma trận (Heatmap)',
    descriptionVi: 'Hiển thị ma trận tương quan hoặc cường độ giá trị 2D theo thang màu.',
    computePackages: ['faststats'],
    defaultProps: {
      rowLabels: ['X1', 'X2', 'X3'],
      columnLabels: ['X1', 'X2', 'X3'],
      values: [
        [1, 0.78, -0.35],
        [0.78, 1, -0.18],
        [-0.35, -0.18, 1],
      ],
    },
    props: [
      { name: 'rowLabels', type: 'readonly string[]', required: true, description: 'Nhãn hàng.' },
      { name: 'columnLabels', type: 'readonly string[]', required: true, description: 'Nhãn cột.' },
      { name: 'values', type: 'readonly (readonly number[])[]', required: true, description: 'Ma trận số liệu.' },
    ],
  },
  {
    id: 'RadarChartView',
    baseName: 'RadarChart',
    domain: 'charts',
    domainLabelVi: 'Biểu đồ & Thống kê',
    titleVi: 'Biểu đồ mạng nhện (Radar)',
    descriptionVi: 'So sánh đa tiêu chí trên các trục đồng tâm.',
    computePackages: ['faststats'],
    defaultProps: {
      axes: ['Tốc độ', 'Độ chính xác', 'Bộ nhớ', 'Ổn định', 'Mở rộng'],
      series: [
        { label: 'Thuật toán A', values: [88, 92, 74, 90, 82] },
        { label: 'Thuật toán B', values: [72, 80, 91, 78, 86] },
      ],
      maxValue: 100,
    },
    props: [
      { name: 'axes', type: 'readonly string[]', required: true, description: 'Tên các trục chỉ số.' },
      { name: 'series', type: 'readonly RadarSeriesSpec[]', required: true, description: 'Các chuỗi dữ liệu so sánh.' },
    ],
  },
  {
    id: 'PieDonutChartView',
    baseName: 'PieDonutChart',
    domain: 'charts',
    domainLabelVi: 'Biểu đồ & Thống kê',
    titleVi: 'Biểu đồ tròn / Vành khuyên (Donut)',
    descriptionVi: 'Biểu diễn cơ cấu tỷ trọng phần trăm của các thành phần.',
    computePackages: ['faststats'],
    defaultProps: {
      slices: [
        { label: 'Toán', value: 42 },
        { label: 'Vật lý', value: 28 },
        { label: 'Hóa học', value: 18 },
        { label: 'Tin học', value: 12 },
      ],
      centerLabel: '100%',
    },
    props: [{ name: 'slices', type: 'readonly PieDonutSlice[]', required: true, description: 'Các lát cắt dữ liệu.' }],
  },
];

export function getDomainCatalogItem(id: string): DomainCatalogItem | undefined {
  return DOMAIN_CATALOG_METADATA.find((item) => item.id === id || item.baseName === id);
}

export function getDomainCatalogByDomain(domain: CoreRendererDomain): readonly DomainCatalogItem[] {
  return DOMAIN_CATALOG_METADATA.filter((item) => item.domain === domain);
}
