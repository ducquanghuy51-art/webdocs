import type {
  BarChartBlockProps,
  DataTableBlockProps,
  DonutGaugeRingProps,
  KpiMetricTileProps,
  LineAreaChartProps,
  ProgressBenchmarkBarProps,
  ScatterPlotMatrixProps,
} from '../../../domains/charts';
import { escapeJsxString } from '../escape-jsx';
import type { PrimitiveRegistryEntry } from '../types';

export const barChartBlockEntry: PrimitiveRegistryEntry<any> = {
  id: 'bar-chart-block',
  componentName: 'BarChartBlock',
  title: 'Precision Bar Chart',
  category: 'data',
  origin: 'both',
  recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Biểu đồ cột dọc/ngang, nhóm hoặc chồng thuần SVG với nhãn số trực tiếp tabular-nums và mốc tham chiếu.',
  tags: ['chart', 'bar', 'column', 'svg', 'data', 'step-sync'],
  defaultProps: {
    title: 'Thông lượng suy luận theo kích thước batch',
    subtitle: 'So sánh FP16 vs. INT8 Quantization (req/s)',
    unit: '',
    orientation: 'vertical',
    variant: 'grouped',
    surface: 'editorial',
    categories: ['B=1', 'B=4', 'B=16', 'B=32'],
    series: [
      { id: 'fp16', label: 'FP16 Baseline', values: [42, 138, 390, 610] },
      { id: 'int8', label: 'INT8 TensorRT', values: [68, 224, 645, 980] },
    ],
    baseline: { value: 500, label: 'SLA 500 req/s' },
  } satisfies BarChartBlockProps,
  buildJsxSnippet: (props: BarChartBlockProps) =>
    `<BarChartBlock\n  title="${escapeJsxString(props.title ?? 'Biểu đồ cột')}"\n  orientation="${
      props.orientation ?? 'vertical'
    }"\n  variant="${props.variant ?? 'grouped'}"\n  surface="${
      props.surface ?? 'editorial'
    }"\n  categories={${JSON.stringify(props.categories)}}\n  series={${JSON.stringify(props.series, null, 2)}}\n/>`,
  buildMdxSnippet: (props: BarChartBlockProps) =>
    `<BarChartBlock title="${escapeJsxString(props.title ?? 'Biểu đồ cột')}" categories={${JSON.stringify(
      props.categories,
    )}} series={${JSON.stringify(props.series)}} />`,
};

export const lineAreaChartEntry: PrimitiveRegistryEntry<any> = {
  id: 'line-area-chart',
  componentName: 'LineAreaChart',
  title: 'Trend Line & Area Chart',
  category: 'data',
  origin: 'keynote',
  recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
  supportsStepSync: true,
  supportsMotionLineDraw: true,
  supportsMagicMove: true,
  summary: 'Biểu đồ đường & miền đa chuỗi thuần SVG dùng spline đơn điệu Fritsch–Carlson, vẽ nét Keynote Line Draw và nhãn cuối chuỗi.',
  tags: ['chart', 'line', 'area', 'trend', 'line-draw', 'svg'],
  defaultProps: {
    title: 'Độ chính xác hội tụ theo Epoch huấn luyện',
    subtitle: 'Tập kiểm định VN-Bench · Monotone Spline',
    unit: '%',
    curve: 'smooth',
    showArea: true,
    surface: 'editorial',
    labels: ['E1', 'E2', 'E4', 'E8', 'E12', 'E16'],
    series: [
      { id: 'ours', label: 'SlideNet v2', values: [58, 72, 83, 89.4, 92.8, 94.6] },
      { id: 'base', label: 'Transformer', values: [54, 65, 74, 80.5, 84.1, 86.2] },
    ],
    benchmark: { value: 90, label: 'Mục tiêu 90%' },
  } satisfies LineAreaChartProps,
  buildJsxSnippet: (props: LineAreaChartProps) =>
    `<LineAreaChart\n  title="${escapeJsxString(props.title ?? 'Xu hướng theo thời gian')}"\n  curve="${
      props.curve ?? 'smooth'
    }"\n  unit="${props.unit ?? ''}"\n  surface="${props.surface ?? 'editorial'}"\n  labels={${JSON.stringify(
      props.labels,
    )}}\n  series={${JSON.stringify(props.series, null, 2)}}\n/>`,
  buildMdxSnippet: (props: LineAreaChartProps) =>
    `<LineAreaChart title="${escapeJsxString(props.title ?? 'Xu hướng')}" labels={${JSON.stringify(
      props.labels,
    )}} series={${JSON.stringify(props.series)}} />`,
};

