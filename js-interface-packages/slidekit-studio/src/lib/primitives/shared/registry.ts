import type {
  PrimitiveCategory,
  PrimitiveRegistryEntry,
} from './types';
import type {
  EquationDerivationProps,
  MathBlockProps,
} from '../typography';
import type {
  CodeBlockProps,
} from '../code';
import type { DiffCodeBlockProps, TerminalBlockProps } from '../../domains/code';
import type {
  BlueprintSpecSheetProps,
  DiagramFrameProps,
  EditorialTheoremCardProps,
  LiquidGlassPanelProps,
} from '../surfaces';
import type {
  CalloutBoxProps,
  FootnoteReferenceBarProps,
  QuotePullBlockProps,
  StepItemProps,
  SumiInkAnnotationProps,
} from '../overlays';
import type { FocusSpotlightLensProps } from '../effects';
import type {
  BarChartBlockProps,
  DataTableBlockProps,
  DonutGaugeRingProps,
  KpiMetricTileProps,
  LineAreaChartProps,
  ProgressBenchmarkBarProps,
  ScatterPlotMatrixProps,
} from '../../domains/charts';
import type {
  ConnectorAnnotationProps,
  CycleRadialDiagramProps,
  HierarchyTreeGraphProps,
  MatrixQuadrant2x2Props,
  ProcessChevronFlowProps,
  TimelineRailProps,
  VennOverlapDiagramProps,
} from '../diagrams';
import type {
  BeforeAfterCompareProps,
  DeviceMockupFrameProps,
  MediaMaskFrameProps,
} from '../media';
import type {
  ArchitectureNodeCanvasProps,
  BentoShowcaseGridProps,
  LiveFormulaInspectorProps,
  MarginaliaLayoutProps,
} from '../signatures';

