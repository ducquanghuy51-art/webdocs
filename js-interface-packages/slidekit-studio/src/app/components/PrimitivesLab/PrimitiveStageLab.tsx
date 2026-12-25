import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  EyeOff,
  Grid2x2,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  ArchitectureNodeCanvas,
  BentoShowcaseGrid,
  BlueprintSpecSheet,
  CodeBlock,
  DataTableBlock,
  DonutGaugeRing,
  EditorialTheoremCard,
  KpiMetricTile,
  LineAreaChart,
  LiquidGlassPanel,
  MarginaliaLayout,
  MotionBlock,
  PRIMITIVE_SURFACE_LIST,
  ProgressBenchmarkBar,
  SlideStage,
  StepProvider,
  SumiInkAnnotation,
  TerminalBlock,
  getEffectivePrimitiveTokens,
  type AnimationName,
  type PrimitiveRegistryEntry,
  type ResolvedPrimitiveSurface,
} from '../../../lib';
import {
  COMPOSITION_SANDBOX_PRESETS,
  STUDIO_DATASET_PRESETS,
  type CompositionSandboxId,
  type StudioDatasetPresetId,
  type StudioStageMode,
} from './labUtils';
import { PrimitiveRenderer } from './PrimitiveRenderer';

export interface PrimitiveStageLabProps {
  entry: PrimitiveRegistryEntry<any>;
  stageMode: StudioStageMode;
  surface: ResolvedPrimitiveSurface;
  onSurfaceChange: (surface: ResolvedPrimitiveSurface) => void;
  datasetPreset: StudioDatasetPresetId;
  onDatasetPresetChange: (preset: StudioDatasetPresetId) => void;
  sandboxId: CompositionSandboxId;
  onSandboxChange: (id: CompositionSandboxId) => void;
  propOverrides: Record<string, unknown>;
  stepSync: boolean;
  currentStep: number;
  totalSteps: number;
  onStepChange: (nextStep: number) => void;
  pairedAnimation: '' | AnimationName;
  playbackRate: number;
  replayTick: number;
  onReplay: () => void;
  printMode: boolean;
  onTogglePrintMode: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  showSafeGrid: boolean;
  onToggleSafeGrid: () => void;
}

function SafeGridOverlay({ isDark }: { isDark: boolean }) {
  const stroke = isDark ? 'rgba(56, 189, 248, 0.34)' : 'rgba(37, 99, 235, 0.28)';
  const colFill = isDark ? 'rgba(56, 189, 248, 0.04)' : 'rgba(37, 99, 235, 0.035)';
  const colWidth = (1280 - 128 - 11 * 16) / 12;

  return (
    <svg
      viewBox="0 0 1280 720"
      aria-hidden="true"
      data-testid="safe-grid-overlay"
      className="pointer-events-none absolute inset-0 w-full h-full z-40"
    >
      {/* 12-column grid within 64px safe margins */}
      {Array.from({ length: 12 }).map((_, i) => (
        <rect
          key={i}
          x={64 + i * (colWidth + 16)}
          y={48}
          width={colWidth}
          height={624}
          fill={colFill}
        />
      ))}
      {/* 64px horizontal / 48px vertical safe frame */}
      <rect
        x={64}
        y={48}
        width={1152}
        height={624}
        fill="none"
        stroke={stroke}
        strokeWidth="1.2"
        strokeDasharray="6 4"
      />
      {/* Center axes */}
      <line x1={640} y1={0} x2={640} y2={720} stroke={stroke} strokeWidth="0.9" strokeDasharray="3 5" />
      <line x1={0} y1={360} x2={1280} y2={360} stroke={stroke} strokeWidth="0.9" strokeDasharray="3 5" />
      <text
        x={72}
        y={38}
        fill={stroke}
        fontSize="11"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="600"
      >
        SAFE AREA 1152×624 · 12-COL · MARGIN 64px
      </text>
    </svg>
  );
}