export const donutGaugeRingEntry: PrimitiveRegistryEntry<any> = {
  id: 'donut-gauge-ring',
  componentName: 'DonutGaugeRing',
  title: 'Keynote Ring & Arc Gauge',
  category: 'data',
  origin: 'keynote',
  recommendedSurfaces: ['kinetic', 'editorial', 'blueprint'],
  supportsStepSync: true,
  supportsMotionLineDraw: true,
  supportsMagicMove: true,
  summary: 'Vòng tròn tỷ trọng và đồng hồ bán nguyệt thuần SVG, số trung tâm chạy odometer roll kèm bảng phân rã tabular.',
  tags: ['chart', 'donut', 'gauge', 'ring', 'odometer', 'svg'],
  defaultProps: {
    title: 'Phân bổ thời gian trễ End-to-End',
    subtitle: 'P95 Request Latency Budget',
    mode: 'donut',
    unit: 'ms',
    centerValue: '42 ms',
    centerLabel: 'Tổng P95',
    surface: 'editorial',
    segments: [
      { id: 'compute', label: 'Model Inference', value: 21, detail: 'GPU Kernel' },
      { id: 'retrieval', label: 'Vector Search', value: 11, detail: 'HNSW Index' },
      { id: 'network', label: 'Edge Routing', value: 6, detail: 'TLS + Proxy' },
      { id: 'serialize', label: 'Serialization', value: 4, detail: 'JSON / Proto' },
    ],
  } satisfies DonutGaugeRingProps,
  buildJsxSnippet: (props: DonutGaugeRingProps) =>
    `<DonutGaugeRing\n  title="${escapeJsxString(props.title ?? 'Phân bổ tỷ trọng')}"\n  mode="${
      props.mode ?? 'donut'
    }"\n  unit="${props.unit ?? ''}"\n  centerLabel="${escapeJsxString(
      props.centerLabel ?? '',
    )}"\n  surface="${props.surface ?? 'editorial'}"\n  segments={${JSON.stringify(
      props.segments,
      null,
      2,
    )}}\n/>`,
  buildMdxSnippet: (props: DonutGaugeRingProps) =>
    `<DonutGaugeRing title="${escapeJsxString(props.title ?? 'Tỷ trọng')}" mode="${
      props.mode ?? 'donut'
    }" segments={${JSON.stringify(props.segments)}} />`,
};

