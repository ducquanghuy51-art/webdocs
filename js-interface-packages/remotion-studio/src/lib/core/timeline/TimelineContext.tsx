import React, {createContext, useContext, useMemo} from 'react';
import {
  useRemotionTimelineSnapshot,
  useRemotionVideoConfig,
} from './remotionBridge';

export interface SubTimelineTransform {
  /** Frame offset subtracted from the parent frame before scaling (default: 0). */
  offsetFrames?: number;
  /** Playback speed multiplier applied to the shifted frame (e.g. 0.5 for half-speed, 2 for double-speed; default: 1). */
  playbackRate?: number;
  /** Optional positive loop length in frames; wraps local frames cyclically into `[0, loopFrames)`. */
  loopFrames?: number;
}

export interface StaticFrameContextValue {
  frame?: number;
  defaultFrame: number;
  fps: number;
  width: number;
  height: number;
  durationInFrames: number;
  /** Optional chained sub-timeline transform applied to the active base frame (Remotion or parent static). */
  transformFrame?: (rawFrame: number) => number;
}

export interface StaticFrameProviderProps extends SubTimelineTransform {
  children: React.ReactNode;
  /**
   * Explicit frame to pin animations to. When set, overrides the Remotion timeline
   * (or supplies the active frame outside Remotion).
   */
  frame?: number;
  /**
   * Fallback frame used when rendered outside Remotion without an explicit `frame`.
   * Defaults to 120 so entrance animations and curves appear in their settled state.
   */
  defaultFrame?: number;
  /** Canvas frame rate used outside Remotion (default: 30). */
  fps?: number;
  /** Canvas width used outside Remotion (default: 1920). */
  width?: number;
  /** Canvas height used outside Remotion (default: 1080). */
  height?: number;
  /** Composition duration used outside Remotion (default: 180). */
  durationInFrames?: number;
}

export interface SafeVideoConfig {
  width: number;
  height: number;
  fps: number;
  durationInFrames: number;
  /** True when rendered outside Remotion `<Player>`/`<Composition>` or pinned via `StaticFrameProvider`. */
  isStatic: boolean;
  /** True when an explicit `frame` was pinned via `StaticFrameProvider`. */
  hasExplicitFrame: boolean;
}

export interface SafeTimeInfo {
  frame: number;
  seconds: number;
  fps: number;
  durationFrames: number;
  durationSec: number;
  isStatic: boolean;
  hasExplicitFrame: boolean;
}

export interface ResolveTimingFramesOptions {
  frames?: number;
  seconds?: number;
  fps: number;
  fallbackFrames?: number;
  fallbackSeconds?: number;
}

export const DEFAULT_STATIC_FRAME = 120;

export const DEFAULT_STATIC_VIDEO_CONFIG: Omit<
  StaticFrameContextValue,
  'frame' | 'transformFrame'
> = {
  defaultFrame: DEFAULT_STATIC_FRAME,
  fps: 30,
  width: 1920,
  height: 1080,
  durationInFrames: 180,
};

/**
 * Pure closed-form sub-timeline frame mapper supporting `offsetFrames`, `playbackRate`,
 * and cyclic `loopFrames` without depending on Remotion `<Sequence>`.
 */
export function computeSubTimelineFrame(
  baseFrame: number,
  {offsetFrames = 0, playbackRate = 1, loopFrames}: SubTimelineTransform
): number {
  const safeBase = Number.isFinite(baseFrame) ? baseFrame : 0;
  const safeOffset = Number.isFinite(offsetFrames) ? offsetFrames : 0;
  const safeRate = Number.isFinite(playbackRate) ? playbackRate : 1;
  const scaled = (safeBase - safeOffset) * safeRate;

  if (
    typeof loopFrames === 'number' &&
    Number.isFinite(loopFrames) &&
    loopFrames > 0
  ) {
    const wrapped = ((scaled % loopFrames) + loopFrames) % loopFrames;
    return Object.is(wrapped, -0) ? 0 : wrapped;
  }

  return Math.max(0, scaled);
}

