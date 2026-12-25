import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import {
  SlideStage,
  clampAnimationDurationMs,
  computeBuildOrderTimeline,
  getAnimationGroups,
  getAnimationPreset,
  type AnimationName,
  type AnimationRuntimeConfig,
  type AnimationTrigger,
} from '../../../lib';
import { AnimationSubjectCanvas } from './AnimationSubjectCanvas';
import {
  ANIMATION_BACKDROP_OPTIONS,
  ANIMATION_SUBJECT_OPTIONS,
  formatTriggerLabel,
  type AnimationBackdropId,
  type AnimationSubjectId,
  type BuildOrderDemoTrack,
} from './galleryUtils';

export interface AnimationStageLabProps {
  animationA: AnimationName;
  animationB: AnimationName;
  onChangeAnimationA: (id: AnimationName) => void;
  onChangeAnimationB: (id: AnimationName) => void;
  compareMode: boolean;
  timelineMode: boolean;
  timelineTracks: BuildOrderDemoTrack[];
  timelineStep: number;
  onTimelineStepChange: (step: number) => void;
  onCycleTrackTrigger: (trackId: string) => void;
  subject: AnimationSubjectId;
  onSubjectChange: (subject: AnimationSubjectId) => void;
  backdrop: AnimationBackdropId;
  onBackdropChange: (backdrop: AnimationBackdropId) => void;
  runtimeConfig: AnimationRuntimeConfig;
  trigger: AnimationTrigger;
  playbackRate: number;
  onPlaybackRateChange: (rate: number) => void;
  autoLoop: boolean;
  onToggleAutoLoop: () => void;
  isActive: boolean;
  stepCycle: number;
  replayTick: number;
  onReplay: () => void;
  onStepNext: () => void;
}

