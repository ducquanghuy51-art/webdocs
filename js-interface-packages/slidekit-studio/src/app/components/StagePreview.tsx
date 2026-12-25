import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Columns3,
  Eye,
  Grid3x3,
  Maximize2,
  Minimize2,
  PanelRight,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { StepProvider } from '../../lib/core/state';
import { getTransitionGroups, type TransitionName } from '../../lib/core/transitions';
import type { SlideRegistryEntry } from '../../lib/core/types';
import { SlideTransitionStageRenderer } from '../../lib/slide/navigation/transitions/SlideTransitionStageRenderer';
import { SlideStage } from '../../lib/slide/stage/view/SlideStage';
import { CodeSnippetPanel } from './CodeSnippetPanel';
import { getFlowStageLabel, getSubjectShortLabel } from './SlideCatalog/catalogFilters';

export interface StagePreviewProps {
  entry: SlideRegistryEntry<any>;
  /** Các biến thể cùng mục đích, dùng cho chế độ so sánh. */
  siblingEntries: SlideRegistryEntry<any>[];
  liveProps: Record<string, any>;
  allPropsBySlideId?: Record<string, Record<string, any>>;
  onSelectSlideId?: (slideId: string) => void;
  transition: TransitionName;
  onTransitionChange: (transition: TransitionName) => void;
  inspectorOpen: boolean;
  onToggleInspector: () => void;
  embedded?: boolean;
}

function SafeGridOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30"
    >
      {/* 64px outer safe margin */}
      <div className="absolute inset-x-[64px] inset-y-[48px] border border-dashed border-sky-500/70" />
      {/* 12-column rhythm overlay */}
      <div className="absolute inset-x-[64px] inset-y-0 grid grid-cols-12 gap-[20px]">
        {Array.from({ length: 12 }).map((_, idx) => (
          <div
            key={idx}
            className="h-full bg-sky-500/[0.06] border-x border-sky-500/20"
          />
        ))}
      </div>
      {/* Center crosshairs */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-rose-500/40" />
      <div className="absolute top-1/2 left-0 right-0 h-px bg-rose-500/40" />
      {/* Corner dimension tag */}
      <div className="absolute top-3 left-3 px-2 py-0.5 bg-zinc-950/80 text-sky-300 font-mono text-[11px] rounded">
        SAFE GRID · 1280×720 · 12 COL
      </div>
    </div>
  );
}