const StaticFrameContext = createContext<StaticFrameContextValue | null>(null);

export const StaticFrameProvider: React.FC<StaticFrameProviderProps> = ({
  children,
  frame,
  defaultFrame,
  fps,
  width,
  height,
  durationInFrames,
  offsetFrames,
  playbackRate,
  loopFrames,
}) => {
  const parent = useContext(StaticFrameContext);

  const hasLocalTransform =
    offsetFrames !== undefined ||
    playbackRate !== undefined ||
    loopFrames !== undefined;

  const value = useMemo<StaticFrameContextValue>(() => {
    const applyLocal = (raw: number) =>
      computeSubTimelineFrame(raw, {offsetFrames, playbackRate, loopFrames});

    // When an explicit `frame` is pinned on this provider (e.g. VideoMotionBlurTrail ghosts),
    // start a fresh pinned timeline without re-applying parent sub-timeline transforms.
    if (frame !== undefined) {
      const resolvedFrame = hasLocalTransform ? applyLocal(frame) : frame;
      return {
        frame: resolvedFrame,
        defaultFrame: defaultFrame ?? parent?.defaultFrame ?? DEFAULT_STATIC_FRAME,
        fps: fps ?? parent?.fps ?? DEFAULT_STATIC_VIDEO_CONFIG.fps,
        width: width ?? parent?.width ?? DEFAULT_STATIC_VIDEO_CONFIG.width,
        height: height ?? parent?.height ?? DEFAULT_STATIC_VIDEO_CONFIG.height,
        durationInFrames:
          durationInFrames ??
          parent?.durationInFrames ??
          DEFAULT_STATIC_VIDEO_CONFIG.durationInFrames,
        transformFrame: undefined,
      };
    }

    // Inherit parent pinned frame if present, applying any local sub-timeline transform on top
    const inheritedFrame =
      parent?.frame !== undefined
        ? hasLocalTransform
          ? applyLocal(parent.frame)
          : parent.frame
        : undefined;

    // Compose live/default frame transform chain when no explicit frame is pinned
    const parentTransform = parent?.transformFrame;
    const composedTransform =
      inheritedFrame !== undefined
        ? undefined
        : hasLocalTransform
          ? parentTransform
            ? (raw: number) => applyLocal(parentTransform(raw))
            : applyLocal
          : parentTransform;

    return {
      frame: inheritedFrame,
      defaultFrame: defaultFrame ?? parent?.defaultFrame ?? DEFAULT_STATIC_FRAME,
      fps: fps ?? parent?.fps ?? DEFAULT_STATIC_VIDEO_CONFIG.fps,
      width: width ?? parent?.width ?? DEFAULT_STATIC_VIDEO_CONFIG.width,
      height: height ?? parent?.height ?? DEFAULT_STATIC_VIDEO_CONFIG.height,
      durationInFrames:
        durationInFrames ??
        parent?.durationInFrames ??
        DEFAULT_STATIC_VIDEO_CONFIG.durationInFrames,
      transformFrame: composedTransform,
    };
  }, [
    parent,
    frame,
    defaultFrame,
    fps,
    width,
    height,
    durationInFrames,
    hasLocalTransform,
    offsetFrames,
    playbackRate,
    loopFrames,
  ]);

  return (
    <StaticFrameContext.Provider value={value}>
      {children}
    </StaticFrameContext.Provider>
  );
};

/**
 * Resolves a timing duration or delay into frames, giving explicit `frames` priority
 * over FPS-independent `seconds`, then `fallbackSeconds`, then `fallbackFrames`.
 */
