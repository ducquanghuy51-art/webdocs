import { useEffect, useMemo, useState } from 'react';
import { StudioLabWorkbench } from '@webdocs/studio-shell';
import { Code2, Columns2, Layers, SlidersHorizontal } from 'lucide-react';
import {
  TRANSITION_LIST,
  getTransitionGroups,
  getTransitionPreset,
  type TransitionCategory,
  type TransitionName,
  type TransitionRuntimeConfig,
} from '../../../lib';
import { TransitionCardGrid } from './TransitionCardGrid';
import { TransitionControlsPanel } from './TransitionControlsPanel';
import { TransitionExportDrawer } from './TransitionExportDrawer';
import { TransitionFilterBar } from './TransitionFilterBar';
import { TransitionStageLab } from './TransitionStageLab';
import {
  filterTransitionPresets,
  type SlidePairPresetId,
  type TransitionOriginFilter,
  type TransitionStyleFilter,
} from './galleryUtils';

type InspectorTab = 'library' | 'tuning' | 'export';

/**
 * Full Motion Director Workbench for SlideKit's 32-preset Transition Engine v2:
 * - Category, Origin (Keynote / PowerPoint / Signature), Style & Search filtering
 * - Side-by-side A/B Compare Mode synchronized on one trigger
 * - Slow-Mo (0.25x–1.5x), Auto-Loop & 5 Slide Pair modes (incl. Magic Move & Custom 42-slide pair)
 * - Live Tuning Panel (Duration, Direction, Easing + SVG Curve Graph, Intensity, Accent Tint)
 * - 1-click MDX Frontmatter / JSX / JSON code export
 */
