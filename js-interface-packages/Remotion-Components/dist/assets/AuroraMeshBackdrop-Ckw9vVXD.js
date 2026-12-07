var e=`import React from 'react';\r
import {random} from 'remotion';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {useDeterministicSeed} from '../../runtime/SeedContext';\r
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import {getRelativeLuminance, toRgba} from '../../kernel/colorUtils';\r
import {BaseEffectProps} from '../../timeline/useMotionProgress';\r
\r
export type AuroraMeshVariant = 'orbs' | 'ribbons' | 'spotlight-wash';\r
\r
export interface AuroraMeshBackdropProps extends BaseEffectProps {\r
  /** Visual topology ('orbs' isotropic glow, 'ribbons' tilted ellipses, 'spotlight-wash' top studio wash). */\r
  variant?: AuroraMeshVariant;\r
  palette?: string[];\r
  periodFrames?: number;\r
  periodSec?: number;\r
  speed?: number;\r
  baseOpacity?: number;\r
  /** Attenuates central focal area (0..0.9) so foreground titles and LaTeX remain crisp. */\r
  quietCenter?: number;\r
  /** Overall orientation angle in degrees for 'ribbons' variant (default -24). */\r
  angleDeg?: number;\r
  zIndex?: number;\r
}\r
\r
export const AuroraMeshBackdrop: React.FC<AuroraMeshBackdropProps> = ({\r
  variant = 'orbs',\r
  palette,\r
  periodFrames,\r
  periodSec,\r
  speed = 1,\r
  baseOpacity,\r
  quietCenter = 0,\r
  angleDeg = -24,\r
  zIndex = STAGE_Z_LAYERS.backdrop,\r
  delayFrames,\r
  delaySec,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  seed,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const resolvedSeed = useDeterministicSeed(seed, 'aurora-mesh');\r
  const frame = useSafeFrame();\r
  const {\r
    width: canvasWidth,\r
    height: canvasHeight,\r
    fps,\r
    isStatic,\r
    hasExplicitFrame,\r
  } = useSafeVideoConfig();\r
\r
  const resolvedQuality = quality ?? capabilities.quality;\r
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;\r
\r
  const resolvedDelay = resolveTimingFrames({\r
    frames: delayFrames,\r
    seconds: delaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
  const resolvedPeriod = resolveTimingFrames({\r
    frames: periodFrames,\r
    seconds: periodSec,\r
    fps,\r
    fallbackFrames: 240,\r
  });\r
\r
  if (disabled) {\r
    return null;\r
  }\r
\r
  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled') {\r
    return null;\r
  }\r
\r
  const colors =\r
    palette && palette.length > 0\r
      ? palette\r
      : theme.effects?.auroraPalette ?? theme.colors.seriesPalette.slice(0, 3);\r
\r
  const clampedIntensity = Math.max(0, Math.min(1, intensity));\r
  const bgLuminance = getRelativeLuminance(theme.colors.background);\r
  const defaultAlpha =\r
    theme.mode === 'dark'\r
      ? bgLuminance < 0.015\r
        ? 0.18\r
        : 0.28\r
      : bgLuminance > 0.92\r
        ? 0.12\r
        : 0.17;\r
  const resolvedAlpha = (baseOpacity ?? defaultAlpha) * clampedIntensity;\r
\r
  const freezeDrift =\r
    (isStatic && !hasExplicitFrame) || capabilities.reducedMotion;\r
  const effectiveFrame = freezeDrift\r
    ? resolvedPeriod * 0.25\r
    : Math.max(0, frame - resolvedDelay) * speed;\r
  const safePeriod = Math.max(1, resolvedPeriod);\r
  const theta = (effectiveFrame / safePeriod) * Math.PI * 2;\r
\r
  const orbCount =\r
    variant === 'spotlight-wash'\r
      ? Math.min(2, colors.length)\r
      : resolvedQuality === 'fast'\r
        ? 2\r
        : Math.min(4, Math.max(3, colors.length));\r
\r
  const orbs = Array.from({length: orbCount}, (_, idx) => {\r
    const color = colors[idx % colors.length];\r
    const baseX =\r
      variant === 'spotlight-wash'\r
        ? 30 + idx * 40\r
        : 20 + random(\`\${resolvedSeed}-bx-\${idx}\`) * 60;\r
    const baseY =\r
      variant === 'spotlight-wash'\r
        ? 14 + idx * 10\r
        : 20 + random(\`\${resolvedSeed}-by-\${idx}\`) * 60;\r
    const ampX =\r
      variant === 'spotlight-wash'\r
        ? 6 + idx * 4\r
        : 12 + random(\`\${resolvedSeed}-ax-\${idx}\`) * 16;\r
    const ampY =\r
      variant === 'spotlight-wash'\r
        ? 4 + idx * 3\r
        : 10 + random(\`\${resolvedSeed}-ay-\${idx}\`) * 14;\r
    const phaseX = random(\`\${resolvedSeed}-px-\${idx}\`) * Math.PI * 2;\r
    const phaseY = random(\`\${resolvedSeed}-py-\${idx}\`) * Math.PI * 2;\r
    const freqX = idx % 2 === 0 ? 1 : 2;\r
    const freqY = idx % 2 === 0 ? 2 : 1;\r
\r
    const cxPct = baseX + ampX * Math.sin(theta * freqX + phaseX);\r
    const cyPct = baseY + ampY * Math.cos(theta * freqY + phaseY);\r
    const pxX = (cxPct / 100) * canvasWidth;\r
    const pxY = (cyPct / 100) * canvasHeight;\r
\r
    const widthPct =\r
      variant === 'ribbons'\r
        ? 92 + (idx % 2) * 16\r
        : variant === 'spotlight-wash'\r
          ? 78\r
          : 66 + (idx % 3) * 10;\r
    const heightPct =\r
      variant === 'ribbons'\r
        ? 34 + (idx % 3) * 8\r
        : variant === 'spotlight-wash'\r
          ? 54\r
          : widthPct;\r
    const rot =\r
      variant === 'ribbons'\r
        ? angleDeg + (idx % 2 === 0 ? 8 : -10) + Math.sin(theta + idx) * 4\r
        : 0;\r
\r
    return {\r
      key: \`aurora-orb-\${idx}\`,\r
      pxX,\r
      pxY,\r
      widthPct,\r
      heightPct,\r
      rot,\r
      color,\r
    };\r
  });\r
\r
  const safeQuiet = Math.max(0, Math.min(0.9, quietCenter));\r
  const transparentZero = toRgba(theme.colors.background, 0);\r
\r
  return (\r
    <div\r
      aria-hidden="true"\r
      data-aurora-variant={variant}\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        pointerEvents: 'none',\r
        overflow: 'hidden',\r
        zIndex,\r
        ...style,\r
      }}\r
    >\r
      {orbs.map((orb) => {\r
        const c1 = toRgba(orb.color, resolvedAlpha);\r
        const c2 = toRgba(orb.color, resolvedAlpha * 0.56);\r
        const c3 = toRgba(orb.color, resolvedAlpha * 0.2);\r
        const c4 = toRgba(orb.color, 0);\r
        const shapeTerm =\r
          variant === 'ribbons' ? 'ellipse 50% 42%' : 'circle';\r
\r
        return (\r
          <div\r
            key={orb.key}\r
            data-aurora-orb="true"\r
            style={{\r
              position: 'absolute',\r
              left: 0,\r
              top: 0,\r
              width: \`\${orb.widthPct}%\`,\r
              height: \`\${orb.heightPct}%\`,\r
              transform: \`translate3d(\${orb.pxX.toFixed(2)}px, \${orb.pxY.toFixed(2)}px, 0) translate3d(-50%, -50%, 0)\${\r
                Math.abs(orb.rot) > 0.05 ? \` rotate(\${orb.rot.toFixed(2)}deg)\` : ''\r
              }\`,\r
              background: \`radial-gradient(\${shapeTerm} at 50% 50%, \${c1} 0%, \${c2} 28%, \${c3} 52%, \${c4} 76%)\`,\r
              mixBlendMode:\r
                resolvedQuality === 'high' && theme.mode === 'dark'\r
                  ? 'screen'\r
                  : 'normal',\r
              willChange: 'transform',\r
            }}\r
          />\r
        );\r
      })}\r
      {safeQuiet > 0.01 && (\r
        <div\r
          aria-hidden="true"\r
          style={{\r
            position: 'absolute',\r
            inset: 0,\r
            pointerEvents: 'none',\r
            background: \`radial-gradient(ellipse 46% 42% at 50% 50%, \${toRgba(\r
              theme.colors.background,\r
              safeQuiet * 0.72\r
            )} 0%, \${toRgba(theme.colors.background, safeQuiet * 0.28)} 52%, \${transparentZero} 85%)\`,\r
          }}\r
        />\r
      )}\r
    </div>\r
  );\r
};\r
`;export{e as default};