export function resolveTimingFrames({
  frames,
  seconds,
  fps,
  fallbackFrames = 0,
  fallbackSeconds,
}: ResolveTimingFramesOptions): number {
  const safeFps =
    fps > 0 && Number.isFinite(fps) ? fps : DEFAULT_STATIC_VIDEO_CONFIG.fps;
  if (typeof frames === 'number' && Number.isFinite(frames)) {
    return frames;
  }
  if (typeof seconds === 'number' && Number.isFinite(seconds)) {
    return Math.round(seconds * safeFps);
  }
  if (typeof fallbackSeconds === 'number' && Number.isFinite(fallbackSeconds)) {
    return Math.round(fallbackSeconds * safeFps);
  }
  return Number.isFinite(fallbackFrames) ? fallbackFrames : 0;
}

/**
 * Safe drop-in replacement for Remotion's `useCurrentFrame()`.
 * Tracks the active Remotion timeline inside `<Composition>` / `<Player>`,
 * applies any enclosing `StaticFrameProvider` sub-timeline transforms (`offsetFrames`,
 * `playbackRate`, `loopFrames`), and safely falls back outside Remotion.
 */
export function useSafeFrame(fallbackFrame?: number): number {
  const staticCtx = useContext(StaticFrameContext);
  const remotionSnapshot = useRemotionTimelineSnapshot();

  if (staticCtx?.frame !== undefined) {
    return staticCtx.frame;
  }

  if (remotionSnapshot.isRemotionActive && remotionSnapshot.frame !== null) {
    return staticCtx?.transformFrame
      ? staticCtx.transformFrame(remotionSnapshot.frame)
      : remotionSnapshot.frame;
  }

  const baseFallback =
    fallbackFrame ?? staticCtx?.defaultFrame ?? DEFAULT_STATIC_FRAME;
  return staticCtx?.transformFrame
    ? staticCtx.transformFrame(baseFallback)
    : baseFallback;
}

/**
 * Safe drop-in replacement for Remotion's `useVideoConfig()`.
 * Reads active Remotion dimensions/fps inside `<Composition>` / `<Player>`,
 * or falls back to `StaticFrameProvider` / 1920×1080@30fps defaults in standard React apps.
 */
export function useSafeVideoConfig(): SafeVideoConfig {
  const staticCtx = useContext(StaticFrameContext);
  const remotionConfig = useRemotionVideoConfig();

  if (remotionConfig !== null && staticCtx?.frame === undefined) {
    return {
      width: staticCtx?.width ?? remotionConfig.width,
      height: staticCtx?.height ?? remotionConfig.height,
      fps: staticCtx?.fps ?? remotionConfig.fps,
      durationInFrames:
        staticCtx?.durationInFrames ?? remotionConfig.durationInFrames,
      isStatic: false,
      hasExplicitFrame: false,
    };
  }

  return {
    width:
      staticCtx?.width ??
      remotionConfig?.width ??
      DEFAULT_STATIC_VIDEO_CONFIG.width,
    height:
      staticCtx?.height ??
      remotionConfig?.height ??
      DEFAULT_STATIC_VIDEO_CONFIG.height,
    fps:
      staticCtx?.fps ?? remotionConfig?.fps ?? DEFAULT_STATIC_VIDEO_CONFIG.fps,
    durationInFrames:
      staticCtx?.durationInFrames ??
      remotionConfig?.durationInFrames ??
      DEFAULT_STATIC_VIDEO_CONFIG.durationInFrames,
    isStatic: true,
    hasExplicitFrame: staticCtx?.frame !== undefined,
  };
}

/**
 * Returns dual-unit timeline information (frames and seconds) safely across
 * Remotion compositions, Player embeds, and static/SSR environments.
 */
export function useSafeTime(fallbackFrame?: number): SafeTimeInfo {
  const frame = useSafeFrame(fallbackFrame);
  const {fps, durationInFrames, isStatic, hasExplicitFrame} =
    useSafeVideoConfig();
  const safeFps =
    fps > 0 && Number.isFinite(fps) ? fps : DEFAULT_STATIC_VIDEO_CONFIG.fps;

  return {
    frame,
    seconds: frame / safeFps,
    fps: safeFps,
    durationFrames: durationInFrames,
    durationSec: durationInFrames / safeFps,
    isStatic,
    hasExplicitFrame,
  };
}
