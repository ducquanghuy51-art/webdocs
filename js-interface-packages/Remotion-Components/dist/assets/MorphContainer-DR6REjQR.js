var e=`import React, {useMemo} from 'react';\r
import {lerpRgbColor} from '../../kernel/colorUtils';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import {\r
  applyEasing,\r
  evaluateAnalyticalSpring,\r
  NonSpringEasingPreset,\r
  resolvePerceptualSpring,\r
  SpringPresetName,\r
} from '../../timeline/motionMath';\r
import type {StaticBehavior} from '../../timeline/useMotionProgress';\r
\r
export interface MorphGeometryState {\r
  /** Keyframe timestamp in frames (default \`index * 30\` when both \`atFrame\` and \`atSec\` are omitted). */\r
  atFrame?: number;\r
  /** Keyframe timestamp in seconds (FPS-independent). */\r
  atSec?: number;\r
  x: number;\r
  y: number;\r
  width: number;\r
  height: number;\r
  borderRadius?: number;\r
  rotationDeg?: number;\r
  scale?: number;\r
  opacity?: number;\r
  backgroundColor?: string;\r
  borderColor?: string;\r
  borderWidth?: number;\r
  easing?: NonSpringEasingPreset | ((t: number) => number);\r
}\r
\r
export interface MorphContainerCurrentState {\r
  x: number;\r
  y: number;\r
  width: number;\r
  height: number;\r
  borderRadius: number;\r
  rotationDeg: number;\r
  scale: number;\r
  opacity: number;\r
  backgroundColor: string;\r
  borderColor: string;\r
  borderWidth: number;\r
  stateIndex: number;\r
  segmentProgress: number;\r
}\r
\r
export interface MorphContainerProps {\r
  /** Two or more keyframed geometric states in stage coordinates (\`px\`). */\r
  states: MorphGeometryState[];\r
  /** Optional transition window in frames between consecutive states (holds at target state for remaining segment). */\r
  transitionFrames?: number;\r
  /** Optional transition window in seconds between consecutive states. */\r
  transitionSec?: number;\r
  /** Default easing preset between states when a state does not specify its own (default \`'editorialOut'\`). */\r
  easing?: NonSpringEasingPreset | ((t: number) => number);\r
  /** Optional perceptual spring preset applied across segments instead of cubic easing. */\r
  springPreset?: SpringPresetName;\r
  /** Optional perceptual bounce in \`[-0.95, 0.95]\`. */\r
  bounce?: number;\r
  /** Optional children or render-prop receiving interpolated geometric state. */\r
  children:\r
    | React.ReactNode\r
    | ((current: MorphContainerCurrentState) => React.ReactNode);\r
  staticBehavior?: StaticBehavior;\r
  disabled?: boolean;\r
  style?: React.CSSProperties;\r
}\r
\r
interface NormalizedMorphState {\r
  frame: number;\r
  x: number;\r
  y: number;\r
  width: number;\r
  height: number;\r
  borderRadius: number;\r
  rotationDeg: number;\r
  scale: number;\r
  opacity: number;\r
  backgroundColor: string;\r
  borderColor: string;\r
  borderWidth: number;\r
  easing?: NonSpringEasingPreset | ((t: number) => number);\r
}\r
\r
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
export const MorphContainer: React.FC<MorphContainerProps> = ({\r
  states,\r
  transitionFrames,\r
  transitionSec,\r
  easing = 'editorialOut',\r
  springPreset,\r
  bounce,\r
  children,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const frame = useSafeFrame();\r
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();\r
\r
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;\r
\r
  const normalizedStates = useMemo<NormalizedMorphState[]>(() => {\r
    const mapped = states.map((s, idx) => ({\r
      frame: resolveTimingFrames({\r
        frames: s.atFrame,\r
        seconds: s.atSec,\r
        fps,\r
        fallbackFrames: idx * 30,\r
      }),\r
      x: s.x,\r
      y: s.y,\r
      width: Math.max(0, s.width),\r
      height: Math.max(0, s.height),\r
      borderRadius: s.borderRadius ?? theme.layout.radiusLg,\r
      rotationDeg: s.rotationDeg ?? 0,\r
      scale: s.scale ?? 1,\r
      opacity: s.opacity ?? 1,\r
      backgroundColor: s.backgroundColor ?? theme.colors.surface,\r
      borderColor: s.borderColor ?? theme.colors.border,\r
      borderWidth: s.borderWidth ?? 1,\r
      easing: s.easing,\r
    }));\r
\r
    return mapped.sort((a, b) => a.frame - b.frame);\r
  }, [\r
    states,\r
    fps,\r
    theme.layout.radiusLg,\r
    theme.colors.surface,\r
    theme.colors.border,\r
  ]);\r
\r
  if (normalizedStates.length === 0) {\r
    return null;\r
  }\r
\r
  const hasTransitionWindow =\r
    typeof transitionFrames === 'number' || typeof transitionSec === 'number';\r
  const resolvedTransition = hasTransitionWindow\r
    ? Math.max(\r
        1,\r
        resolveTimingFrames({\r
          frames: transitionFrames,\r
          seconds: transitionSec,\r
          fps,\r
          fallbackFrames: 24,\r
        })\r
      )\r
    : undefined;\r
\r
  const computeCurrent = (): MorphContainerCurrentState => {\r
    const lastIdx = normalizedStates.length - 1;\r
    const toResult = (\r
      s: NormalizedMorphState,\r
      stateIndex: number,\r
      segmentProgress: number\r
    ): MorphContainerCurrentState => ({\r
      x: s.x,\r
      y: s.y,\r
      width: s.width,\r
      height: s.height,\r
      borderRadius: s.borderRadius,\r
      rotationDeg: s.rotationDeg,\r
      scale: s.scale,\r
      opacity: s.opacity,\r
      backgroundColor: s.backgroundColor,\r
      borderColor: s.borderColor,\r
      borderWidth: s.borderWidth,\r
      stateIndex,\r
      segmentProgress,\r
    });\r
\r
    if (disabled || normalizedStates.length === 1) {\r
      return toResult(normalizedStates[0], 0, 1);\r
    }\r
\r
    if (isStatic && !hasExplicitFrame) {\r
      const targetIdx = resolvedStatic === 'final' ? lastIdx : 0;\r
      return toResult(normalizedStates[targetIdx], targetIdx, 1);\r
    }\r
\r
    if (frame <= normalizedStates[0].frame) {\r
      return toResult(normalizedStates[0], 0, 0);\r
    }\r
\r
    if (frame >= normalizedStates[lastIdx].frame) {\r
      return toResult(normalizedStates[lastIdx], lastIdx, 1);\r
    }\r
\r
    let segIdx = 0;\r
    for (let i = 0; i < lastIdx; i++) {\r
      if (\r
        frame >= normalizedStates[i].frame &&\r
        frame <= normalizedStates[i + 1].frame\r
      ) {\r
        segIdx = i;\r
        break;\r
      }\r
    }\r
\r
    const fromS = normalizedStates[segIdx];\r
    const toS = normalizedStates[segIdx + 1];\r
\r
    if (capabilities.reducedMotion) {\r
      // Snap cleanly to the next state when entering its segment to eliminate spatial sweeps\r
      return toResult(toS, segIdx + 1, 1);\r
    }\r
\r
    const segSpan = Math.max(1, toS.frame - fromS.frame);\r
    const activeWindow =\r
      resolvedTransition !== undefined\r
        ? Math.min(segSpan, resolvedTransition)\r
        : segSpan;\r
    const elapsedInSeg = frame - fromS.frame;\r
    const rawU = clamp01(elapsedInSeg / activeWindow);\r
\r
    let easedU: number;\r
    if (springPreset !== undefined || bounce !== undefined) {\r
      const presetCfg = springPreset\r
        ? theme.motion.springs[springPreset]\r
        : theme.motion.springs.spatial;\r
      const springParams = resolvePerceptualSpring({\r
        durationSec: activeWindow / Math.max(1, fps),\r
        bounce: bounce ?? presetCfg.bounce,\r
      });\r
      easedU =\r
        rawU >= 1\r
          ? 1\r
          : evaluateAnalyticalSpring(elapsedInSeg / Math.max(1, fps), springParams).value;\r
    } else {\r
      const segEasing = toS.easing ?? easing;\r
      easedU = applyEasing(rawU, segEasing);\r
    }\r
\r
    const clampedColorU = clamp01(easedU);\r
    return {\r
      x: lerp(fromS.x, toS.x, easedU),\r
      y: lerp(fromS.y, toS.y, easedU),\r
      width: Math.max(0, lerp(fromS.width, toS.width, easedU)),\r
      height: Math.max(0, lerp(fromS.height, toS.height, easedU)),\r
      borderRadius: Math.max(0, lerp(fromS.borderRadius, toS.borderRadius, easedU)),\r
      rotationDeg: lerp(fromS.rotationDeg, toS.rotationDeg, easedU),\r
      scale: Math.max(0.0001, lerp(fromS.scale, toS.scale, easedU)),\r
      opacity: clamp01(lerp(fromS.opacity, toS.opacity, clampedColorU)),\r
      backgroundColor: lerpRgbColor(\r
        fromS.backgroundColor,\r
        toS.backgroundColor,\r
        clampedColorU\r
      ),\r
      borderColor: lerpRgbColor(\r
        fromS.borderColor,\r
        toS.borderColor,\r
        clampedColorU\r
      ),\r
      borderWidth: Math.max(0, lerp(fromS.borderWidth, toS.borderWidth, clampedColorU)),\r
      stateIndex: segIdx,\r
      segmentProgress: rawU,\r
    };\r
  };\r
\r
  const current = computeCurrent();\r
  const rotateSuffix =\r
    Math.abs(current.rotationDeg) > 0.005\r
      ? \` rotate(\${current.rotationDeg.toFixed(2)}deg)\`\r
      : '';\r
  const scaleSuffix =\r
    Math.abs(current.scale - 1) > 0.0005\r
      ? \` scale(\${current.scale.toFixed(4)})\`\r
      : '';\r
\r
  return (\r
    <div\r
      style={{\r
        position: 'absolute',\r
        left: 0,\r
        top: 0,\r
        width: current.width,\r
        height: current.height,\r
        borderRadius: current.borderRadius,\r
        backgroundColor: current.backgroundColor,\r
        border: \`\${current.borderWidth.toFixed(2)}px solid \${current.borderColor}\`,\r
        opacity: current.opacity,\r
        boxSizing: 'border-box',\r
        overflow: 'hidden',\r
        transform: \`translate3d(\${current.x.toFixed(2)}px, \${current.y.toFixed(2)}px, 0)\${scaleSuffix}\${rotateSuffix}\`,\r
        transformOrigin: 'center center',\r
        ...style,\r
      }}\r
    >\r
      {typeof children === 'function' ? children(current) : children}\r
    </div>\r
  );\r
};\r
`;export{e as default};