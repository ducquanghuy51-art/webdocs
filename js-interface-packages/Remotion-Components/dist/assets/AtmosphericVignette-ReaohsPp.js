var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {toRgba} from '../../kernel/colorUtils';\r
import {\r
  BaseEffectProps,\r
  useMotionProgress,\r
} from '../../timeline/useMotionProgress';\r
\r
export interface AtmosphericVignetteProps extends BaseEffectProps {\r
  /** Focal clear center [x%, y%] allowing asymmetrical framing around SplitFrame subjects (default [50, 50]). */\r
  focusCenter?: [number, number];\r
  /** Inner clear radius percentage before peripheral vignette falloff starts (default 42). */\r
  innerRadiusPct?: number;\r
  /** Outer radius percentage where full vignette color is reached (default 98). */\r
  outerRadiusPct?: number;\r
  /** Edge vignette color (defaults to theme.effects.vignetteColor). */\r
  color?: string;\r
  /** Optional subtle ambient corner studio glow color. */\r
  cornerGlowColor?: string;\r
  /** Position [x%, y%] of optional corner studio glow (default [14, 14]). */\r
  cornerGlowPosition?: [number, number];\r
  /** Stacking z-index (defaults to STAGE_Z_LAYERS.atmosphere). */\r
  zIndex?: number;\r
}\r
\r
export const AtmosphericVignette: React.FC<AtmosphericVignetteProps> = ({\r
  focusCenter = [50, 50],\r
  innerRadiusPct = 42,\r
  outerRadiusPct = 98,\r
  color,\r
  cornerGlowColor,\r
  cornerGlowPosition = [14, 14],\r
  zIndex = STAGE_Z_LAYERS.atmosphere,\r
  delayFrames = 0,\r
  delaySec,\r
  durationFrames = 0,\r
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
    easing: 'editorialOut',\r
    staticBehavior: resolvedStaticBehavior,\r
    disabled,\r
  });\r
\r
  if (disabled) {\r
    return null;\r
  }\r
\r
  const clampedIntensity = Math.max(0, Math.min(1, intensity));\r
  if (clampedIntensity <= 0.002) {\r
    return null;\r
  }\r
\r
  const baseColor = color ?? theme.effects.vignetteColor;\r
  const transparentEdge = toRgba(baseColor, 0);\r
  const safeInner = Math.max(0, Math.min(90, innerRadiusPct));\r
  const safeOuter = Math.max(safeInner + 5, Math.min(140, outerRadiusPct));\r
  const midStop = safeInner + (safeOuter - safeInner) * 0.55;\r
  const midTint = toRgba(baseColor, 0.42);\r
\r
  const [fx, fy] = focusCenter;\r
  const vignetteGradient = \`radial-gradient(ellipse at \${fx}% \${fy}%, \${transparentEdge} \${safeInner}%, \${midTint} \${midStop.toFixed(1)}%, \${baseColor} \${safeOuter}%)\`;\r
\r
  const layers: string[] = [vignetteGradient];\r
  if (cornerGlowColor) {\r
    const [gx, gy] = cornerGlowPosition;\r
    layers.unshift(\r
      \`radial-gradient(circle at \${gx}% \${gy}%, \${toRgba(cornerGlowColor, 0.22)} 0%, \${toRgba(cornerGlowColor, 0)} 56%)\`\r
    );\r
  }\r
\r
  return (\r
    <div\r
      aria-hidden="true"\r
      data-atmospheric-vignette="true"\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        pointerEvents: 'none',\r
        zIndex,\r
        opacity: Math.max(0, Math.min(1, progress * clampedIntensity)),\r
        background: layers.join(', '),\r
        ...style,\r
      }}\r
    />\r
  );\r
};\r
`;export{e as default};