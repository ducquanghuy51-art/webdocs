'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { clampAnimationPlaybackRate } from '../motion/physics';
import { computeBuildOrderTimeline } from '../timeline/timeline';
import type {
  BuildOrderItemInput,
  ComputedBuildTimeline,
  ScheduledBuildItem,
} from './types';

export interface AnimationSequenceContextValue {
  isWithinSequence: boolean;
  timeline: ComputedBuildTimeline;
  playbackRate: number;
  replayKey?: number | string;
  activeStepOverride?: number;
  registerItem: (input: BuildOrderItemInput) => () => void;
  getScheduledItem: (id: string) => ScheduledBuildItem | undefined;
}

const EMPTY_TIMELINE = computeBuildOrderTimeline([]);

const AnimationSequenceContext = createContext<AnimationSequenceContextValue>({
  isWithinSequence: false,
  timeline: EMPTY_TIMELINE,
  playbackRate: 1,
  registerItem: () => () => undefined,
  getScheduledItem: () => undefined,
});

export function useAnimationSequence(): AnimationSequenceContextValue {
  return useContext(AnimationSequenceContext);
}

export interface AnimationSequenceProps {
  /** Starting 1-based step index when scheduling `on-step` items. Defaults to `1`. */
  baseOrder?: number;
  /** Optional Slow-Mo / speed multiplier propagated to child `<SlideMotionBlock />` instances. */
  playbackRate?: number;
  /** Optional replay key propagated to child `<SlideMotionBlock />` instances for Gallery replay. */
  replayKey?: number | string;
  /** Optional explicit step override (e.g. for Timeline scrubbing inside Animation Gallery). */
  activeStepOverride?: number;
  /**
   * Optional declarative schedule. When omitted, child `<SlideMotionBlock />` elements
   * auto-register in mount order to form the Keynote Build Order timeline.
   */
  items?: BuildOrderItemInput[];
  /** Callback invoked whenever the computed Build Order timeline updates. */
  onTimelineChange?: (timeline: ComputedBuildTimeline) => void;
  className?: string;
  children?: ReactNode;
}

interface RegisteredEntry {
  orderIndex: number;
  input: BuildOrderItemInput;
}

function serializeInputs(inputs: BuildOrderItemInput[]): string {
  return inputs
    .map(
      (i) =>
        `${i.id}:${i.trigger}:${i.durationMs}:${i.delayMs ?? 0}:${i.order ?? ''}:${i.staggerCount ?? 1}:${i.staggerMs ?? 0}`,
    )
    .join('|');
}

/**
 * Keynote Build Order / PowerPoint Animation Pane container.
 * Coordinates `on-step`, `with-previous`, and `after-previous` child `<SlideMotionBlock />`
 * timings from a single pure `computeBuildOrderTimeline` source of truth.
 */
export function AnimationSequence({
  baseOrder = 1,
  playbackRate = 1,
  replayKey,
  activeStepOverride,
  items: declarativeItems,
  onTimelineChange,
  className,
  children,
}: AnimationSequenceProps) {
  const safePlaybackRate = clampAnimationPlaybackRate(playbackRate);
  const registryRef = useRef<Map<string, RegisteredEntry>>(new Map());
  const nextSeqIndexRef = useRef(0);
  const [registeredInputs, setRegisteredInputs] = useState<BuildOrderItemInput[]>([]);
  const onTimelineChangeRef = useRef(onTimelineChange);
  onTimelineChangeRef.current = onTimelineChange;

  const syncRegisteredInputs = useCallback(() => {
    const ordered = Array.from(registryRef.current.values())
      .sort((a, b) => a.orderIndex - b.orderIndex)
      .map((entry) => entry.input);

    setRegisteredInputs((prev) => {
      if (serializeInputs(prev) === serializeInputs(ordered)) {
        return prev;
      }
      return ordered;
    });
  }, []);

  const registerItem = useCallback(
    (input: BuildOrderItemInput) => {
      const existing = registryRef.current.get(input.id);
      const orderIndex = existing ? existing.orderIndex : nextSeqIndexRef.current++;
      registryRef.current.set(input.id, { orderIndex, input });
      syncRegisteredInputs();

      return () => {
        const current = registryRef.current.get(input.id);
        if (current && current.orderIndex === orderIndex) {
          registryRef.current.delete(input.id);
          syncRegisteredInputs();
        }
      };
    },
    [syncRegisteredInputs],
  );

  const effectiveInputs = declarativeItems ?? registeredInputs;

  const timeline = useMemo(
    () =>
      computeBuildOrderTimeline(effectiveInputs, {
        baseOrder,
        playbackRate: safePlaybackRate,
      }),
    [effectiveInputs, baseOrder, safePlaybackRate],
  );

  useEffect(() => {
    onTimelineChangeRef.current?.(timeline);
  }, [timeline]);

  const getScheduledItem = useCallback(
    (id: string) => timeline.byId[id],
    [timeline],
  );

  const contextValue = useMemo<AnimationSequenceContextValue>(
    () => ({
      isWithinSequence: true,
      timeline,
      playbackRate: safePlaybackRate,
      replayKey,
      activeStepOverride,
      registerItem,
      getScheduledItem,
    }),
    [
      timeline,
      safePlaybackRate,
      replayKey,
      activeStepOverride,
      registerItem,
      getScheduledItem,
    ],
  );

  return (
    <AnimationSequenceContext.Provider value={contextValue}>
      <div
        className={className}
        data-animation-sequence="true"
        data-sequence-steps={timeline.totalStepGroups}
        data-sequence-duration-ms={timeline.totalTimelineDurationMs}
      >
        {children}
      </div>
    </AnimationSequenceContext.Provider>
  );
}
