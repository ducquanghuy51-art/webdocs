import {
  ArchitectureNodeCanvas,
  BarChartBlock,
  BeforeAfterCompare,
  BentoShowcaseGrid,
  BlueprintSpecSheet,
  SlideCallout,
  CodeBlock,
  ConnectorAnnotation,
  CycleRadialDiagram,
  DataTableBlock,
  DeviceMockupFrame,
  DiagramFrame,
  DiffCodeBlock,
  DonutGaugeRing,
  EditorialTheoremCard,
  EquationDerivation,
  FocusSpotlightLens,
  FootnoteReferenceBar,
  HierarchyTreeGraph,
  KpiMetricTile,
  LineAreaChart,
  LiquidGlassPanel,
  LiveFormulaInspector,
  MarginaliaLayout,
  MathBlock,
  MatrixQuadrant2x2,
  MediaMaskFrame,
  ProcessChevronFlow,
  ProgressBenchmarkBar,
  QuotePullBlock,
  ScatterPlotMatrix,
  StepItem,
  SumiInkAnnotation,
  TerminalBlock,
  TimelineRail,
  VennOverlapDiagram,
  useSlideTheme,
  type BentoShowcaseItem,
  type PrimitiveRegistryEntry,
  type SpotlightRegion,
  type SumiInkVariant,
} from '../../../lib';

/** Bộ dữ liệu mẫu mà khối xem trước dùng. */
export type StudioDatasetPresetId = 'ml-eval' | 'systems' | 'math';

export interface PrimitiveRendererProps {
  entry: PrimitiveRegistryEntry<any>;
  datasetPreset: StudioDatasetPresetId;
  propOverrides: Record<string, unknown>;
  stepSync: boolean;
  printMode: boolean;
}

