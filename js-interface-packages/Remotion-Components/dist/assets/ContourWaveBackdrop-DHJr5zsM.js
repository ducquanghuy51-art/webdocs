var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {useDeterministicSeed} from '../../runtime/SeedContext';\r
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import {\r
  getRelativeLuminance,\r
  lerpRgbColor,\r
  toRgba,\r
} from '../../kernel/colorUtils';\r
import {BaseEffectProps} from '../../timeline/useMotionProgress';\r
import {useSvgId} from '../../kernel/useSvgId';\r
import {\r
  sampleContourIsolines,\r
  sampleHarmonicRibbonPath,\r
  seededBackdropUnit,\r
} from './backdropMath';\r
\r
export type ContourWaveVariant = 'topographic' | 'silks';\r
\r
export interface ContourWaveBackdropProps extends BaseEffectProps {\r
  /** Visual style ('topographic' Marching Squares isolines or 'silks' layered harmonic waves). */\r
  variant?: ContourWaveVariant;\r
  /** Number of contour thresholds or silk layers (default 7, clamped by quality tier). */\r
  levels?: number;\r
  /** Spatial frequency multiplier (default 1). */\r
  frequency?: number;\r
  /** Wave amplitude in px for 'silks' (default 52) or field steepness scale for 'topographic' (default 1). */\r
  amplitude?: number;\r
  /** Renders gradient ribbon skirts beneath silk curves (only used in 'silks', default true). */\r
  filledBands?: boolean;\r
  /** Attenuates central focal region (0..0.9, default 0.45) to preserve foreground text readability. */\r
  quietCenter?: number;\r
  periodFrames?: number;\r
  periodSec?: number;\r
  colors?: string[];\r
  strokeWidth?: number;\r
  zIndex?: number;\r
}\r
\r
const clamp = (v: number, min: number, max: number): number =>\r
  !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));\r
