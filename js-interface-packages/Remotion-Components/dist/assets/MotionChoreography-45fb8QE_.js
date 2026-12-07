var e=`import React, {createContext, useContext} from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {\r
  resolveTimingFrames,\r
  StaticFrameProvider,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import type {StaticBehavior} from '../../timeline/useMotionProgress';\r
\r
export interface MotionBeatContextValue {\r
  beatIndex: number;\r
  startFrame: number;\r
  durationFrames: number;\r
  totalChoreographyFrames: number;\r
}\r
\r
const MotionBeatContext = createContext<MotionBeatContextValue | null>(null);\r
\r
export const useMotionBeat = (): MotionBeatContextValue | null =>\r
  useContext(MotionBeatContext);\r
\r
export interface MotionBeatProps {\r
  children: React.ReactNode;\r
  /** Beat duration in frames (used to compute subsequent beat start frames). */\r
  durationFrames?: number;\r
  /** Beat duration in seconds (FPS-independent when \`durationFrames\` is omitted). */\r
  durationSec?: number;\r
  /** Fraction \`[0, 0.95]\` of this beat overlapped by the next beat (overrides parent \`defaultOverlapRatio\`). */\r
  overlapRatio?: number;\r
  /** Extra pause in frames inserted after this beat before the next beat begins. */\r
  gapFrames?: number;\r
  /** Extra pause in seconds inserted after this beat before the next beat begins. */\r
  gapSec?: number;\r
  /** Optional explicit start frame relative to the choreography root. */\r
  startFrame?: number;\r
  /** Optional explicit start time in seconds relative to the choreography root. */\r
  startSec?: number;\r
  /** Optional sub-timeline playback speed multiplier forwarded to \`StaticFrameProvider\`. */\r
  playbackRate?: number;\r
  /** Optional cyclical loop length in frames forwarded to \`StaticFrameProvider\`. */\r
  loopFrames?: number;\r
  /** Keeps this beat visible instead of hiding before its \`startFrame\`. */\r
  visibleBeforeStart?: boolean;\r
  style?: React.CSSProperties;\r
}\r
\r
export const MotionBeat: React.FC<MotionBeatProps> = ({children, style}) => {\r
  // When used standalone outside <MotionChoreography>, render children directly.\r
  if (style) {\r
    return <div style={style}>{children}</div>;\r
  }\r
  return <>{children}</>;\r
};\r
\r
export interface MotionChoreographyProps {\r
  children: React.ReactNode;\r
  /** Initial delay in frames before Beat 0 starts (default \`0\`). */\r
  delayFrames?: number;\r
  /** Initial delay in seconds before Beat 0 starts. */\r
  delaySec?: number;\r
  /** Default fraction \`[0, 0.95]\` of each beat overlapped by the next beat (default \`0\`). */\r
  defaultOverlapRatio?: number;\r
  /** Default gap in frames between consecutive beats (default \`0\`). */\r
  defaultGapFrames?: number;\r
  /** Default gap in seconds between consecutive beats. */\r
  defaultGapSec?: number;\r
  /** Container arrangement (default \`'column'\`). */\r
  layout?: 'column' | 'row' | 'stack' | 'contents';\r
  /** Gap in px between beats for \`'column'\` and \`'row'\` layouts (default \`20\`). */\r
  gap?: number;\r
  /** Controls beat rendering before its scheduled \`startFrame\` (default \`'hidden'\` preserves layout box). */\r
  beforeStart?: 'hidden' | 'unmount' | 'visible';\r
  staticBehavior?: StaticBehavior;\r
  style?: React.CSSProperties;\r
}\r
\r
interface ScheduledBeat {\r
  element: React.ReactNode;\r
  beatProps: Partial<MotionBeatProps>;\r
  key: React.Key;\r
  startFrame: number;\r
  durationFrames: number;\r
}\r
\r
export const MotionChoreography: React.FC<MotionChoreographyProps> = ({\r
  children,\r
  delayFrames,\r
  delaySec,\r
  defaultOverlapRatio = 0,\r
  defaultGapFrames,\r
  defaultGapSec,\r
  layout = 'column',\r
  gap = 20,\r
  beforeStart = 'hidden',\r
  staticBehavior,\r
  style,\r
}) => {\r
  const capabilities = useRenderCapabilities();\r
  const parentFrame = useSafeFrame();\r
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();\r
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;\r
\r
  const rawChildren = React.Children.toArray(children);\r
  const initialStart = resolveTimingFrames({\r
    frames: delayFrames,\r
    seconds: delaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
  const baseGap = resolveTimingFrames({\r
    frames: defaultGapFrames,\r
    seconds: defaultGapSec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
  const clampedDefaultOverlap = Math.max(0, Math.min(0.95, defaultOverlapRatio));\r
\r
  const schedule: ScheduledBeat[] = [];\r
  let cursor = initialStart;\r
  let maxEndFrame = initialStart;\r
\r
  rawChildren.forEach((child, index) => {\r
    const isBeatElement =\r
      React.isValidElement<MotionBeatProps>(child) && child.type === MotionBeat;\r
    const beatProps: Partial<MotionBeatProps> = isBeatElement\r
      ? child.props\r
      : {};\r
    const innerContent = isBeatElement ? beatProps.children : child;\r
\r
    const beatDuration = Math.max(\r
      1,\r
      resolveTimingFrames({\r
        frames: beatProps.durationFrames,\r
        seconds: beatProps.durationSec,\r
        fps,\r
        fallbackFrames: 24,\r
      })\r
    );\r
\r
    const hasExplicitStart =\r
      typeof beatProps.startFrame === 'number' ||\r
      typeof beatProps.startSec === 'number';\r
    const startFrame = hasExplicitStart\r
      ? resolveTimingFrames({\r
          frames: beatProps.startFrame,\r
          seconds: beatProps.startSec,\r
          fps,\r
          fallbackFrames: cursor,\r
        })\r
      : cursor;\r
\r
    const overlap = Math.max(\r
      0,\r
      Math.min(0.95, beatProps.overlapRatio ?? clampedDefaultOverlap)\r
    );\r
    const hasBeatGap =\r
      typeof beatProps.gapFrames === 'number' ||\r
      typeof beatProps.gapSec === 'number';\r
    const beatGap = hasBeatGap\r
      ? resolveTimingFrames({\r
          frames: beatProps.gapFrames,\r
          seconds: beatProps.gapSec,\r
          fps,\r
          fallbackFrames: 0,\r
        })\r
      : baseGap;\r
\r
    const advance = Math.max(0, Math.round(beatDuration * (1 - overlap)) + beatGap);\r
    cursor = startFrame + advance;\r
    maxEndFrame = Math.max(maxEndFrame, startFrame + beatDuration);\r
\r
    const key =\r
      React.isValidElement(child) && child.key !== null\r
        ? child.key\r
        : \`motion-beat-\${index}\`;\r
\r
    schedule.push({\r
      element: innerContent,\r
      beatProps,\r
      key,\r
      startFrame,\r
      durationFrames: beatDuration,\r
    });\r
  });\r
\r
  const isUnpinnedStatic = isStatic && !hasExplicitFrame;\r
\r
  const containerStyle: React.CSSProperties | undefined =\r
    layout === 'contents'\r
      ? style\r
      : layout === 'stack'\r
        ? {\r
            position: 'relative',\r
            width: '100%',\r
            height: '100%',\r
            ...style,\r
          }\r
        : {\r
            display: 'flex',\r
            flexDirection: layout === 'row' ? 'row' : 'column',\r
            gap,\r
            ...style,\r
          };\r
\r
  const content = schedule.map((beat, index) => {\r
    const isBefore = !isUnpinnedStatic && parentFrame < beat.startFrame;\r
    const stayVisible =\r
      beat.beatProps.visibleBeforeStart === true || beforeStart === 'visible';\r
\r
    if (isBefore && beforeStart === 'unmount' && !beat.beatProps.visibleBeforeStart) {\r
      return null;\r
    }\r
\r
    if (isUnpinnedStatic && resolvedStatic === 'rest' && index > 0 && beforeStart === 'unmount') {\r
      return null;\r
    }\r
\r
    const wrapperStyle: React.CSSProperties | undefined =\r
      layout === 'stack'\r
        ? {\r
            position: 'absolute',\r
            inset: 0,\r
            ...(isBefore && !stayVisible\r
              ? {opacity: 0, visibility: 'hidden', pointerEvents: 'none'}\r
              : null),\r
            ...beat.beatProps.style,\r
          }\r
        : isBefore && !stayVisible\r
          ? {\r
              opacity: 0,\r
              visibility: 'hidden',\r
              pointerEvents: 'none',\r
              ...beat.beatProps.style,\r
            }\r
          : beat.beatProps.style;\r
\r
    const wrappedBeat = (\r
      <MotionBeatContext.Provider\r
        value={{\r
          beatIndex: index,\r
          startFrame: beat.startFrame,\r
          durationFrames: beat.durationFrames,\r
          totalChoreographyFrames: maxEndFrame,\r
        }}\r
      >\r
        <StaticFrameProvider\r
          offsetFrames={beat.startFrame}\r
          playbackRate={beat.beatProps.playbackRate}\r
          loopFrames={beat.beatProps.loopFrames}\r
        >\r
          {beat.element}\r
        </StaticFrameProvider>\r
      </MotionBeatContext.Provider>\r
    );\r
\r
    if (layout === 'contents' && !wrapperStyle) {\r
      return <React.Fragment key={beat.key}>{wrappedBeat}</React.Fragment>;\r
    }\r
\r
    return (\r
      <div\r
        key={beat.key}\r
        data-motion-beat-index={index}\r
        data-motion-beat-start={beat.startFrame}\r
        style={wrapperStyle}\r
      >\r
        {wrappedBeat}\r
      </div>\r
    );\r
  });\r
\r
  if (layout === 'contents' && !style) {\r
    return <>{content}</>;\r
  }\r
\r
  return <div style={containerStyle}>{content}</div>;\r
};\r
`;export{e as default};