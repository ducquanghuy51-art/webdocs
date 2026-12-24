import {
  clampAnimationDelayMs,
  clampAnimationPlaybackRate,
  clampAnimationStaggerMs,
} from '../motion/physics';
import type {
  BuildOrderItemInput,
  BuildStepGroupSummary,
  ComputedBuildTimeline,
  ScheduledBuildItem,
} from '../animation/types';

function computeItemSpanMs(item: BuildOrderItemInput): number {
  const baseDuration =
    Number.isFinite(item.durationMs) && item.durationMs > 0
      ? Math.min(3000, Math.round(item.durationMs))
      : 0;
  const count =
    item.staggerCount !== undefined && Number.isFinite(item.staggerCount)
      ? Math.max(1, Math.floor(item.staggerCount))
      : 1;
  const staggerMs = clampAnimationStaggerMs(item.staggerMs);
  return baseDuration + (count > 1 ? (count - 1) * staggerMs : 0);
}

/**
 * Pure Keynote Build Order / PowerPoint Animation Pane sequencer.
 *
 * Scheduling rules:
 * - `on-mount` / `hover` / `loop`: placed in `stepGroup = 0` (active immediately without pressing Next),
 *   `startMs = delayMs`.
 * - `on-step`: opens a new step group (`item.order` if provided and >= 1, else `maxStepGroup + 1`),
 *   `startMs = delayMs`.
 * - `with-previous`: joins the previous item's `stepGroup` (defaults to `1` if first item),
 *   `startMs = prev.startMs + delayMs`.
 * - `after-previous`: joins the previous item's `stepGroup` (defaults to `1` if first item),
 *   `startMs = prev.endMs + delayMs`.
 *
 * Both `startMs` and `durationMs` scale proportionally by `playbackRate` so Slow-Mo (e.g. `0.25x`)
 * never causes `after-previous` overlaps or timing drift.
 */
export function computeBuildOrderTimeline(
  inputs: BuildOrderItemInput[],
  options?: { baseOrder?: number; playbackRate?: number },
): ComputedBuildTimeline {
  const baseOrder = Math.max(1, Math.floor(options?.baseOrder ?? 1));
  const playbackRate = clampAnimationPlaybackRate(options?.playbackRate);

  const items: ScheduledBuildItem[] = [];
  const byId: Record<string, ScheduledBuildItem> = {};
  let highestStepGroup = 0;

  for (let index = 0; index < inputs.length; index += 1) {
    const input = inputs[index];
    const delayMs = clampAnimationDelayMs(input.delayMs);
    const spanMs = computeItemSpanMs(input);
    const prev = index > 0 ? items[index - 1] : undefined;

    let stepGroup: number;
    let startMs: number;

    if (input.trigger === 'on-mount' || input.trigger === 'hover' || input.trigger === 'loop') {
      stepGroup = 0;
      startMs = delayMs;
    } else if (input.trigger === 'on-step') {
      if (input.order !== undefined && Number.isFinite(input.order) && input.order >= 1) {
        stepGroup = Math.floor(input.order);
      } else {
        stepGroup = highestStepGroup === 0 ? baseOrder : highestStepGroup + 1;
      }
      startMs = delayMs;
    } else if (input.trigger === 'with-previous') {
      stepGroup = prev ? prev.stepGroup : baseOrder;
      startMs = (prev ? prev.startMs : 0) + delayMs;
    } else {
      // 'after-previous'
      stepGroup = prev ? prev.stepGroup : baseOrder;
      startMs = (prev ? prev.endMs : 0) + delayMs;
    }

    if (stepGroup > highestStepGroup) {
      highestStepGroup = stepGroup;
    }

    const endMs = startMs + spanMs;
    const scheduled: ScheduledBuildItem = {
      id: input.id,
      index,
      trigger: input.trigger,
      stepGroup,
      startMs,
      endMs,
      durationMs: spanMs,
      delayMs,
      effectiveStartSec: Number((startMs / 1000 / playbackRate).toFixed(4)),
      effectiveDurationSec: Number((spanMs / 1000 / playbackRate).toFixed(4)),
    };

    items.push(scheduled);
    byId[scheduled.id] = scheduled;
  }

  const groupMap = new Map<number, { itemIds: string[]; totalDurationMs: number }>();
  for (const item of items) {
    const existing = groupMap.get(item.stepGroup);
    if (existing) {
      existing.itemIds.push(item.id);
      if (item.endMs > existing.totalDurationMs) {
        existing.totalDurationMs = item.endMs;
      }
    } else {
      groupMap.set(item.stepGroup, {
        itemIds: [item.id],
        totalDurationMs: item.endMs,
      });
    }
  }

  const stepGroups: BuildStepGroupSummary[] = Array.from(groupMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([stepGroup, summary]) => ({
      stepGroup,
      itemIds: summary.itemIds,
      totalDurationMs: summary.totalDurationMs,
    }));

  const totalTimelineDurationMs = stepGroups.reduce(
    (sum, group) => sum + group.totalDurationMs,
    0,
  );

  return {
    items,
    byId,
    stepGroups,
    totalStepGroups: highestStepGroup,
    totalTimelineDurationMs,
    playbackRate,
  };
}

/**
 * Pure helper evaluating whether a scheduled build item is currently active
 * given deck step state, print mode, and standalone context.
 */
export function isBuildItemActive(
  item: Pick<ScheduledBuildItem, 'trigger' | 'stepGroup'>,
  options: {
    currentStep: number;
    isWithinDeck: boolean;
    printMode: boolean;
    hovered?: boolean;
  },
): boolean {
  if (options.printMode) return true;
  if (item.trigger === 'hover') return Boolean(options.hovered);
  if (item.trigger === 'on-mount' || item.trigger === 'loop') return true;
  if (!options.isWithinDeck) return true;
  if (item.stepGroup <= 0) return true;
  return options.currentStep >= item.stepGroup;
}
