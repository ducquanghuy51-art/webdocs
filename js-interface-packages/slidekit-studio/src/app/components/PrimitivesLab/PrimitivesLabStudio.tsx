import { useCallback, useEffect, useMemo, useState } from 'react';
import { Code2, Columns3, LayoutGrid, SlidersHorizontal, Square } from 'lucide-react';
import {
  PRIMITIVE_REGISTRY,
  getPrimitiveById,
  type AnimationName,
  type PrimitiveCategory,
  type ResolvedPrimitiveSurface,
} from '../../../lib';
import {
  COMPOSITION_SANDBOX_PRESETS,
  filterPrimitives,
  getPrimitiveCategoryMeta,
  resolvePrimitiveStepCount,
  resolveRecommendedSurface,
  type CompositionSandboxId,
  type PrimitiveOriginFilter,
  type PrimitiveSurfaceFilter,
  type StudioDatasetPresetId,
  type StudioStageMode,
} from './labUtils';
import { PrimitiveCardGrid } from './PrimitiveCardGrid';
import { PrimitiveControlsPanel } from './PrimitiveControlsPanel';
import { PrimitiveExportDrawer } from './PrimitiveExportDrawer';
import { PrimitiveFilterBar } from './PrimitiveFilterBar';
import { PrimitiveStageLab } from './PrimitiveStageLab';

type InspectorTab = 'library' | 'controls' | 'export';

const CATEGORY_META = getPrimitiveCategoryMeta(PRIMITIVE_REGISTRY);

