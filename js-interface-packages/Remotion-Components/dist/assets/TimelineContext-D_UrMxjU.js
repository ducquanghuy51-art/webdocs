var e=`import React, {createContext, useContext, useMemo} from 'react';\r
import {\r
  useRemotionTimelineSnapshot,\r
  useRemotionVideoConfig,\r
} from './remotionBridge';\r
\r
export interface SubTimelineTransform {\r
  /** Frame offset subtracted from the parent frame before scaling (default: 0). */\r
  offsetFrames?: number;\r
  /** Playback speed multiplier applied to the shifted frame (e.g. 0.5 for half-speed, 2 for double-speed; default: 1). */\r
  playbackRate?: number;\r
  /** Optional positive loop length in frames; wraps local frames cyclically into \`[0, loopFrames)\`. */\r
  loopFrames?: number;\r
}\r
\r
export interface StaticFrameContextValue {\r
  frame?: number;\r
  defaultFrame: number;\r
  fps: number;\r
  width: number;\r
  height: number;\r
  durationInFrames: number;\r
  /** Optional chained sub-timeline transform applied to the active base frame (Remotion or parent static). */\r
  transformFrame?: (rawFrame: number) => number;\r
}\r
\r
export interface StaticFrameProviderProps extends SubTimelineTransform {\r
  children: React.ReactNode;\r
  /**\r
   * Explicit frame to pin animations to. When set, overrides the Remotion timeline\r
   * (or supplies the active frame outside Remotion).\r
   */\r
  frame?: number;\r
  /**\r
   * Fallback frame used when rendered outside Remotion without an explicit \`frame\`.\r
   * Defaults to 120 so entrance animations and curves appear in their settled state.\r
   */\r
  defaultFrame?: number;\r
  /** Canvas frame rate used outside Remotion (default: 30). */\r
  fps?: number;\r
  /** Canvas width used outside Remotion (default: 1920). */\r
  width?: number;\r
  /** Canvas height used outside Remotion (default: 1080). */\r
  height?: number;\r
  /** Composition duration used outside Remotion (default: 180). */\r
  durationInFrames?: number;\r
}\r
\r
export interface SafeVideoConfig {\r
  width: number;\r
  height: number;\r
  fps: number;\r
  durationInFrames: number;\r
  /** True when rendered outside Remotion \`<Player>\`/\`<Composition>\` or pinned via \`StaticFrameProvider\`. */\r
  isStatic: boolean;\r
  /** True when an explicit \`frame\` was pinned via \`StaticFrameProvider\`. */\r
  hasExplicitFrame: boolean;\r
}\r
\r
export interface SafeTimeInfo {\r
  frame: number;\r
  seconds: number;\r
  fps: number;\r
  durationFrames: number;\r
  durationSec: number;\r
  isStatic: boolean;\r
  hasExplicitFrame: boolean;\r
}\r
\r
export interface ResolveTimingFramesOptions {\r
  frames?: number;\r
  seconds?: number;\r
  fps: number;\r
  fallbackFrames?: number;\r
  fallbackSeconds?: number;\r
}\r
\r
export const DEFAULT_STATIC_FRAME = 120;\r
\r
export const DEFAULT_STATIC_VIDEO_CONFIG: Omit<\r
  StaticFrameContextValue,\r
  'frame' | 'transformFrame'\r
> = {\r
  defaultFrame: DEFAULT_STATIC_FRAME,\r
  fps: 30,\r
  width: 1920,\r
  height: 1080,\r
  durationInFrames: 180,\r
};\r
\r
/**\r
 * Pure closed-form sub-timeline frame mapper supporting \`offsetFrames\`, \`playbackRate\`,\r
 * and cyclic \`loopFrames\` without depending on Remotion \`<Sequence>\`.\r
 */\r
export function computeSubTimelineFrame(\r
  baseFrame: number,\r
  {offsetFrames = 0, playbackRate = 1, loopFrames}: SubTimelineTransform\r
): number {\r
  const safeBase = Number.isFinite(baseFrame) ? baseFrame : 0;\r
  const safeOffset = Number.isFinite(offsetFrames) ? offsetFrames : 0;\r
  const safeRate = Number.isFinite(playbackRate) ? playbackRate : 1;\r
  const scaled = (safeBase - safeOffset) * safeRate;\r
\r
  if (\r
    typeof loopFrames === 'number' &&\r
    Number.isFinite(loopFrames) &&\r
    loopFrames > 0\r
  ) {\r
    const wrapped = ((scaled % loopFrames) + loopFrames) % loopFrames;\r
    return Object.is(wrapped, -0) ? 0 : wrapped;\r
  }\r
\r
  return Math.max(0, scaled);\r
}\r
\r
const StaticFrameContext = createContext<StaticFrameContextValue | null>(null);\r
\r
export const StaticFrameProvider: React.FC<StaticFrameProviderProps> = ({\r
  children,\r
  frame,\r
  defaultFrame,\r
  fps,\r
  width,\r
  height,\r
  durationInFrames,\r
  offsetFrames,\r
  playbackRate,\r
  loopFrames,\r
}) => {\r
  const parent = useContext(StaticFrameContext);\r
\r
  const hasLocalTransform =\r
    offsetFrames !== undefined ||\r
    playbackRate !== undefined ||\r
    loopFrames !== undefined;\r
\r
  const value = useMemo<StaticFrameContextValue>(() => {\r
    const applyLocal = (raw: number) =>\r
      computeSubTimelineFrame(raw, {offsetFrames, playbackRate, loopFrames});\r
\r
    // When an explicit \`frame\` is pinned on this provider (e.g. MotionBlurTrail ghosts),\r
    // start a fresh pinned timeline without re-applying parent sub-timeline transforms.\r
    if (frame !== undefined) {\r
      const resolvedFrame = hasLocalTransform ? applyLocal(frame) : frame;\r
      return {\r
        frame: resolvedFrame,\r
        defaultFrame: defaultFrame ?? parent?.defaultFrame ?? DEFAULT_STATIC_FRAME,\r
        fps: fps ?? parent?.fps ?? DEFAULT_STATIC_VIDEO_CONFIG.fps,\r
        width: width ?? parent?.width ?? DEFAULT_STATIC_VIDEO_CONFIG.width,\r
        height: height ?? parent?.height ?? DEFAULT_STATIC_VIDEO_CONFIG.height,\r
        durationInFrames:\r
          durationInFrames ??\r
          parent?.durationInFrames ??\r
          DEFAULT_STATIC_VIDEO_CONFIG.durationInFrames,\r
        transformFrame: undefined,\r
      };\r
    }\r
\r
    // Inherit parent pinned frame if present, applying any local sub-timeline transform on top\r
    const inheritedFrame =\r
      parent?.frame !== undefined\r
        ? hasLocalTransform\r
          ? applyLocal(parent.frame)\r
          : parent.frame\r
        : undefined;\r
\r
    // Compose live/default frame transform chain when no explicit frame is pinned\r
    const parentTransform = parent?.transformFrame;\r
    const composedTransform =\r
      inheritedFrame !== undefined\r
        ? undefined\r
        : hasLocalTransform\r
          ? parentTransform\r
            ? (raw: number) => applyLocal(parentTransform(raw))\r
            : applyLocal\r
          : parentTransform;\r
\r
    return {\r
      frame: inheritedFrame,\r
      defaultFrame: defaultFrame ?? parent?.defaultFrame ?? DEFAULT_STATIC_FRAME,\r
      fps: fps ?? parent?.fps ?? DEFAULT_STATIC_VIDEO_CONFIG.fps,\r
      width: width ?? parent?.width ?? DEFAULT_STATIC_VIDEO_CONFIG.width,\r
      height: height ?? parent?.height ?? DEFAULT_STATIC_VIDEO_CONFIG.height,\r
      durationInFrames:\r
        durationInFrames ??\r
        parent?.durationInFrames ??\r
        DEFAULT_STATIC_VIDEO_CONFIG.durationInFrames,\r
      transformFrame: composedTransform,\r
    };\r
  }, [\r
    parent,\r
    frame,\r
    defaultFrame,\r
    fps,\r
    width,\r
    height,\r
    durationInFrames,\r
    hasLocalTransform,\r
    offsetFrames,\r
    playbackRate,\r
    loopFrames,\r
  ]);\r
\r
  return (\r
    <StaticFrameContext.Provider value={value}>\r
      {children}\r
    </StaticFrameContext.Provider>\r
  );\r
};\r
\r
/**\r
 * Resolves a timing duration or delay into frames, giving explicit \`frames\` priority\r
 * over FPS-independent \`seconds\`, then \`fallbackSeconds\`, then \`fallbackFrames\`.\r
 */\r
export function resolveTimingFrames({\r
  frames,\r
  seconds,\r
  fps,\r
  fallbackFrames = 0,\r
  fallbackSeconds,\r
}: ResolveTimingFramesOptions): number {\r
  const safeFps =\r
    fps > 0 && Number.isFinite(fps) ? fps : DEFAULT_STATIC_VIDEO_CONFIG.fps;\r
  if (typeof frames === 'number' && Number.isFinite(frames)) {\r
    return frames;\r
  }\r
  if (typeof seconds === 'number' && Number.isFinite(seconds)) {\r
    return Math.round(seconds * safeFps);\r
  }\r
  if (typeof fallbackSeconds === 'number' && Number.isFinite(fallbackSeconds)) {\r
    return Math.round(fallbackSeconds * safeFps);\r
  }\r
  return Number.isFinite(fallbackFrames) ? fallbackFrames : 0;\r
}\r
\r
/**\r
 * Safe drop-in replacement for Remotion's \`useCurrentFrame()\`.\r
 * Tracks the active Remotion timeline inside \`<Composition>\` / \`<Player>\`,\r
 * applies any enclosing \`StaticFrameProvider\` sub-timeline transforms (\`offsetFrames\`,\r
 * \`playbackRate\`, \`loopFrames\`), and safely falls back outside Remotion.\r
 */\r
export function useSafeFrame(fallbackFrame?: number): number {\r
  const staticCtx = useContext(StaticFrameContext);\r
  const remotionSnapshot = useRemotionTimelineSnapshot();\r
\r
  if (staticCtx?.frame !== undefined) {\r
    return staticCtx.frame;\r
  }\r
\r
  if (remotionSnapshot.isRemotionActive && remotionSnapshot.frame !== null) {\r
    return staticCtx?.transformFrame\r
      ? staticCtx.transformFrame(remotionSnapshot.frame)\r
      : remotionSnapshot.frame;\r
  }\r
\r
  const baseFallback =\r
    fallbackFrame ?? staticCtx?.defaultFrame ?? DEFAULT_STATIC_FRAME;\r
  return staticCtx?.transformFrame\r
    ? staticCtx.transformFrame(baseFallback)\r
    : baseFallback;\r
}\r
\r
/**\r
 * Safe drop-in replacement for Remotion's \`useVideoConfig()\`.\r
 * Reads active Remotion dimensions/fps inside \`<Composition>\` / \`<Player>\`,\r
 * or falls back to \`StaticFrameProvider\` / 1920×1080@30fps defaults in standard React apps.\r
 */\r
export function useSafeVideoConfig(): SafeVideoConfig {\r
  const staticCtx = useContext(StaticFrameContext);\r
  const remotionConfig = useRemotionVideoConfig();\r
\r
  if (remotionConfig !== null && staticCtx?.frame === undefined) {\r
    return {\r
      width: staticCtx?.width ?? remotionConfig.width,\r
      height: staticCtx?.height ?? remotionConfig.height,\r
      fps: staticCtx?.fps ?? remotionConfig.fps,\r
      durationInFrames:\r
        staticCtx?.durationInFrames ?? remotionConfig.durationInFrames,\r
      isStatic: false,\r
      hasExplicitFrame: false,\r
    };\r
  }\r
\r
  return {\r
    width:\r
      staticCtx?.width ??\r
      remotionConfig?.width ??\r
      DEFAULT_STATIC_VIDEO_CONFIG.width,\r
    height:\r
      staticCtx?.height ??\r
      remotionConfig?.height ??\r
      DEFAULT_STATIC_VIDEO_CONFIG.height,\r
    fps:\r
      staticCtx?.fps ?? remotionConfig?.fps ?? DEFAULT_STATIC_VIDEO_CONFIG.fps,\r
    durationInFrames:\r
      staticCtx?.durationInFrames ??\r
      remotionConfig?.durationInFrames ??\r
      DEFAULT_STATIC_VIDEO_CONFIG.durationInFrames,\r
    isStatic: true,\r
    hasExplicitFrame: staticCtx?.frame !== undefined,\r
  };\r
}\r
\r
/**\r
 * Returns dual-unit timeline information (frames and seconds) safely across\r
 * Remotion compositions, Player embeds, and static/SSR environments.\r
 */\r
export function useSafeTime(fallbackFrame?: number): SafeTimeInfo {\r
  const frame = useSafeFrame(fallbackFrame);\r
  const {fps, durationInFrames, isStatic, hasExplicitFrame} =\r
    useSafeVideoConfig();\r
  const safeFps =\r
    fps > 0 && Number.isFinite(fps) ? fps : DEFAULT_STATIC_VIDEO_CONFIG.fps;\r
\r
  return {\r
    frame,\r
    seconds: frame / safeFps,\r
    fps: safeFps,\r
    durationFrames: durationInFrames,\r
    durationSec: durationInFrames / safeFps,\r
    isStatic,\r
    hasExplicitFrame,\r
  };\r
}\r
`;export{e as default};