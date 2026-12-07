var e=`import React from 'react';\r
import {useRenderCapabilities} from '../runtime/RenderCapabilitiesContext';\r
import {useVideoTheme} from '../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../timeline/TimelineContext';\r
import {toRgba} from '../kernel/colorUtils';\r
import {applyEasing, NonSpringEasingPreset} from '../timeline/motionMath';\r
import {BaseEffectProps, useMotionProgress} from '../timeline/useMotionProgress';\r
\r
export type ShimmerSheenMode = 'loop' | 'impulse';\r
\r
export interface ShimmerSheenProps extends BaseEffectProps {\r
  children?: React.ReactNode;\r
  /** 'loop' sweeps periodically across the surface; 'impulse' sweeps once at delay/duration. */\r
  mode?: ShimmerSheenMode;\r
  /** Sweep band angle in degrees (default 115deg diagonal). */\r
  angleDeg?: number;\r
  /** Width of the illuminated sheen band as a percentage of the container width (default 34). */\r
  bandWidthPct?: number;\r
  /** Cycle period in frames when mode='loop'. */\r
  periodFrames?: number;\r
  /** Cycle period in seconds when mode='loop' (default 3s). */\r
  periodSec?: number;\r
  /** Fraction of each loop cycle kept dark/resting between sweeps (0..0.85, default 0.45). */\r
  pauseRatio?: number;\r
  /** Specular sheen color (defaults to theme.effects.sheenColor). */\r
  color?: string;\r
  /** Border radius matching the wrapped container. */\r
  borderRadius?: number;\r
  /** Easing curve across each active sweep pass. */\r
  easing?: NonSpringEasingPreset | ((t: number) => number);\r
  /** Z-index of the sheen layer over children. */\r
  zIndex?: number;\r
}\r
\r
export const ShimmerSheen: React.FC<ShimmerSheenProps> = ({\r
  children,\r
  mode = 'loop',\r
  angleDeg = 115,\r
  bandWidthPct = 34,\r
  periodFrames,\r
  periodSec,\r
  pauseRatio = 0.45,\r
  color,\r
  borderRadius = 0,\r
  easing = 'editorialOut',\r
  zIndex = 2,\r
  delayFrames,\r
  delaySec,\r
  durationFrames = 26,\r
  durationSec,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const frame = useSafeFrame();\r
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();\r
\r
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;\r
  const clampedIntensity = Math.max(0, Math.min(1, intensity));\r
  const resolvedDelay = resolveTimingFrames({\r
    frames: delayFrames,\r
    seconds: delaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
  const resolvedPeriod = Math.max(\r
    1,\r
    resolveTimingFrames({\r
      frames: periodFrames,\r
      seconds: periodSec,\r
      fps,\r
      fallbackFrames: Math.round(fps * 3),\r
    })\r
  );\r
\r
  const {progress: impulseProgress} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: durationSec !== undefined ? undefined : durationFrames,\r
    durationSec,\r
    easing: 'linear',\r
    staticBehavior: resolvedStaticBehavior,\r
    disabled: disabled || mode !== 'impulse',\r
  });\r
\r
  const suppressSheen =\r
    disabled ||\r
    capabilities.reducedMotion ||\r
    clampedIntensity <= 0 ||\r
    (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled');\r
\r
  let sweepProgress = -1;\r
  let sweepOpacity = 0;\r
\r
  if (!suppressSheen) {\r
    if (mode === 'impulse') {\r
      if (isStatic && !hasExplicitFrame) {\r
        if (resolvedStaticBehavior === 'rest') {\r
          sweepProgress = 0.36;\r
          sweepOpacity = 0.65 * clampedIntensity;\r
        }\r
      } else if (impulseProgress > 0 && impulseProgress < 1) {\r
        sweepProgress = applyEasing(impulseProgress, easing);\r
        sweepOpacity = Math.sin(impulseProgress * Math.PI) * clampedIntensity;\r
      }\r
    } else {\r
      if (isStatic && !hasExplicitFrame) {\r
        sweepProgress = resolvedStaticBehavior === 'rest' ? 0.34 : 0.42;\r
        sweepOpacity = 0.72 * clampedIntensity;\r
      } else {\r
        const localFrame = frame - resolvedDelay;\r
        if (localFrame >= 0) {\r
          const cyclePhase = (localFrame % resolvedPeriod) / resolvedPeriod;\r
          const clampedPause = Math.max(0, Math.min(0.85, pauseRatio));\r
          const activeRatio = Math.max(0.1, 1 - clampedPause);\r
          if (cyclePhase < activeRatio) {\r
            const rawT = cyclePhase / activeRatio;\r
            sweepProgress = applyEasing(rawT, easing);\r
            sweepOpacity = Math.sin(rawT * Math.PI) * clampedIntensity;\r
          }\r
        }\r
      }\r
    }\r
  }\r
\r
  const baseColor = color ?? theme.effects.sheenColor;\r
  const edgeFade = toRgba(baseColor, 0);\r
  const safeBandWidth = Math.max(12, Math.min(85, bandWidthPct));\r
  const translateXPct = -120 + sweepProgress * 240;\r
\r
  const sheenOverlay =\r
    sweepProgress >= 0 && sweepOpacity > 0.002 ? (\r
      <div\r
        aria-hidden="true"\r
        data-shimmer-sheen-active="true"\r
        style={{\r
          position: 'absolute',\r
          inset: '-25%',\r
          pointerEvents: 'none',\r
          zIndex,\r
          opacity: Math.max(0, Math.min(1, sweepOpacity)),\r
          transform: \`translate3d(\${translateXPct.toFixed(2)}%, 0, 0)\`,\r
          background: \`linear-gradient(\${angleDeg}deg, \${edgeFade} \${50 - safeBandWidth / 2}%, \${baseColor} 50%, \${edgeFade} \${50 + safeBandWidth / 2}%)\`,\r
          mixBlendMode: theme.mode === 'dark' ? 'screen' : 'normal',\r
          willChange: 'transform, opacity',\r
        }}\r
      />\r
    ) : null;\r
\r
  if (children === undefined || children === null) {\r
    return (\r
      <div\r
        aria-hidden="true"\r
        style={{\r
          position: 'absolute',\r
          inset: 0,\r
          overflow: 'hidden',\r
          pointerEvents: 'none',\r
          borderRadius,\r
          ...style,\r
        }}\r
      >\r
        {sheenOverlay}\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <div\r
      style={{\r
        position: 'relative',\r
        overflow: 'hidden',\r
        borderRadius,\r
        ...style,\r
      }}\r
    >\r
      <div style={{position: 'relative', zIndex: 1}}>{children}</div>\r
      {sheenOverlay}\r
    </div>\r
  );\r
};\r
`;export{e as default};