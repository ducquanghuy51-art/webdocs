/**
 * Guarded compatibility bridge isolating Remotion internal context/hook APIs.
 * Verified against remotion ^4.0.548.
 * Centralizes `Internals` access so library consumers and core primitives remain
 * insulated from Remotion minor/major internal refactors.
 */
import {useContext} from 'react';
import {Internals} from 'remotion';

export interface RemotionBridgeConfig {
  id: string;
  width: number;
  height: number;
  fps: number;
  durationInFrames: number;
}

export interface RemotionTimelineSnapshot {
  frame: number | null;
  config: RemotionBridgeConfig | null;
  isRemotionActive: boolean;
}

export function useRemotionVideoConfig(): RemotionBridgeConfig | null {
  const unsafeConfig = Internals.useUnsafeVideoConfig();
  if (!unsafeConfig) {
    return null;
  }
  return {
    id: unsafeConfig.id,
    width: unsafeConfig.width,
    height: unsafeConfig.height,
    fps: unsafeConfig.fps,
    durationInFrames: unsafeConfig.durationInFrames,
  };
}

export function useRemotionTimelineSnapshot(): RemotionTimelineSnapshot {
  const canUseRemotionHooks = useContext(Internals.CanUseRemotionHooks);
  const timelineState = useContext(Internals.TimelineContext);
  const sequenceContext = useContext(Internals.SequenceContext);
  const rootVideoConfig = Internals.useVideo();
  const unsafeConfig = Internals.useUnsafeVideoConfig();

  const activeConfig = rootVideoConfig ?? unsafeConfig;

  if (!canUseRemotionHooks || activeConfig === null || timelineState === null) {
    return {
      frame: null,
      config: activeConfig
        ? {
            id: activeConfig.id,
            width: activeConfig.width,
            height: activeConfig.height,
            fps: activeConfig.fps,
            durationInFrames: activeConfig.durationInFrames,
          }
        : null,
      isRemotionActive: false,
    };
  }

  let rawFrame = timelineState.frame[activeConfig.id];
  if (rawFrame === undefined) {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      rawFrame = Internals.Timeline.getFrameForComposition(activeConfig.id);
    } else {
      rawFrame = 0;
    }
  }

  const clamped = timelineState.isInsideFreeze
    ? rawFrame
    : Internals.Timeline.clampFrameToCompositionRange(
        rawFrame,
        activeConfig.durationInFrames
      );
  const contextOffset = sequenceContext
    ? sequenceContext.cumulatedFrom + sequenceContext.relativeFrom
    : 0;
  const resolvedFrame =
    (clamped - contextOffset) * (sequenceContext?.playbackRate ?? 1);

  return {
    frame: resolvedFrame,
    config: {
      id: activeConfig.id,
      width: activeConfig.width,
      height: activeConfig.height,
      fps: activeConfig.fps,
      durationInFrames: activeConfig.durationInFrames,
    },
    isRemotionActive: true,
  };
}