export function TransitionGalleryStudio() {
  const [transitionA, setTransitionA] = useState<TransitionName>('cube-rotate');
  const [transitionB, setTransitionB] = useState<TransitionName>('glass-prism-refract');
  const [compareMode, setCompareMode] = useState<boolean>(false);

  const [category, setCategory] = useState<'all' | TransitionCategory>('all');
  const [originFilter, setOriginFilter] = useState<TransitionOriginFilter>('all');
  const [styleFilter, setStyleFilter] = useState<TransitionStyleFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('library');

  const [runtimeConfig, setRuntimeConfig] = useState<TransitionRuntimeConfig>({});
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [autoLoop, setAutoLoop] = useState<boolean>(false);

  const [slidePairId, setSlidePairId] = useState<SlidePairPresetId>('contrast');
  const [customSlideAId, setCustomSlideAId] = useState<string>('concept-definition/academic-editorial');
  const [customSlideBId, setCustomSlideBId] = useState<string>('visual-spotlight/obsidian-kinetic');

  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [navDirection, setNavDirection] = useState<1 | -1>(1);
  const [replayTick, setReplayTick] = useState<number>(0);

  const transitionGroups = useMemo(() => getTransitionGroups(), []);
  const activePresetA = useMemo(() => getTransitionPreset(transitionA), [transitionA]);

  const filteredPresets = useMemo(
    () =>
      filterTransitionPresets(TRANSITION_LIST, {
        category,
        origin: originFilter,
        style: styleFilter,
        query: searchQuery,
      }),
    [category, originFilter, styleFilter, searchQuery],
  );

  const stepSlide = (dir: 1 | -1) => {
    setNavDirection(dir);
    const total = slidePairId === 'trio' ? 3 : 2;
    setSlideIndex((prev) => (prev + dir + total) % total);
  };

  // Auto-Loop interval scales cleanly when inspecting in Slow-Mo
  useEffect(() => {
    if (!autoLoop) return;
    const intervalMs = Math.max(1400, Math.round(1800 / Math.max(0.25, playbackRate)));
    const timer = window.setInterval(() => {
      setNavDirection(1);
      setSlideIndex((prev) => {
        const total = slidePairId === 'trio' ? 3 : 2;
        return (prev + 1) % total;
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [autoLoop, playbackRate, slidePairId]);

  const handleSelectTransitionA = (id: TransitionName) => {
    setTransitionA(id);
    setNavDirection(1);
    if (id === 'magic-move' && slidePairId !== 'magic-move') {
      setSlidePairId('magic-move');
      setSlideIndex((prev) => (prev + 1) % 2);
    } else {
      const total = slidePairId === 'trio' ? 3 : 2;
      setSlideIndex((prev) => (prev + 1) % total);
    }
    setReplayTick((prev) => prev + 1);
  };

  const handleSelectTransitionB = (id: TransitionName) => {
    setTransitionB(id);
    setNavDirection(1);
    const total = slidePairId === 'trio' ? 3 : 2;
    setSlideIndex((prev) => (prev + 1) % total);
    setReplayTick((prev) => prev + 1);
  };

  const handleSlidePairChange = (nextPair: SlidePairPresetId) => {
    setSlidePairId(nextPair);
    setSlideIndex(0);
    setReplayTick((prev) => prev + 1);
  };

  return (
    <div className="flex-1 min-w-0 h-full p-3 lg:p-4 overflow-auto">
      <StudioLabWorkbench
        title="Transitions Gallery"
        countLabel={`${TRANSITION_LIST.length} hiệu ứng`}
        filtersSlot={
          <>
            <button
              type="button"
              role="tab"
              aria-selected={category === 'all'}
              data-category-filter="all"
              onClick={() => setCategory('all')}
              className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium transition-colors ${
                category === 'all' ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-100'
              }`}
            >
              Tất cả ({TRANSITION_LIST.length})
            </button>
            {transitionGroups.map((group) => {
              const active = category === group.category.id;
              return (
                <button
                  key={group.category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-category-filter={group.category.id}
                  onClick={() => setCategory(group.category.id)}
                  className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium transition-colors ${
                    active ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-100'
                  }`}
                >
                  {group.category.shortLabel} ({group.presets.length})
                </button>
              );
            })}
          </>
        }
        toolbarActions={
          <button
            type="button"
            data-compare-toggle
            aria-pressed={compareMode}
            onClick={() => {
              setCompareMode((prev) => !prev);
              setReplayTick((prev) => prev + 1);
            }}
            className={`ws-lab-btn inline-flex items-center gap-1.5 ${
              compareMode ? '!border-sky-600 !bg-sky-600 !text-white' : ''
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            So sánh A/B
          </button>
        }
        stageSlot={
          <TransitionStageLab
            transitionA={transitionA}
            transitionB={transitionB}
            onChangeTransitionA={handleSelectTransitionA}
            onChangeTransitionB={handleSelectTransitionB}
            compareMode={compareMode}
            runtimeConfig={runtimeConfig}
            playbackRate={playbackRate}
            onPlaybackRateChange={setPlaybackRate}
            autoLoop={autoLoop}
            onToggleAutoLoop={() => setAutoLoop((prev) => !prev)}
            slidePairId={slidePairId}
            onSlidePairChange={handleSlidePairChange}
            customSlideAId={customSlideAId}
            customSlideBId={customSlideBId}
            onCustomSlideAChange={setCustomSlideAId}
            onCustomSlideBChange={setCustomSlideBId}
            slideIndex={slideIndex}
            navDirection={navDirection}
            replayTick={replayTick}
            onStep={stepSlide}
          />
        }
        inspectorTabs={[
          { id: 'library', label: `Thư viện (${filteredPresets.length})`, icon: <Layers className="w-3.5 h-3.5" /> },
          { id: 'tuning', label: 'Tinh chỉnh', icon: <SlidersHorizontal className="w-3.5 h-3.5" /> },
          { id: 'export', label: 'Mã nhúng', icon: <Code2 className="w-3.5 h-3.5" /> },
        ]}
        activeInspectorTab={inspectorTab}
        onSelectInspectorTab={(id) => setInspectorTab(id as InspectorTab)}
        inspectorSlot={
          <div className="space-y-3">
            {inspectorTab === 'library' && (
              <>
                <TransitionFilterBar
                  query={searchQuery}
                  onQueryChange={setSearchQuery}
                  origin={originFilter}
                  onOriginChange={setOriginFilter}
                  styleFilter={styleFilter}
                  onStyleFilterChange={setStyleFilter}
                />
                <TransitionCardGrid
                  presets={filteredPresets}
                  activeTransitionA={transitionA}
                  activeTransitionB={transitionB}
                  compareMode={compareMode}
                  onSelectA={handleSelectTransitionA}
                  onSelectB={handleSelectTransitionB}
                />
              </>
            )}

            {inspectorTab === 'tuning' && (
              <TransitionControlsPanel
                preset={activePresetA}
                config={runtimeConfig}
                onChange={setRuntimeConfig}
                onReset={() => setRuntimeConfig({})}
                onTriggerPreview={() => stepSlide(1)}
              />
            )}

            {inspectorTab === 'export' && (
              <TransitionExportDrawer preset={activePresetA} config={runtimeConfig} />
            )}
          </div>
        }
      />
    </div>
  );
}