export function StagePreview({
  entry,
  siblingEntries,
  liveProps,
  allPropsBySlideId,
  onSelectSlideId,
  transition,
  onTransitionChange,
  inspectorOpen,
  onToggleInspector,
  embedded = false,
}: StagePreviewProps) {
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [stageLayout, setStageLayout] = useState<'single' | 'trio'>('single');
  const [showSafeGrid, setShowSafeGrid] = useState<boolean>(false);
  const [replayCount, setReplayCount] = useState<number>(0);
  const [stageScale, setStageScale] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Interactive Step preview controls keyed by entry.id so child <Step> registrations are never clobbered
  const [stepState, setStepState] = useState<{
    entryId: string;
    step: number;
    total: number;
    print: boolean;
  }>({ entryId: entry.id, step: 1, total: 0, print: false });

  const previewStep = stepState.entryId === entry.id ? stepState.step : 1;
  const previewTotalSteps = stepState.entryId === entry.id ? stepState.total : 0;
  const previewPrintMode = stepState.entryId === entry.id ? stepState.print : false;

  const SlideComponent = entry.component;
  const supportsSteps = Boolean(entry.supportsSteps);
  const currentInstanceKey = `${entry.id}-${replayCount}`;
  const activeInstanceKeyRef = useRef<string>(currentInstanceKey);
  activeInstanceKeyRef.current = currentInstanceKey;

  const scopedTotalStepsHandler = useMemo(() => {
    const key = currentInstanceKey;
    const targetEntryId = entry.id;
    return (total: number) => {
      if (activeInstanceKeyRef.current === key) {
        setStepState((prev) => {
          const baseStep = prev.entryId === targetEntryId ? prev.step : 1;
          const clampedStep = total > 0 && baseStep > total ? total : baseStep;
          const basePrint = prev.entryId === targetEntryId ? prev.print : false;
          if (
            prev.entryId === targetEntryId &&
            prev.total === total &&
            prev.step === clampedStep
          ) {
            return prev;
          }
          return {
            entryId: targetEntryId,
            step: clampedStep,
            total,
            print: basePrint,
          };
        });
      }
    };
  }, [currentInstanceKey, entry.id]);

  const handleReplay = () => {
    setReplayCount((prev) => prev + 1);
    if (supportsSteps) {
      setStepState((prev) => ({
        entryId: entry.id,
        step: 1,
        total: prev.entryId === entry.id ? prev.total : 0,
        print: false,
      }));
    }
  };

  const handlePrevStep = () => {
    setStepState((prev) => {
      const current = prev.entryId === entry.id ? prev.step : 1;
      const total = prev.entryId === entry.id ? prev.total : 0;
      return {
        entryId: entry.id,
        step: Math.max(0, current - 1),
        total,
        print: false,
      };
    });
  };

  const handleNextStep = () => {
    setStepState((prev) => {
      const current = prev.entryId === entry.id ? prev.step : 1;
      const total = prev.entryId === entry.id ? prev.total : 0;
      return {
        entryId: entry.id,
        step: Math.min(total || 1, current + 1),
        total,
        print: false,
      };
    });
  };

  useEffect(() => {
    if (!isFullscreen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsFullscreen(false);
      } else if (event.key === 'r' || event.key === 'R') {
        setReplayCount((prev) => prev + 1);
        if (supportsSteps) {
          setStepState((prev) => ({
            entryId: entry.id,
            step: 1,
            total: prev.entryId === entry.id ? prev.total : 0,
            print: false,
          }));
        }
      } else if (supportsSteps && (event.key === 'ArrowRight' || event.key === ' ')) {
        event.preventDefault();
        setStepState((prev) => {
          const current = prev.entryId === entry.id ? prev.step : 1;
          const total = prev.entryId === entry.id ? prev.total : 0;
          return {
            entryId: entry.id,
            step: Math.min(total || 1, current + 1),
            total,
            print: false,
          };
        });
      } else if (supportsSteps && event.key === 'ArrowLeft') {
        event.preventDefault();
        setStepState((prev) => {
          const current = prev.entryId === entry.id ? prev.step : 1;
          const total = prev.entryId === entry.id ? prev.total : 0;
          return {
            entryId: entry.id,
            step: Math.max(0, current - 1),
            total,
            print: false,
          };
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, supportsSteps, entry.id]);

  const renderSlideContent = () => {
    const slideNode = <SlideComponent {...liveProps} />;
    if (!supportsSteps) return slideNode;

    return (
      <StepProvider
        currentStep={previewStep}
        totalSteps={previewTotalSteps}
        onTotalStepsChange={scopedTotalStepsHandler}
        printMode={previewPrintMode}
      >
        {slideNode}
      </StepProvider>
    );
  };

  const stageElement = (
    <SlideStage
      className="w-full h-full"
      stageClassName="rounded-[10px] shadow-[0_24px_64px_-20px_rgba(9,9,11,0.32)] ring-1 ring-zinc-950/12"
      onScaleChange={setStageScale}
    >
      <SlideTransitionStageRenderer
        slideKey={currentInstanceKey}
        navDirection={1}
        transition={transition}
      >
        {renderSlideContent()}
      </SlideTransitionStageRenderer>
      {showSafeGrid && <SafeGridOverlay />}
    </SlideStage>
  );

  const subjectMetaLine =
    entry.subjects && entry.subjects.length > 0
      ? entry.subjects.map((s) => getSubjectShortLabel(s)).join(' · ')
      : null;

  return (
    <div className="flex-1 min-w-0 h-full flex flex-col bg-zinc-50">
      {/* Contextual Stage Toolbar (hidden when embedded in StudioTemplateWorkbench) */}
      {!embedded && (
      <div className="min-h-14 px-3 py-1.5 bg-white border-b border-zinc-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-[13px] text-zinc-500 whitespace-nowrap min-w-0 overflow-hidden">
          <span className="hidden sm:inline shrink-0">{entry.purposeLabel}</span>
          <span className="hidden sm:inline text-zinc-300 shrink-0" aria-hidden="true">
            /
          </span>
          <span className="font-semibold text-zinc-950 truncate">{entry.styleLabel}</span>
        </div>

        {/* Interactive Toolbar Controls */}
        <div className="flex flex-wrap items-center gap-1.5 max-w-full">
          {/* Preview / Code Switch */}
          <div
            role="tablist"
            aria-label="Chế độ xem"
            className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 border border-zinc-200/80"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'preview'}
              onClick={() => setViewMode('preview')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-medium transition-colors whitespace-nowrap ${
                viewMode === 'preview'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'code'}
              onClick={() => setViewMode('code')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-medium transition-colors whitespace-nowrap ${
                viewMode === 'code'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              MDX / JSX
            </button>
          </div>

          {viewMode === 'preview' && (
            <>
              {/* Trio 3-Theme Matrix Toggle */}
              <button
                type="button"
                aria-pressed={stageLayout === 'trio'}
                onClick={() =>
                  setStageLayout((prev) => (prev === 'single' ? 'trio' : 'single'))
                }
                title="So sánh 3 phong cách song song (Trio Matrix)"
                className={`h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg border text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  stageLayout === 'trio'
                    ? 'border-zinc-900 bg-zinc-900 text-white'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50'
                }`}
              >
                <Columns3 className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">3-Theme</span>
              </button>

              {/* Safe Grid 1280x720 Overlay Toggle */}
              {stageLayout === 'single' && (
                <button
                  type="button"
                  aria-pressed={showSafeGrid}
                  onClick={() => setShowSafeGrid((prev) => !prev)}
                  aria-label="Bật hoặc tắt lưới căn chỉnh 1280x720"
                  title="Lưới căn chỉnh Safe Grid 1280×720"
                  className={`h-8 w-8 inline-flex items-center justify-center rounded-lg border transition-colors shrink-0 ${
                    showSafeGrid
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                  }`}
                >
                  <Grid3x3 className="w-3.5 h-3.5" />
                </button>
              )}
            </>
          )}

          {/* Transition Selector */}
          <div className="hidden md:flex items-center">
            <label htmlFor="stage-transition-select" className="sr-only">
              Hiệu ứng chuyển slide
            </label>
            <select
              id="stage-transition-select"
              value={transition}
              onChange={(e) => {
                onTransitionChange(e.target.value as TransitionName);
                setReplayCount((prev) => prev + 1);
              }}
              className="h-8 px-2 rounded-lg border border-zinc-200 bg-white text-[12px] font-medium text-zinc-700 hover:border-zinc-300 focus:outline-none focus:border-zinc-900 transition-colors max-w-[144px]"
            >
              {getTransitionGroups().map((group) => (
                <optgroup key={group.category.id} label={group.category.label}>
                  {group.presets.map((preset) => (
                    <option key={preset.id} value={preset.id}>
                      {preset.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Replay Animation */}
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Phát lại hoạt ảnh"
            title="Phát lại hoạt ảnh"
            className="h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg border border-zinc-200 bg-white text-[12px] font-medium text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Replay</span>
          </button>

          {/* Fullscreen Preview */}
          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            aria-label="Xem toàn màn hình"
            title="Xem toàn màn hình"
            className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 transition-colors shrink-0"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>

          {/* Toggle Inspector */}
          <button
            type="button"
            onClick={onToggleInspector}
            aria-label={inspectorOpen ? 'Ẩn Props Inspector' : 'Hiện Props Inspector'}
            title={inspectorOpen ? 'Ẩn Props Inspector' : 'Hiện Props Inspector'}
            aria-pressed={inspectorOpen}
            className={`h-8 w-8 inline-flex items-center justify-center rounded-lg border transition-colors shrink-0 ${
              inspectorOpen
                ? 'border-zinc-900 bg-zinc-900 text-white'
                : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
            }`}
          >
            <PanelRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      )}

      {/* Main Content Area */}
      {viewMode === 'preview' ? (
        <div className="flex-1 min-h-0 flex flex-col">
          {stageLayout === 'single' ? (
            /* Single Stage Viewport */
            <div className="flex-1 min-h-0 p-5 lg:p-8 catalog-stage-grid bg-[#F2F2F5] flex items-center justify-center">
              {stageElement}
            </div>
          ) : (
            /* Trio 3-Theme Matrix Viewport */
            <div className="flex-1 min-h-0 overflow-y-auto p-5 lg:p-7 catalog-stage-grid bg-[#F2F2F5]">
              <div className="max-w-[1440px] mx-auto space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <h2 className="text-[15px] font-semibold text-zinc-950">
                      So sánh 3 phong cách · {entry.purposeLabel}
                    </h2>
                    <p className="text-[12.5px] text-zinc-500">
                      Nhấn vào bất kỳ thẻ phong cách nào để mở sân khấu 1280×720 toàn cỡ và chỉnh props.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStageLayout('single')}
                    className="text-[12px] font-medium text-zinc-700 hover:text-zinc-950 underline underline-offset-2 shrink-0"
                  >
                    Quay về Single Stage
                  </button>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                  {siblingEntries.map((sibling) => {
                    const SiblingComp = sibling.component;
                    const siblingProps =
                      allPropsBySlideId?.[sibling.id] ?? sibling.defaultProps;
                    const isCurrent = sibling.id === entry.id;
                    const siblingContent = sibling.supportsSteps ? (
                      <StepProvider
                        currentStep={1}
                        totalSteps={3}
                        onTotalStepsChange={() => {}}
                        printMode={true}
                      >
                        <SiblingComp {...siblingProps} />
                      </StepProvider>
                    ) : (
                      <SiblingComp {...siblingProps} />
                    );

                    return (
                      <div
                        key={`${sibling.id}-${replayCount}`}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          onSelectSlideId?.(sibling.id);
                          setStageLayout('single');
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectSlideId?.(sibling.id);
                            setStageLayout('single');
                          }
                        }}
                        className={`group cursor-pointer text-left rounded-xl bg-white border transition-all overflow-hidden flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 ${
                          isCurrent
                            ? 'border-zinc-900 ring-1 ring-zinc-900 shadow-md'
                            : 'border-zinc-200 hover:border-zinc-400 shadow-xs'
                        }`}
                      >
                        <div className="w-full aspect-video bg-zinc-950/5 relative overflow-hidden pointer-events-none select-none">
                          <SlideStage className="w-full h-full">
                            {siblingContent}
                          </SlideStage>
                        </div>

                        <div className="px-4 py-3 flex items-center justify-between gap-2 border-t border-zinc-100">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className="w-2.5 h-2.5 rounded-[2px] border border-zinc-300 shrink-0"
                                style={{ backgroundColor: sibling.swatchHex }}
                                aria-hidden="true"
                              />
                              <span className="text-[13px] font-semibold text-zinc-950 truncate">
                                {sibling.styleLabel}
                              </span>
                            </div>
                            <p className="mt-0.5 font-mono text-[11px] text-zinc-500 truncate">
                              {sibling.componentName}
                            </p>
                          </div>
                          <span className="text-[11px] font-medium text-zinc-500 group-hover:text-zinc-950 shrink-0">
                            {isCurrent ? 'Đang chọn' : 'Mở →'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Quiet Unboxed Stage Specification Strip (+ Step Preview Controls when applicable) */}
          <div className="px-5 py-2.5 bg-white border-t border-zinc-200 flex flex-wrap items-center justify-between gap-2 text-[12px] text-zinc-500">
            <div className="flex items-center gap-2 font-mono tabular-nums">
              <span className="text-zinc-900 font-medium">1280 × 720</span>
              <span aria-hidden="true">·</span>
              <span>
                {stageLayout === 'trio'
                  ? 'Trio Matrix (3 Styles)'
                  : `Scale ${Math.round(stageScale * 100)}%`}
              </span>
              {subjectMetaLine && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans text-zinc-600">{subjectMetaLine}</span>
                </>
              )}
              {entry.flowStage && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans text-zinc-500">
                    {getFlowStageLabel(entry.flowStage)}
                  </span>
                </>
              )}
            </div>

            {supportsSteps && previewTotalSteps > 0 && stageLayout === 'single' ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  disabled={!previewPrintMode && previewStep <= 0}
                  aria-label="Bước trước"
                  className="h-7 inline-flex items-center gap-1 px-2 rounded-md border border-zinc-200 bg-white text-[11.5px] font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-35 transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Bước trước
                </button>
                <span className="font-mono text-[11.5px] font-medium text-zinc-900 px-2 tabular-nums">
                  {previewPrintMode
                    ? `Tất cả (${previewTotalSteps})`
                    : `Bước ${previewStep} / ${previewTotalSteps}`}
                </span>
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!previewPrintMode && previewStep >= previewTotalSteps}
                  aria-label="Bước tiếp"
                  className="h-7 inline-flex items-center gap-1 px-2 rounded-md bg-zinc-900 text-[11.5px] font-medium text-white hover:bg-zinc-800 disabled:opacity-35 transition-colors"
                >
                  Bước tiếp
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setStepState((prev) => ({
                      entryId: entry.id,
                      step: prev.entryId === entry.id ? prev.step : 1,
                      total: prev.entryId === entry.id ? prev.total : 0,
                      print: !(prev.entryId === entry.id ? prev.print : false),
                    }))
                  }
                  aria-pressed={previewPrintMode}
                  className={`h-7 inline-flex items-center gap-1 px-2 rounded-md border text-[11.5px] font-medium transition-colors ${
                    previewPrintMode
                      ? 'border-zinc-900 bg-zinc-900 text-white'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                  }`}
                >
                  <Printer className="w-3 h-3" />
                  Print
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-[12px] text-zinc-500">
                <span className="font-mono text-[11.5px] text-zinc-600">{entry.componentName}</span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 min-h-0 overflow-hidden">
          <CodeSnippetPanel entry={entry} currentProps={liveProps} />
        </div>
      )}

      {/* Fullscreen Preview Overlay */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Xem toàn màn hình ${entry.styleLabel}`}
          className="fixed inset-0 z-50 bg-zinc-950 flex flex-col"
        >
          <div className="h-12 px-5 border-b border-white/10 flex items-center justify-between text-zinc-200 shrink-0">
            <div className="flex items-center gap-2 text-[13px]">
              <span className="font-semibold text-white">{entry.styleLabel}</span>
              <span className="text-zinc-600" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-[12px] text-zinc-400 tabular-nums">1280 × 720</span>
              {supportsSteps && (
                <>
                  <span className="text-zinc-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-[12px] text-sky-300 tabular-nums">
                    Step {previewStep}/{previewTotalSteps} (←/→)
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/15 text-[12px] font-medium text-white transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Replay (R)
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white text-zinc-950 hover:bg-zinc-200 text-[12px] font-medium transition-colors"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                Đóng (Esc)
              </button>
            </div>
          </div>

          <div className="flex-1 min-h-0 p-6 flex items-center justify-center">
            <SlideStage className="w-full h-full">
              <SlideTransitionStageRenderer
                slideKey={`fs-${currentInstanceKey}`}
                navDirection={1}
                transition={transition}
              >
                {renderSlideContent()}
              </SlideTransitionStageRenderer>
            </SlideStage>
          </div>
        </div>
      )}
    </div>
  );
}