function getDatasetOverrides(id: string, dataset: StudioDatasetPresetId): Record<string, unknown> {
  if (dataset === 'ml-eval') return {};

  if (dataset === 'systems') {
    switch (id) {
      case 'math-block':
        return {
          label: 'Định luật Amdahl (Tăng tốc song song)',
          equationNumber: '(2.1)',
          formula: String.raw`S_{\text{latency}}(s) = \frac{1}{(1 - p) + \frac{p}{s}}`,
        };
      case 'bar-chart-block':
        return {
          title: 'Thông lượng xử lý (k req/s) theo giao thức Edge',
          unit: 'k/s',
          categories: ['HTTP/1.1', 'HTTP/2', 'gRPC', 'QUIC/H3'],
          series: [
            { id: 'single', label: '1 Node', values: [18, 34, 52, 61] },
            { id: 'cluster', label: '4-Node Mesh', values: [64, 128, 196, 228] },
          ],
        };
      case 'line-area-chart':
        return {
          title: 'Độ trễ P99 (ms) khi tăng tải đồng thời',
          xLabels: ['100', '500', '1k', '2k', '4k', '8k'],
          benchmarkValue: 45,
          benchmarkLabel: 'SLA 45ms',
          series: [
            { id: 'edge', label: 'Edge Cache + Pool', values: [8, 12, 16, 21, 29, 38] },
            { id: 'origin', label: 'Direct Origin', values: [14, 24, 38, 59, 86, 118] },
          ],
        };
      case 'kpi-metric-tile':
        return {
          items: [
            { id: 'k1', label: 'Độ trễ P99 toàn cầu', value: 18.4, unit: 'ms', delta: '-42%', trend: 'up', sparkline: [36, 32, 28, 24, 21, 18.4] },
            { id: 'k2', label: 'Uptime cụm Edge', value: 99.98, unit: '%', decimals: 2, delta: '+0.04%', trend: 'up', sparkline: [99.9, 99.92, 99.95, 99.96, 99.97, 99.98] },
            { id: 'k3', label: 'Tỷ lệ Cache Hit', value: 94.6, unit: '%', decimals: 1, delta: '+6.2%', trend: 'up', sparkline: [84, 87, 89, 91, 93, 94.6] },
          ],
        };
      case 'progress-benchmark-bar':
        return {
          title: 'So sánh tốc độ tuần tự hóa (MB/s)',
          baselineValue: 450,
          baselineLabel: 'Baseline 450 MB/s',
          items: [
            { id: 'pb1', label: 'JSON.stringify', value: 210, unit: 'MB/s' },
            { id: 'pb2', label: 'MessagePack', value: 490, unit: 'MB/s' },
            { id: 'pb3', label: 'Protobuf v3', value: 780, unit: 'MB/s' },
            { id: 'pb4', label: 'FlatBuffers Zero-Copy', value: 1120, unit: 'MB/s', highlight: true },
          ],
        };
      default:
        return {};
    }
  }

  switch (id) {
    case 'math-block':
      return {
        label: 'Tích phân Gauss & Chuẩn hóa Chuẩn tắc',
        equationNumber: '(1.1)',
        formula: String.raw`\int_{-\infty}^{+\infty} e^{-x^2}\,dx = \sqrt{\pi}`,
      };
    case 'bar-chart-block':
      return {
        title: 'Sai số xấp xỉ tích phân số (×10⁻⁴) theo số đoạn N',
        unit: '',
        categories: ['N=8', 'N=16', 'N=32', 'N=64'],
        series: [
          { id: 'trap', label: 'Hình thang', values: [42, 11, 2.8, 0.7] },
          { id: 'simp', label: 'Simpson 1/3', values: [9.5, 0.6, 0.04, 0.01] },
        ],
      };
    case 'line-area-chart':
      return {
        title: 'Tốc độ hội tụ Gradient Descent theo bước lặp',
        xLabels: ['k=0', 'k=10', 'k=20', 'k=30', 'k=40', 'k=50'],
        benchmarkValue: 10,
        benchmarkLabel: 'Ngưỡng ε',
        series: [
          { id: 'nesterov', label: 'Nesterov O(1/k²)', values: [95, 38, 16, 8, 4, 2] },
          { id: 'gd', label: 'Chuẩn O(1/k)', values: [95, 62, 43, 31, 24, 19] },
        ],
      };
    case 'kpi-metric-tile':
      return {
        items: [
          { id: 'm1', label: 'Bậc hội tụ Newton', value: 2.0, unit: 'bậc 2', decimals: 1, delta: 'Siêu tuyến tính', trend: 'up', sparkline: [1.0, 1.2, 1.5, 1.8, 1.95, 2.0] },
          { id: 'm2', label: 'Chỉ số điều kiện κ(A)', value: 4.2, unit: 'ổn định', decimals: 1, delta: '-68%', trend: 'up', sparkline: [14, 11, 8.5, 6.4, 5.0, 4.2] },
          { id: 'm3', label: 'Sai số thặng dư', value: 0.002, unit: 'ε', decimals: 3, delta: '< 10⁻²', trend: 'up', sparkline: [0.4, 0.15, 0.05, 0.018, 0.006, 0.002] },
        ],
      };
    default:
      return {};
  }
}

