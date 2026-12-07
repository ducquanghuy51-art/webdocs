var e=`import React from 'react';\r
import {useRenderCapabilities} from '../runtime/RenderCapabilitiesContext';\r
import {useVideoTheme} from '../runtime/ThemeContext';\r
import {toRgba} from '../kernel/colorUtils';\r
import {BaseEffectProps} from '../timeline/useMotionProgress';\r
import {useSvgId} from '../kernel/useSvgId';\r
import {ShimmerSheen, ShimmerSheenMode} from './ShimmerSheen';\r
\r
export type GlassElevation = 'flat' | 'sm' | 'md' | 'lg' | 'floating';\r
\r
export interface GlassSurfaceProps extends BaseEffectProps {\r
  children: React.ReactNode;\r
  /** Depth elevation level mapped directly to theme.effects.elevationShadows. */\r
  elevation?: GlassElevation;\r
  borderRadius?: number;\r
  padding?: number;\r
  /** Renders subtle 45deg Liquid Glass specular top-left rim bevel and bottom-right shadow rim. */\r
  rimLight?: boolean;\r
  /** Rim highlight intensity multiplier (0..1). */\r
  rimIntensity?: number;\r
  /** Subtle tactile glass grain texture opacity (only rendered at quality='high' when > 0). */\r
  frostNoiseOpacity?: number;\r
  /** Optional automated ShimmerSheen light pass across the glass panel. */\r
  sheen?: boolean;\r
  /** ShimmerSheen animation mode when sheen=true. */\r
  sheenMode?: ShimmerSheenMode;\r
  /** Explicit surface background override. */\r
  backgroundColor?: string;\r
  /** Explicit border color override. */\r
  borderColor?: string;\r
}\r
\r
function scaleColorAlpha(colorStr: string, factor: number): string {\r
  if (factor >= 0.999) {\r
    return colorStr;\r
  }\r
  const match = colorStr.match(\r
    /^rgba?\\(\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)(?:\\s*,\\s*([0-9.]+))?\\s*\\)$/i\r
  );\r
  if (!match) {\r
    return toRgba(colorStr, factor);\r
  }\r
  const baseAlpha = match[4] !== undefined ? Number(match[4]) : 1;\r
  const scaled = Math.max(0, Math.min(1, baseAlpha * factor));\r
  return \`rgba(\${match[1]}, \${match[2]}, \${match[3]}, \${scaled.toFixed(3)})\`;\r
}\r
\r
export const GlassSurface: React.FC<GlassSurfaceProps> = ({\r
  children,\r
  elevation = 'md',\r
  borderRadius = 18,\r
  padding = 24,\r
  rimLight = true,\r
  rimIntensity = 1,\r
  frostNoiseOpacity = 0,\r
  sheen = false,\r
  sheenMode = 'impulse',\r
  backgroundColor,\r
  borderColor,\r
  delayFrames,\r
  delaySec,\r
  durationFrames,\r
  durationSec,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const frostFilterId = useSvgId('glass-frost');\r
\r
  const resolvedQuality = quality ?? capabilities.quality;\r
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;\r
\r
  if (disabled) {\r
    return (\r
      <div\r
        style={{\r
          position: 'relative',\r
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
  const isFast = resolvedQuality === 'fast';\r
  const resolvedBg =\r
    backgroundColor ?? (isFast ? theme.effects.glassFallbackBg : theme.effects.glassBg);\r
  const resolvedBorder = borderColor ?? theme.effects.glassBorder;\r
  const blurPx = theme.effects.glassBlurPx;\r
\r
  const clampedRim = Math.max(0, Math.min(1, rimIntensity * Math.max(0, Math.min(1, intensity))));\r
  const rimTop = scaleColorAlpha(theme.effects.glassRimTopLeft, clampedRim);\r
  const rimBottom = scaleColorAlpha(theme.effects.glassRimBottomRight, clampedRim);\r
  const rimShadow =\r
    rimLight && clampedRim > 0.01\r
      ? \`inset 1px 1px 0 \${rimTop}, inset -1px -1px 0 \${rimBottom}\`\r
      : '';\r
\r
  const outerShadow =\r
    elevation === 'flat' ? '' : theme.effects.elevationShadows[elevation];\r
  const combinedShadow = [rimShadow, outerShadow].filter(Boolean).join(', ') || undefined;\r
\r
  const showFrostNoise =\r
    frostNoiseOpacity > 0.001 &&\r
    resolvedQuality === 'high' &&\r
    !capabilities.reducedMotion;\r
\r
  return (\r
    <div\r
      data-glass-surface={elevation}\r
      data-glass-quality={resolvedQuality}\r
      style={{\r
        position: 'relative',\r
        overflow: 'hidden',\r
        borderRadius,\r
        padding,\r
        backgroundColor: resolvedBg,\r
        border: \`1px solid \${resolvedBorder}\`,\r
        backdropFilter: isFast ? undefined : \`blur(\${blurPx}px) saturate(1.15)\`,\r
        WebkitBackdropFilter: isFast ? undefined : \`blur(\${blurPx}px) saturate(1.15)\`,\r
        boxShadow: combinedShadow,\r
        ...style,\r
      }}\r
    >\r
      {showFrostNoise && (\r
        <svg\r
          aria-hidden="true"\r
          width="100%"\r
          height="100%"\r
          style={{\r
            position: 'absolute',\r
            inset: 0,\r
            pointerEvents: 'none',\r
            opacity: Math.max(0, Math.min(0.25, frostNoiseOpacity)),\r
            mixBlendMode: theme.mode === 'dark' ? 'overlay' : 'multiply',\r
            zIndex: 0,\r
          }}\r
        >\r
          <defs>\r
            <filter id={frostFilterId} x="0%" y="0%" width="100%" height="100%">\r
              <feTurbulence\r
                type="fractalNoise"\r
                baseFrequency="0.85"\r
                numOctaves={2}\r
                seed={7}\r
                stitchTiles="stitch"\r
              />\r
            </filter>\r
          </defs>\r
          <rect width="100%" height="100%" filter={\`url(#\${frostFilterId})\`} />\r
        </svg>\r
      )}\r
      {sheen && (\r
        <ShimmerSheen\r
          mode={sheenMode}\r
          delayFrames={delayFrames}\r
          delaySec={delaySec}\r
          durationFrames={durationFrames}\r
          durationSec={durationSec}\r
          intensity={intensity}\r
          quality={resolvedQuality}\r
          staticBehavior={resolvedStaticBehavior}\r
          borderRadius={borderRadius}\r
          zIndex={2}\r
        />\r
      )}\r
      <div\r
        style={{\r
          position: 'relative',\r
          zIndex: 1,\r
          ...(style?.height !== undefined ? {width: '100%', height: '100%'} : null),\r
        }}\r
      >\r
        {children}\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};