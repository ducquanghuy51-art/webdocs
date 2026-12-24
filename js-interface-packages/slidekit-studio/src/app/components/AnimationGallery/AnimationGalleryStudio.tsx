import { useEffect, useMemo, useState } from 'react';
import { StudioLabWorkbench } from '@webdocs/studio-shell';
import { Code2, Columns2, Layers, ListOrdered, SlidersHorizontal } from 'lucide-react';
import {
  ANIMATION_LIST,
  getAnimationGroups,
  getAnimationPreset,
  type AnimationName,
  type AnimationPhase,
  type AnimationRuntimeConfig,
  type AnimationTrigger,
} from '../../../lib';
import { AnimationCardGrid } from './AnimationCardGrid';
import { AnimationControlsPanel } from './AnimationControlsPanel';
import { AnimationExportDrawer } from './AnimationExportDrawer';
import { AnimationFilterBar } from './AnimationFilterBar';
import { AnimationStageLab } from './AnimationStageLab';
import {
  DEFAULT_BUILD_ORDER_TRACKS,
  filterAnimationPresets,
  resolveRecommendedSubject,
  type AnimationBackdropId,
  type AnimationOriginFilter,
  type AnimationStyleFilter,
  type AnimationSubjectId,
  type AnimationTargetFilter,
  type BuildOrderDemoTrack,
} from './galleryUtils';

type InspectorTab = 'library' | 'tuning' | 'export';

const TRIGGER_CYCLE: AnimationTrigger[] = ['on-step', 'after-previous', 'with-previous'];

/**
 * Motion Choreography Workbench for SlideKit's 42-preset Object Animation Engine v2:
 * - Phase, Origin (Keynote / PowerPoint / Signature), Target Subject, Style & Search filtering
 * - 5 interactive Subject Sandboxes (Typography, KaTeX Math, 3 Cards, SVG & Code, Full Slide)
 * - 3 authentic SlideKit Theme Backdrops (Academic Editorial, Obsidian Kinetic, Blueprint Studio)
 * - Interactive Build Order Timeline powered by `computeBuildOrderTimeline` + `<AnimationSequence />`
 * - Synchronized Side-by-Side A/B Compare Mode, Slow-Mo (0.25x–1.5x) & Auto-Loop
 * - Live Physics Tuning Panel & 4-format copy-ready Code Export Drawer
 */