function CompositionSandboxCanvas({
  sandboxId,
  surface,
  stepSync,
  printMode,
}: {
  sandboxId: CompositionSandboxId;
  surface: ResolvedPrimitiveSurface;
  stepSync: boolean;
  printMode: boolean;
}) {
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  if (sandboxId === 'math-lecture') {
    return (
      <div className="flex-1 min-h-0 flex flex-col gap-3">
        <div className="grid grid-cols-12 gap-3.5 items-stretch">
          <div className="col-span-6 min-w-0 flex flex-col">
            <EditorialTheoremCard
              kind="Định lý"
              number="4.1"
              title="Hội tụ Đơn điệu & Bất biến"
              statement={
                <>
                  Nếu dãy nghiệm thỏa mãn{' '}
                  <SumiInkAnnotation variant="underline" surface={surface} printMode={printMode}>
                    bất biến năng lượng E(k)
                  </SumiInkAnnotation>{' '}
                  không tăng và bị chặn dưới, thì quá trình lặp hội tụ về điểm dừng ổn định.
                </>
              }
              formula={String.raw`0 \le E(k+1) \le E(k) - \alpha \|\nabla f(x_k)\|_2^2`}
              proofSteps={[
                'Khởi tạo: năng lượng ban đầu E(0) hữu hạn và xác định dương.',
                'Đơn điệu: độ giảm mỗi bước tỷ lệ bình phương chuẩn gradient.',
                'Hội tụ: tổng chuỗi phân kỳ bị chặn suy ra ‖∇f(xₖ)‖ → 0.',
              ]}
              stepSync={stepSync}
              surface={surface}
              printMode={printMode}
              className="h-full"
            />
          </div>
          <div className="col-span-6 min-w-0 flex flex-col">
            <MarginaliaLayout
              title="Diễn giải Trực giác Tufte"
              marginHeader="Ghi chú lề"
              rows={[
                {
                  id: 'sb-m1',
                  marker: '1',
                  body: 'Chọn bước học α ≤ 1/L bảo đảm hàm mục tiêu giảm đều không dao động.',
                  latex: String.raw`\alpha \in \left(0,\, \tfrac{1}{L}\right]`,
                  noteTitle: 'Điều kiện Lipschitz',
                  note: 'Hằng số L đo độ cong tối đa của bề mặt tổn thất.',
                },
                {
                  id: 'sb-m2',
                  marker: '2',
                  body: 'Gia tốc Nesterov rút ngắn tốc độ hội tụ từ O(1/k) xuống O(1/k²).',
                  noteTitle: 'Nesterov (1983)',
                  note: 'Tối ưu tiệm cận cho lớp hàm lồi trơn bậc nhất.',
                },
              ]}
              stepSync={stepSync}
              surface={surface}
              printMode={printMode}
              className="h-full"
            />
          </div>
        </div>
        <div className="flex-1 min-h-0 flex flex-col">
          <LineAreaChart
            title="Đường cong hội tụ sai số theo vòng lặp"
            labels={['k=0', 'k=10', 'k=20', 'k=30', 'k=40', 'k=50']}
            series={[
              { id: 'nest', label: 'Nesterov O(1/k²)', values: [92, 34, 14, 7, 3.5, 1.8] },
              { id: 'gd', label: 'Gradient Descent O(1/k)', values: [92, 60, 42, 30, 23, 18] },
            ]}
            benchmark={{ value: 10, label: 'Ngưỡng ε' }}
            showArea
            stepSync={stepSync}
            surface={surface}
            printMode={printMode}
            className="h-full"
          />
        </div>
      </div>
    );
  }

  if (sandboxId === 'product-keynote') {
    return (
      <div className="flex-1 min-h-0 flex flex-col gap-3.5">
        <KpiMetricTile
          items={[
            { id: 'pk1', label: 'Tốc độ dựng khung', value: 60, unit: 'fps', delta: 'Ổn định', trend: 'up', sparkline: [52, 55, 58, 59, 60, 60] },
            { id: 'pk2', label: 'Presentation Primitives', value: 36, unit: 'khối', delta: '+9 Signature', trend: 'up', sparkline: [4, 7, 14, 27, 36, 36] },
            { id: 'pk3', label: 'Thư viện chart ngoài', value: 0, unit: 'deps', delta: '100% SVG', trend: 'up', sparkline: [3, 2, 1, 0, 0, 0] },
          ]}
          surface={surface}
          printMode={printMode}
        />
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-3.5 items-stretch">
          <div className="col-span-7 min-w-0 flex flex-col">
            <BentoShowcaseGrid
              preset="hero-left"
              items={[
                {
                  id: 'pk-b1',
                  eyebrow: 'Kiến trúc Sân khấu',
                  title: 'Khóa chuẩn 1280×720 cho mọi màn hình & PDF',
                  metric: '4K',
                  subtitle: 'Thuần Vector · Không vỡ nét khi phóng to',
                  accent: true,
                },
                {
                  id: 'pk-b2',
                  eyebrow: 'Motion Engine v2',
                  title: '42 hiệu ứng Spring',
                  metric: '180ms',
                  subtitle: 'Biên đạo mượt mà',
                },
                {
                  id: 'pk-b3',
                  eyebrow: 'MDX App Router',
                  title: 'Ánh xạ sẵn 36 thẻ',
                  metric: '100%',
                  subtitle: 'Copy nguyên src/lib/',
                },
              ]}
              stepSync={stepSync}
              surface={surface}
              printMode={printMode}
              className="h-full"
            />
          </div>
          <div className="col-span-5 min-w-0 flex flex-col gap-3">
            <DonutGaugeRing
              title="Phân bổ 36 Primitives"
              mode="donut"
              centerValue="36"
              centerLabel="Primitives"
              segments={[
                { id: 's1', label: 'Signature (9)', value: 9 },
                { id: 's2', label: 'Core & Data (14)', value: 14 },
                { id: 's3', label: 'Diag & Media (13)', value: 13 },
              ]}
              stepSync={stepSync}
              surface={surface}
              printMode={printMode}
              className="flex-1 min-h-0"
            />
            <LiquidGlassPanel
              title="VisionOS Glass Surface"
              meta="WCAG AA · Print Safe"
              shimmer={!printMode}
              surface={surface}
              printMode={printMode}
            >
              <p style={{ color: tokens.inkSecondary }} className="text-[11.5px] leading-snug">
                Bề mặt kính quang học đa tầng đồng bộ màu nhấn theo từng theme và hạ cấp sạch khi in PDF.
              </p>
            </LiquidGlassPanel>
          </div>
        </div>
      </div>
    );
  }

  if (sandboxId === 'system-architecture') {
    return (
      <div className="flex-1 min-h-0 flex flex-col gap-3">
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-3.5 items-stretch">
          <div className="col-span-5 min-w-0 flex flex-col">
            <BlueprintSpecSheet
              title="SlideKit Edge Pipeline Spec"
              drawingCode="SK-SYS-09"
              revision="REV 4.2"
              dimensionLabel="1280 × 720 · CAD"
              rows={[
                { id: 'sr1', code: 'A1', parameter: 'Khung sân khấu', value: '1280×720', tolerance: '±0 px', highlight: true },
                { id: 'sr2', code: 'A2', parameter: 'Độ trễ biên dịch MDX', value: '14', unit: 'ms', tolerance: 'P95' },
                { id: 'sr3', code: 'B1', parameter: 'Chuẩn tương phản', value: '≥ 7.2:1', tolerance: 'WCAG AA' },
                { id: 'sr4', code: 'B2', parameter: 'Phụ thuộc Runtime', value: '0', unit: 'chart libs', tolerance: 'Pure SVG' },
              ]}
              stepSync={stepSync}
              surface={surface}
              printMode={printMode}
              className="h-full"
            />
          </div>
          <div className="col-span-7 min-w-0 flex flex-col">
            <ArchitectureNodeCanvas
              title="Layered MDX → Vector Stage Architecture"
              subtitle="Định tuyến Manhattan vuông góc & xung tín hiệu động"
              nodes={[
                { id: 'n1', label: 'MDX Author', subtitle: '.mdx file', layer: 0 },
                { id: 'n2', label: 'AST Router', subtitle: 'Remark/KaTeX', layer: 1, accent: true },
                { id: 'n3', label: 'Step Engine', subtitle: 'Context', layer: 2 },
                { id: 'n4', label: 'Motion Layer', subtitle: '42 presets', layer: 2, accent: true },
                { id: 'n5', label: 'SlideStage', subtitle: '1280×720', layer: 3 },
              ]}
              edges={[
                { id: 'e1', from: 'n1', to: 'n2', label: 'MDX' },
                { id: 'e2', from: 'n2', to: 'n3', label: 'Steps' },
                { id: 'e3', from: 'n2', to: 'n4', label: 'Props' },
                { id: 'e4', from: 'n3', to: 'n5', label: 'Sync', dashed: true },
                { id: 'e5', from: 'n4', to: 'n5', label: '60 fps' },
              ]}
              showSignalPulses
              stepSync={stepSync}
              surface={surface}
              printMode={printMode}
              className="h-full"
            />
          </div>
        </div>
        <div className="shrink-0">
          <TerminalBlock
            title="verify-architecture.sh"
            exitCode={0}
            entries={[
              { kind: 'command', prompt: '$', text: 'npx tsx --test src/lib/**/*.test.ts', step: 1 },
              { kind: 'success', text: '✓ 28/28 unit tests passed · 36 primitives registered · 0 catalog imports', step: 2 },
            ]}
            stepSync={stepSync}
            surface={surface}
            printMode={printMode}
          />
        </div>
      </div>
    );
  }

  // algorithm-eval
  return (
    <div className="flex-1 min-h-0 grid grid-cols-12 gap-3.5 items-stretch">
      <div className="col-span-6 min-w-0 flex flex-col gap-3">
        <CodeBlock
          filename="binarySearch.ts"
          language="typescript"
          code={`export function binarySearch(arr: number[], target: number) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`}
          highlightLines="3-6"
          stepHighlightMap={
            stepSync
              ? {
                  1: '2',
                  2: '3-4',
                  3: '5-7',
                  4: '9',
                }
              : undefined
          }
          surface={surface}
          printMode={printMode}
        />
        <ProgressBenchmarkBar
          title="Thời gian tìm kiếm trên 10⁶ phần tử"
          unit="μs"
          baseline={{ value: 120, label: 'Ngưỡng SLA' }}
          items={[
            { id: 'a1', label: 'Linear Scan O(n)', value: 420 },
            { id: 'a2', label: 'Jump Search O(√n)', value: 145 },
            { id: 'a3', label: 'Binary Search O(log n)', value: 18, highlight: true },
          ]}
          stepSync={stepSync}
          surface={surface}
          printMode={printMode}
          className="flex-1 min-h-0"
        />
      </div>
      <div className="col-span-6 min-w-0 flex flex-col">
        <DataTableBlock
          title="Bảng so sánh độ phức tạp & độ ổn định"
          columns={[
            { key: 'algo', label: 'Giải thuật', align: 'left' },
            { key: 'time', label: 'Thời gian', align: 'right' },
            { key: 'space', label: 'Bộ nhớ', align: 'right' },
            { key: 'score', label: 'Hiệu suất', align: 'right', numeric: true, inlineBarMax: 100 },
          ]}
          rows={[
            { id: 'r1', cells: { algo: 'Linear Scan', time: 'O(n)', space: 'O(1)', score: 22 } },
            { id: 'r2', cells: { algo: 'Jump Search', time: 'O(√n)', space: 'O(1)', score: 54 } },
            { id: 'r3', cells: { algo: 'Binary Search', time: 'O(log n)', space: 'O(1)', score: 96 }, emphasis: true },
            { id: 'r4', cells: { algo: 'Hash Table', time: 'O(1) avg', space: 'O(n)', score: 92 } },
          ]}
          stepSync={stepSync}
          surface={surface}
          printMode={printMode}
          className="h-full"
        />
      </div>
    </div>
  );
}