function escapeJsxString(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

export const PRIMITIVE_REGISTRY: PrimitiveRegistryEntry<any>[] = [
  {
    id: 'math-block',
    componentName: 'MathBlock',
    title: 'KaTeX Formula Block',
    category: 'core',
    origin: 'academic',
    recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
    supportsStepSync: false,
    supportsMotionLineDraw: true,
    supportsMagicMove: true,
    summary: 'Hiển thị công thức LaTeX sắc nét bằng KaTeX (display & inline), đánh số phương trình và bắt lỗi an toàn.',
    tags: ['katex', 'math', 'latex', 'equation', 'core'],
    defaultProps: {
      formula: String.raw`\sum_{k=1}^{n} k = \frac{n(n+1)}{2}, \quad T(n) = T\!\left(\frac{n}{2}\right) + \mathcal{O}(1)`,
      displayMode: true,
      equationNumber: '(1.1)',
      label: 'Hệ thức truy hồi tìm kiếm nhị phân',
      surface: 'editorial',
    } satisfies MathBlockProps,
    datasetPresets: [
      {
        id: 'attention',
        label: 'Scaled Dot-Product Attention',
        props: {
          formula: String.raw`\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\!\left(\frac{QK^{\top}}{\sqrt{d_k}}\right)V`,
          equationNumber: '(3.1)',
          label: 'Cơ chế Attention trong Transformer',
        },
      },
      {
        id: 'bayes',
        label: 'Định lý Bayes',
        props: {
          formula: String.raw`P(\theta \mid \mathcal{D}) = \frac{P(\mathcal{D} \mid \theta)\,P(\theta)}{\int P(\mathcal{D} \mid \theta')\,P(\theta')\,d\theta'}`,
          equationNumber: '(2.4)',
          label: 'Phân phối hậu nghiệm Bayes',
        },
      },
    ],
    buildJsxSnippet: (props: MathBlockProps) =>
      `<MathBlock\n  formula={String.raw\`${props.formula}\`}\n  displayMode={${props.displayMode ?? true}}${
        props.equationNumber ? `\n  equationNumber="${escapeJsxString(props.equationNumber)}"` : ''
      }${props.label ? `\n  label="${escapeJsxString(props.label)}"` : ''}${
        props.surface && props.surface !== 'inherit' ? `\n  surface="${props.surface}"` : ''
      }\n/>`,
    buildMdxSnippet: (props: MathBlockProps) =>
      `<MathBlock formula={String.raw\`${props.formula}\`}${
        props.equationNumber ? ` equationNumber="${escapeJsxString(props.equationNumber)}"` : ''
      }${props.surface && props.surface !== 'inherit' ? ` surface="${props.surface}"` : ''} />`,
  },
  {
    id: 'equation-derivation',
    componentName: 'EquationDerivation',
    title: 'Stepped Proof Derivation',
    category: 'core',
    origin: 'academic',
    recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Chuỗi biến đổi toán học căn thẳng trục dấu quan hệ, kèm cột giải thích từng bước đồng bộ StepContext.',
    tags: ['katex', 'proof', 'derivation', 'align', 'step-sync'],
    defaultProps: {
      title: 'Giải hệ thức truy hồi Tìm kiếm Nhị phân',
      subtitle: 'Proof 1.2',
      surface: 'editorial',
      stepSync: true,
      steps: [
        {
          lhs: String.raw`T(n)`,
          operator: '=',
          rhs: String.raw`T(n/2) + c`,
          reason: 'Chia đôi không gian tìm kiếm ở mỗi bước lặp',
        },
        {
          lhs: '',
          operator: '=',
          rhs: String.raw`T(n/4) + 2c`,
          reason: 'Khai triển đệ quy lần thứ nhất',
        },
        {
          lhs: '',
          operator: '=',
          rhs: String.raw`T(n / 2^k) + k \cdot c`,
          reason: 'Quy nạp sau k bước phân rã liên tiếp',
        },
        {
          lhs: String.raw`T(n)`,
          operator: '=',
          rhs: String.raw`T(1) + c \log_2 n = \mathcal{O}(\log n)`,
          reason: 'Điều kiện dừng tại k = log₂(n)',
          highlight: true,
        },
      ],
    } satisfies EquationDerivationProps,
    buildJsxSnippet: (props: EquationDerivationProps) =>
      `<EquationDerivation\n  title="${escapeJsxString(props.title ?? 'Chứng minh từng bước')}"\n  surface="${
        props.surface ?? 'editorial'
      }"\n  stepSync={${props.stepSync ?? true}}\n  steps={${JSON.stringify(props.steps, null, 2)}}\n/>`,
    buildMdxSnippet: (props: EquationDerivationProps) =>
      `<EquationDerivation\n  title="${escapeJsxString(props.title ?? 'Chứng minh từng bước')}"\n  surface="${
        props.surface ?? 'editorial'
      }"\n  steps={${JSON.stringify(props.steps, null, 2)}}\n/>`,
  },
  {
    id: 'code-block',
    componentName: 'CodeBlock',
    title: 'Syntax Code Stage',
    category: 'core',
    origin: 'keynote',
    recommendedSurfaces: ['kinetic', 'blueprint', 'editorial'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Khối mã nguồn có tô màu cú pháp thuần TS, đánh số dòng tabular và thanh spotlight trượt spring theo bước.',
    tags: ['code', 'syntax', 'spotlight', 'step-sync', 'programming'],
    defaultProps: {
      filename: 'binarySearch.ts',
      language: 'typescript',
      highlightLines: '3-5',
      surface: 'kinetic',
      syntaxHighlight: true,
      code: `function binarySearch(arr: number[], target: number): number {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    } satisfies CodeBlockProps,
    buildJsxSnippet: (props: CodeBlockProps) =>
      `<CodeBlock\n  filename="${escapeJsxString(props.filename ?? 'example.ts')}"\n  language="${
        props.language ?? 'typescript'
      }"\n  surface="${props.surface ?? 'kinetic'}"\n  highlightLines="${
        typeof props.highlightLines === 'string'
          ? props.highlightLines
          : (props.highlightLines ?? []).join(', ')
      }"\n  code={\`${props.code.replace(/`/g, '\\`')}\`}\n/>`,
    buildMdxSnippet: (props: CodeBlockProps) =>
      `<CodeBlock\n  filename="${escapeJsxString(props.filename ?? 'example.ts')}"\n  language="${
        props.language ?? 'typescript'
      }"\n  surface="${props.surface ?? 'kinetic'}"\n  code={\`${props.code.replace(/`/g, '\\`')}\`}\n/>`,
  },
  {
    id: 'diff-code-block',
    componentName: 'DiffCodeBlock',
    title: 'Before / After Code Diff',
    category: 'core',
    origin: 'keynote',
    recommendedSurfaces: ['kinetic', 'blueprint', 'editorial'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'So sánh mã nguồn Trước/Sau theo chế độ Unified hoặc Split, tô màu cú pháp và đồng bộ nhấn dòng xóa/thêm theo bước.',
    tags: ['diff', 'refactor', 'code', 'comparison', 'step-sync'],
    defaultProps: {
      filename: 'midpoint.ts',
      language: 'typescript',
      mode: 'unified',
      surface: 'kinetic',
      stepSync: true,
      beforeCode: `function midpoint(lo: number, hi: number): number {
  // Có thể tràn số nguyên 32-bit khi lo + hi lớn
  return Math.floor((lo + hi) / 2);
}`,
      afterCode: `function midpoint(lo: number, hi: number): number {
  // An toàn tuyệt đối với chỉ số mảng lớn
  return lo + ((hi - lo) >>> 1);
}`,
    } satisfies DiffCodeBlockProps,
    buildJsxSnippet: (props: DiffCodeBlockProps) =>
      `<DiffCodeBlock\n  filename="${escapeJsxString(props.filename ?? 'refactor.ts')}"\n  language="${
        props.language ?? 'typescript'
      }"\n  mode="${props.mode ?? 'unified'}"\n  surface="${props.surface ?? 'kinetic'}"\n  beforeCode={\`${(
        props.beforeCode ?? ''
      ).replace(/`/g, '\\`')}\`}\n  afterCode={\`${(props.afterCode ?? '').replace(/`/g, '\\`')}\`}\n/>`,
    buildMdxSnippet: (props: DiffCodeBlockProps) =>
      `<DiffCodeBlock\n  filename="${escapeJsxString(props.filename ?? 'refactor.ts')}"\n  mode="${
        props.mode ?? 'unified'
      }"\n  surface="${props.surface ?? 'kinetic'}"\n  beforeCode={\`${(
        props.beforeCode ?? ''
      ).replace(/`/g, '\\`')}\`}\n  afterCode={\`${(props.afterCode ?? '').replace(/`/g, '\\`')}\`}\n/>`,
  },
  {
    id: 'terminal-block',
    componentName: 'TerminalBlock',
    title: 'Precision CLI & Output',
    category: 'core',
    origin: 'keynote',
    recommendedSurfaces: ['kinetic', 'blueprint', 'editorial'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Khối dòng lệnh & REPL tối giản chuẩn keynote kỹ thuật, phân lớp prompt/stdout/stderr/exit-code rõ ràng.',
    tags: ['terminal', 'cli', 'shell', 'output', 'step-sync'],
    defaultProps: {
      title: 'Kiểm thử Primitives Engine',
      cwd: '~/slide-kit',
      shell: 'zsh',
      exitCode: 0,
      surface: 'kinetic',
      stepSync: true,
      entries: [
        { kind: 'command', text: 'npx tsx --test tests/lib/primitives/primitives.test.ts', step: 1 },
        { kind: 'info', text: '▶ Chạy bộ kiểm thử đơn vị Primitives System v2...', step: 1 },
        { kind: 'success', text: '✔ 12/12 tests passed (18.4ms)', step: 2 },
        { kind: 'command', text: 'npm run build', step: 3 },
        { kind: 'stdout', text: 'dist/index.html   0.92 kB │ gzip: 0.48 kB', step: 3 },
        { kind: 'success', text: '✓ Built cleanly in 1.42s', step: 3 },
      ],
    } satisfies TerminalBlockProps,
    buildJsxSnippet: (props: TerminalBlockProps) =>
      `<TerminalBlock\n  title="${escapeJsxString(props.title ?? 'CLI Output')}"\n  cwd="${escapeJsxString(
        props.cwd ?? '~/project',
      )}"\n  shell="${props.shell ?? 'zsh'}"${
        typeof props.exitCode === 'number' ? `\n  exitCode={${props.exitCode}}` : ''
      }\n  surface="${props.surface ?? 'kinetic'}"\n  entries={${JSON.stringify(props.entries ?? [], null, 2)}}\n/>`,
    buildMdxSnippet: (props: TerminalBlockProps) =>
      `<TerminalBlock\n  title="${escapeJsxString(props.title ?? 'CLI Output')}"\n  surface="${
        props.surface ?? 'kinetic'
      }"\n  exitCode={${props.exitCode ?? 0}}\n  entries={${JSON.stringify(props.entries ?? [], null, 2)}}\n/>`,
  },
  {
    id: 'step-item',
    componentName: 'StepItem',
    title: 'Step Choreography Wrapper',
    category: 'core',
    origin: 'both',
    recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: false,
    summary: 'Khối đồng bộ xuất hiện theo StepContext, hỗ trợ cả 4 chế độ cơ bản và toàn bộ 42 hiệu ứng Animation Engine v2.',
    tags: ['step', 'build-order', 'animation', 'core'],
    defaultProps: {
      order: 1,
      mode: 'highlight',
      children: 'Bước 01 — Thiết lập bất biến vòng lặp',
    } satisfies StepItemProps,
    buildJsxSnippet: (props: StepItemProps) =>
      `<StepItem order={${props.order}}${
        props.animation ? ` animation="${props.animation}"` : ` mode="${props.mode ?? 'fade-up'}"`
      }>\n  {/* Nội dung xuất hiện theo bước */}\n</StepItem>`,
    buildMdxSnippet: (props: StepItemProps) =>
      `<StepItem order={${props.order}}${
        props.animation ? ` animation="${props.animation}"` : ` mode="${props.mode ?? 'fade-up'}"`
      }>\n  Nội dung bước ${props.order}\n</StepItem>`,
  },
  {
    id: 'diagram-frame',
    componentName: 'DiagramFrame',
    title: 'Figure & Diagram Canvas',
    category: 'core',
    origin: 'academic',
    recommendedSurfaces: ['blueprint', 'editorial', 'kinetic'],
    supportsStepSync: false,
    supportsMotionLineDraw: true,
    supportsMagicMove: true,
    summary: 'Khung khóa tỷ lệ cho đồ thị SVG/Canvas không xô lệch bố cục 1280×720, tùy chọn lưới tọa độ và chú thích hình học.',
    tags: ['diagram', 'svg', 'figure', 'grid', 'aspect-ratio'],
    defaultProps: {
      aspectRatio: '16/9',
      figureNumber: 'Fig. 1.2',
      caption: 'Chiếu trực giao véc-tơ trên mặt phẳng chuẩn hóa',
      source: 'Scale 1:1',
      showGrid: true,
      surface: 'blueprint',
      children: null,
    } satisfies DiagramFrameProps,
    buildJsxSnippet: (props: DiagramFrameProps) =>
      `<DiagramFrame\n  aspectRatio="${String(props.aspectRatio ?? '16/9')}"\n  figureNumber="${escapeJsxString(
        props.figureNumber ?? 'Fig. 1.1',
      )}"\n  caption="${escapeJsxString(props.caption ?? '')}"${
        props.showGrid ? '\n  showGrid' : ''
      }${props.surface && props.surface !== 'inherit' ? `\n  surface="${props.surface}"` : ''}\n>\n  {/* SVG hoặc Canvas minh họa */}\n</DiagramFrame>`,
    buildMdxSnippet: (props: DiagramFrameProps) =>
      `<DiagramFrame aspectRatio="${String(props.aspectRatio ?? '16/9')}" figureNumber="${escapeJsxString(
        props.figureNumber ?? 'Fig. 1.1',
      )}" caption="${escapeJsxString(props.caption ?? '')}"${props.showGrid ? ' showGrid' : ''}>\n  {/* SVG */}\n</DiagramFrame>`,
  },

  // ==========================================================================
  // P2: PowerPoint & Keynote Data Visualization Primitives (7 components)
  // ==========================================================================
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },

  // ==========================================================================
  // P3: PowerPoint SmartArt & Keynote Diagramming Primitives (7 components)
  // ==========================================================================
  {
    id: 'process-chevron-flow',
    componentName: 'ProcessChevronFlow',
    title: 'SmartArt Process Flow',
    category: 'diagrams',
    origin: 'powerpoint',
    recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Chuỗi 3–6 bước quy trình ngang/dọc với mũi tên hình học mảnh và chuyển trạng thái completed → active → upcoming theo StepContext.',
    tags: ['smartart', 'process', 'workflow', 'steps', 'step-sync'],
    defaultProps: {
      title: 'Quy trình Biên dịch & Tối ưu Slide MDX',
      subtitle: '4 giai đoạn xử lý tuyến tính',
      orientation: 'horizontal',
      surface: 'editorial',
      stepSync: true,
      steps: [
        { id: 's1', label: 'Phân tách MDX', description: 'Tách frontmatter & ranh giới ---', meta: '1.2 ms' },
        { id: 's2', label: 'Biên dịch AST', description: 'Chuyển đổi KaTeX & code blocks', meta: '8.4 ms' },
        { id: 's3', label: 'Ánh xạ Stage', description: 'Khóa tỷ lệ 1280×720 & Tokens', meta: '0.6 ms' },
        { id: 's4', label: 'Trình chiếu / PDF', description: 'Đồng bộ StepContext & Print', meta: '60 fps' },
      ],
    } satisfies ProcessChevronFlowProps,
    buildJsxSnippet: (props: ProcessChevronFlowProps) =>
      `<ProcessChevronFlow\n  title="${escapeJsxString(props.title ?? 'Quy trình')}"\n  orientation="${
        props.orientation ?? 'horizontal'
      }"\n  surface="${props.surface ?? 'editorial'}"\n  steps={${JSON.stringify(props.steps, null, 2)}}\n/>`,
    buildMdxSnippet: (props: ProcessChevronFlowProps) =>
      `<ProcessChevronFlow title="${escapeJsxString(props.title ?? 'Quy trình')}" steps={${JSON.stringify(
        props.steps,
      )}} />`,
  },
  {
    id: 'hierarchy-tree-graph',
    componentName: 'HierarchyTreeGraph',
    title: 'SmartArt Hierarchy Tree',
    category: 'diagrams',
    origin: 'powerpoint',
    recommendedSurfaces: ['blueprint', 'editorial', 'kinetic'],
    supportsStepSync: true,
    supportsMotionLineDraw: true,
    supportsMagicMove: true,
    summary: 'Sơ đồ cây phân cấp tự động tính tọa độ Reingold–Tilford thuần TS với dây nối Bezier/Vuông góc vẽ bằng SvgPathDraw.',
    tags: ['smartart', 'tree', 'hierarchy', 'ast', 'svg', 'line-draw'],
    defaultProps: {
      title: 'Kiến trúc Cây Thành phần SlideKit',
      subtitle: 'Reingold–Tilford Layout · SvgPathDraw',
      edgeStyle: 'bezier',
      surface: 'blueprint',
      root: {
        id: 'root',
        label: 'SlideStage',
        subtitle: '1280×720',
        accent: true,
        children: [
          {
            id: 'eng',
            label: 'Engine',
            subtitle: 'Step & Motion',
            children: [
              { id: 'tr', label: 'Transitions', subtitle: '32 presets' },
              { id: 'an', label: 'Animations', subtitle: '42 presets' },
            ],
          },
          {
            id: 'prim',
            label: 'Primitives',
            subtitle: 'Surface Tokens',
            children: [
              { id: 'dat', label: 'Data Charts', subtitle: 'Pure SVG' },
              { id: 'dia', label: 'Diagrams', subtitle: 'SmartArt' },
            ],
          },
        ],
      },
    } satisfies HierarchyTreeGraphProps,
    buildJsxSnippet: (props: HierarchyTreeGraphProps) =>
      `<HierarchyTreeGraph\n  title="${escapeJsxString(props.title ?? 'Sơ đồ cây')}"\n  edgeStyle="${
        props.edgeStyle ?? 'bezier'
      }"\n  surface="${props.surface ?? 'blueprint'}"\n  root={${JSON.stringify(props.root, null, 2)}}\n/>`,
    buildMdxSnippet: (props: HierarchyTreeGraphProps) =>
      `<HierarchyTreeGraph title="${escapeJsxString(props.title ?? 'Sơ đồ cây')}" root={${JSON.stringify(
        props.root,
      )}} />`,
  },
  {
    id: 'cycle-radial-diagram',
    componentName: 'CycleRadialDiagram',
    title: 'SmartArt Cycle Loop',
    category: 'diagrams',
    origin: 'powerpoint',
    recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
    supportsStepSync: true,
    supportsMotionLineDraw: true,
    supportsMagicMove: true,
    summary: 'Sơ đồ chu trình 3–6 pha bố trí tròn chính xác theo lượng giác, mũi tên cung tròn nối tiếp và danh sách pha đồng bộ bước.',
    tags: ['smartart', 'cycle', 'loop', 'radial', 'svg'],
    defaultProps: {
      title: 'Vòng lặp Kiểm định Chất lượng Trình chiếu',
      subtitle: 'Cải tiến liên tục theo chu kỳ khép kín',
      centerLabel: 'Ultra Loop',
      centerSubtitle: '4 Pha',
      surface: 'editorial',
      stages: [
        { id: 'c1', label: 'Thiết kế Token', detail: 'Khóa tỷ lệ & tương phản WCAG' },
        { id: 'c2', label: 'Xây dựng SVG', detail: 'Thuần React + Motion, 0 thư viện nặng' },
        { id: 'c3', label: 'Kiểm thử Thực tế', detail: 'Đo tràn khung trên Chromium 1440×900' },
        { id: 'c4', label: 'Tinh chỉnh Chi tiết', detail: 'Loại bỏ va chạm nhãn & lệch trục' },
      ],
    } satisfies CycleRadialDiagramProps,
    buildJsxSnippet: (props: CycleRadialDiagramProps) =>
      `<CycleRadialDiagram\n  title="${escapeJsxString(props.title ?? 'Chu trình')}"\n  centerLabel="${escapeJsxString(
        props.centerLabel ?? 'Chu trình',
      )}"\n  surface="${props.surface ?? 'editorial'}"\n  stages={${JSON.stringify(props.stages, null, 2)}}\n/>`,
    buildMdxSnippet: (props: CycleRadialDiagramProps) =>
      `<CycleRadialDiagram title="${escapeJsxString(props.title ?? 'Chu trình')}" stages={${JSON.stringify(
        props.stages,
      )}} />`,
  },
  {
    id: 'matrix-quadrant-2x2',
    componentName: 'MatrixQuadrant2x2',
    title: 'Strategic 2×2 Quadrant',
    category: 'diagrams',
    origin: 'powerpoint',
    recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Ma trận chiến lược 4 góc phần tư với hai trục định hướng, nhãn vùng tinh tế và các điểm neo tọa độ (x, y) chuẩn hóa.',
    tags: ['matrix', 'quadrant', '2x2', 'strategy', 'svg'],
    defaultProps: {
      title: 'Ma trận Đánh đổi Hiệu năng & Chi phí Triển khai',
      subtitle: 'Định vị kiến trúc mô hình suy luận',
      xAxis: 'Hiệu quả Chi phí',
      yAxis: 'Độ chính xác Suy luận',
      quadrants: ['Chính xác cao · Đắt', 'Vùng Tối ưu ★', 'Cần nâng cấp', 'Nhanh · Cơ bản'],
      surface: 'editorial',
      items: [
        { id: 'q1', label: 'SlideNet-7B FP8', x: 78, y: 86, highlight: true },
        { id: 'q2', label: 'Frontier-70B', x: 24, y: 90 },
        { id: 'q3', label: 'Distill-3B', x: 84, y: 42 },
        { id: 'q4', label: 'Legacy-13B', x: 34, y: 36 },
      ],
    } satisfies MatrixQuadrant2x2Props,
    buildJsxSnippet: (props: MatrixQuadrant2x2Props) =>
      `<MatrixQuadrant2x2\n  title="${escapeJsxString(props.title ?? 'Ma trận 2×2')}"\n  xAxis="${escapeJsxString(
        props.xAxis,
      )}"\n  yAxis="${escapeJsxString(props.yAxis)}"\n  quadrants={${JSON.stringify(
        props.quadrants,
      )}}\n  items={${JSON.stringify(props.items, null, 2)}}\n/>`,
    buildMdxSnippet: (props: MatrixQuadrant2x2Props) =>
      `<MatrixQuadrant2x2 xAxis="${escapeJsxString(props.xAxis)}" yAxis="${escapeJsxString(
        props.yAxis,
      )}" quadrants={${JSON.stringify(props.quadrants)}} items={${JSON.stringify(props.items)}} />`,
  },
  {
    id: 'venn-overlap-diagram',
    componentName: 'VennOverlapDiagram',
    title: 'Analytical Venn Diagram',
    category: 'diagrams',
    origin: 'powerpoint',
    recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Sơ đồ Venn 2 tập hoặc 3 tập thuần SVG với độ trong suốt quang học sạch trên cả nền sáng & tối, vùng giao điểm nhấn rõ.',
    tags: ['venn', 'sets', 'relationship', 'overlap', 'svg'],
    defaultProps: {
      title: 'Điểm giao thoa của SlideKit Primitives v2',
      subtitle: 'Kết hợp Sư phạm, Kỹ thuật & Thẩm mỹ',
      intersectionLabel: 'SlideKit v2',
      intersectionDetail: '1280×720',
      surface: 'editorial',
      sets: [
        { id: 'v1', label: 'Sư phạm Học thuật', items: ['KaTeX chính xác', 'StepContext'] },
        { id: 'v2', label: 'Đồ họa Keynote', items: ['Thuần SVG sắc nét', 'Magic Move'] },
        { id: 'v3', label: 'Kỹ thuật React', items: ['TypeScript strict', 'MDX sẵn sàng'] },
      ],
    } satisfies VennOverlapDiagramProps,
    buildJsxSnippet: (props: VennOverlapDiagramProps) =>
      `<VennOverlapDiagram\n  title="${escapeJsxString(props.title ?? 'Sơ đồ Venn')}"\n  intersectionLabel="${escapeJsxString(
        props.intersectionLabel,
      )}"\n  surface="${props.surface ?? 'editorial'}"\n  sets={${JSON.stringify(props.sets, null, 2)}}\n/>`,
    buildMdxSnippet: (props: VennOverlapDiagramProps) =>
      `<VennOverlapDiagram intersectionLabel="${escapeJsxString(
        props.intersectionLabel,
      )}" sets={${JSON.stringify(props.sets)}} />`,
  },
  {
    id: 'timeline-rail',
    componentName: 'TimelineRail',
    title: 'Milestone Timeline Rail',
    category: 'diagrams',
    origin: 'keynote',
    recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
    supportsStepSync: true,
    supportsMotionLineDraw: true,
    supportsMagicMove: true,
    summary: 'Trục thời gian ngang so le trên/dưới hoặc dọc theo mốc tabular-nums, thanh tiến trình động đồng bộ StepContext.',
    tags: ['timeline', 'roadmap', 'milestones', 'keynote', 'step-sync'],
    defaultProps: {
      title: 'Lộ trình Phát triển Kiến trúc Primitives',
      subtitle: 'Từ nền tảng lõi đến hệ sinh thái 36 thành phần',
      orientation: 'horizontal',
      surface: 'editorial',
      stepSync: true,
      milestones: [
        { id: 'm1', date: 'P1', title: 'Core & Tokens', detail: 'KaTeX, Tokenizer & 3 bề mặt', phase: 'Done' },
        { id: 'm2', date: 'P2', title: 'Data Charts', detail: '7 biểu đồ & bảng thuần SVG', phase: 'Done' },
        { id: 'm3', date: 'P3', title: 'SmartArt & Media', detail: '13 khối sơ đồ & khung trình diễn', phase: 'Active', highlight: true },
        { id: 'm4', date: 'P4', title: '9 Signatures', detail: 'Knuth, Liquid Glass & CAD DAG', phase: 'Next' },
      ],
    } satisfies TimelineRailProps,
    buildJsxSnippet: (props: TimelineRailProps) =>
      `<TimelineRail\n  title="${escapeJsxString(props.title ?? 'Lộ trình')}"\n  orientation="${
        props.orientation ?? 'horizontal'
      }"\n  surface="${props.surface ?? 'editorial'}"\n  milestones={${JSON.stringify(props.milestones, null, 2)}}\n/>`,
    buildMdxSnippet: (props: TimelineRailProps) =>
      `<TimelineRail title="${escapeJsxString(props.title ?? 'Lộ trình')}" milestones={${JSON.stringify(
        props.milestones,
      )}} />`,
  },
  {
    id: 'connector-annotation',
    componentName: 'ConnectorAnnotation',
    title: 'Vector Callout & Brace',
    category: 'diagrams',
    origin: 'both',
    recommendedSurfaces: ['blueprint', 'editorial', 'kinetic'],
    supportsStepSync: true,
    supportsMotionLineDraw: true,
    supportsMagicMove: false,
    summary: 'Lớp phủ mũi tên thẳng/cong/gấp khúc và ngoặc nhọn {} vẽ bằng SvgPathDraw giúp chú thích trực tiếp lên sơ đồ hoặc mã nguồn.',
    tags: ['connector', 'arrow', 'brace', 'annotation', 'callout', 'svg'],
    defaultProps: {
      width: 520,
      height: 180,
      surface: 'blueprint',
      annotations: [
        {
          id: 'a1',
          kind: 'curved',
          from: { x: 96, y: 120 },
          to: { x: 240, y: 54 },
          label: 'O(log n) giảm dần',
          step: 1,
        },
        {
          id: 'a2',
          kind: 'brace',
          from: { x: 300, y: 128 },
          to: { x: 472, y: 128 },
          label: 'Vùng hội tụ ổn định',
          step: 2,
        },
      ],
    } satisfies ConnectorAnnotationProps,
    buildJsxSnippet: (props: ConnectorAnnotationProps) =>
      `<ConnectorAnnotation\n  width={${props.width ?? 520}}\n  height={${props.height ?? 180}}\n  surface="${
        props.surface ?? 'blueprint'
      }"\n  annotations={${JSON.stringify(props.annotations, null, 2)}}\n/>`,
    buildMdxSnippet: (props: ConnectorAnnotationProps) =>
      `<ConnectorAnnotation annotations={${JSON.stringify(props.annotations)}} />`,
  },

  // ==========================================================================
  // P3: Keynote Media Framing & Editorial Blocks (6 components)
  // ==========================================================================
  {
    id: 'media-mask-frame',
    componentName: 'MediaMaskFrame',
    title: 'Keynote Masked Media',
    category: 'media',
    origin: 'keynote',
    recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
    supportsStepSync: false,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Khung hình ảnh/minh họa khóa tỷ lệ 16:9, 4:3, 1:1, Golden Ratio kèm mặt nạ hình học (Arch, Chamfer, Diagonal, Circle) & chú thích.',
    tags: ['media', 'mask', 'frame', 'keynote', 'aspect-ratio'],
    defaultProps: {
      shape: 'arch',
      aspectRatio: '16/9',
      caption: 'Hình minh họa mặt cắt sóng giao thoa chuẩn hóa',
      credit: 'SlideKit Studio',
      surface: 'editorial',
    } satisfies MediaMaskFrameProps,
    buildJsxSnippet: (props: MediaMaskFrameProps) =>
      `<MediaMaskFrame\n  shape="${props.shape ?? 'rounded'}"\n  aspectRatio="${String(
        props.aspectRatio ?? '16/9',
      )}"\n  caption="${escapeJsxString(props.caption ?? '')}"\n  surface="${
        props.surface ?? 'editorial'
      }"\n>\n  {/* Ảnh hoặc đồ họa SVG */}\n</MediaMaskFrame>`,
    buildMdxSnippet: (props: MediaMaskFrameProps) =>
      `<MediaMaskFrame shape="${props.shape ?? 'rounded'}" caption="${escapeJsxString(
        props.caption ?? '',
      )}" />`,
  },
  {
    id: 'device-mockup-frame',
    componentName: 'DeviceMockupFrame',
    title: 'Minimalist Device Frame',
    category: 'media',
    origin: 'keynote',
    recommendedSurfaces: ['kinetic', 'blueprint', 'editorial'],
    supportsStepSync: false,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Khung thiết bị vectơ tối giản (Browser, Laptop, Phone, Tablet) đường nét siêu mảnh tôn nội dung sản phẩm bên trong.',
    tags: ['device', 'mockup', 'browser', 'laptop', 'phone', 'keynote'],
    defaultProps: {
      device: 'browser',
      title: 'studio.slidekit.dev/preview',
      meta: '1280×720',
      surface: 'kinetic',
      children: null,
    } satisfies DeviceMockupFrameProps,
    buildJsxSnippet: (props: DeviceMockupFrameProps) =>
      `<DeviceMockupFrame\n  device="${props.device ?? 'browser'}"\n  title="${escapeJsxString(
        props.title ?? 'app.slidekit.dev',
      )}"\n  surface="${props.surface ?? 'kinetic'}"\n>\n  {/* Giao diện sản phẩm */}\n</DeviceMockupFrame>`,
    buildMdxSnippet: (props: DeviceMockupFrameProps) =>
      `<DeviceMockupFrame device="${props.device ?? 'browser'}" title="${escapeJsxString(
        props.title ?? 'app.slidekit.dev',
      )}">\n  {/* Nội dung màn hình */}\n</DeviceMockupFrame>`,
  },
  {
    id: 'before-after-compare',
    componentName: 'BeforeAfterCompare',
    title: 'Split Comparison Lens',
    category: 'media',
    origin: 'keynote',
    recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Thấu kính so sánh Trước / Sau hỗ trợ kéo tay trực tiếp, bàn phím và tự động trượt rèm theo StepContext (50/50 khi in PDF).',
    tags: ['compare', 'before-after', 'wipe', 'slider', 'keynote'],
    defaultProps: {
      title: 'So sánh Kiến trúc Trước & Sau Tối ưu',
      beforeLabel: 'Trước (FP32)',
      afterLabel: 'Sau (INT8)',
      initialPosition: 50,
      surface: 'editorial',
      before: null,
      after: null,
    } satisfies BeforeAfterCompareProps,
    buildJsxSnippet: (props: BeforeAfterCompareProps) =>
      `<BeforeAfterCompare\n  title="${escapeJsxString(props.title ?? 'So sánh Trước / Sau')}"\n  beforeLabel="${escapeJsxString(
        props.beforeLabel ?? 'Trước',
      )}"\n  afterLabel="${escapeJsxString(props.afterLabel ?? 'Sau')}"\n  before={/* Nội dung trước */}\n  after={/* Nội dung sau */}\n/>`,
    buildMdxSnippet: (props: BeforeAfterCompareProps) =>
      `<BeforeAfterCompare beforeLabel="${escapeJsxString(
        props.beforeLabel ?? 'Trước',
      )}" afterLabel="${escapeJsxString(props.afterLabel ?? 'Sau')}" before={null} after={null} />`,
  },
  {
    id: 'callout-box',
    componentName: 'CalloutBox',
    title: 'Editorial Callout Block',
    category: 'media',
    origin: 'academic',
    recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
    supportsStepSync: false,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Hộp nhấn ngữ nghĩa (Definition, Intuition, Warning, Insight, Note) chuẩn sách Thụy Sĩ với thanh tiêu đề hairline, không dùng border-l-4.',
    tags: ['callout', 'definition', 'intuition', 'warning', 'editorial'],
    defaultProps: {
      kind: 'definition',
      title: 'Bất biến Vòng lặp (Loop Invariant)',
      reference: 'Định nghĩa 2.1',
      surface: 'editorial',
      children:
        'Một vị từ logic P(i) được gọi là bất biến nếu P(0) đúng trước vòng lặp và P(k) ⇒ P(k+1) bảo toàn sau mỗi bước lặp.',
    } satisfies CalloutBoxProps,
    buildJsxSnippet: (props: CalloutBoxProps) =>
      `<CalloutBox\n  kind="${props.kind ?? 'insight'}"\n  title="${escapeJsxString(
        props.title ?? 'Điểm mấu chốt',
      )}"\n  surface="${props.surface ?? 'editorial'}"\n>\n  ${escapeJsxString(String(props.children ?? ''))}\n</CalloutBox>`,
    buildMdxSnippet: (props: CalloutBoxProps) =>
      `<CalloutBox kind="${props.kind ?? 'insight'}" title="${escapeJsxString(
        props.title ?? 'Điểm mấu chốt',
      )}">\n  Nội dung nhấn mạnh\n</CalloutBox>`,
  },
  {
    id: 'quote-pull-block',
    componentName: 'QuotePullBlock',
    title: 'Typographic Pull Quote',
    category: 'media',
    origin: 'keynote',
    recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
    supportsStepSync: false,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Khối trích dẫn tạp chí biên tập với dấu ngoặc kép điêu khắc, nhịp chữ serif/display thoáng đãng và dòng ghi nguồn căn chuẩn.',
    tags: ['quote', 'typography', 'editorial', 'keynote'],
    defaultProps: {
      quote:
        'Sự rõ ràng về mặt thị giác không đến từ việc thêm nhiều chi tiết, mà từ việc giữ lại đúng cấu trúc giúp người nghe hiểu ngay lập tức.',
      author: 'Edward R. Tufte',
      source: 'The Visual Display of Quantitative Information',
      align: 'left',
      surface: 'editorial',
    } satisfies QuotePullBlockProps,
    buildJsxSnippet: (props: QuotePullBlockProps) =>
      `<QuotePullBlock\n  quote="${escapeJsxString(props.quote)}"\n  author="${escapeJsxString(
        props.author,
      )}"\n  source="${escapeJsxString(props.source ?? '')}"\n  surface="${props.surface ?? 'editorial'}"\n/>`,
    buildMdxSnippet: (props: QuotePullBlockProps) =>
      `<QuotePullBlock quote="${escapeJsxString(props.quote)}" author="${escapeJsxString(
        props.author,
      )}" />`,
  },
  {
    id: 'footnote-reference-bar',
    componentName: 'FootnoteReferenceBar',
    title: 'Academic Citation Footer',
    category: 'media',
    origin: 'academic',
    recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
    supportsStepSync: false,
    supportsMotionLineDraw: false,
    supportsMagicMove: false,
    summary: 'Dải chú thích học thuật neo đáy slide 1280×720 với đường kẻ hairline, chỉ số [1], [2] tabular-nums và nhãn học phần bên phải.',
    tags: ['footnote', 'citation', 'footer', 'academic', 'references'],
    defaultProps: {
      surface: 'editorial',
      sectionTag: 'CS204 · Slide 12',
      references: [
        { id: 'f1', text: 'Cormen et al., Introduction to Algorithms, 4th Ed. (MIT Press, 2022).' },
        { id: 'f2', text: 'Reingold & Tilford, Tidier Drawings of Trees, IEEE TSE (1981).' },
      ],
    } satisfies FootnoteReferenceBarProps,
    buildJsxSnippet: (props: FootnoteReferenceBarProps) =>
      `<FootnoteReferenceBar\n  sectionTag="${escapeJsxString(props.sectionTag ?? '')}"\n  surface="${
        props.surface ?? 'editorial'
      }"\n  references={${JSON.stringify(props.references, null, 2)}}\n/>`,
    buildMdxSnippet: (props: FootnoteReferenceBarProps) =>
      `<FootnoteReferenceBar references={${JSON.stringify(props.references)}} />`,
  },

  // ==========================================================================
  // P4: Ultra-Aesthetic Signature Primitives (9 components -> 36 total)
  // ==========================================================================
  {
    id: 'editorial-theorem-card',
    componentName: 'EditorialTheoremCard',
    title: 'Knuth Theorem & Proof Plate',
    category: 'signature',
    origin: 'signature',
    recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Thẻ định lý & chứng minh chuẩn xuất bản Toán học với đường kẻ đôi mảnh, chữ serif nghiêng, KaTeX, bước chứng minh theo StepContext và dấu Q.E.D. □.',
    tags: ['theorem', 'proof', 'knuth', 'editorial', 'qed', 'signature'],
    defaultProps: {
      kind: 'Định lý',
      number: '3.2',
      title: 'Bất biến Vòng lặp',
      statement:
        'Nếu vị từ P(k) thỏa mãn ở trạng thái khởi tạo và bảo toàn sau mỗi bước chuyển, thì P(n) luôn đúng tại điều kiện dừng.',
      formula: String.raw`P(0) \land \forall k \ge 0,\; (P(k) \implies P(k+1)) \implies P(n)`,
      proofSteps: [
        'Khởi tạo: tại k = 0, mảng con A[0..0] gồm 1 phần tử nên đã được sắp xếp.',
        'Duy trì: chèn A[k] vào đúng vị trí bảo toàn thứ tự toàn phần trên A[0..k].',
        'Kết thúc: vòng lặp dừng ở k = n kéo theo toàn bộ A[0..n−1] có thứ tự tăng dần.',
      ],
      stepSync: true,
      showQed: true,
      surface: 'editorial',
    } satisfies EditorialTheoremCardProps,
    buildJsxSnippet: (props: EditorialTheoremCardProps) =>
      `<EditorialTheoremCard\n  kind="${escapeJsxString(props.kind ?? 'Định lý')}"\n  number="${escapeJsxString(
        props.number ?? '3.2',
      )}"\n  title="${escapeJsxString(props.title ?? '')}"\n  statement="${escapeJsxString(
        String(props.statement ?? ''),
      )}"\n  formula={String.raw\`${props.formula ?? ''}\`}\n  proofSteps={${JSON.stringify(
        props.proofSteps ?? [],
        null,
        2,
      )}}\n  stepSync\n/>`,
    buildMdxSnippet: (props: EditorialTheoremCardProps) =>
      `<EditorialTheoremCard kind="${escapeJsxString(props.kind ?? 'Định lý')}" number="${escapeJsxString(
        props.number ?? '3.2',
      )}" title="${escapeJsxString(props.title ?? '')}" statement="${escapeJsxString(
        String(props.statement ?? ''),
      )}" />`,
  },
  {
    id: 'marginalia-layout',
    componentName: 'MarginaliaLayout',
    title: 'Tufte Marginalia Layout',
    category: 'signature',
    origin: 'signature',
    recommendedSurfaces: ['editorial', 'blueprint'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Bố cục bất đối xứng 68% / 32% cảm hứng Edward Tufte căn thẳng hàng chú giải lề và công thức bổ trợ ngay ngang đoạn văn chính.',
    tags: ['tufte', 'marginalia', 'editorial', 'notes', 'signature'],
    defaultProps: {
      title: 'Nguyên tắc Tối đa hóa Tỷ lệ Dữ liệu–Mực',
      marginHeader: 'Chú giải lề',
      surface: 'editorial',
      stepSync: true,
      rows: [
        {
          id: 'm1',
          marker: '1',
          body: 'Mọi nét vẽ không trực tiếp truyền tải biến thiên định lượng đều tạo nhiễu nhận thức.',
          latex: String.raw`\text{Data-Ink Ratio} = \frac{\text{Data Ink}}{\text{Total Ink}}`,
          noteTitle: 'Tufte (1983)',
          note: 'Lược bỏ khung hộp thừa giúp tăng tốc độ đọc biểu đồ lên 38%.',
        },
        {
          id: 'm2',
          marker: '2',
          body: 'Đặt nhãn chú giải sát cạnh dữ liệu thay vì ép người xem đảo mắt sang hộp legend xa.',
          noteTitle: 'Tiệm cận thị giác',
          note: 'Áp dụng nhất quán trên toàn bộ bộ Data Primitives P2.',
        },
      ],
    } satisfies MarginaliaLayoutProps,
    buildJsxSnippet: (props: MarginaliaLayoutProps) =>
      `<MarginaliaLayout\n  title="${escapeJsxString(props.title ?? '')}"\n  surface="${
        props.surface ?? 'editorial'
      }"\n  rows={${JSON.stringify(props.rows, null, 2)}}\n/>`,
    buildMdxSnippet: (props: MarginaliaLayoutProps) =>
      `<MarginaliaLayout title="${escapeJsxString(props.title ?? '')}" rows={${JSON.stringify(
        props.rows,
      )}} />`,
  },
  {
    id: 'sumi-ink-annotation',
    componentName: 'SumiInkAnnotation',
    title: 'Sumi-e Ink Emphasis',
    category: 'signature',
    origin: 'signature',
    recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
    supportsStepSync: true,
    supportsMotionLineDraw: true,
    supportsMagicMove: false,
    summary: 'Nét bút mực hữu cơ (gạch chân sóng, khoanh tròn, móc ngoặc, tô nền) tự vẽ bằng SvgPathDraw để nhấn mạnh từ khóa trong dòng chữ.',
    tags: ['sumi-e', 'ink', 'calligraphy', 'emphasis', 'svg', 'signature'],
    defaultProps: {
      variant: 'underline',
      surface: 'editorial',
      children: 'đại lượng bất biến',
    } satisfies SumiInkAnnotationProps,
    buildJsxSnippet: (props: SumiInkAnnotationProps) =>
      `<SumiInkAnnotation variant="${props.variant ?? 'underline'}" surface="${
        props.surface ?? 'editorial'
      }">\n  ${escapeJsxString(String(props.children ?? 'từ khóa trọng tâm'))}\n</SumiInkAnnotation>`,
    buildMdxSnippet: (props: SumiInkAnnotationProps) =>
      `<SumiInkAnnotation variant="${props.variant ?? 'underline'}">${escapeJsxString(
        String(props.children ?? 'từ khóa trọng tâm'),
      )}</SumiInkAnnotation>`,
  },
  {
    id: 'liquid-glass-panel',
    componentName: 'LiquidGlassPanel',
    title: 'Apple Liquid Glass Panel',
    category: 'signature',
    origin: 'signature',
    recommendedSurfaces: ['kinetic', 'editorial', 'blueprint'],
    supportsStepSync: false,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Tấm kính mờ đa lớp lấy cảm hứng Apple VisionOS với viền phản quang trên 1px, chiều sâu quang học dịu mắt và hiệu ứng quét ánh sáng tiết chế.',
    tags: ['glass', 'liquid-glass', 'visionos', 'kinetic', 'signature'],
    defaultProps: {
      title: 'Optical Inference Core',
      meta: 'FP8 · 60 fps',
      shimmer: true,
      depth: 'elevated',
      surface: 'kinetic',
      children: 'Kiến trúc bề mặt kính phản quang đa tầng tối ưu cho nền Obsidian Kinetic.',
    } satisfies LiquidGlassPanelProps,
    buildJsxSnippet: (props: LiquidGlassPanelProps) =>
      `<LiquidGlassPanel\n  title="${escapeJsxString(props.title ?? '')}"\n  meta="${escapeJsxString(
        props.meta ?? '',
      )}"\n  surface="${props.surface ?? 'kinetic'}"\n>\n  {/* Nội dung nổi bật */}\n</LiquidGlassPanel>`,
    buildMdxSnippet: (props: LiquidGlassPanelProps) =>
      `<LiquidGlassPanel title="${escapeJsxString(props.title ?? '')}" meta="${escapeJsxString(
        props.meta ?? '',
      )}">\n  Nội dung kính quang học\n</LiquidGlassPanel>`,
  },
  {
    id: 'bento-showcase-grid',
    componentName: 'BentoShowcaseGrid',
    title: 'Keynote Bento Showcase',
    category: 'signature',
    origin: 'signature',
    recommendedSurfaces: ['kinetic', 'editorial', 'blueprint'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Lưới Bento bất đối xứng chuẩn hóa cho khung 1280×720 (hero-left, top-banner, four-quad, asymmetric-5) với tỷ lệ bo góc và số liệu tabular đồng nhất.',
    tags: ['bento', 'grid', 'keynote', 'kinetic', 'showcase', 'signature'],
    defaultProps: {
      preset: 'hero-left',
      surface: 'kinetic',
      stepSync: true,
      items: [
        {
          id: 'b1',
          eyebrow: 'Kiến trúc lõi',
          title: 'Động cơ Slide 1280×720 Thuần Vector',
          metric: '36',
          subtitle: 'Primitives đồng bộ 3 bề mặt',
          accent: true,
        },
        {
          id: 'b2',
          eyebrow: 'Hiệu năng',
          title: 'Chuyển động 60 fps',
          metric: '0.8 ms',
          subtitle: 'Độ trễ khung hình trung bình',
        },
        {
          id: 'b3',
          eyebrow: 'Xuất bản',
          title: 'Sẵn sàng Next.js & PDF',
          metric: '100%',
          subtitle: 'An toàn Print Mode (?print=1)',
        },
      ],
    } satisfies BentoShowcaseGridProps,
    buildJsxSnippet: (props: BentoShowcaseGridProps) =>
      `<BentoShowcaseGrid\n  preset="${props.preset ?? 'hero-left'}"\n  surface="${
        props.surface ?? 'kinetic'
      }"\n  items={${JSON.stringify(props.items, null, 2)}}\n/>`,
    buildMdxSnippet: (props: BentoShowcaseGridProps) =>
      `<BentoShowcaseGrid preset="${props.preset ?? 'hero-left'}" items={${JSON.stringify(
        props.items,
      )}} />`,
  },
  {
    id: 'focus-spotlight-lens',
    componentName: 'FocusSpotlightLens',
    title: 'Dynamic Focus Spotlight',
    category: 'signature',
    origin: 'signature',
    recommendedSurfaces: ['kinetic', 'editorial', 'blueprint'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Khẩu độ ánh sáng SVG di chuyển mượt (spring) đến từng vùng (x, y, w, h) theo StepContext, tự neo hộp giải thích ngoài vùng sáng và hiển thị đầy đủ khi in.',
    tags: ['spotlight', 'focus', 'lens', '3b1b', 'step-sync', 'signature'],
    defaultProps: {
      title: 'Phân tích Luồng Dữ liệu theo Tiêu điểm',
      surface: 'kinetic',
      stepSync: true,
      regions: [
        {
          id: 'r1',
          x: 6,
          y: 16,
          width: 36,
          height: 36,
          label: '1. Bộ Mã hóa Đầu vào',
          detail: 'Biến đổi chuỗi token thành vector nhúng chiều d=512.',
        },
        {
          id: 'r2',
          x: 52,
          y: 44,
          width: 40,
          height: 38,
          label: '2. Khối Tự Chú ý (Attention)',
          detail: 'Tính ma trận tương quan Q·Kᵀ chuẩn hóa theo √dₖ.',
        },
      ],
      children: null,
    } satisfies FocusSpotlightLensProps,
    buildJsxSnippet: (props: FocusSpotlightLensProps) =>
      `<FocusSpotlightLens\n  title="${escapeJsxString(props.title ?? '')}"\n  surface="${
        props.surface ?? 'kinetic'
      }"\n  regions={${JSON.stringify(props.regions, null, 2)}}\n>\n  {/* Sơ đồ hoặc giao diện cần soi tiêu điểm */}\n</FocusSpotlightLens>`,
    buildMdxSnippet: (props: FocusSpotlightLensProps) =>
      `<FocusSpotlightLens title="${escapeJsxString(props.title ?? '')}" regions={${JSON.stringify(
        props.regions,
      )}}>\n  {/* Nội dung */}\n</FocusSpotlightLens>`,
  },
  {
    id: 'blueprint-spec-sheet',
    componentName: 'BlueprintSpecSheet',
    title: 'CAD Engineering Spec Plate',
    category: 'signature',
    origin: 'signature',
    recommendedSurfaces: ['blueprint', 'editorial', 'kinetic'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Tấm thông số kỹ thuật chuẩn bản vẽ CAD với 4 dấu chữ thập định vị góc, thanh kích thước ↔, bảng dung sai tabular-nums và Title Block kiến trúc.',
    tags: ['blueprint', 'cad', 'spec', 'engineering', 'table', 'signature'],
    defaultProps: {
      title: 'SlideStage Optical Engine Specification',
      drawingCode: 'SK-CAD-04',
      revision: 'REV 2.4',
      dimensionLabel: '1280 × 720 px · 16:9',
      surface: 'blueprint',
      stepSync: true,
      rows: [
        { id: 's1', code: 'A1', parameter: 'Khung tọa độ chuẩn', value: '1280 × 720', tolerance: '±0 px', highlight: true },
        { id: 's2', code: 'A2', parameter: 'Độ tương phản WCAG', value: '≥ 7.2 : 1', tolerance: 'AAA / AA' },
        { id: 's3', code: 'B1', parameter: 'Thời gian phản hồi Step', value: '180', unit: 'ms', tolerance: 'Spring 260/28' },
        { id: 's4', code: 'B2', parameter: 'Độ phụ thuộc ngoài', value: '0', unit: 'chart libs', tolerance: 'Thuần SVG' },
      ],
    } satisfies BlueprintSpecSheetProps,
    buildJsxSnippet: (props: BlueprintSpecSheetProps) =>
      `<BlueprintSpecSheet\n  title="${escapeJsxString(props.title)}"\n  drawingCode="${escapeJsxString(
        props.drawingCode ?? 'SK-CAD-04',
      )}"\n  rows={${JSON.stringify(props.rows, null, 2)}}\n/>`,
    buildMdxSnippet: (props: BlueprintSpecSheetProps) =>
      `<BlueprintSpecSheet title="${escapeJsxString(props.title)}" rows={${JSON.stringify(
        props.rows,
      )}} />`,
  },
  {
    id: 'architecture-node-canvas',
    componentName: 'ArchitectureNodeCanvas',
    title: 'Precision System DAG Canvas',
    category: 'signature',
    origin: 'signature',
    recommendedSurfaces: ['blueprint', 'kinetic', 'editorial'],
    supportsStepSync: true,
    supportsMotionLineDraw: true,
    supportsMagicMove: true,
    summary: 'Sơ đồ kiến trúc phân lớp (Client → Edge → Compute → Storage) với đường bus Manhattan vuông góc vẽ bằng SvgPathDraw, nhãn giao thức và xung tín hiệu động.',
    tags: ['architecture', 'dag', 'system', 'blueprint', 'manhattan', 'signature'],
    defaultProps: {
      title: 'Kiến trúc Xử lý Suy luận Phân tán',
      subtitle: 'Tự động định tuyến bus vuông góc & xung tín hiệu thời gian thực',
      layerLabels: ['Client', 'Edge', 'Compute', 'Storage'],
      surface: 'blueprint',
      stepSync: true,
      nodes: [
        { id: 'web', label: 'Slide Studio', subtitle: 'React 19', layer: 0 },
        { id: 'edge', label: 'API Gateway', subtitle: 'TLS 1.3', layer: 1, accent: true },
        { id: 'worker', label: 'MDX Compiler', subtitle: 'AST Worker', layer: 2 },
        { id: 'gpu', label: 'Vector Engine', subtitle: 'SVG / KaTeX', layer: 2, accent: true },
        { id: 'store', label: 'Deck Registry', subtitle: 'Immutable', layer: 3 },
      ],
      edges: [
        { id: 'e1', from: 'web', to: 'edge', label: 'HTTPS/3' },
        { id: 'e2', from: 'edge', to: 'worker', label: 'gRPC' },
        { id: 'e3', from: 'edge', to: 'gpu', label: 'Stream' },
        { id: 'e4', from: 'worker', to: 'store', label: 'JSON', dashed: true },
        { id: 'e5', from: 'gpu', to: 'store', label: 'Cache' },
      ],
    } satisfies ArchitectureNodeCanvasProps,
    buildJsxSnippet: (props: ArchitectureNodeCanvasProps) =>
      `<ArchitectureNodeCanvas\n  title="${escapeJsxString(props.title ?? '')}"\n  surface="${
        props.surface ?? 'blueprint'
      }"\n  nodes={${JSON.stringify(props.nodes, null, 2)}}\n  edges={${JSON.stringify(
        props.edges,
        null,
        2,
      )}}\n/>`,
    buildMdxSnippet: (props: ArchitectureNodeCanvasProps) =>
      `<ArchitectureNodeCanvas title="${escapeJsxString(props.title ?? '')}" nodes={${JSON.stringify(
        props.nodes,
      )}} edges={${JSON.stringify(props.edges)}} />`,
  },
  {
    id: 'live-formula-inspector',
    componentName: 'LiveFormulaInspector',
    title: 'Interactive Formula Dissector',
    category: 'signature',
    origin: 'signature',
    recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
    supportsStepSync: true,
    supportsMotionLineDraw: false,
    supportsMagicMove: true,
    summary: 'Trình mổ xẻ công thức KaTeX chuẩn sư phạm 3Blue1Brown: di chuột, bấm hoặc chuyển StepContext để phát sáng từng biến toán học cùng thẻ giải nghĩa trực giác.',
    tags: ['math', 'formula', 'katex', '3b1b', 'interactive', 'pedagogy', 'signature'],
    defaultProps: {
      title: 'Cơ chế Scaled Dot-Product Attention',
      equationTag: 'Vaswani et al., Eq. (1)',
      surface: 'editorial',
      stepSync: true,
      parts: [
        { latex: String.raw`\text{Attention}(Q,K,V) = ` },
        { latex: String.raw`\operatorname{softmax}`, termId: 'softmax' },
        { latex: String.raw`\big(` },
        { latex: String.raw`Q K^{\top}`, termId: 'qk' },
        { latex: String.raw`\,/\,` },
        { latex: String.raw`\sqrt{d_k}`, termId: 'scale' },
        { latex: String.raw`\big)` },
        { latex: String.raw`V`, termId: 'value' },
      ],
      terms: [
        {
          id: 'qk',
          symbolLatex: String.raw`Q K^{\top}`,
          label: 'Độ tương đồng cặp',
          description: 'Tích vô hướng đo mức độ liên kết ngữ nghĩa giữa mỗi truy vấn và khóa.',
        },
        {
          id: 'scale',
          symbolLatex: String.raw`\sqrt{d_k}`,
          label: 'Hệ số ổn định phương sai',
          description: 'Chia căn bậc hai chiều vector tránh bão hòa gradient khi dₖ lớn.',
        },
        {
          id: 'softmax',
          symbolLatex: String.raw`\operatorname{softmax}`,
          label: 'Phân phối trọng số chú ý',
          description: 'Chuẩn hóa điểm tương đồng thành xác suất dương có tổng bằng 1.',
        },
        {
          id: 'value',
          symbolLatex: String.raw`V`,
          label: 'Tổng hợp ngữ cảnh',
          description: 'Trộn có trọng số các vector giá trị để tạo biểu diễn đầu ra giàu ngữ cảnh.',
        },
      ],
    } satisfies LiveFormulaInspectorProps,
    buildJsxSnippet: (props: LiveFormulaInspectorProps) =>
      `<LiveFormulaInspector\n  title="${escapeJsxString(props.title ?? '')}"\n  equationTag="${escapeJsxString(
        props.equationTag ?? '',
      )}"\n  surface="${props.surface ?? 'editorial'}"\n  parts={${JSON.stringify(
        props.parts,
        null,
        2,
      )}}\n  terms={${JSON.stringify(props.terms, null, 2)}}\n  stepSync\n/>`,
    buildMdxSnippet: (props: LiveFormulaInspectorProps) =>
      `<LiveFormulaInspector title="${escapeJsxString(props.title ?? '')}" parts={${JSON.stringify(
        props.parts,
      )}} terms={${JSON.stringify(props.terms)}} />`,
  },
];

export function getPrimitiveById(id: string): PrimitiveRegistryEntry<any> | undefined {
  return PRIMITIVE_REGISTRY.find((entry) => entry.id === id);
}

export function getPrimitivesByCategory(
  category: PrimitiveCategory,
): PrimitiveRegistryEntry<any>[] {
  return PRIMITIVE_REGISTRY.filter((entry) => entry.category === category);
}

export function getPrimitiveCategoryCounts(): Record<PrimitiveCategory, number> {
  const counts: Record<PrimitiveCategory, number> = {
    core: 0,
    data: 0,
    diagrams: 0,
    media: 0,
    signature: 0,
  };
  for (const entry of PRIMITIVE_REGISTRY) {
    counts[entry.category] += 1;
  }
  return counts;
}
