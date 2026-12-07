var e=`import React from 'react';\r
import {random} from 'remotion';\r
import {ClipWipe} from '../transitions/ClipWipe';\r
import {Fade} from '../transitions/Fade';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {useDeterministicSeed} from '../../runtime/SeedContext';\r
import {SpringSlide} from '../transitions/SpringSlide';\r
import {resolveTimingFrames, useSafeVideoConfig} from '../../timeline/TimelineContext';\r
import {\r
  SpringPresetName,\r
  StaticBehavior,\r
} from '../../timeline/useMotionProgress';\r
import {MaskedRise} from '../transitions/MaskedRise';\r
import {ScalePop} from '../transitions/ScalePop';\r
\r
export type StaggerEffect =\r
  | 'fade-slide'\r
  | 'scale-pop'\r
  | 'fade'\r
  | 'clip-ltr'\r
  | 'blur-fade'\r
  | 'masked-rise';\r
export type StaggerOrder =\r
  | 'forward'\r
  | 'reverse'\r
  | 'center-out'\r
  | 'edges-in'\r
  | 'grid-radial'\r
  | 'seeded-random';\r
export type StaggerDistribution = 'linear' | 'easeOut' | 'easeIn';\r
export type StaggerLayout = 'column' | 'row' | 'grid';\r
\r
export interface StaggerGroupProps {\r
  children: React.ReactNode;\r
  staggerFrames?: number;\r
  staggerSec?: number;\r
  initialDelayFrames?: number;\r
  initialDelaySec?: number;\r
  durationFrames?: number;\r
  durationSec?: number;\r
  /** Optional bounded total reveal window for the whole group (Manim LaggedStart style). */\r
  totalStaggerFrames?: number;\r
  /** Optional bounded total reveal window in seconds (FPS-independent). */\r
  totalStaggerSec?: number;\r
  /** Manim-inspired lag ratio in [0.01, 1] used with \`totalStagger*\` so all items finish strictly inside the total window. */\r
  lagRatio?: number;\r
  /** Easing distribution applied across item start delays (\`'linear' | 'easeOut' | 'easeIn'\`). */\r
  distribution?: StaggerDistribution;\r
  effect?: StaggerEffect;\r
  order?: StaggerOrder;\r
  /** Focal origin when \`order="grid-radial"\` (\`'center'\`, \`'top-left'\`, or \`[row, col]\`). */\r
  gridOrigin?: [number, number] | 'center' | 'top-left';\r
  /** Deterministic seed for \`order="seeded-random"\`. */\r
  seed?: string;\r
  fromX?: number;\r
  fromY?: number;\r
  fromOpacity?: number;\r
  blurPx?: number;\r
  layout?: StaggerLayout;\r
  columns?: number;\r
  gap?: number;\r
  springPreset?: SpringPresetName;\r
  bounce?: number;\r
  damping?: number;\r
  stiffness?: number;\r
  outFrames?: number;\r
  outSec?: number;\r
  totalFrames?: number;\r
  totalSec?: number;\r
  staticBehavior?: StaticBehavior;\r
  disabled?: boolean;\r
  style?: React.CSSProperties;\r
  itemStyle?: React.CSSProperties;\r
}\r
\r
const applyDistributionCurve = (\r
  u: number,\r
  distribution: StaggerDistribution\r
): number => {\r
  const t = Math.max(0, Math.min(1, u));\r
  if (distribution === 'easeOut') {\r
    return 1 - (1 - t) * (1 - t);\r
  }\r
  if (distribution === 'easeIn') {\r
    return t * t;\r
  }\r
  return t;\r
};\r
\r
const computeRawRank = (\r
  index: number,\r
  count: number,\r
  order: StaggerOrder,\r
  columns: number,\r
  gridOrigin: [number, number] | 'center' | 'top-left',\r
  resolvedSeed: string\r
): number => {\r
  if (order === 'reverse') {\r
    return count - 1 - index;\r
  }\r
  if (order === 'center-out') {\r
    const center = (count - 1) / 2;\r
    return Math.abs(index - center);\r
  }\r
  if (order === 'edges-in') {\r
    const center = (count - 1) / 2;\r
    const maxDist = center;\r
    return Math.max(0, maxDist - Math.abs(index - center));\r
  }\r
  if (order === 'grid-radial') {\r
    const cols = Math.max(1, columns);\r
    const rows = Math.max(1, Math.ceil(count / cols));\r
    const r = Math.floor(index / cols);\r
    const c = index % cols;\r
    let r0 = (rows - 1) / 2;\r
    let c0 = (cols - 1) / 2;\r
    if (gridOrigin === 'top-left') {\r
      r0 = 0;\r
      c0 = 0;\r
    } else if (Array.isArray(gridOrigin)) {\r
      r0 = gridOrigin[0];\r
      c0 = gridOrigin[1];\r
    }\r
    return Math.hypot(r - r0, c - c0);\r
  }\r
  if (order === 'seeded-random') {\r
    return random(\`\${resolvedSeed}-\${index}\`) * Math.max(1, count - 1);\r
  }\r
  return index;\r
};\r
\r
export const StaggerGroup: React.FC<StaggerGroupProps> = ({\r
  children,\r
  staggerFrames,\r
  staggerSec,\r
  initialDelayFrames,\r
  initialDelaySec,\r
  durationFrames,\r
  durationSec,\r
  totalStaggerFrames,\r
  totalStaggerSec,\r
  lagRatio,\r
  distribution = 'linear',\r
  effect = 'fade-slide',\r
  order = 'forward',\r
  gridOrigin = 'center',\r
  seed,\r
  fromX = 0,\r
  fromY = 20,\r
  fromOpacity = 0,\r
  blurPx = 10,\r
  layout = 'column',\r
  columns = 2,\r
  gap = 16,\r
  springPreset,\r
  bounce,\r
  damping,\r
  stiffness,\r
  outFrames,\r
  outSec,\r
  totalFrames,\r
  totalSec,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
  itemStyle,\r
}) => {\r
  const {fps} = useSafeVideoConfig();\r
  const capabilities = useRenderCapabilities();\r
  const resolvedSeed = useDeterministicSeed(seed, 'stagger-group');\r
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;\r
\r
  const resolvedStagger = resolveTimingFrames({\r
    frames: staggerFrames,\r
    seconds: staggerSec,\r
    fps,\r
    fallbackFrames: 8,\r
  });\r
  const resolvedInitialDelay = resolveTimingFrames({\r
    frames: initialDelayFrames,\r
    seconds: initialDelaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
  const hasExplicitDuration =\r
    typeof durationFrames === 'number' || typeof durationSec === 'number';\r
  const explicitDuration = resolveTimingFrames({\r
    frames: durationFrames,\r
    seconds: durationSec,\r
    fps,\r
    fallbackFrames: 20,\r
  });\r
  const hasTotalStagger =\r
    typeof totalStaggerFrames === 'number' || typeof totalStaggerSec === 'number';\r
  const resolvedTotalStagger = hasTotalStagger\r
    ? resolveTimingFrames({\r
        frames: totalStaggerFrames,\r
        seconds: totalStaggerSec,\r
        fps,\r
        fallbackFrames: 30,\r
      })\r
    : 0;\r
\r
  const items = React.Children.toArray(children);\r
  const count = items.length;\r
\r
  const rawRanks = items.map((_, index) =>\r
    capabilities.reducedMotion\r
      ? 0\r
      : computeRawRank(index, count, order, columns, gridOrigin, resolvedSeed)\r
  );\r
  const minRank = rawRanks.length > 0 ? Math.min(...rawRanks) : 0;\r
  const maxRank = rawRanks.length > 0 ? Math.max(...rawRanks) : 0;\r
  const rankSpan = maxRank - minRank;\r
\r
  let resolvedDuration = explicitDuration;\r
  let boundedDelaySpan = 0;\r
\r
  if (hasTotalStagger && count > 0) {\r
    if (count === 1 || capabilities.reducedMotion) {\r
      resolvedDuration = hasExplicitDuration\r
        ? explicitDuration\r
        : Math.max(1, resolvedTotalStagger);\r
      boundedDelaySpan = 0;\r
    } else if (lagRatio !== undefined || !hasExplicitDuration) {\r
      const effectiveLag = Math.max(0.01, Math.min(1, lagRatio ?? 0.25));\r
      resolvedDuration = Math.max(\r
        1,\r
        Math.round(resolvedTotalStagger / (1 + effectiveLag * (count - 1)))\r
      );\r
      boundedDelaySpan = Math.max(0, resolvedTotalStagger - resolvedDuration);\r
    } else {\r
      resolvedDuration = explicitDuration;\r
      boundedDelaySpan = Math.max(0, resolvedTotalStagger - resolvedDuration);\r
    }\r
  }\r
\r
  const containerStyle: React.CSSProperties =\r
    layout === 'grid'\r
      ? {\r
          display: 'grid',\r
          gridTemplateColumns: \`repeat(\${Math.max(1, columns)}, minmax(0, 1fr))\`,\r
          gap,\r
          ...style,\r
        }\r
      : {\r
          display: 'flex',\r
          flexDirection: layout === 'row' ? 'row' : 'column',\r
          gap,\r
          ...style,\r
        };\r
\r
  return (\r
    <div style={containerStyle}>\r
      {items.map((child, index) => {\r
        const shiftedRank = rawRanks[index] - minRank;\r
        const normalizedRank = rankSpan > 0 ? shiftedRank / rankSpan : 0;\r
        const distributedU = applyDistributionCurve(normalizedRank, distribution);\r
\r
        let itemDelay: number;\r
        if (capabilities.reducedMotion) {\r
          itemDelay = resolvedInitialDelay;\r
        } else if (hasTotalStagger) {\r
          itemDelay = Math.round(\r
            resolvedInitialDelay + distributedU * boundedDelaySpan\r
          );\r
        } else if (distribution === 'linear') {\r
          itemDelay = Math.round(\r
            resolvedInitialDelay + rawRanks[index] * resolvedStagger\r
          );\r
        } else {\r
          itemDelay = Math.round(\r
            resolvedInitialDelay +\r
              distributedU * (maxRank * resolvedStagger)\r
          );\r
        }\r
\r
        const key =\r
          React.isValidElement(child) && child.key !== null\r
            ? child.key\r
            : \`stagger-item-\${index}\`;\r
\r
        if (disabled) {\r
          return (\r
            <div key={key} style={itemStyle}>\r
              {child}\r
            </div>\r
          );\r
        }\r
\r
        if (effect === 'scale-pop') {\r
          return (\r
            <ScalePop\r
              key={key}\r
              delayFrames={itemDelay}\r
              durationFrames={resolvedDuration}\r
              springPreset={springPreset}\r
              bounce={bounce}\r
              damping={damping}\r
              stiffness={stiffness}\r
              outFrames={outFrames}\r
              outSec={outSec}\r
              totalFrames={totalFrames}\r
              totalSec={totalSec}\r
              staticBehavior={resolvedStatic}\r
              style={itemStyle}\r
            >\r
              {child}\r
            </ScalePop>\r
          );\r
        }\r
\r
        if (effect === 'fade') {\r
          return (\r
            <Fade\r
              key={key}\r
              delayFrames={itemDelay}\r
              inFrames={resolvedDuration}\r
              fromOpacity={fromOpacity}\r
              outFrames={outFrames}\r
              outSec={outSec}\r
              totalFrames={totalFrames}\r
              totalSec={totalSec}\r
              staticBehavior={resolvedStatic}\r
              style={itemStyle}\r
            >\r
              {child}\r
            </Fade>\r
          );\r
        }\r
\r
        if (effect === 'blur-fade') {\r
          return (\r
            <Fade\r
              key={key}\r
              delayFrames={itemDelay}\r
              inFrames={resolvedDuration}\r
              fromOpacity={fromOpacity}\r
              blurPx={blurPx}\r
              outFrames={outFrames}\r
              outSec={outSec}\r
              totalFrames={totalFrames}\r
              totalSec={totalSec}\r
              staticBehavior={resolvedStatic}\r
              style={itemStyle}\r
            >\r
              {child}\r
            </Fade>\r
          );\r
        }\r
\r
        if (effect === 'clip-ltr') {\r
          return (\r
            <ClipWipe\r
              key={key}\r
              direction="ltr"\r
              delayFrames={itemDelay}\r
              durationFrames={resolvedDuration}\r
              outFrames={outFrames}\r
              outSec={outSec}\r
              totalFrames={totalFrames}\r
              totalSec={totalSec}\r
              staticBehavior={resolvedStatic}\r
              style={itemStyle}\r
            >\r
              {child}\r
            </ClipWipe>\r
          );\r
        }\r
\r
        if (effect === 'masked-rise') {\r
          return (\r
            <MaskedRise\r
              key={key}\r
              delayFrames={itemDelay}\r
              durationFrames={resolvedDuration}\r
              outFrames={outFrames}\r
              outSec={outSec}\r
              totalFrames={totalFrames}\r
              totalSec={totalSec}\r
              staticBehavior={resolvedStatic}\r
              style={itemStyle}\r
            >\r
              {child}\r
            </MaskedRise>\r
          );\r
        }\r
\r
        return (\r
          <SpringSlide\r
            key={key}\r
            fromX={fromX}\r
            fromY={fromY}\r
            fromOpacity={fromOpacity}\r
            delayFrames={itemDelay}\r
            durationFrames={resolvedDuration}\r
            springPreset={springPreset}\r
            bounce={bounce}\r
            damping={damping}\r
            stiffness={stiffness}\r
            outFrames={outFrames}\r
            outSec={outSec}\r
            totalFrames={totalFrames}\r
            totalSec={totalSec}\r
            staticBehavior={resolvedStatic}\r
            style={itemStyle}\r
          >\r
            {child}\r
          </SpringSlide>\r
        );\r
      })}\r
    </div>\r
  );\r
};\r
`;export{e as default};