\r
function samplePaletteColor(palette: string[], t: number): string {\r
  if (palette.length === 0) {\r
    return 'rgb(56, 189, 248)';\r
  }\r
  if (palette.length === 1) {\r
    return palette[0];\r
  }\r
  const clamped = clamp(t, 0, 1);\r
  const scaled = clamped * (palette.length - 1);\r
  const idx = Math.min(palette.length - 2, Math.floor(scaled));\r
  const localT = scaled - idx;\r
  return lerpRgbColor(palette[idx], palette[idx + 1], localT);\r
}\r
\r
export const ContourWaveBackdrop: React.FC<ContourWaveBackdropProps> = ({\r
  variant = 'topographic',\r
  levels = 7,\r
  frequency = 1,\r
  amplitude,\r
  filledBands = true,\r
  quietCenter = 0.45,\r
  periodFrames,\r
  periodSec,\r
  colors,\r
  strokeWidth = 1.6,\r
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
  const quietGradId = useSvgId('cw-quiet-grad');\r
  const quietMaskId = useSvgId('cw-quiet-mask');\r
  const silkGradBaseId = useSvgId('cw-silk-grad');\r
\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const resolvedSeed = useDeterministicSeed(seed, 'contour-wave');\r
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
  const clampedIntensity = clamp(intensity, 0, 1);\r
  if (clampedIntensity <= 0.001) {\r
    return null;\r
  }\r
\r
  const palette =\r
    colors && colors.length > 0\r
      ? colors\r
      : theme.effects?.auroraPalette ?? theme.colors.seriesPalette.slice(0, 3);\r
\r
  const bgLuminance = getRelativeLuminance(theme.colors.background);\r
  const defaultStrokeAlpha =\r
    theme.mode === 'dark'\r
      ? bgLuminance < 0.015\r
        ? 0.22\r
        : 0.24\r
      : bgLuminance > 0.92\r
        ? 0.16\r
        : 0.18;\r
  const resolvedStrokeAlpha = defaultStrokeAlpha * clampedIntensity;\r
\r
  const freezeMotion =\r
    capabilities.reducedMotion || (isStatic && !hasExplicitFrame);\r
  const safePeriod = Math.max(1, resolvedPeriod);\r
  const localFrame = Math.max(0, frame - resolvedDelay);\r
  const loopPhase = freezeMotion\r
    ? 0.14\r
    : (((localFrame % safePeriod) + safePeriod) % safePeriod) / safePeriod;\r
  const theta = loopPhase * Math.PI * 2;\r
\r
  const maxLevels =\r
    resolvedQuality === 'fast' ? 4 : resolvedQuality === 'balanced' ? 7 : 10;\r
  const resolvedLevels = Math.max(2, Math.min(maxLevels, Math.round(levels)));\r
  const safeFreq = clamp(frequency, 0.25, 4);\r
  const safeQuiet = clamp(quietCenter, 0, 0.9);\r
  const maskAttr = safeQuiet > 0.01 ? \`url(#\${quietMaskId})\` : undefined;\r
\r
  const renderQuietMaskDefs =\r
    safeQuiet > 0.01 ? (\r
      <>\r
        <radialGradient id={quietGradId} cx="50%" cy="50%" r="58%">\r
          <stop\r
            offset="0%"\r
            stopColor={theme.colors.textPrimary}\r
            stopOpacity={Math.max(0.06, 1 - safeQuiet)}\r
          />\r
          <stop\r
            offset="55%"\r
            stopColor={theme.colors.textPrimary}\r
            stopOpacity={Math.max(0.25, 1 - safeQuiet * 0.4)}\r
          />\r
          <stop\r
            offset="100%"\r
            stopColor={theme.colors.textPrimary}\r
            stopOpacity={1}\r
          />\r
        </radialGradient>\r
        <mask id={quietMaskId} maskContentUnits="userSpaceOnUse">\r
          <rect\r
            x={0}\r
            y={0}\r
            width={canvasWidth}\r
            height={canvasHeight}\r
            fill={\`url(#\${quietGradId})\`}\r
          />\r
        </mask>\r
      </>\r
    ) : null;\r
\r
  if (variant === 'silks') {\r
    const silkAmplitude = amplitude ?? 52;\r
    const stepPx =\r
      resolvedQuality === 'fast' ? 96 : resolvedQuality === 'balanced' ? 56 : 36;\r
    const bands = Array.from({length: resolvedLevels}, (_, lv) => {\r
      const ratio = resolvedLevels > 1 ? lv / (resolvedLevels - 1) : 0.5;\r
      const bandColor = samplePaletteColor(palette, ratio);\r
      const {pathD, skirtPathD, baselineY} = sampleHarmonicRibbonPath({\r
        width: canvasWidth,\r
        height: canvasHeight,\r
        levelIndex: lv,\r
        totalLevels: resolvedLevels,\r
        theta,\r
        frequency: safeFreq,\r
        amplitude: silkAmplitude,\r
        stepPx,\r
      });\r
      return {\r
        key: \`silk-\${lv}\`,\r
        gradId: \`\${silkGradBaseId}-\${lv}\`,\r
        bandColor,\r
        pathD,\r
        skirtPathD,\r
        baselineY,\r
        ratio,\r
      };\r
    });\r
\r
    return (\r
      <svg\r
        width="100%"\r
        height="100%"\r
        viewBox={\`0 0 \${canvasWidth} \${canvasHeight}\`}\r
        preserveAspectRatio="none"\r
        aria-hidden="true"\r
        data-contour-variant="silks"\r
        data-contour-frozen={freezeMotion ? 'true' : 'false'}\r
        style={{\r
          position: 'absolute',\r
          inset: 0,\r
          pointerEvents: 'none',\r
          zIndex,\r
          ...style,\r
        }}\r
      >\r
        <defs>\r
          {filledBands &&\r
            resolvedQuality !== 'fast' &&\r
            bands.map((b) => (\r
              <linearGradient\r
                key={b.gradId}\r
                id={b.gradId}\r
                x1="0%"\r
                y1="0%"\r
                x2="0%"\r
                y2="100%"\r
              >\r
                <stop\r
                  offset="0%"\r
                  stopColor={b.bandColor}\r
                  stopOpacity={resolvedStrokeAlpha * 0.42}\r
                />\r
                <stop\r
                  offset="48%"\r
                  stopColor={b.bandColor}\r
                  stopOpacity={resolvedStrokeAlpha * 0.12}\r
                />\r
                <stop offset="100%" stopColor={b.bandColor} stopOpacity={0} />\r
              </linearGradient>\r
            ))}\r
          {renderQuietMaskDefs}\r
        </defs>\r
        <g mask={maskAttr}>\r
          {bands.map((b) => (\r
            <g key={b.key}>\r
              {filledBands && resolvedQuality !== 'fast' && (\r
                <path d={b.skirtPathD} fill={\`url(#\${b.gradId})\`} />\r
              )}\r
              <path\r
                d={b.pathD}\r
                fill="none"\r
                stroke={toRgba(\r
                  b.bandColor,\r
                  resolvedStrokeAlpha * (0.7 + b.ratio * 0.45)\r
                )}\r
                strokeWidth={strokeWidth}\r
                strokeLinecap="round"\r
                strokeLinejoin="round"\r
              />\r
            </g>\r
          ))}\r
        </g>\r
      </svg>\r
    );\r
  }\r
\r
  // variant === 'topographic'\r
  const gridCols =\r
    resolvedQuality === 'fast' ? 18 : resolvedQuality === 'balanced' ? 26 : 38;\r
  const gridRows =\r
    resolvedQuality === 'fast' ? 10 : resolvedQuality === 'balanced' ? 15 : 22;\r
  const seedOffset = seededBackdropUnit(resolvedSeed) * 12;\r
  const topoAmplitude = amplitude !== undefined ? clamp(amplitude, 0.25, 2.5) : 1;\r
\r
  const isolines = sampleContourIsolines({\r
    width: canvasWidth,\r
    height: canvasHeight,\r
    cols: gridCols,\r
    rows: gridRows,\r
    levels: resolvedLevels,\r
    theta,\r
    frequency: safeFreq,\r
    amplitude: topoAmplitude,\r
    seedOffset,\r
  });\r
\r
  return (\r
    <svg\r
      width="100%"\r
      height="100%"\r
      viewBox={\`0 0 \${canvasWidth} \${canvasHeight}\`}\r
      preserveAspectRatio="none"\r
      aria-hidden="true"\r
      data-contour-variant="topographic"\r
      data-contour-frozen={freezeMotion ? 'true' : 'false'}\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        pointerEvents: 'none',\r
        zIndex,\r
        ...style,\r
      }}\r
    >\r
      <defs>{renderQuietMaskDefs}</defs>\r
      <g mask={maskAttr}>\r
        {isolines.map((band) => {\r
          const t =\r
            resolvedLevels > 1 ? band.levelIndex / (resolvedLevels - 1) : 0.5;\r
          const bandColor = samplePaletteColor(palette, t);\r
          const isIndexContour = band.levelIndex % 2 === 0;\r
          return (\r
            <path\r
              key={\`iso-\${band.levelIndex}\`}\r
              d={band.pathD}\r
              fill="none"\r
              stroke={toRgba(\r
                bandColor,\r
                resolvedStrokeAlpha * (isIndexContour ? 1.15 : 0.78)\r
              )}\r
              strokeWidth={isIndexContour ? strokeWidth * 1.18 : strokeWidth * 0.86}\r
              strokeLinecap="round"\r
              strokeLinejoin="round"\r
            />\r
          );\r
        })}\r
      </g>\r
    </svg>\r
  );\r
};\r
`;export{e as default};