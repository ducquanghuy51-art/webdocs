var e=`import React from 'react';\r
import {toRgba} from '../kernel/colorUtils';\r
import {Latex} from './Latex';\r
import {useRenderCapabilities} from '../runtime/RenderCapabilitiesContext';\r
import {useVideoTheme} from '../runtime/ThemeContext';\r
import {\r
  BaseEffectProps,\r
  EasingPreset,\r
  NonSpringEasingPreset,\r
  RateFunctionName,\r
  useMotionProgress,\r
} from '../timeline/useMotionProgress';\r
\r
export type EquationSweepMode = 'reveal' | 'sweep-highlight' | 'dual-wave';\r
\r
export interface EquationSweepProps extends BaseEffectProps {\r
  /** LaTeX equation string (rendered safely via <Latex> with trust: false). */\r
  latex?: string;\r
  displayMode?: boolean;\r
  fontSize?: number;\r
  color?: string;\r
  /** Optional custom equation node (used when \`latex\` is omitted). */\r
  children?: React.ReactNode;\r
  mode?: EquationSweepMode;\r
  direction?: 'ltr' | 'rtl';\r
  /** Width of the luminous scan beam in pixels. */\r
  beamWidthPx?: number;\r
  beamColor?: string;\r
  /** Base opacity of unread terms in \`'sweep-highlight'\` mode. */\r
  dimBaseOpacity?: number;\r
  easing?: EasingPreset | ((t: number) => number);\r
  rateFunction?: RateFunctionName | ((t: number) => number);\r
  outFrames?: number;\r
  outSec?: number;\r
  totalFrames?: number;\r
  totalSec?: number;\r
  exit?: 'auto' | 'none';\r
  exitEasing?: NonSpringEasingPreset | ((t: number) => number);\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
export const EquationSweep: React.FC<EquationSweepProps> = ({\r
  latex,\r
  displayMode = false,\r
  fontSize,\r
  color,\r
  children,\r
  mode = 'reveal',\r
  direction = 'ltr',\r
  beamWidthPx = 44,\r
  beamColor,\r
  dimBaseOpacity = 0.28,\r
  easing = 'editorialOut',\r
  rateFunction,\r
  outFrames,\r
  outSec,\r
  totalFrames,\r
  totalSec,\r
  exit,\r
  exitEasing,\r
  delayFrames,\r
  delaySec,\r
  durationFrames = 28,\r
  durationSec,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const resolvedQuality = quality ?? capabilities.quality;\r
\r
  const {progress} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: durationSec !== undefined ? undefined : durationFrames,\r
    durationSec,\r
    easing,\r
    rateFunction,\r
    outFrames,\r
    outSec,\r
    totalFrames,\r
    totalSec,\r
    exit,\r
    exitEasing,\r
    staticBehavior,\r
    disabled,\r
  });\r
\r
  const resolvedColor = color ?? theme.colors.textPrimary;\r
  const resolvedBeamColor = beamColor ?? theme.colors.accent;\r
  const clampedIntensity = clamp01(intensity);\r
  const clampedProgress = clamp01(progress);\r
\r
  const equationNode = latex ? (\r
    <Latex\r
      latex={latex}\r
      displayMode={displayMode}\r
      fontSize={fontSize}\r
      color={resolvedColor}\r
    />\r
  ) : (\r
    children\r
  );\r
\r
  if (disabled || capabilities.reducedMotion) {\r
    return (\r
      <span\r
        style={{\r
          position: 'relative',\r
          display: displayMode ? 'block' : 'inline-block',\r
          opacity: disabled ? 1 : clampedProgress,\r
          ...style,\r
        }}\r
      >\r
        {equationNode}\r
      </span>\r
    );\r
  }\r
\r
  const pct = clampedProgress * 100;\r
  const isLtr = direction === 'ltr';\r
\r
  // Reveal / dual-wave: progressive directional clip-path with leading laser beam\r
  if (mode === 'reveal' || mode === 'dual-wave') {\r
    const clip = isLtr\r
      ? \`inset(-12% \${(100 - pct).toFixed(2)}% -12% 0%)\`\r
      : \`inset(-12% 0% -12% \${(100 - pct).toFixed(2)}%)\`;\r
\r
    const beamAlpha =\r
      clampedProgress > 0.01 && clampedProgress < 0.985\r
        ? Math.sin(Math.PI * clampedProgress) * 0.9 * clampedIntensity\r
        : 0;\r
    const showBeam = beamAlpha > 0.01 && resolvedQuality !== 'fast';\r
    const edgeLeftPct = isLtr ? pct : 100 - pct;\r
\r
    return (\r
      <span\r
        style={{\r
          position: 'relative',\r
          display: displayMode ? 'inline-block' : 'inline-flex',\r
          alignItems: 'center',\r
          ...style,\r
        }}\r
      >\r
        <span style={{clipPath: clip, display: 'inline-block'}}>\r
          {equationNode}\r
        </span>\r
\r
        {showBeam && (\r
          <span\r
            aria-hidden="true"\r
            style={{\r
              position: 'absolute',\r
              top: '-10%',\r
              bottom: '-10%',\r
              left: \`\${edgeLeftPct.toFixed(2)}%\`,\r
              width: beamWidthPx,\r
              transform: 'translateX(-50%)',\r
              opacity: beamAlpha,\r
              pointerEvents: 'none',\r
              background: \`linear-gradient(90deg, \${toRgba(resolvedBeamColor, 0)} 0%, \${toRgba(resolvedBeamColor, 0.55)} 50%, \${toRgba(resolvedBeamColor, 0)} 100%)\`,\r
              mixBlendMode: theme.mode === 'dark' ? 'screen' : 'multiply',\r
            }}\r
          />\r
        )}\r
      </span>\r
    );\r
  }\r
\r
  // 'sweep-highlight': base equation visible at dimBaseOpacity, swept terms lit up in full color + highlight halo\r
  const activeEquationNode = latex ? (\r
    <Latex\r
      latex={latex}\r
      displayMode={displayMode}\r
      fontSize={fontSize}\r
      color={resolvedBeamColor}\r
    />\r
  ) : (\r
    children\r
  );\r
\r
  const activeClip = isLtr\r
    ? \`inset(-12% \${(100 - pct).toFixed(2)}% -12% 0%)\`\r
    : \`inset(-12% 0% -12% \${(100 - pct).toFixed(2)}%)\`;\r
  const sweepBandWidth = Math.max(18, beamWidthPx);\r
  const bandPosPct = isLtr ? pct : 100 - pct;\r
  const bandOpacity =\r
    clampedProgress > 0.01 && clampedProgress < 0.99 && resolvedQuality !== 'fast'\r
      ? Math.sin(Math.PI * clampedProgress) * 0.65 * clampedIntensity\r
      : 0;\r
\r
  return (\r
    <span\r
      style={{\r
        position: 'relative',\r
        display: displayMode ? 'inline-block' : 'inline-flex',\r
        alignItems: 'center',\r
        ...style,\r
      }}\r
    >\r
      <span style={{opacity: dimBaseOpacity, display: 'inline-block'}}>\r
        {equationNode}\r
      </span>\r
      <span\r
        aria-hidden="true"\r
        style={{\r
          position: 'absolute',\r
          inset: 0,\r
          clipPath: activeClip,\r
          display: 'inline-block',\r
          pointerEvents: 'none',\r
        }}\r
      >\r
        {activeEquationNode}\r
      </span>\r
      {bandOpacity > 0.01 && (\r
        <span\r
          aria-hidden="true"\r
          style={{\r
            position: 'absolute',\r
            top: '-12%',\r
            bottom: '-12%',\r
            left: \`\${bandPosPct.toFixed(2)}%\`,\r
            width: sweepBandWidth,\r
            transform: 'translateX(-50%)',\r
            opacity: bandOpacity,\r
            borderRadius: 999,\r
            pointerEvents: 'none',\r
            background: \`linear-gradient(90deg, \${toRgba(resolvedBeamColor, 0)} 0%, \${toRgba(resolvedBeamColor, 0.35)} 50%, \${toRgba(resolvedBeamColor, 0)} 100%)\`,\r
          }}\r
        />\r
      )}\r
    </span>\r
  );\r
};\r
`;export{e as default};