export function AnimationGalleryStudio() {
  const [animationA, setAnimationA] = useState<AnimationName>('kinetic-word-blur');
  const [animationB, setAnimationB] = useState<AnimationName>('editorial-mask-rise');
  const [compareMode, setCompareMode] = useState<boolean>(false);
  const [timelineMode, setTimelineMode] = useState<boolean>(false);

  const [phase, setPhase] = useState<'all' | AnimationPhase>('all');
  const [originFilter, setOriginFilter] = useState<AnimationOriginFilter>('all');
  const [targetFilter, setTargetFilter] = useState<AnimationTargetFilter>('all');
  const [styleFilter, setStyleFilter] = useState<AnimationStyleFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('library');

  const [subject, setSubject] = useState<AnimationSubjectId>('typography');
  const [backdrop, setBackdrop] = useState<AnimationBackdropId>('obsidian-kinetic');

  const [runtimeConfig, setRuntimeConfig] = useState<AnimationRuntimeConfig>({});
  const [trigger, setTrigger] = useState<AnimationTrigger>('on-step');
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [autoLoop, setAutoLoop] = useState<boolean>(false);

  const [isActive, setIsActive] = useState<boolean>(true);
  const [stepCycle, setStepCycle] = useState<number>(0);
  const [replayTick, setReplayTick] = useState<number>(1);

  const [timelineTracks, setTimelineTracks] = useState<BuildOrderDemoTrack[]>(
    DEFAULT_BUILD_ORDER_TRACKS,
  );
  const [timelineStep, setTimelineStep] = useState<number>(2);

  const animationGroups = useMemo(() => getAnimationGroups(), []);
  const activePresetA = useMemo(() => getAnimationPreset(animationA), [animationA]);

  const filteredPresets = useMemo(
    () =>
      filterAnimationPresets(ANIMATION_LIST, {
        phase,
        origin: originFilter,
        target: targetFilter,
        style: styleFilter,
        query: searchQuery,
      }),
    [phase, originFilter, targetFilter, styleFilter, searchQuery],
  );

  const triggerReplay = () => {
    setIsActive(true);
    setReplayTick((prev) => prev + 1);
  };

  // Auto-Loop scaled cleanly for Slow-Mo inspection
  useEffect(() => {
    if (!autoLoop) return;
    const baseMs = Math.max(1100, activePresetA.defaultDurationMs + 950);
    const intervalMs = Math.max(1300, Math.round(baseMs / Math.max(0.25, playbackRate)));

    const timer = window.setInterval(() => {
      if (timelineMode) {
        setTimelineStep((prev) => (prev >= 2 ? 1 : prev + 1));
        setReplayTick((prev) => prev + 1);
      } else {
        setIsActive(true);
        setStepCycle((prev) => prev + 1);
        setReplayTick((prev) => prev + 1);
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [autoLoop, playbackRate, activePresetA.defaultDurationMs, timelineMode]);

  const handleSelectAnimationA = (id: AnimationName) => {
    setAnimationA(id);
    if (subject !== 'full-slide') {
      setSubject(resolveRecommendedSubject(id));
    }
    if (timelineMode) {
      setTimelineMode(false);
    }
    setIsActive(true);
    setReplayTick((prev) => prev + 1);
  };

  const handleSelectAnimationB = (id: AnimationName) => {
    setAnimationB(id);
    setIsActive(true);
    setReplayTick((prev) => prev + 1);
  };

  const handleStepNext = () => {
    if (timelineMode) {
      setTimelineStep((prev) => (prev >= 2 ? 0 : prev + 1));
      setReplayTick((prev) => prev + 1);
      return;
    }

    if (animationA === 'code-line-spotlight') {
      setIsActive(true);
      setStepCycle((prev) => prev + 1);
      return;
    }

    setStepCycle((prev) => prev + 1);
    setIsActive((prev) => {
      const next = !prev;
      if (next) {
        setReplayTick((tick) => tick + 1);
      }
      return next;
    });
  };

  const handleToggleTimeline = () => {
    setTimelineMode((prev) => {
      const next = !prev;
      if (next) {
        setCompareMode(false);
        setTimelineStep(2);
      }
      return next;
    });
    setReplayTick((prev) => prev + 1);
  };

  const handleToggleCompare = () => {
    setCompareMode((prev) => {
      const next = !prev;
      if (next) {
        setTimelineMode(false);
      }
      return next;
    });
    setIsActive(true);
    setReplayTick((prev) => prev + 1);
  };

  const handleCycleTrackTrigger = (trackId: string) => {
    setTimelineTracks((prev) =>
      prev.map((track, idx) => {
        if (track.id !== trackId || idx === 0) return track;
        const currentIdx = TRIGGER_CYCLE.indexOf(track.trigger);
        const nextTrigger = TRIGGER_CYCLE[(currentIdx + 1) % TRIGGER_CYCLE.length];
        return {
          ...track,
          trigger: nextTrigger,
          order: nextTrigger === 'on-step' ? Math.min(2, idx + 1) : undefined,
        };
      }),
    );
    setReplayTick((prev) => prev + 1);
  };

  const handleResetFilters = () => {
    setPhase('all');
    setOriginFilter('all');
    setTargetFilter('all');
    setStyleFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="flex-1 min-w-0 h-full p-3 lg:p-4 overflow-auto">
      <StudioLabWorkbench
        title="Animation Gallery"
        countLabel={`${ANIMATION_LIST.length} hiệu ứng`}
        filtersSlot={
          <>
            <button
              type="button"
              role="tab"
              aria-selected={phase === 'all'}
              data-anim-phase-filter="all"
              onClick={() => setPhase('all')}
              className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                phase === 'all' ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-100'
              }`}
            >
              Tất cả ({ANIMATION_LIST.length})
            </button>
            {animationGroups.map((group) => {
              const active = phase === group.phase.id;
              return (
                <button
                  key={group.phase.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-anim-phase-filter={group.phase.id}
                  onClick={() => setPhase(group.phase.id)}
                  className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-100'
                  }`}
                >
                  {group.phase.shortLabel} ({group.presets.length})
                </button>
              );
            })}
          </>
        }
        toolbarActions={
          <>
            <button
              type="button"
              data-anim-timeline-toggle
              aria-pressed={timelineMode}
              onClick={handleToggleTimeline}
              className={`ws-lab-btn inline-flex items-center gap-1.5 ${
                timelineMode ? '!border-zinc-900 !bg-zinc-900 !text-white' : ''
              }`}
            >
              <ListOrdered className="w-3.5 h-3.5" />
              Timeline
            </button>
            <button
              type="button"
              data-anim-compare-toggle
              aria-pressed={compareMode}
              onClick={handleToggleCompare}
              className={`ws-lab-btn inline-flex items-center gap-1.5 ${
                compareMode ? '!border-sky-600 !bg-sky-600 !text-white' : ''
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              So sánh A/B
            </button>
          </>
        }
        stageSlot={
          <AnimationStageLab
            animationA={animationA}
            animationB={animationB}
            onChangeAnimationA={handleSelectAnimationA}
            onChangeAnimationB={handleSelectAnimationB}
            compareMode={compareMode}
            timelineMode={timelineMode}
            timelineTracks={timelineTracks}
            timelineStep={timelineStep}
            onTimelineStepChange={(nextStep) => {
              setTimelineStep(nextStep);
              setReplayTick((prev) => prev + 1);
            }}
            onCycleTrackTrigger={handleCycleTrackTrigger}
            subject={subject}
            onSubjectChange={(nextSubject) => {
              setSubject(nextSubject);
              setIsActive(true);
              setReplayTick((prev) => prev + 1);
            }}
            backdrop={backdrop}
            onBackdropChange={setBackdrop}
            runtimeConfig={runtimeConfig}
            trigger={trigger}
            playbackRate={playbackRate}
            onPlaybackRateChange={(rate) => {
              setPlaybackRate(rate);
              setIsActive(true);
              setReplayTick((prev) => prev + 1);
            }}
            autoLoop={autoLoop}
            onToggleAutoLoop={() => setAutoLoop((prev) => !prev)}
            isActive={isActive}
            stepCycle={stepCycle}
            replayTick={replayTick}
            onReplay={triggerReplay}
            onStepNext={handleStepNext}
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
                <AnimationFilterBar
                  query={searchQuery}
                  onQueryChange={setSearchQuery}
                  origin={originFilter}
                  onOriginChange={setOriginFilter}
                  target={targetFilter}
                  onTargetChange={setTargetFilter}
                  styleFilter={styleFilter}
                  onStyleFilterChange={setStyleFilter}
                />
                <AnimationCardGrid
                  presets={filteredPresets}
                  activeAnimationA={animationA}
                  activeAnimationB={animationB}
                  compareMode={compareMode}
                  onSelectA={handleSelectAnimationA}
                  onSelectB={handleSelectAnimationB}
                  onResetFilters={handleResetFilters}
                />
              </>
            )}

            {inspectorTab === 'tuning' && (
              <AnimationControlsPanel
                preset={activePresetA}
                config={runtimeConfig}
                trigger={trigger}
                onChange={setRuntimeConfig}
                onTriggerChange={setTrigger}
                onReset={() => {
                  setRuntimeConfig({});
                  setTrigger('on-step');
                }}
                onReplayPreview={triggerReplay}
              />
            )}

            {inspectorTab === 'export' && (
              <AnimationExportDrawer
                preset={activePresetA}
                config={runtimeConfig}
                trigger={trigger}
              />
            )}
          </div>
        }
      />
    </div>
  );
}
