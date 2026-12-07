var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {SpringPresetName} from '../../timeline/motionMath';\r
import {\r
  BaseEffectProps,\r
  EasingPreset,\r
  useMotionProgress,\r
} from '../../timeline/useMotionProgress';\r
\r
export interface PrismSplitRevealProps extends BaseEffectProps {\r
  children: React.ReactNode;\r
  /** Initial chromatic channel separation distance in px at progress=0 (default 22). */\r
  spreadPx?: number;\r
  /** Vertical split ratio relative to spreadPx (default 0.3). */\r
  verticalRatio?: number;\r
  /** Custom two-channel optical dispersion tints (defaults to theme.effects.prismColors). */\r
  prismColors?: [string, string];\r
  /** Convergence easing or spring curve (default 'spring'). */\r
  easing?: EasingPreset;\r
  /** Perceptual spring preset used when easing='spring' (default 'snappy'). */\r
  springPreset?: SpringPresetName;\r
  /** Peak opacity of the chromatic ghost channels during flight (default 0.72). */\r
  ghostOpacity?: number;\r
}\r
\r
export const PrismSplitReveal: React.FC<PrismSplitRevealProps> = ({\r
  children,\r
  spreadPx = 22,\r
  verticalRatio = 0.3,\r
  prismColors,\r
  easing = 'spring',\r
  springPreset = 'snappy',\r
  ghostOpacity = 0.72,\r
  delayFrames,\r
  delaySec,\r
  durationFrames = 22,\r
  durationSec,\r
  intensity = 1,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;\r
\r
  const {progress} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: durationSec !== undefined ? undefined : durationFrames,\r
    durationSec,\r
    easing,\r
    springPreset,\r
    staticBehavior: resolvedStaticBehavior,\r
    disabled,\r
  });\r
\r
  if (disabled) {\r
    return <div style={{position: 'relative', ...style}}>{children}</div>;\r
  }\r
\r
  const clampedIntensity = Math.max(0, Math.min(1, intensity));\r
  const clampedProgress = Math.max(0, Math.min(1, progress));\r
  const [colorA, colorB] = prismColors ?? theme.effects.prismColors;\r
  const blendMode: React.CSSProperties['mixBlendMode'] =\r
    theme.mode === 'dark' ? 'screen' : 'multiply';\r
\r
  if (capabilities.reducedMotion) {\r
    return (\r
      <div\r
        data-prism-split="reduced"\r
        style={{\r
          position: 'relative',\r
          opacity: clampedProgress,\r
          ...style,\r
        }}\r
      >\r
        {children}\r
      </div>\r
    );\r
  }\r
\r
  const remaining = Math.max(0, 1 - clampedProgress);\r
  const offsetX = spreadPx * clampedIntensity * remaining;\r
  const offsetY = offsetX * verticalRatio;\r
  const channelFade =\r
    clampedProgress > 0.002 && remaining > 0.005\r
      ? Math.max(0, Math.min(1, ghostOpacity * Math.sin(clampedProgress * Math.PI) * clampedIntensity))\r
      : 0;\r
  const showChannels = channelFade > 0.005 && Math.abs(offsetX) > 0.25;\r
  const mainOpacity = Math.max(0, Math.min(1, clampedProgress * 1.12));\r
\r
  return (\r
    <div\r
      data-prism-split={showChannels ? 'active' : 'settled'}\r
      style={{\r
        position: 'relative',\r
        ...style,\r
      }}\r
    >\r
      {showChannels && (\r
        <>\r
          <div\r
            aria-hidden="true"\r
            data-prism-channel="0"\r
            style={{\r
              position: 'absolute',\r
              inset: 0,\r
              pointerEvents: 'none',\r
              color: colorA,\r
              textShadow: \`0 0 1px \${colorA}\`,\r
              opacity: channelFade,\r
              mixBlendMode: blendMode,\r
              transform: \`translate3d(\${(-offsetX).toFixed(2)}px, \${(-offsetY).toFixed(2)}px, 0)\`,\r
              willChange: 'transform, opacity',\r
            }}\r
          >\r
            {children}\r
          </div>\r
          <div\r
            aria-hidden="true"\r
            data-prism-channel="1"\r
            style={{\r
              position: 'absolute',\r
              inset: 0,\r
              pointerEvents: 'none',\r
              color: colorB,\r
              textShadow: \`0 0 1px \${colorB}\`,\r
              opacity: channelFade,\r
              mixBlendMode: blendMode,\r
              transform: \`translate3d(\${offsetX.toFixed(2)}px, \${offsetY.toFixed(2)}px, 0)\`,\r
              willChange: 'transform, opacity',\r
            }}\r
          >\r
            {children}\r
          </div>\r
        </>\r
      )}\r
      <div\r
        style={{\r
          position: 'relative',\r
          zIndex: 1,\r
          opacity: mainOpacity,\r
        }}\r
      >\r
        {children}\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};