export function PrimitivesLabStudio() {
  const [activePrimitiveId, setActivePrimitiveId] = useState<string>('live-formula-inspector');
  const [category, setCategory] = useState<'all' | PrimitiveCategory>('all');
  const [origin, setOrigin] = useState<PrimitiveOriginFilter>('all');
  const [surfaceFilter, setSurfaceFilter] = useState<PrimitiveSurfaceFilter>('all');
  const [query, setQuery] = useState<string>('');

  const [stageMode, setStageMode] = useState<StudioStageMode>('single');
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('library');
  const [surface, setSurface] = useState<ResolvedPrimitiveSurface>('editorial');
  const [datasetPreset, setDatasetPreset] = useState<StudioDatasetPresetId>('ml-eval');
  const [sandboxId, setSandboxId] = useState<CompositionSandboxId>('math-lecture');

  const [propOverrides, setPropOverrides] = useState<Record<string, unknown>>({});
  const [stepSync, setStepSync] = useState<boolean>(true);
  const [currentStep, setCurrentStep] = useState<number>(2);
  const [pairedAnimation, setPairedAnimation] = useState<'' | AnimationName>('');
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [replayTick, setReplayTick] = useState<number>(0);

  const [printMode, setPrintMode] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [showSafeGrid, setShowSafeGrid] = useState<boolean>(false);

  const activeEntry = useMemo(
    () => getPrimitiveById(activePrimitiveId) ?? PRIMITIVE_REGISTRY[0],
    [activePrimitiveId],
  );

  const filteredEntries = useMemo(
    () =>
      filterPrimitives(PRIMITIVE_REGISTRY, {
        category,
        origin,
        surface: surfaceFilter,
        query,
      }),
    [category, origin, surfaceFilter, query],
  );

  const activeSandbox = useMemo(
    () =>
      COMPOSITION_SANDBOX_PRESETS.find((item) => item.id === sandboxId) ??
      COMPOSITION_SANDBOX_PRESETS[0],
    [sandboxId],
  );

  const effectiveProps = useMemo(
    () => ({
      ...activeEntry.defaultProps,
      ...propOverrides,
      surface,
      stepSync,
    }),
    [activeEntry, propOverrides, surface, stepSync],
  );

  const totalSteps = useMemo(() => {
    if (stageMode === 'sandbox') {
      return activeSandbox.totalSteps;
    }
    return resolvePrimitiveStepCount(activeEntry, effectiveProps);
  }, [stageMode, activeSandbox, activeEntry, effectiveProps]);

  const clampedStep = Math.min(currentStep, totalSteps);

  const handleSelectPrimitive = useCallback((id: string) => {
    const next = getPrimitiveById(id);
    if (!next) return;
    setActivePrimitiveId(next.id);
    setPropOverrides({});
    setSurface(resolveRecommendedSurface(next));
    setCurrentStep(Math.min(2, resolvePrimitiveStepCount(next)));
    setReplayTick((t) => t + 1);
    setStageMode((mode) => (mode === 'sandbox' ? 'single' : mode));
  }, []);

  const handleStageModeChange = useCallback(
    (nextMode: StudioStageMode) => {
      setStageMode(nextMode);
      if (nextMode === 'sandbox') {
        setSurface(activeSandbox.recommendedSurface);
        setCurrentStep(Math.min(2, activeSandbox.totalSteps));
      } else {
        setCurrentStep((prev) => Math.min(prev, resolvePrimitiveStepCount(activeEntry)));
      }
      setReplayTick((t) => t + 1);
    },
    [activeSandbox, activeEntry],
  );

  const handleSandboxChange = useCallback((nextId: CompositionSandboxId) => {
    setSandboxId(nextId);
    const meta = COMPOSITION_SANDBOX_PRESETS.find((item) => item.id === nextId);
    if (meta) {
      setSurface(meta.recommendedSurface);
      setCurrentStep(Math.min(2, meta.totalSteps));
    }
    setReplayTick((t) => t + 1);
  }, []);

  const handlePropChange = useCallback((key: string, value: unknown) => {
    setPropOverrides((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleResetProps = useCallback(() => {
    setPropOverrides({});
    setDatasetPreset('ml-eval');
    setStepSync(true);
    setPairedAnimation('');
    setPlaybackRate(1);
    setReplayTick((t) => t + 1);
  }, []);

  const handleReplay = useCallback(() => {
    setReplayTick((t) => t + 1);
  }, []);

  const handleResetFilters = useCallback(() => {
    setCategory('all');
    setOrigin('all');
    setSurfaceFilter('all');
    setQuery('');
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setCurrentStep((prev) => Math.min(totalSteps, prev + 1));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setCurrentStep((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [totalSteps]);

  return (
    <div className="h-full w-full flex flex-col bg-[#FAFAFA] overflow-hidden">
      {/* Studio Top Bar */}
      <header className="px-4 py-2.5 bg-white border-b border-zinc-200 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
        {/* Left: Compact Workbench Identity */}
        <div className="flex items-center gap-2.5 min-w-0">
          <h1 className="text-[14.5px] font-bold tracking-[-0.02em] text-zinc-950 whitespace-nowrap">
            Primitives Lab Studio
          </h1>
          <span className="font-mono text-[11px] font-semibold tabular-nums text-zinc-600 bg-zinc-100 border border-zinc-200 rounded px-1.5 py-0.5 shrink-0">
            {PRIMITIVE_REGISTRY.length}
          </span>
        </div>

        {/* Center: 5-Category Segmented Filter Tabs */}
        <div
          role="tablist"
          aria-label="Phân loại Primitives"
          className="inline-flex items-center flex-wrap gap-0.5 p-0.5 rounded-lg bg-zinc-100 border border-zinc-200"
        >
          <button
            type="button"
            role="tab"
            aria-selected={category === 'all'}
            onClick={() => {
              setCategory('all');
              setInspectorTab('library');
            }}
            className={`px-2 py-1 rounded-md text-[11.5px] font-medium transition-colors whitespace-nowrap ${
              category === 'all'
                ? 'bg-white text-zinc-950 shadow-xs'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            Tất cả{' '}
            <span className="font-mono text-[10.5px] tabular-nums text-zinc-400">
              ({PRIMITIVE_REGISTRY.length})
            </span>
          </button>
          {CATEGORY_META.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              onClick={() => {
                setCategory(cat.id);
                setInspectorTab('library');
              }}
              className={`px-2 py-1 rounded-md text-[11.5px] font-medium transition-colors whitespace-nowrap ${
                category === cat.id
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              {cat.shortLabel}{' '}
              <span className="font-mono text-[10.5px] tabular-nums text-zinc-400">
                ({cat.count})
              </span>
            </button>
          ))}
        </div>

        {/* Right: Stage Mode Switcher */}
        <div
          role="group"
          aria-label="Chế độ sân khấu"
          className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 border border-zinc-200 shrink-0"
        >
          <button
            type="button"
            onClick={() => handleStageModeChange('single')}
            aria-pressed={stageMode === 'single'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11.5px] font-medium transition-colors whitespace-nowrap ${
              stageMode === 'single'
                ? 'bg-zinc-900 text-white shadow-xs'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            <Square className="w-3 h-3" />
            Single
          </button>
          <button
            type="button"
            onClick={() => handleStageModeChange('trio')}
            aria-pressed={stageMode === 'trio'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11.5px] font-medium transition-colors whitespace-nowrap ${
              stageMode === 'trio'
                ? 'bg-zinc-900 text-white shadow-xs'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            <Columns3 className="w-3 h-3" />
            Trio 3-Theme
          </button>
          <button
            type="button"
            onClick={() => handleStageModeChange('sandbox')}
            aria-pressed={stageMode === 'sandbox'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11.5px] font-medium transition-colors whitespace-nowrap ${
              stageMode === 'sandbox'
                ? 'bg-zinc-900 text-white shadow-xs'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            <LayoutGrid className="w-3 h-3" />
            Sandbox
          </button>
        </div>
      </header>

      {/* Main 2-Column Studio Body */}
      <div className="flex-1 min-h-0 flex flex-col xl:flex-row overflow-hidden">
        {/* Center Stage Lab */}
        <PrimitiveStageLab
          entry={activeEntry}
          stageMode={stageMode}
          surface={surface}
          onSurfaceChange={setSurface}
          datasetPreset={datasetPreset}
          onDatasetPresetChange={setDatasetPreset}
          sandboxId={sandboxId}
          onSandboxChange={handleSandboxChange}
          propOverrides={propOverrides}
          stepSync={stepSync}
          currentStep={clampedStep}
          totalSteps={totalSteps}
          onStepChange={setCurrentStep}
          pairedAnimation={pairedAnimation}
          playbackRate={playbackRate}
          replayTick={replayTick}
          onReplay={handleReplay}
          printMode={printMode}
          onTogglePrintMode={() => setPrintMode((p) => !p)}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={() => setReducedMotion((r) => !r)}
          showSafeGrid={showSafeGrid}
          onToggleSafeGrid={() => setShowSafeGrid((g) => !g)}
        />

        {/* Right 3-Tab Inspector */}
        <aside className="w-full xl:w-[368px] shrink-0 bg-white border-t xl:border-t-0 xl:border-l border-zinc-200 flex flex-col overflow-hidden">
          <div
            role="tablist"
            aria-label="Bảng thanh tra Primitives"
            className="grid grid-cols-3 border-b border-zinc-200 bg-zinc-50/70 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={inspectorTab === 'library'}
              onClick={() => setInspectorTab('library')}
              className={`h-10 px-2 text-[12px] font-semibold transition-colors border-b-2 whitespace-nowrap ${
                inspectorTab === 'library'
                  ? 'border-zinc-900 text-zinc-950 bg-white'
                  : 'border-transparent text-zinc-500 hover:text-zinc-800'
              }`}
            >
              Thư viện ({filteredEntries.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={inspectorTab === 'controls'}
              onClick={() => setInspectorTab('controls')}
              className={`h-10 px-2 text-[12px] font-semibold transition-colors border-b-2 inline-flex items-center justify-center gap-1 whitespace-nowrap ${
                inspectorTab === 'controls'
                  ? 'border-zinc-900 text-zinc-950 bg-white'
                  : 'border-transparent text-zinc-500 hover:text-zinc-800'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Dữ liệu &amp; Motion
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={inspectorTab === 'export'}
              onClick={() => setInspectorTab('export')}
              className={`h-10 px-2 text-[12px] font-semibold transition-colors border-b-2 inline-flex items-center justify-center gap-1 whitespace-nowrap ${
                inspectorTab === 'export'
                  ? 'border-zinc-900 text-zinc-950 bg-white'
                  : 'border-transparent text-zinc-500 hover:text-zinc-800'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              Mã nhúng
            </button>
          </div>

          {inspectorTab === 'library' && (
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              <div className="p-3 border-b border-zinc-200 shrink-0">
                <PrimitiveFilterBar
                  query={query}
                  onQueryChange={setQuery}
                  origin={origin}
                  onOriginChange={setOrigin}
                  surfaceFilter={surfaceFilter}
                  onSurfaceFilterChange={setSurfaceFilter}
                />
              </div>
              <div className="flex-1 min-h-0 overflow-y-auto p-3">
                {filteredEntries.length > 0 ? (
                  <PrimitiveCardGrid
                    entries={filteredEntries}
                    activeId={activeEntry.id}
                    onSelect={handleSelectPrimitive}
                  />
                ) : (
                  <div className="py-10 px-4 text-center rounded-lg border border-dashed border-zinc-200 bg-zinc-50">
                    <p className="text-[12.5px] font-medium text-zinc-700">
                      Không tìm thấy primitive phù hợp.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-2.5 px-3 py-1.5 rounded-md bg-zinc-900 text-white text-[11.5px] font-medium hover:bg-zinc-800 transition-colors"
                    >
                      Đặt lại bộ lọc
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {inspectorTab === 'controls' && (
            <div className="flex-1 min-h-0 overflow-y-auto p-4">
              <PrimitiveControlsPanel
                entry={activeEntry}
                datasetPreset={datasetPreset}
                onDatasetPresetChange={(nextPreset) => {
                  setDatasetPreset(nextPreset);
                  setReplayTick((t) => t + 1);
                }}
                propOverrides={propOverrides}
                onPropChange={handlePropChange}
                onResetProps={handleResetProps}
                stepSync={stepSync}
                onStepSyncChange={setStepSync}
                pairedAnimation={pairedAnimation}
                onPairedAnimationChange={(nextAnim) => {
                  setPairedAnimation(nextAnim);
                  setReplayTick((t) => t + 1);
                }}
                playbackRate={playbackRate}
                onPlaybackRateChange={(rate) => {
                  setPlaybackRate(rate);
                  setReplayTick((t) => t + 1);
                }}
                onReplayMotion={handleReplay}
              />
            </div>
          )}

          {inspectorTab === 'export' && (
            <div className="flex-1 min-h-0 overflow-y-auto p-4">
              <PrimitiveExportDrawer
                entry={activeEntry}
                effectiveProps={effectiveProps}
                pairedAnimation={pairedAnimation || undefined}
              />
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