export function PrimitiveRenderer({
  entry,
  datasetPreset,
  propOverrides,
  stepSync,
  printMode,
}: PrimitiveRendererProps) {
  const theme = useSlideTheme();
  const datasetProps = getDatasetOverrides(entry.id, datasetPreset);
  const props: Record<string, any> = {
    ...entry.defaultProps,
    ...datasetProps,
    ...propOverrides,
      printMode,
  };

  if (entry.supportsStepSync) {
    props.stepSync = stepSync;
  }

  switch (entry.id) {
    case 'math-block':
      return <MathBlock {...(props as any)} className="w-full max-w-[780px]" />;
    case 'equation-derivation':
      return <EquationDerivation {...(props as any)} className="w-full max-w-[920px]" />;
    case 'code-block':
      return (
        <CodeBlock
          {...(props as any)}
          className="w-full max-w-[820px]"
          stepHighlights={
            stepSync
              ? [
                  { step: 1, lines: '1-2' },
                  { step: 2, lines: '3-5' },
                  { step: 3, lines: '6-8' },
                ]
              : undefined
          }
        />
      );
    case 'diff-code-block':
      return <DiffCodeBlock {...(props as any)} className="w-full max-w-[920px]" />;
    case 'terminal-block':
      return <TerminalBlock {...(props as any)} className="w-full max-w-[820px]" />;
    case 'step-item':
      return (
        <div className="w-full max-w-[780px] space-y-3">
          {[
            { step: 1, title: 'Bước 01 · Thiết lập Bất biến P(0)', desc: 'Xác minh điều kiện khởi tạo đúng trước vòng lặp đầu tiên.' },
            { step: 2, title: 'Bước 02 · Bảo toàn P(k) ⇒ P(k+1)', desc: 'Chứng minh mỗi phép chuyển trạng thái giữ nguyên bất biến cốt lõi.' },
            { step: 3, title: 'Bước 03 · Kết luận Điểm dừng P(n)', desc: 'Kết hợp đơn biến giảm nghiêm ngặt để khẳng định thuật toán dừng đúng.' },
          ].map((row) => (
            <StepItem key={row.step} order={row.step} mode={(props.mode as any) ?? 'highlight'} printMode={printMode}>
              <div
                style={{ backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: `${theme.radius.md}px` }}
                className="border px-4 py-3 flex items-baseline justify-between gap-4"
              >
                <div>
                  <div style={{ color: theme.colors.textPrimary }} className="text-[14px] font-semibold">{row.title}</div>
                  <div style={{ color: theme.colors.textSecondary }} className="text-[12px] mt-0.5">{row.desc}</div>
                </div>
                <span style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono }} className="text-[11px] font-semibold tabular-nums shrink-0">
                  Step {row.step}
                </span>
              </div>
            </StepItem>
          ))}
        </div>
      );
    case 'diagram-frame':
      return (
        <DiagramFrame {...(props as any)} className="w-full max-w-[760px]">
          <svg viewBox="0 0 640 300" className="w-full h-full block" aria-hidden="true">
            <rect x="44" y="108" width="136" height="68" rx="8" fill={theme.colors.surface} stroke={theme.colors.borderStrong} strokeWidth="1.5" />
            <text x="112" y="138" textAnchor="middle" fill={theme.colors.textPrimary} fontSize="14" fontWeight="600">MDX Source</text>
            <text x="112" y="158" textAnchor="middle" fill={theme.colors.textSecondary} fontSize="11" fontFamily={theme.fonts.mono}>Frontmatter + JSX</text>
            <path d="M180 142 H250" stroke={theme.colors.accent} strokeWidth="2" />
            <polygon points="246,136 256,142 246,148" fill={theme.colors.accent} />
            <rect x="256" y="100" width="144" height="84" rx="8" fill={theme.colors.accentSoft} stroke={theme.colors.accent} strokeWidth="1.8" />
            <text x="328" y="136" textAnchor="middle" fill={theme.colors.textPrimary} fontSize="14" fontWeight="700">SlideStage Engine</text>
            <text x="328" y="158" textAnchor="middle" fill={theme.colors.accent} fontSize="11" fontFamily={theme.fonts.mono}>1280×720 Vector</text>
            <path d="M400 142 H464" stroke={theme.colors.accent} strokeWidth="2" />
            <polygon points="460,136 470,142 460,148" fill={theme.colors.accent} />
            <rect x="470" y="108" width="128" height="68" rx="8" fill={theme.colors.surface} stroke={theme.colors.borderStrong} strokeWidth="1.5" />
            <text x="534" y="138" textAnchor="middle" fill={theme.colors.textPrimary} fontSize="14" fontWeight="600">36 Primitives</text>
            <text x="534" y="158" textAnchor="middle" fill={theme.colors.textSecondary} fontSize="11" fontFamily={theme.fonts.mono}>Print &amp; Motion</text>
          </svg>
        </DiagramFrame>
      );
    case 'bar-chart-block':
      return <BarChartBlock {...(props as any)} className="w-full max-w-[820px]" />;
    case 'line-area-chart':
      return <LineAreaChart {...(props as any)} className="w-full max-w-[840px]" />;
    case 'donut-gauge-ring':
      return <DonutGaugeRing {...(props as any)} className="w-full max-w-[680px]" />;
    case 'scatter-plot-matrix':
      return <ScatterPlotMatrix {...(props as any)} className="w-full max-w-[780px]" />;
    case 'data-table-block':
      return <DataTableBlock {...(props as any)} className="w-full max-w-[920px]" />;
    case 'kpi-metric-tile':
      return <KpiMetricTile {...(props as any)} className="w-full max-w-[960px]" />;
    case 'progress-benchmark-bar':
      return <ProgressBenchmarkBar {...(props as any)} className="w-full max-w-[820px]" />;
    case 'process-chevron-flow':
      return <ProcessChevronFlow {...(props as any)} className="w-full max-w-[980px]" />;
    case 'hierarchy-tree-graph':
      return <HierarchyTreeGraph {...(props as any)} className="w-full max-w-[860px]" />;
    case 'cycle-radial-diagram':
      return <CycleRadialDiagram {...(props as any)} className="w-full max-w-[680px]" />;
    case 'matrix-quadrant-2x2':
      return <MatrixQuadrant2x2 {...(props as any)} className="w-full max-w-[720px]" />;
    case 'venn-overlap-diagram':
      return <VennOverlapDiagram {...(props as any)} className="w-full max-w-[740px]" />;
    case 'timeline-rail':
      return <TimelineRail {...(props as any)} className="w-full max-w-[980px]" />;
    case 'connector-annotation':
      return (
        <div
          style={{ backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: `${theme.radius.md}px` }}
          className="relative w-full max-w-[760px] h-[340px] border overflow-hidden"
        >
          <div className="w-full h-full grid grid-cols-3 gap-6 p-10 items-center">
            <div style={{ backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.border }} className="border rounded-lg p-4 text-center">
              <div style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono }} className="text-[11px]">INPUT</div>
              <div style={{ color: theme.colors.textPrimary }} className="text-[14px] font-semibold mt-1">Tokens Q, K, V</div>
            </div>
            <div style={{ backgroundColor: theme.colors.accentSoft, borderColor: theme.colors.accent }} className="border rounded-lg p-4 text-center">
              <div style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono }} className="text-[11px]">CORE</div>
              <div style={{ color: theme.colors.textPrimary }} className="text-[14px] font-semibold mt-1">Scaled Softmax</div>
            </div>
            <div style={{ backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.border }} className="border rounded-lg p-4 text-center">
              <div style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono }} className="text-[11px]">OUTPUT</div>
              <div style={{ color: theme.colors.textPrimary }} className="text-[14px] font-semibold mt-1">Context Vector</div>
            </div>
          </div>
          <ConnectorAnnotation
            {...(props as any)}
            viewBoxWidth={760}
            viewBoxHeight={340}
            items={[
              { id: 'ca-1', kind: 'curved-arrow', from: { x: 195, y: 120 }, to: { x: 300, y: 120 }, label: 'Ma trận QKᵀ', step: 1 },
              { id: 'ca-2', kind: 'callout-pin', from: { x: 430, y: 112 }, to: { x: 525, y: 66 }, label: 'Chuẩn hóa √dₖ', step: 2 },
              { id: 'ca-3', kind: 'brace', from: { x: 265, y: 248 }, to: { x: 515, y: 248 }, label: 'Độ phức tạp O(n²·d)', step: 3 },
            ]}
          />
        </div>
      );
    case 'media-mask-frame':
      return (
        <MediaMaskFrame {...(props as any)} className="w-full max-w-[540px]">
          <svg viewBox="0 0 480 270" className="w-full h-full block" aria-hidden="true">
            <rect width="480" height="270" fill={theme.colors.surfaceElevated} />
            <circle cx="145" cy="135" r="78" fill="none" stroke={theme.colors.accent} strokeOpacity="0.45" strokeWidth="1.6" />
            <circle cx="145" cy="135" r="118" fill="none" stroke={theme.colors.accent} strokeOpacity="0.22" strokeWidth="1.2" />
            <circle cx="335" cy="135" r="78" fill="none" stroke={theme.colors.series[1]} strokeOpacity="0.45" strokeWidth="1.6" />
            <circle cx="335" cy="135" r="118" fill="none" stroke={theme.colors.series[1]} strokeOpacity="0.22" strokeWidth="1.2" />
            <path d="M 24 180 Q 120 75, 240 135 T 456 96" fill="none" stroke={theme.colors.accent} strokeWidth="2.8" />
          </svg>
        </MediaMaskFrame>
      );
    case 'device-mockup-frame':
      return (
        <DeviceMockupFrame {...(props as any)} className="w-full max-w-[640px] h-[360px]">
          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono }} className="text-[11px] font-semibold uppercase tracking-[0.06em]">
                SlideKit Presentation Engine
              </span>
              <span style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono }} className="text-[11px] tabular-nums">
                1280×720 · 60 fps
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 flex-1 items-stretch">
              {[{ label: 'Primitives', val: '36' }, { label: 'Animations', val: '42' }, { label: 'Transitions', val: '32' }].map((m) => (
                <div key={m.label} style={{ backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.border }} className="border rounded-lg p-3.5 flex flex-col justify-between">
                  <span style={{ color: theme.colors.textSecondary }} className="text-[11px]">{m.label}</span>
                  <span style={{ color: theme.colors.textPrimary, fontFamily: theme.fonts.mono }} className="text-[26px] font-bold tabular-nums leading-none">{m.val}</span>
                </div>
              ))}
            </div>
          </div>
        </DeviceMockupFrame>
      );
    case 'before-after-compare':
      return (
        <BeforeAfterCompare
          {...(props as any)}
          className="w-full max-w-[700px] h-[340px]"
          before={
            <div style={{ backgroundColor: theme.colors.surfaceElevated }} className="w-full h-full px-8 pt-12 pb-6 flex flex-col justify-center">
              <div className="max-w-[44%]">
                <div style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono }} className="text-[38px] font-bold tabular-nums leading-none">84.2 ms</div>
                <div style={{ color: theme.colors.textSecondary }} className="text-[13px] mt-2">FP32 chuẩn · 14.6 GB VRAM · Chưa lượng tử hóa</div>
              </div>
            </div>
          }
          after={
            <div style={{ backgroundColor: theme.colors.accentSoft }} className="w-full h-full px-8 pt-12 pb-6 flex flex-col justify-center items-end text-right">
              <div className="max-w-[44%]">
                <div style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono }} className="text-[38px] font-bold tabular-nums leading-none">19.4 ms</div>
                <div style={{ color: theme.colors.textPrimary }} className="text-[13px] font-medium mt-2">INT8 KV-Cache · 4.1 GB VRAM · Nhanh hơn 4.3×</div>
              </div>
            </div>
          }
        />
      );
    case 'callout-box':
      return <SlideCallout {...(props as any)} className="w-full max-w-[760px]" />;
    case 'quote-pull-block':
      return <QuotePullBlock {...(props as any)} className="w-full max-w-[780px]" />;
    case 'footnote-reference-bar':
      return (
        <div className="w-full max-w-[900px] space-y-8">
          <div style={{ backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: `${theme.radius.md}px` }} className="border p-6 space-y-2">
            <div style={{ color: theme.colors.textPrimary, fontFamily: theme.fonts.display }} className="text-[18px] font-semibold">
              Bối cảnh trích dẫn học thuật trên sân khấu 1280×720
            </div>
            <p style={{ color: theme.colors.textSecondary }} className="text-[13.5px] leading-relaxed">
              Dải <code className="font-mono">FootnoteReferenceBar</code> neo cố định ở đáy slide, đánh số tham chiếu{' '}
              <sup style={{ color: theme.colors.accent }} className="font-mono font-bold">[1]</sup> và{' '}
              <sup style={{ color: theme.colors.accent }} className="font-mono font-bold">[2]</sup> chuẩn xuất bản IEEE/Nature.
            </p>
          </div>
          <FootnoteReferenceBar {...(props as any)} />
        </div>
      );
    case 'editorial-theorem-card':
      return <EditorialTheoremCard {...(props as any)} className="w-full max-w-[820px]" />;
    case 'marginalia-layout':
      return <MarginaliaLayout {...(props as any)} className="w-full max-w-[920px]" />;
    case 'sumi-ink-annotation': {
      const variant = (props.variant as SumiInkVariant) ?? 'underline';
      return (
        <div style={{ backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: `${theme.radius.md}px` }} className="w-full max-w-[780px] border p-8 space-y-5">
          <div style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono }} className="text-[11px] uppercase tracking-[0.08em]">
            SumiInkAnnotation · Variant: {variant}
          </div>
          <p style={{ color: theme.colors.textPrimary, fontFamily: theme.fonts.display }} className="text-[24px] leading-[1.65]">
            Trong thiết kế bài giảng học thuật, một{' '}
            <SumiInkAnnotation variant={variant} printMode={printMode}>
              đại lượng bất biến P(k)
            </SumiInkAnnotation>{' '}
            được đánh dấu bằng nét bút hữu cơ sẽ giữ trọn ánh nhìn của người học mà không cần hộp nền nặng nề.
          </p>
          <div className="flex flex-wrap items-center gap-6 pt-2 text-[14px]" style={{ color: theme.colors.textSecondary }}>
            <SumiInkAnnotation variant="underline" printMode={printMode}>Underline</SumiInkAnnotation>
            <SumiInkAnnotation variant="circle" printMode={printMode}>Circle</SumiInkAnnotation>
            <SumiInkAnnotation variant="bracket" printMode={printMode}>Bracket</SumiInkAnnotation>
            <SumiInkAnnotation variant="highlight" printMode={printMode}>Highlight</SumiInkAnnotation>
          </div>
        </div>
      );
    }
    case 'liquid-glass-panel':
      return (
        <LiquidGlassPanel {...(props as any)} className="w-full max-w-[720px]">
          <div className="space-y-3 py-2">
            <div style={{ color: theme.colors.textPrimary, fontFamily: theme.fonts.display }} className="text-[20px] font-semibold tracking-[-0.015em]">
              Độ sâu kính quang học chuẩn Apple VisionOS &amp; Keynote
            </div>
            <p style={{ color: theme.colors.textSecondary }} className="text-[13.5px] leading-relaxed">
              Kết hợp viền phản quang 1px trên đỉnh, lớp mờ quang học tiết chế và dải quét shimmer nhẹ; tự động hạ về bề mặt tương phản cao an toàn khi bật Print Mode hoặc Reduced Motion.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[{ k: 'Specular Rim', v: '1px Top' }, { k: 'Backdrop Blur', v: '14px' }, { k: 'Print Fallback', v: 'WCAG AA' }].map((stat) => (
                <div key={stat.k} style={{ backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.border }} className="border rounded-md px-3 py-2">
                  <div style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono }} className="text-[10px] uppercase">{stat.k}</div>
                  <div style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono }} className="text-[13px] font-semibold mt-0.5">{stat.v}</div>
                </div>
              ))}
            </div>
          </div>
        </LiquidGlassPanel>
      );
    case 'bento-showcase-grid': {
      const preset = (props.preset as string) ?? 'hero-left';
      const baseItems: BentoShowcaseItem[] =
        Array.isArray(props.items) && props.items.length >= 4
          ? props.items
          : (entry.defaultProps.items as BentoShowcaseItem[]);
      const extendedItems: BentoShowcaseItem[] =
        baseItems.length >= 5
          ? baseItems
          : [...baseItems, { id: 'bento-extra', eyebrow: 'Trình chiếu', title: 'Magic Move SlideMorphElement', metric: '32', subtitle: 'Hiệu ứng chuyển trang 1280×720' }];
      const itemsToUse =
        preset === 'hero-left'
          ? extendedItems.slice(0, 3)
          : preset === 'asymmetric-5'
            ? extendedItems.slice(0, 5)
            : extendedItems.slice(0, 4);
      return <BentoShowcaseGrid {...(props as any)} items={itemsToUse} className="w-full max-w-[960px] min-h-[380px]" />;
    }
    case 'focus-spotlight-lens': {
      const regions: SpotlightRegion[] = [
        { id: 'r1', x: 4, y: 8, width: 44, height: 40, label: '1. Token Embedding + RoPE', detail: 'Mã hóa vị trí xoay bảo toàn khoảng cách tương đối giữa các token.' },
        { id: 'r2', x: 52, y: 8, width: 44, height: 40, label: '2. Multi-Head Self-Attention', detail: 'Tập trung song song vào nhiều quan hệ cú pháp và ngữ nghĩa tầm xa.' },
        { id: 'r3', x: 4, y: 54, width: 92, height: 38, label: '3. SwiGLU FFN & RMSNorm', detail: 'Biến đổi phi tuyến có cổng kết hợp chuẩn hóa thặng dư ổn định gradient.', labelSide: 'top' },
      ];
      return (
        <FocusSpotlightLens title="FocusSpotlightLens" regions={regions} stepSync={stepSync} printMode={printMode} className="w-full max-w-[820px] h-[380px]">
          <div style={{ backgroundColor: theme.colors.background }} className="w-full h-full p-6 grid grid-cols-2 grid-rows-2 gap-4">
            <div style={{ backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.border }} className="border rounded-lg p-4 flex flex-col justify-center">
              <div style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono }} className="text-[11px] font-semibold">STAGE 01</div>
              <div style={{ color: theme.colors.textPrimary }} className="text-[15px] font-semibold mt-1">Token Embedding + RoPE</div>
            </div>
            <div style={{ backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.border }} className="border rounded-lg p-4 flex flex-col justify-center">
              <div style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono }} className="text-[11px] font-semibold">STAGE 02</div>
              <div style={{ color: theme.colors.textPrimary }} className="text-[15px] font-semibold mt-1">Multi-Head Self-Attention</div>
            </div>
            <div style={{ backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.border }} className="col-span-2 border rounded-lg p-4 flex items-center justify-between">
              <div>
                <div style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono }} className="text-[11px] font-semibold">STAGE 03</div>
                <div style={{ color: theme.colors.textPrimary }} className="text-[15px] font-semibold mt-1">SwiGLU Feed-Forward &amp; RMSNorm Residual</div>
              </div>
              <span style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono }} className="text-[12px] tabular-nums">d_model = 4096</span>
            </div>
          </div>
        </FocusSpotlightLens>
      );
    }
    case 'blueprint-spec-sheet':
      return <BlueprintSpecSheet {...(props as any)} className="w-full max-w-[780px]" />;
    case 'architecture-node-canvas':
      return <ArchitectureNodeCanvas {...(props as any)} className="w-full max-w-[920px]" />;
    case 'live-formula-inspector':
      return <LiveFormulaInspector {...(props as any)} className="w-full max-w-[960px]" />;
    default:
      return null;
  }
}
