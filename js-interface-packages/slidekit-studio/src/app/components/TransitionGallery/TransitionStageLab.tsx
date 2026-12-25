import { useMemo, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import {
  SLIDE_REGISTRY,
  SlideStage,
  SlideTransitionStageRenderer,
  getSlideById,
  getTransitionGroups,
  getTransitionPreset,
  type TransitionName,
  type TransitionRuntimeConfig,
} from '../../../lib';
import { MagicMoveDemoSlideA, MagicMoveDemoSlideB } from './MagicMoveDemoPair';
import { SLIDE_PAIR_PRESETS, type SlidePairPresetId } from './galleryUtils';

export interface TransitionStageLabProps {
  transitionA: TransitionName;
  transitionB: TransitionName;
  onChangeTransitionA: (id: TransitionName) => void;
  onChangeTransitionB: (id: TransitionName) => void;
  compareMode: boolean;
  runtimeConfig: TransitionRuntimeConfig;
  playbackRate: number;
  onPlaybackRateChange: (rate: number) => void;
  autoLoop: boolean;
  onToggleAutoLoop: () => void;
  slidePairId: SlidePairPresetId;
  onSlidePairChange: (pairId: SlidePairPresetId) => void;
  customSlideAId: string;
  customSlideBId: string;
  onCustomSlideAChange: (slideId: string) => void;
  onCustomSlideBChange: (slideId: string) => void;
  slideIndex: number;
  navDirection: 1 | -1;
  replayTick: number;
  onStep: (dir: 1 | -1) => void;
}

function renderRegistrySlideById(slideId: string): ReactNode {
  const entry = getSlideById(slideId) ?? SLIDE_REGISTRY[0];
  const Comp = entry.component;
  return <Comp {...entry.defaultProps} />;
}

export function TransitionStageLab({
  transitionA,
  transitionB,
  onChangeTransitionA,
  onChangeTransitionB,
  compareMode,
  runtimeConfig,
  playbackRate,
  onPlaybackRateChange,
  autoLoop,
  onToggleAutoLoop,
  slidePairId,
  onSlidePairChange,
  customSlideAId,
  customSlideBId,
  onCustomSlideAChange,
  onCustomSlideBChange,
  slideIndex,
  navDirection,
  replayTick,
  onStep,
}: TransitionStageLabProps) {
  const transitionGroups = useMemo(() => getTransitionGroups(), []);
  const presetA = getTransitionPreset(transitionA);
  const presetB = getTransitionPreset(transitionB);

  const effectiveConfig = useMemo<TransitionRuntimeConfig>(
    () => ({
      ...runtimeConfig,
      playbackRate,
    }),
    [runtimeConfig, playbackRate],
  );

  const activeSlideNode = useMemo<ReactNode>(() => {
    switch (slidePairId) {
      case 'magic-move':
        return slideIndex % 2 === 0 ? <MagicMoveDemoSlideA /> : <MagicMoveDemoSlideB />;
      case 'contrast':
        return slideIndex % 2 === 0
          ? renderRegistrySlideById('lesson-intro/academic-editorial')
          : renderRegistrySlideById('lesson-intro/obsidian-kinetic');
      case 'blueprint':
        return slideIndex % 2 === 0
          ? renderRegistrySlideById('visual-spotlight/blueprint-studio')
          : renderRegistrySlideById('code-walkthrough/blueprint-studio');
      case 'custom':
        return slideIndex % 2 === 0
          ? renderRegistrySlideById(customSlideAId)
          : renderRegistrySlideById(customSlideBId);
      case 'trio':
      default: {
        const idx = ((slideIndex % 3) + 3) % 3;
        if (idx === 0) return renderRegistrySlideById('lesson-intro/academic-editorial');
        if (idx === 1) return renderRegistrySlideById('lesson-intro/obsidian-kinetic');
        return renderRegistrySlideById('lesson-intro/blueprint-studio');
      }
    }
  }, [slidePairId, slideIndex, customSlideAId, customSlideBId]);

  const sharedSlideKey = `studio-${slidePairId}-${customSlideAId}-${customSlideBId}-${slideIndex}-${replayTick}`;

  return (
    <div className="flex-1 min-w-0 min-h-[360px] p-4 lg:p-6 catalog-stage-grid bg-[#F2F2F5] flex flex-col items-center justify-between gap-4 overflow-hidden">
      {/* Stage Canvas Area: Single 16:9 Stage OR Side-by-Side A/B Compare */}
      {compareMode ? (
        <div
          data-compare-stage="active"
          className="w-full flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-4 items-center"
        >
          {/* Stage A */}
          <div className="h-full min-h-[240px] flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-white border border-zinc-200/90 shadow-2xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-5 h-5 rounded bg-zinc-900 text-white font-mono text-[11px] font-bold inline-flex items-center justify-center shrink-0">
                  A
                </span>
                <label htmlFor="compare-select-a" className="sr-only">
                  Chọn hiệu ứng Stage A
                </label>
                <select
                  id="compare-select-a"
                  data-compare-select="A"
                  value={transitionA}
                  onChange={(e) => onChangeTransitionA(e.target.value as TransitionName)}
                  className="text-[12px] font-semibold text-zinc-900 bg-transparent focus:outline-none truncate max-w-[180px]"
                >
                  {transitionGroups.map((group) => (
                    <optgroup key={group.category.id} label={group.category.label}>
                      {group.presets.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <span className="font-mono text-[10.5px] text-zinc-500 shrink-0 tabular-nums">
                {presetA.durationLabel}
              </span>
            </div>

            <div className="flex-1 min-h-0 flex items-center justify-center">
              <SlideStage
                className="w-full h-full"
                stageClassName="rounded-[9px] shadow-[0_20px_50px_-18px_rgba(9,9,11,0.3)] ring-2 ring-zinc-900/20"
              >
                <SlideTransitionStageRenderer
                  slideKey={`A-${sharedSlideKey}`}
                  navDirection={navDirection}
                  transition={transitionA}
                  transitionConfig={effectiveConfig}
                >
                  {activeSlideNode}
                </SlideTransitionStageRenderer>
              </SlideStage>
            </div>
          </div>

          {/* Stage B */}
          <div className="h-full min-h-[240px] flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-white border border-sky-200 shadow-2xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-5 h-5 rounded bg-sky-600 text-white font-mono text-[11px] font-bold inline-flex items-center justify-center shrink-0">
                  B
                </span>
                <label htmlFor="compare-select-b" className="sr-only">
                  Chọn hiệu ứng Stage B
                </label>
                <select
                  id="compare-select-b"
                  data-compare-select="B"
                  value={transitionB}
                  onChange={(e) => onChangeTransitionB(e.target.value as TransitionName)}
                  className="text-[12px] font-semibold text-zinc-900 bg-transparent focus:outline-none truncate max-w-[180px]"
                >
                  {transitionGroups.map((group) => (
                    <optgroup key={group.category.id} label={group.category.label}>
                      {group.presets.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <span className="font-mono text-[10.5px] text-zinc-500 shrink-0 tabular-nums">
                {presetB.durationLabel}
              </span>
            </div>

            <div className="flex-1 min-h-0 flex items-center justify-center">
              <SlideStage
                className="w-full h-full"
                stageClassName="rounded-[9px] shadow-[0_20px_50px_-18px_rgba(9,9,11,0.3)] ring-2 ring-sky-600/30"
              >
                <SlideTransitionStageRenderer
                  slideKey={`B-${sharedSlideKey}`}
                  navDirection={navDirection}
                  transition={transitionB}
                  transitionConfig={effectiveConfig}
                >
                  {activeSlideNode}
                </SlideTransitionStageRenderer>
              </SlideStage>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full flex-1 min-h-0 flex items-center justify-center">
          <SlideStage
            className="w-full h-full"
            stageClassName="rounded-[10px] shadow-[0_24px_64px_-20px_rgba(9,9,11,0.32)] ring-1 ring-zinc-950/12"
          >
            <SlideTransitionStageRenderer
              slideKey={sharedSlideKey}
              navDirection={navDirection}
              transition={transitionA}
              transitionConfig={effectiveConfig}
            >
              {activeSlideNode}
            </SlideTransitionStageRenderer>
          </SlideStage>
        </div>
      )}

      {/* Motion Director Bottom Dock: Playback, Slow-Mo, Auto-Loop & Slide Pair Picker */}
      <div className="w-full max-w-[980px] rounded-xl bg-white border border-zinc-200/90 shadow-xs px-3.5 py-2.5 space-y-2.5 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-2.5 text-[12px]">
          {/* Step & Auto-Loop Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onStep(-1)}
              className="h-7 inline-flex items-center gap-1 px-2.5 rounded-lg border border-zinc-200 bg-white text-[11.5px] font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Lùi
            </button>
            <button
              type="button"
              data-auto-loop-toggle
              aria-pressed={autoLoop}
              onClick={onToggleAutoLoop}
              className={`h-7 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-[11.5px] font-medium transition-colors ${
                autoLoop
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              {autoLoop ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              {autoLoop ? 'Đang lặp' : 'Auto-Loop'}
            </button>
            <button
              type="button"
              data-stage-next-trigger
              onClick={() => onStep(1)}
              className="h-7 inline-flex items-center gap-1 px-3 rounded-lg bg-zinc-900 text-white text-[11.5px] font-medium hover:bg-zinc-800 transition-colors"
            >
              Chuyển tiếp
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Slow-Mo Playback Rate */}
          <div className="inline-flex items-center gap-1" role="group" aria-label="Tốc độ phát">
            <span className="text-[11px] font-medium text-zinc-400 mr-1">Tốc độ</span>
            {[0.25, 0.5, 1, 1.5].map((rate) => {
              const active = playbackRate === rate;
              return (
                <button
                  key={rate}
                  type="button"
                  onClick={() => onPlaybackRateChange(rate)}
                  aria-pressed={active}
                  data-playback-option={rate}
                  className={`h-6 px-2 rounded-md font-mono text-[11px] tabular-nums transition-colors ${
                    active
                      ? 'bg-zinc-900 text-white font-semibold'
                      : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                  }`}
                >
                  {rate}x
                </button>
              );
            })}
          </div>

          {/* Slide Pair Picker */}
          <div className="flex items-center gap-1.5">
            <label htmlFor="studio-slide-pair-select" className="text-[11px] font-medium text-zinc-400">
              Cặp Slide
            </label>
            <select
              id="studio-slide-pair-select"
              data-slide-pair-select
              value={slidePairId}
              onChange={(e) => onSlidePairChange(e.target.value as SlidePairPresetId)}
              className="h-7 px-2 rounded-lg border border-zinc-200 bg-zinc-50 text-[11.5px] font-medium text-zinc-800 focus:outline-none focus:border-zinc-900"
            >
              {SLIDE_PAIR_PRESETS.map((pair) => (
                <option key={pair.id} value={pair.id}>
                  {pair.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Custom Pair Selectors (visible only when `custom` pair mode is chosen) */}
        {slidePairId === 'custom' && (
          <div className="pt-2 border-t border-zinc-100 flex flex-wrap items-center gap-3 text-[11.5px]">
            <div className="flex items-center gap-1.5 flex-1 min-w-[220px]">
              <span className="font-mono font-semibold text-zinc-500">Slide A</span>
              <select
                aria-label="Chọn Slide A tùy chỉnh"
                value={customSlideAId}
                onChange={(e) => onCustomSlideAChange(e.target.value)}
                className="flex-1 h-7 px-2 rounded-md border border-zinc-200 bg-white text-[11.5px] text-zinc-800 focus:outline-none focus:border-zinc-900"
              >
                {SLIDE_REGISTRY.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.purposeLabel} — {entry.styleLabel}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-1.5 flex-1 min-w-[220px]">
              <span className="font-mono font-semibold text-zinc-500">Slide B</span>
              <select
                aria-label="Chọn Slide B tùy chỉnh"
                value={customSlideBId}
                onChange={(e) => onCustomSlideBChange(e.target.value)}
                className="flex-1 h-7 px-2 rounded-md border border-zinc-200 bg-white text-[11.5px] text-zinc-800 focus:outline-none focus:border-zinc-900"
              >
                {SLIDE_REGISTRY.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.purposeLabel} — {entry.styleLabel}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