export function PrimitiveStageLab({
  entry,
  stageMode,
  surface,
  onSurfaceChange,
  datasetPreset,
  onDatasetPresetChange,
  sandboxId,
  onSandboxChange,
  propOverrides,
  stepSync,
  currentStep,
  totalSteps,
  onStepChange,
  pairedAnimation,
  playbackRate,
  replayTick,
  onReplay,
  printMode,
  onTogglePrintMode,
  reducedMotion,
  onToggleReducedMotion,
  showSafeGrid,
  onToggleSafeGrid,
}: PrimitiveStageLabProps) {
  const [stageScale, setStageScale] = useState<number>(1);
  const tokens = getEffectivePrimitiveTokens(surface, entry.recommendedSurfaces[0] ?? 'editorial');
  const activeSandbox =
    COMPOSITION_SANDBOX_PRESETS.find((s) => s.id === sandboxId) ?? COMPOSITION_SANDBOX_PRESETS[0];

  const renderAnimatedSubject = (targetSurface: ResolvedPrimitiveSurface) => {
    const content = (
      <PrimitiveRenderer
        entry={entry}
        surface={targetSurface}
        datasetPreset={datasetPreset}
        propOverrides={propOverrides}
        stepSync={stepSync}
        printMode={printMode}
      />
    );
    if (!pairedAnimation || printMode || reducedMotion) {
      return <div className="w-full flex items-center justify-center">{content}</div>;
    }
    return (
      <MotionBlock
        key={`${entry.id}-${pairedAnimation}-${replayTick}-${targetSurface}`}
        animation={pairedAnimation}
        config={{ playbackRate }}
        className="w-full flex items-center justify-center"
      >
        {content}
      </MotionBlock>
    );
  };

  const renderSingleCanvas = (targetSurface: ResolvedPrimitiveSurface, isTrioCard = false) => {
    const surfaceTokens = getEffectivePrimitiveTokens(targetSurface, 'editorial');
    return (
      <StepProvider
        currentStep={printMode ? totalSteps : currentStep}
        totalSteps={totalSteps}
        onTotalStepsChange={() => undefined}
        printMode={printMode}
      >
        <section
          aria-label={`${entry.componentName} — ${surfaceTokens.label}`}
          style={{
            backgroundColor: surfaceTokens.canvasBg,
            color: surfaceTokens.inkPrimary,
            fontFamily: surfaceTokens.fontBody,
            backgroundImage:
              targetSurface === 'blueprint'
                ? `linear-gradient(to right, ${surfaceTokens.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${surfaceTokens.gridLine} 1px, transparent 1px)`
                : undefined,
            backgroundSize: targetSurface === 'blueprint' ? '32px 32px' : undefined,
          }}
          className="relative w-full h-full px-12 py-9 flex flex-col justify-between gap-4 overflow-hidden"
        >
          {showSafeGrid && !isTrioCard && <SafeGridOverlay isDark={surfaceTokens.isDark} />}

          {/* Slide Specimen Header */}
          <header
            style={{ borderColor: surfaceTokens.border }}
            className="flex items-baseline justify-between gap-4 border-b pb-3 shrink-0"
          >
            <div className="min-w-0">
              <div className="flex items-baseline gap-2.5">
                <h2
                  style={{ color: surfaceTokens.inkPrimary, fontFamily: surfaceTokens.fontDisplay }}
                  className="text-[22px] font-bold tracking-[-0.02em] truncate"
                >
                  {entry.title}
                </h2>
                <span
                  style={{ color: surfaceTokens.accent, fontFamily: surfaceTokens.fontMono }}
                  className="text-[12.5px] font-semibold shrink-0"
                >
                  &lt;{entry.componentName} /&gt;
                </span>
              </div>
              {!isTrioCard && (
                <p style={{ color: surfaceTokens.inkMuted }} className="text-[12.5px] mt-0.5 truncate">
                  {entry.summary}
                </p>
              )}
            </div>
            <div
              style={{ color: surfaceTokens.inkMuted, fontFamily: surfaceTokens.fontMono }}
              className="text-[11.5px] tabular-nums shrink-0"
            >
              {surfaceTokens.label} · {printMode ? 'Print ALL' : `Step ${currentStep}/${totalSteps}`}
            </div>
          </header>

          {/* Centered Specimen Body */}
          <div className="flex-1 min-h-0 flex items-center justify-center overflow-hidden">
            {renderAnimatedSubject(targetSurface)}
          </div>
        </section>
      </StepProvider>
    );
  };

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className="flex-1 min-w-0 min-h-0 flex flex-col">
        {/* Contextual Sub-strip: Dataset Preset (Single/Trio) or Sandbox Composition Selector */}
        <div className="px-4 py-2 bg-white border-b border-zinc-200 flex items-center justify-between gap-3 shrink-0">
          {stageMode === 'sandbox' ? (
            <div className="flex items-center gap-1.5 overflow-x-auto">
              <span className="text-[11.5px] font-medium text-zinc-500 mr-1 whitespace-nowrap">
                Bố cục ghép thử:
              </span>
              {COMPOSITION_SANDBOX_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  data-sandbox-preset={preset.id}
                  onClick={() => {
                    onSandboxChange(preset.id);
                    onSurfaceChange(preset.recommendedSurface);
                  }}
                  aria-pressed={sandboxId === preset.id}
                  className={`h-7 px-2.5 rounded-md text-[11.5px] font-medium whitespace-nowrap transition-colors ${
                    sandboxId === preset.id
                      ? 'bg-zinc-900 text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  {preset.shortLabel}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 overflow-x-auto">
              <span className="text-[11.5px] font-medium text-zinc-500 mr-1 whitespace-nowrap">
                Dataset mẫu:
              </span>
              {STUDIO_DATASET_PRESETS.map((ds) => (
                <button
                  key={ds.id}
                  type="button"
                  data-dataset-preset={ds.id}
                  onClick={() => onDatasetPresetChange(ds.id)}
                  aria-pressed={datasetPreset === ds.id}
                  className={`h-7 px-2.5 rounded-md text-[11.5px] font-medium whitespace-nowrap transition-colors ${
                    datasetPreset === ds.id
                      ? 'bg-zinc-900 text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  {ds.shortLabel}
                </button>
              ))}
            </div>
          )}

          <span className="hidden sm:inline font-mono text-[11px] text-zinc-400 tabular-nums whitespace-nowrap shrink-0">
            {stageMode === 'trio'
              ? '3-Theme Simultaneous Matrix'
              : `1280×720 · ${Math.round(stageScale * 100)}%`}
          </span>
        </div>

        {/* Main Viewport Canvas */}
        <div className="flex-1 min-h-0 p-4 flex items-center justify-center overflow-hidden bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] [background-size:18px_18px]">
          {stageMode === 'single' ? (
            <div className="w-full h-full max-w-[1120px] flex items-center justify-center">
              <SlideStage
                onScaleChange={setStageScale}
                stageClassName="rounded-xl shadow-[0_18px_46px_-22px_rgba(0,0,0,0.28)] ring-1 ring-black/10"
              >
                {renderSingleCanvas(surface, false)}
              </SlideStage>
            </div>
          ) : stageMode === 'trio' ? (
            <div
              data-testid="trio-theme-matrix"
              className="w-full h-full max-w-[1040px] flex flex-col items-center justify-center gap-4 overflow-y-auto py-1"
            >
              <div className="w-full grid grid-cols-2 gap-4 items-start justify-items-center">
                {PRIMITIVE_SURFACE_LIST.slice(0, 2).map((themeSurface) => {
                  const themeTokens = getEffectivePrimitiveTokens(themeSurface, 'editorial');
                  const isSelected = surface === themeSurface;
                  return (
                    <div
                      key={themeSurface}
                      data-trio-surface={themeSurface}
                      className="w-full max-w-[490px] flex flex-col gap-1.5"
                    >
                      <div className="flex items-center justify-between px-0.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSurfaceChange(themeSurface)}
                          className="text-[11.5px] font-semibold text-zinc-800 hover:text-zinc-950 flex items-center gap-1.5"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-[3px] border border-zinc-300"
                            style={{ backgroundColor: themeTokens.canvasBg }}
                            aria-hidden="true"
                          />
                          {themeTokens.label}
                        </button>
                        <span className="font-mono text-[10.5px] text-zinc-400">
                          {isSelected ? 'Active' : themeSurface}
                        </span>
                      </div>
                      <div
                        className={`w-full aspect-video rounded-lg overflow-hidden shadow-sm ring-1 ${
                          isSelected ? 'ring-zinc-900 ring-2' : 'ring-black/10'
                        }`}
                      >
                        <SlideStage>{renderSingleCanvas(themeSurface, true)}</SlideStage>
                      </div>
                    </div>
                  );
                })}
              </div>
              {(() => {
                const themeSurface = PRIMITIVE_SURFACE_LIST[2];
                const themeTokens = getEffectivePrimitiveTokens(themeSurface, 'editorial');
                const isSelected = surface === themeSurface;
                return (
                  <div
                    key={themeSurface}
                    data-trio-surface={themeSurface}
                    className="w-full max-w-[490px] flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between px-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSurfaceChange(themeSurface)}
                        className="text-[11.5px] font-semibold text-zinc-800 hover:text-zinc-950 flex items-center gap-1.5"
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-[3px] border border-zinc-300"
                          style={{ backgroundColor: themeTokens.canvasBg }}
                          aria-hidden="true"
                        />
                        {themeTokens.label}
                      </button>
                      <span className="font-mono text-[10.5px] text-zinc-400">
                        {isSelected ? 'Active' : themeSurface}
                      </span>
                    </div>
                    <div
                      className={`w-full aspect-video rounded-lg overflow-hidden shadow-sm ring-1 ${
                        isSelected ? 'ring-zinc-900 ring-2' : 'ring-black/10'
                      }`}
                    >
                      <SlideStage>{renderSingleCanvas(themeSurface, true)}</SlideStage>
                    </div>
                  </div>
                );
              })()}
            </div>
          ) : (
            <div className="w-full h-full max-w-[1120px] flex items-center justify-center">
              <SlideStage
                onScaleChange={setStageScale}
                stageClassName="rounded-xl shadow-[0_18px_46px_-22px_rgba(0,0,0,0.28)] ring-1 ring-black/10"
              >
                <StepProvider
                  currentStep={printMode ? activeSandbox.totalSteps : currentStep}
                  totalSteps={activeSandbox.totalSteps}
                  onTotalStepsChange={() => undefined}
                  printMode={printMode}
                >
                <section
                  data-testid="composition-sandbox-stage"
                  aria-label={`Composition Sandbox: ${activeSandbox.label}`}
                  style={{
                    backgroundColor: tokens.canvasBg,
                    color: tokens.inkPrimary,
                    fontFamily: tokens.fontBody,
                    backgroundImage:
                      surface === 'blueprint'
                        ? `linear-gradient(to right, ${tokens.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${tokens.gridLine} 1px, transparent 1px)`
                        : undefined,
                    backgroundSize: surface === 'blueprint' ? '32px 32px' : undefined,
                  }}
                  className="relative w-full h-full px-12 py-8 flex flex-col justify-between gap-3.5 overflow-hidden"
                >
                  {showSafeGrid && <SafeGridOverlay isDark={tokens.isDark} />}
                  <header
                    style={{ borderColor: tokens.border }}
                    className="flex items-baseline justify-between gap-4 border-b pb-2.5 shrink-0"
                  >
                    <div className="min-w-0">
                      <h2
                        style={{ color: tokens.inkPrimary, fontFamily: tokens.fontDisplay }}
                        className="text-[20px] font-bold tracking-[-0.02em] truncate"
                      >
                        Composition Sandbox — {activeSandbox.label}
                      </h2>
                      <p style={{ color: tokens.inkMuted }} className="text-[12px] font-mono truncate mt-0.5">
                        {activeSandbox.description}
                      </p>
                    </div>
                    <span
                      style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
                      className="text-[11px] tabular-nums shrink-0"
                    >
                      {tokens.label} · {printMode ? 'Print ALL' : `Step ${currentStep}/${activeSandbox.totalSteps}`}
                    </span>
                  </header>

                  <CompositionSandboxCanvas
                    sandboxId={sandboxId}
                    surface={surface}
                    stepSync={stepSync}
                    printMode={printMode}
                  />
                </section>
                </StepProvider>
              </SlideStage>
            </div>
          )}
        </div>

        {/* Bottom Stage Guard & Playback Bar */}
        <footer className="px-3 py-1.5 bg-white border-t border-zinc-200 flex flex-wrap items-center justify-between gap-1.5 shrink-0">
          {/* Surface Theme Switcher */}
          <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-zinc-100">
            {PRIMITIVE_SURFACE_LIST.map((themeOpt) => (
              <button
                key={themeOpt}
                type="button"
                data-stage-surface={themeOpt}
                aria-pressed={surface === themeOpt}
                onClick={() => onSurfaceChange(themeOpt)}
                className={`h-7 px-2 rounded-md text-[11px] font-medium capitalize transition-colors ${
                  surface === themeOpt
                    ? 'bg-white text-zinc-950 shadow-xs font-semibold'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {themeOpt}
              </button>
            ))}
          </div>

          {/* StepContext Stepper */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={printMode || currentStep <= 0}
              onClick={() => onStepChange(Math.max(0, currentStep - 1))}
              aria-label="Bước trước"
              className="h-7 w-7 inline-flex items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 disabled:opacity-40"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 font-mono text-[11px] text-zinc-700 tabular-nums whitespace-nowrap">
              Bước {printMode ? 'ALL' : `${currentStep}/${totalSteps}`}
            </span>
            <button
              type="button"
              disabled={printMode || currentStep >= totalSteps}
              onClick={() => onStepChange(Math.min(totalSteps, currentStep + 1))}
              aria-label="Bước tiếp"
              className="h-7 w-7 inline-flex items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 disabled:opacity-40"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Stage Guard Utilities */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              data-safe-grid-toggle
              aria-pressed={showSafeGrid}
              onClick={onToggleSafeGrid}
              className={`h-7 px-2 rounded-md border text-[11px] font-medium inline-flex items-center gap-1 transition-colors whitespace-nowrap ${
                showSafeGrid
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              <Grid2x2 className="w-3 h-3" />
              Lưới 1280
            </button>

            <button
              type="button"
              data-print-toggle
              aria-pressed={printMode}
              onClick={onTogglePrintMode}
              className={`h-7 px-2 rounded-md border text-[11px] font-medium inline-flex items-center gap-1 transition-colors whitespace-nowrap ${
                printMode
                  ? 'border-zinc-900 bg-zinc-900 text-white'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              <Printer className="w-3 h-3" />
              Print
            </button>

            <button
              type="button"
              data-reduced-motion-toggle
              aria-pressed={reducedMotion}
              onClick={onToggleReducedMotion}
              className={`h-7 px-2 rounded-md border text-[11px] font-medium inline-flex items-center gap-1 transition-colors whitespace-nowrap ${
                reducedMotion
                  ? 'border-amber-600 bg-amber-600 text-white'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              <EyeOff className="w-3 h-3" />
              Reduced
            </button>

            <button
              type="button"
              onClick={onReplay}
              className="h-7 px-2 rounded-md border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 text-[11px] font-medium inline-flex items-center gap-1 whitespace-nowrap"
            >
              <RotateCcw className="w-3 h-3" />
              Replay
            </button>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