export const scatterPlotMatrixEntry: PrimitiveRegistryEntry<any> = {
  id: 'scatter-plot-matrix',
  componentName: 'ScatterPlotMatrix',
  title: 'Scatter & Bubble Plot',
  category: 'data',
  origin: 'powerpoint',
  recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Biểu đồ phân tán 2D & bong bóng có đường hồi quy tuyến tính OLS (R²), vạch góc phần tư và nhãn chú thích ngoại lệ.',
  tags: ['chart', 'scatter', 'bubble', 'regression', 'svg'],
  defaultProps: {
    title: 'Tương quan Tham số & Độ chính xác',
    subtitle: 'Kích thước điểm biểu thị mức tiêu thụ VRAM',
    xLabel: 'Độ trễ P95',
    yLabel: 'Điểm đánh giá',
    xUnit: 'ms',
    yUnit: '%',
    showRegression: true,
    quadrantLines: { x: 45, y: 84 },
    surface: 'editorial',
    points: [
      { id: 'p1', label: 'Tiny-1B', x: 14, y: 74, size: 12, group: 'Compact' },
      { id: 'p2', label: 'Mini-3B', x: 24, y: 81, size: 22, group: 'Compact' },
      { id: 'p3', label: 'SlideNet-7B', x: 32, y: 92, size: 30, group: 'Proposed', highlight: true },
      { id: 'p4', label: 'Base-13B', x: 52, y: 86, size: 46, group: 'Baseline' },
      { id: 'p5', label: 'Large-34B', x: 74, y: 91, size: 70, group: 'Baseline', highlight: true },
      { id: 'p6', label: 'Ultra-70B', x: 92, y: 94, size: 95, group: 'Baseline' },
    ],
  } satisfies ScatterPlotMatrixProps,
  buildJsxSnippet: (props: ScatterPlotMatrixProps) =>
    `<ScatterPlotMatrix\n  title="${escapeJsxString(props.title ?? 'Phân tán 2D')}"\n  xLabel="${escapeJsxString(
      props.xLabel ?? 'X',
    )}"\n  yLabel="${escapeJsxString(props.yLabel ?? 'Y')}"\n  showRegression={${
      props.showRegression ?? true
    }}\n  surface="${props.surface ?? 'editorial'}"\n  points={${JSON.stringify(props.points, null, 2)}}\n/>`,
  buildMdxSnippet: (props: ScatterPlotMatrixProps) =>
    `<ScatterPlotMatrix title="${escapeJsxString(props.title ?? 'Phân tán')}" points={${JSON.stringify(
      props.points,
    )}} />`,
};

export const dataTableBlockEntry: PrimitiveRegistryEntry<any> = {
  id: 'data-table-block',
  componentName: 'DataTableBlock',
  title: 'Keynote Magic Table',
  category: 'data',
  origin: 'keynote',
  recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Bảng dữ liệu biên tập chỉ dùng đường ngang hairline, căn phải tabular-nums, micro-bar nội tuyến và nhấn hàng theo bước.',
  tags: ['table', 'data', 'keynote', 'tabular', 'step-sync'],
  defaultProps: {
    title: 'Bảng So sánh Kiến trúc Hệ thống',
    subtitle: 'Đo kiểm trên 10,000 truy vấn thực tế',
    surface: 'editorial',
    stepSync: true,
    columns: [
      { key: 'model', label: 'Phương pháp' },
      { key: 'accuracy', label: 'Độ chính xác', numeric: true, unit: '%', inlineBarMax: 100 },
      { key: 'latency', label: 'Độ trễ P95', numeric: true, unit: 'ms' },
      { key: 'memory', label: 'Bộ nhớ VRAM', numeric: true, unit: 'GB' },
    ],
    rows: [
      { id: 'r1', cells: { model: 'BM25 + Rerank', accuracy: 78.4, latency: 19, memory: 1.2 } },
      { id: 'r2', cells: { model: 'Dense Bi-Encoder', accuracy: 86.2, latency: 28, memory: 4.8 } },
      { id: 'r3', cells: { model: 'Cross-Encoder Large', accuracy: 91.5, latency: 84, memory: 14.6 } },
      {
        id: 'r4',
        emphasis: true,
        cells: { model: 'Hybrid SlideNet v2', accuracy: 94.6, latency: 32, memory: 6.4 },
      },
    ],
  } satisfies DataTableBlockProps,
  buildJsxSnippet: (props: DataTableBlockProps) =>
    `<DataTableBlock\n  title="${escapeJsxString(props.title ?? 'Bảng so sánh')}"\n  surface="${
      props.surface ?? 'editorial'
    }"\n  stepSync={${props.stepSync ?? false}}\n  columns={${JSON.stringify(
      props.columns,
      null,
      2,
    )}}\n  rows={${JSON.stringify(props.rows, null, 2)}}\n/>`,
  buildMdxSnippet: (props: DataTableBlockProps) =>
    `<DataTableBlock title="${escapeJsxString(props.title ?? 'Bảng dữ liệu')}" columns={${JSON.stringify(
      props.columns,
    )}} rows={${JSON.stringify(props.rows)}} />`,
};

