var e=`import React from 'react';\r
import {useRenderCapabilities} from '../runtime/RenderCapabilitiesContext';\r
import {useVideoTheme} from '../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../timeline/TimelineContext';\r
import {toRgba} from '../kernel/colorUtils';\r
import {\r
  BaseEffectProps,\r
  EasingPreset,\r
  useMotionProgress,\r
} from '../timeline/useMotionProgress';\r
import {computeFresnelSheenParams} from '../effects/opticsMath';\r
import {GlassElevation, GlassSurface} from './GlassSurface';\r
import {ShimmerSheenMode} from './ShimmerSheen';\r
\r
export type TiltCardMode = 'float' | 'entrance';\r
\r
export interface TiltCard3DProps extends BaseEffectProps {\r
  children: React.ReactNode;\r
  mode?: TiltCardMode;\r
  perspective?: number;\r
  maxRotateX?: number;\r
  maxRotateY?: number;\r
  tiltX?: number;\r
  tiltY?: number;\r
  fromRotateX?: number;\r
  fromRotateY?: number;\r
  periodFrames?: number;\r
  periodSec?: number;\r
  easing?: EasingPreset;\r
  showSheen?: boolean;\r
  glass?: boolean;\r
  /** Depth elevation preset mapped to theme.effects.elevationShadows. */\r
  elevation?: GlassElevation;\r
  /** Enables 45deg Liquid Glass edge rim light modulated by Fresnel tilt intensity. */\r
  rimLight?: boolean;\r
  /** Enables optional ShimmerSheen light pass across the card face. */\r
  shimmer?: boolean;\r
  /** ShimmerSheen mode when shimmer=true. */\r
  shimmerMode?: ShimmerSheenMode;\r
  /** Frost noise opacity when glass=true at quality='high'. */\r
  frostNoiseOpacity?: number;\r
  borderRadius?: number;\r
  padding?: number;\r
}\r
\r
export const TiltCard3D: React.FC<TiltCard3DProps> = ({\r
  children,\r
  mode = 'float',\r
  perspective = 1200,\r
  maxRotateX = 5,\r
  maxRotateY = 7,\r
  tiltX = 0,\r
  tiltY = 0,\r
  fromRotateX = 14,\r
  fromRotateY = -16,\r
  periodFrames,\r
  periodSec,\r
  easing = 'spring',\r
  showSheen = true,\r
  glass = true,\r
  elevation = 'lg',\r
  rimLight = true,\r
  shimmer = false,\r
  shimmerMode = 'impulse',\r
  frostNoiseOpacity = 0,\r
  borderRadius = 20,\r
  padding = 0,\r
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
  const frame = useSafeFrame();\r
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();\r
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
    fallbackFrames: 150,\r
  });\r
\r
  const {progress} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: durationSec !== undefined ? undefined : durationFrames,\r
    durationSec,\r
    easing,\r
    staticBehavior: resolvedStaticBehavior,\r
    disabled,\r
  });\r
\r
  if (disabled) {\r
    return (\r
      <div\r
        style={{\r
          borderRadius,\r
          padding,\r
          ...style,\r
        }}\r
      >\r
        {children}\r
      </div>\r
    );\r
  }\r
\r
  const clampedIntensity = Math.max(0, Math.min(1, intensity));\r
  let rotX = tiltX;\r
  let rotY = tiltY;\r
  let cardOpacity = 1;\r
\r
  if (capabilities.reducedMotion) {\r
    rotX = tiltX;\r
    rotY = tiltY;\r
    cardOpacity = frame - resolvedDelay >= 0 ? 1 : 0;\r
  } else if (mode === 'entrance') {\r
    rotX = fromRotateX + (tiltX - fromRotateX) * progress;\r
    rotY = fromRotateY + (tiltY - fromRotateY) * progress;\r
    cardOpacity = Math.max(0, Math.min(1, progress * 1.15));\r
  } else {\r
    const effectiveFrame =\r
      isStatic && !hasExplicitFrame\r
        ? resolvedPeriod * 0.2\r
        : Math.max(0, frame - resolvedDelay);\r
    const theta = (effectiveFrame / Math.max(1, resolvedPeriod)) * Math.PI * 2;\r
    rotX = tiltX + Math.sin(theta) * maxRotateX * clampedIntensity;\r
    rotY = tiltY + Math.cos(theta) * maxRotateY * clampedIntensity;\r
  }\r
\r
  const {sheenX, sheenY, specularIntensity, fresnelRim} =\r
    computeFresnelSheenParams(rotX, rotY);\r
  const sheenColor = theme.effects.sheenColor;\r
  const dynamicSheenFade = toRgba(sheenColor, 0);\r
  const sheenBoostOpacity = Math.max(0.55, Math.min(1, 0.55 + specularIntensity * 0.5));\r
  const modulatedRimIntensity = Math.max(0.35, Math.min(1, 0.55 + fresnelRim * 1.35));\r
\r
  const sheenOverlay = showSheen ? (\r
    <div\r
      aria-hidden="true"\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        pointerEvents: 'none',\r
        opacity: sheenBoostOpacity,\r
        background: \`radial-gradient(circle at \${sheenX.toFixed(1)}% \${sheenY.toFixed(1)}%, \${sheenColor} 0%, \${dynamicSheenFade} 62%)\`,\r
        zIndex: 2,\r
      }}\r
    />\r
  ) : null;\r
\r
  const transformStyle: React.CSSProperties = {\r
    position: 'relative',\r
    overflow: 'hidden',\r
    borderRadius,\r
    opacity: cardOpacity,\r
    transform: \`rotateX(\${rotX.toFixed(2)}deg) rotateY(\${rotY.toFixed(2)}deg) translate3d(0, 0, 0)\`,\r
    transformStyle: 'preserve-3d',\r
  };\r
\r
  return (\r
    <div\r
      style={{\r
        perspective: \`\${perspective}px\`,\r
        transformStyle: 'preserve-3d',\r
        ...style,\r
      }}\r
    >\r
      {glass ? (\r
        <GlassSurface\r
          elevation={elevation}\r
          borderRadius={borderRadius}\r
          padding={0}\r
          rimLight={rimLight}\r
          rimIntensity={modulatedRimIntensity}\r
          frostNoiseOpacity={frostNoiseOpacity}\r
          sheen={shimmer}\r
          sheenMode={shimmerMode}\r
          delayFrames={delayFrames}\r
          delaySec={delaySec}\r
          durationFrames={durationFrames}\r
          durationSec={durationSec}\r
          intensity={intensity}\r
          quality={resolvedQuality}\r
          staticBehavior={resolvedStaticBehavior}\r
          style={transformStyle}\r
        >\r
          {sheenOverlay}\r
          <div style={{position: 'relative', zIndex: 1, padding}}>{children}</div>\r
        </GlassSurface>\r
      ) : (\r
        <div\r
          style={{\r
            padding,\r
            boxShadow:\r
              elevation === 'flat'\r
                ? undefined\r
                : theme.effects.elevationShadows[elevation],\r
            ...transformStyle,\r
          }}\r
        >\r
          {sheenOverlay}\r
          <div style={{position: 'relative', zIndex: 1}}>{children}</div>\r
        </div>\r
      )}\r
    </div>\r
  );\r
};\r
`;export{e as default};