export function AnimationStageLab({
  animationA,
  animationB,
  onChangeAnimationA,
  onChangeAnimationB,
  compareMode,
  timelineMode,
  timelineTracks,
  timelineStep,
  onTimelineStepChange,
  onCycleTrackTrigger,
  subject,
  onSubjectChange,
  backdrop,
  onBackdropChange,
  runtimeConfig,
  trigger,
  playbackRate,
  onPlaybackRateChange,
  autoLoop,
  onToggleAutoLoop,
  isActive,
  stepCycle,
  replayTick,
  onReplay,
  onStepNext,
}: AnimationStageLabProps) {
  const animationGroups = useMemo(() => getAnimationGroups(), []);
  const presetA = getAnimationPreset(animationA);
  const presetB = getAnimationPreset(animationB);

  const effectiveConfig = useMemo<AnimationRuntimeConfig>(
    () => ({
      ...runtimeConfig,
      playbackRate,
    }),
    [runtimeConfig, playbackRate],
  );

  // Pure Keynote Build Order / PowerPoint Animation Pane schedule
  const computedTimeline = useMemo(
    () =>
      computeBuildOrderTimeline(
        timelineTracks.map((t) => ({
          id: t.id,
          trigger: t.trigger,
          durationMs: t.durationMs,
          delayMs: t.delayMs,
          order: t.order,
          staggerCount: t.staggerCount,
          staggerMs: t.staggerMs,
        })),
        { baseOrder: 1, playbackRate },
      ),
    [timelineTracks, playbackRate],
  );

  const singleDurationMs =
    presetA.id === 'appear'
      ? 0
      : clampAnimationDurationMs(runtimeConfig.durationMs, presetA.defaultDurationMs);
  const singleDelayMs = Math.max(0, runtimeConfig.delayMs ?? 0);
  const singleTotalMs = Math.max(100, singleDelayMs + singleDurationMs);

  // Live Playhead Progress (0 -> 1) synchronized with Slow-Mo playbackRate
  const [playheadProgress, setPlayheadProgress] = useState<number>(1);

  const timelineSpanMs = useMemo(() => {
    if (!timelineMode) return singleTotalMs;
    const activeGroup = computedTimeline.stepGroups.find((g) => g.stepGroup === timelineStep);
    return Math.max(
      200,
      activeGroup?.totalDurationMs ?? computedTimeline.totalTimelineDurationMs,
    );
  }, [timelineMode, singleTotalMs, computedTimeline, timelineStep]);

  useEffect(() => {
    if (!isActive && !timelineMode) {
      setPlayheadProgress(0);
      return;
    }
    if (timelineMode && timelineStep === 0) {
      setPlayheadProgress(0);
      return;
    }

    const effectiveWallMs = Math.max(120, timelineSpanMs / Math.max(0.25, playbackRate));
    let rafId = 0;
    const startedAt = performance.now();
    setPlayheadProgress(0);

    const step = (now: number) => {
      const ratio = Math.min(1, (now - startedAt) / effectiveWallMs);
      setPlayheadProgress(ratio);
      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [replayTick, animationA, timelineMode, timelineStep, timelineSpanMs, playbackRate, isActive]);

  const maxStepDurationMs = useMemo(() => {
    let maxEnd = 800;
    for (const item of computedTimeline.items) {
      if (item.endMs > maxEnd) maxEnd = item.endMs;
    }
    return maxEnd;
  }, [computedTimeline]);

  return (
    <div className="flex-1 min-w-0 min-h-[380px] p-4 lg:p-5 catalog-stage-grid bg-[#F2F2F5] flex flex-col items-center justify-between gap-3.5 overflow-hidden">
      {/* Top Floating Subject Sandbox Switcher (hidden only during dedicated Build Order mode) */}
      {!timelineMode && (
        <div className="w-full max-w-[1040px] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div
            role="tablist"
            aria-label="Chọn đối tượng mẫu thử nghiệm"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-white border border-zinc-200/90 shadow-2xs"
          >
            {ANIMATION_SUBJECT_OPTIONS.map((opt) => {
              const active = subject === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-subject-sandbox={opt.id}
                  onClick={() => onSubjectChange(opt.id)}
                  className={`h-7 px-2.5 rounded-md text-[11.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-zinc-900 text-white'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                  }`}
                >
                  {opt.shortLabel}
                </button>
              );
            })}
          </div>

          {/* 3-Style Backdrop Switcher */}
          <div
            role="group"
            aria-label="Chọn phong cách nền sân khấu"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-white border border-zinc-200/90 shadow-2xs"
          >
            {ANIMATION_BACKDROP_OPTIONS.map((theme) => {
              const active = backdrop === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  aria-pressed={active}
                  data-backdrop-option={theme.id}
                  onClick={() => onBackdropChange(theme.id)}
                  className={`h-7 px-2.5 rounded-md inline-flex items-center gap-1.5 text-[11.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-zinc-900 text-white'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-[3px] border shrink-0 ${
                      active ? 'border-white/40' : 'border-zinc-300'
                    }`}
                    style={{ backgroundColor: theme.swatchHex }}
                    aria-hidden="true"
                  />
                  {theme.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Center 1280×720 Stage Area: Single / Build Order OR Side-by-Side A/B Compare */}
      {compareMode && !timelineMode ? (
        <div
          data-anim-compare-stage="active"
          className="w-full max-w-[1040px] flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-4 items-center"
        >
          {/* Stage A */}
          <div className="w-full flex flex-col justify-center gap-2 min-h-0 max-h-full">
            <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-white border border-zinc-200/90 shadow-2xs shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-5 h-5 rounded bg-zinc-900 text-white font-mono text-[11px] font-bold inline-flex items-center justify-center shrink-0">
                  A
                </span>
                <label htmlFor="anim-compare-select-a" className="sr-only">
                  Chọn hoạt ảnh Stage A
                </label>
                <select
                  id="anim-compare-select-a"
                  data-anim-compare-select="A"
                  value={animationA}
                  onChange={(e) => onChangeAnimationA(e.target.value as AnimationName)}
                  className="text-[12px] font-semibold text-zinc-900 bg-transparent focus:outline-none truncate max-w-[200px]"
                >
                  {animationGroups.map((group) => (
                    <optgroup key={group.phase.id} label={group.phase.label}>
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

            <div className="w-full aspect-video max-h-[360px] flex items-center justify-center">
              <SlideStage
                className="w-full h-full"
                stageClassName="rounded-[9px] shadow-[0_20px_50px_-18px_rgba(9,9,11,0.3)] ring-2 ring-zinc-900/20"
              >
                <AnimationSubjectCanvas
                  animation={animationA}
                  subject={subject}
                  backdrop={backdrop}
                  config={effectiveConfig}
                  trigger={trigger}
                  isActive={isActive}
                  stepCycle={stepCycle}
                  replayKey={replayTick}
                />
              </SlideStage>
            </div>
          </div>

          {/* Stage B */}
          <div className="w-full flex flex-col justify-center gap-2 min-h-0 max-h-full">
            <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-white border border-sky-200 shadow-2xs shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-5 h-5 rounded bg-sky-600 text-white font-mono text-[11px] font-bold inline-flex items-center justify-center shrink-0">
                  B
                </span>
                <label htmlFor="anim-compare-select-b" className="sr-only">
                  Chọn hoạt ảnh Stage B
                </label>
                <select
                  id="anim-compare-select-b"
                  data-anim-compare-select="B"
                  value={animationB}
                  onChange={(e) => onChangeAnimationB(e.target.value as AnimationName)}
                  className="text-[12px] font-semibold text-zinc-900 bg-transparent focus:outline-none truncate max-w-[200px]"
                >
                  {animationGroups.map((group) => (
                    <optgroup key={group.phase.id} label={group.phase.label}>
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

            <div className="w-full aspect-video max-h-[360px] flex items-center justify-center">
              <SlideStage
                className="w-full h-full"
                stageClassName="rounded-[9px] shadow-[0_20px_50px_-18px_rgba(9,9,11,0.3)] ring-2 ring-sky-600/30"
              >
                <AnimationSubjectCanvas
                  animation={animationB}
                  subject={subject}
                  backdrop={backdrop}
                  config={effectiveConfig}
                  trigger={trigger}
                  isActive={isActive}
                  stepCycle={stepCycle}
                  replayKey={replayTick}
                />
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
            <AnimationSubjectCanvas
              animation={animationA}
              subject={subject}
              backdrop={backdrop}
              config={effectiveConfig}
              trigger={trigger}
              isActive={isActive}
              stepCycle={stepCycle}
              replayKey={replayTick}
              timelineMode={timelineMode}
              timelineTracks={timelineTracks}
              timelineStep={timelineStep}
            />
          </SlideStage>
        </div>
      )}

      {/* Bottom Choreography Dock: Playback + Slow-Mo + Interactive Build Order Timeline */}
      <div className="w-full max-w-[1040px] rounded-xl bg-white border border-zinc-200/90 shadow-xs px-3.5 py-2.5 space-y-2.5 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-2.5 text-[12px]">
          {/* Playback Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              data-anim-replay
              onClick={onReplay}
              className="h-7 inline-flex items-center gap-1.5 px-3 rounded-lg bg-zinc-900 text-white text-[11.5px] font-medium hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Chạy lại
            </button>

            <button
              type="button"
              data-anim-step-next
              onClick={onStepNext}
              className="h-7 inline-flex items-center gap-1.5 px-2.5 rounded-lg border border-zinc-200 bg-white text-[11.5px] font-medium text-zinc-700 hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0"
            >
              <SkipForward className="w-3.5 h-3.5" />
              {timelineMode ? `Bước tiếp (${timelineStep}/2)` : 'Bước tiếp'}
            </button>

            <button
              type="button"
              data-anim-auto-loop
              aria-pressed={autoLoop}
              onClick={onToggleAutoLoop}
              className={`h-7 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-[11.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                autoLoop
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              {autoLoop ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              {autoLoop ? 'Đang lặp' : 'Auto-Loop'}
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
                  data-anim-playback={rate}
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

          {/* Step selector when in Timeline Mode */}
          {timelineMode && (
            <div className="inline-flex items-center gap-1" role="group" aria-label="Bước Build Order">
              {[0, 1, 2].map((stepNum) => (
                <button
                  key={stepNum}
                  type="button"
                  data-timeline-step={stepNum}
                  aria-pressed={timelineStep === stepNum}
                  onClick={() => onTimelineStepChange(stepNum)}
                  className={`h-6 px-2 rounded-md font-mono text-[11px] tabular-nums transition-colors ${
                    timelineStep === stepNum
                      ? 'bg-sky-600 text-white font-semibold'
                      : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                  }`}
                >
                  Step {stepNum}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Interactive Build Order Timeline OR Compact Mini Single-Preset Timeline */}
        {timelineMode ? (
          <div
            data-build-order-timeline="expanded"
            className="pt-2 border-t border-zinc-100 space-y-1.5"
          >
            <div className="flex items-center justify-between text-[10.5px] font-mono text-zinc-400 tabular-nums">
              <span>BUILD ORDER SEQUENCER (NHẤN NHÃN TRIGGER ĐỂ ĐỔI NHỊP)</span>
              <span>0ms ── {maxStepDurationMs}ms (1x)</span>
            </div>

            <div className="space-y-1">
              {timelineTracks.map((track) => {
                const scheduled = computedTimeline.byId[track.id];
                const leftPct = scheduled ? (scheduled.startMs / maxStepDurationMs) * 100 : 0;
                const widthPct = scheduled
                  ? Math.max(8, (scheduled.durationMs / maxStepDurationMs) * 100)
                  : 20;
                const isGroupActive = scheduled ? timelineStep >= scheduled.stepGroup : false;

                return (
                  <div
                    key={track.id}
                    className="grid grid-cols-12 items-center gap-2 text-[11px]"
                  >
                    <div className="col-span-4 flex items-center justify-between gap-1.5 min-w-0">
                      <span className="font-medium text-zinc-800 truncate">{track.label}</span>
                      <button
                        type="button"
                        data-cycle-trigger={track.id}
                        onClick={() => onCycleTrackTrigger(track.id)}
                        title="Đổi kiểu kích hoạt Build Order"
                        className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 hover:bg-zinc-200 text-zinc-700 shrink-0 whitespace-nowrap"
                      >
                        {formatTriggerLabel(track.trigger)}
                      </button>
                    </div>

                    <div className="col-span-8 relative h-5 rounded bg-zinc-100/90 overflow-hidden">
                      {/* Animated Playhead Needle */}
                      {isGroupActive && (
                        <div
                          aria-hidden="true"
                          className="absolute top-0 bottom-0 w-[1.5px] bg-sky-600/80 z-20"
                          style={{ left: `${(playheadProgress * 100).toFixed(1)}%` }}
                        />
                      )}
                      <div
                        className={`absolute top-0.5 bottom-0.5 rounded px-1.5 flex items-center justify-between font-mono text-[9.5px] tabular-nums transition-colors ${
                          isGroupActive
                            ? scheduled?.stepGroup === 1
                              ? 'bg-zinc-900 text-white'
                              : 'bg-sky-600 text-white'
                            : 'bg-zinc-300 text-zinc-700'
                        }`}
                        style={{
                          left: `${Math.min(92, leftPct).toFixed(1)}%`,
                          width: `${Math.min(100 - leftPct, widthPct).toFixed(1)}%`,
                        }}
                      >
                        <span className="truncate">
                          S{scheduled?.stepGroup ?? 1} · {track.animation}
                        </span>
                        <span className="shrink-0 ml-1">
                          {scheduled?.startMs ?? 0}–{scheduled?.endMs ?? track.durationMs}ms
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            data-build-order-timeline="mini"
            className="pt-2 border-t border-zinc-100 flex items-center gap-3 text-[10.5px] font-mono text-zinc-500 tabular-nums"
          >
            <span className="shrink-0">0ms</span>
            <div className="relative flex-1 h-2.5 rounded-full bg-zinc-100 overflow-hidden">
              {/* Delay segment */}
              {singleDelayMs > 0 && (
                <div
                  className="absolute top-0 bottom-0 left-0 bg-zinc-300/80"
                  style={{ width: `${(singleDelayMs / singleTotalMs) * 100}%` }}
                />
              )}
              {/* Active animation duration segment */}
              <div
                className="absolute top-0 bottom-0 rounded-full bg-zinc-900/20"
                style={{
                  left: `${(singleDelayMs / singleTotalMs) * 100}%`,
                  width: `${Math.max(4, (singleDurationMs / singleTotalMs) * 100)}%`,
                }}
              />
              {/* Live progress sweep */}
              <div
                className="absolute top-0 bottom-0 left-0 bg-zinc-900 rounded-full"
                style={{ width: `${(playheadProgress * 100).toFixed(1)}%` }}
              />
            </div>
            <span className="shrink-0 whitespace-nowrap">
              {singleDelayMs > 0 ? `+${singleDelayMs}ms / ` : ''}
              {singleTotalMs}ms
              {playbackRate !== 1
                ? ` · ${playbackRate}x (${Math.round(singleTotalMs / Math.max(0.25, playbackRate))}ms)`
                : ''}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