export const kpiMetricTileEntry: PrimitiveRegistryEntry<any> = {
  id: 'kpi-metric-tile',
  componentName: 'KpiMetricTile',
  title: 'Executive KPI Metric',
  category: 'data',
  origin: 'keynote',
  recommendedSurfaces: ['kinetic', 'editorial', 'blueprint'],
  supportsStepSync: false,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Dải chỉ số KPI cấp lãnh đạo chuẩn Apple Keynote với odometer roll, mũi tên xu hướng tường minh và mini sparkline SVG.',
  tags: ['kpi', 'metrics', 'sparkline', 'odometer', 'keynote'],
  defaultProps: {
    surface: 'editorial',
    items: [
      {
        id: 'k1',
        label: 'Độ chính xác Top-1',
        value: '94.6%',
        delta: '+8.4%',
        trend: 'up',
        caption: 'So với baseline Q3',
        sparkline: [78, 81, 84, 88, 91, 94.6],
        highlight: true,
      },
      {
        id: 'k2',
        label: 'Độ trễ phản hồi P95',
        value: '32 ms',
        delta: '-41%',
        trend: 'up',
        caption: 'Mục tiêu SLA < 50 ms',
        sparkline: [68, 59, 51, 44, 37, 32],
      },
      {
        id: 'k3',
        label: 'Thông lượng đỉnh',
        value: '980 req/s',
        delta: '+1.6x',
        trend: 'up',
        caption: '1× GPU A10G FP8',
        sparkline: [390, 480, 610, 740, 860, 980],
      },
    ],
  } satisfies KpiMetricTileProps,
  buildJsxSnippet: (props: KpiMetricTileProps) =>
    `<KpiMetricTile\n  surface="${props.surface ?? 'editorial'}"\n  items={${JSON.stringify(
      props.items,
      null,
      2,
    )}}\n/>`,
  buildMdxSnippet: (props: KpiMetricTileProps) =>
    `<KpiMetricTile surface="${props.surface ?? 'editorial'}" items={${JSON.stringify(props.items)}} />`,
};

export const progressBenchmarkBarEntry: PrimitiveRegistryEntry<any> = {
  id: 'progress-benchmark-bar',
  componentName: 'ProgressBenchmarkBar',
  title: 'Benchmark Comparison Bars',
  category: 'data',
  origin: 'both',
  recommendedSurfaces: ['blueprint', 'kinetic', 'editorial'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Dải thanh so sánh hiệu năng/độ chính xác đa mô hình có mốc baseline nét đứt thẳng hàng và nhấn phương án dẫn đầu.',
  tags: ['benchmark', 'progress', 'comparison', 'ml', 'data'],
  defaultProps: {
    title: 'Đánh giá Hiệu năng Bộ giải Toán học (MATH-500)',
    subtitle: 'Pass@1 Zero-Shot · Cao hơn là tốt hơn',
    unit: '%',
    maxValue: 100,
    baseline: { value: 78, label: 'Chuẩn Human Baseline' },
    surface: 'blueprint',
    items: [
      { id: 'b1', label: 'SlideNet-7B Reasoning', meta: '7B · FP8', value: 89.4, highlight: true },
      { id: 'b2', label: 'OpenModel-32B', meta: '32B · FP16', value: 84.2 },
      { id: 'b3', label: 'Legacy Solver v1', meta: '13B · INT8', value: 76.8 },
      { id: 'b4', label: 'Compact Edge-3B', meta: '3B · INT4', value: 68.5 },
    ],
  } satisfies ProgressBenchmarkBarProps,
  buildJsxSnippet: (props: ProgressBenchmarkBarProps) =>
    `<ProgressBenchmarkBar\n  title="${escapeJsxString(props.title ?? 'So sánh Benchmark')}"\n  unit="${
      props.unit ?? '%'
    }"\n  surface="${props.surface ?? 'blueprint'}"\n  items={${JSON.stringify(props.items, null, 2)}}\n/>`,
  buildMdxSnippet: (props: ProgressBenchmarkBarProps) =>
    `<ProgressBenchmarkBar title="${escapeJsxString(props.title ?? 'Benchmark')}" unit="${
      props.unit ?? '%'
    }" items={${JSON.stringify(props.items)}} />`,
};
