var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {useDeterministicSeed} from '../../runtime/SeedContext';\r
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {useSafeFrame, useSafeVideoConfig} from '../../timeline/TimelineContext';\r
import {BaseEffectProps} from '../../timeline/useMotionProgress';\r
import {useSvgId} from '../../kernel/useSvgId';\r
\r
export type FilmGrainVariant = 'silver-halide' | 'paper-fibers';\r
\r
export interface FilmGrainOverlayProps extends BaseEffectProps {\r
  /** Grain texture aesthetic ('silver-halide' cinema grain vs 'paper-fibers' woven editorial texture). */\r
  variant?: FilmGrainVariant;\r
  opacity?: number;\r
  baseFrequency?: number | string;\r
  numOctaves?: number;\r
  animated?: boolean;\r
  holdFrames?: number;\r
  /** Caches noise in a small tiled SVG pattern (30x faster in Chromium; defaults to true outside 'high'). */\r
  tiled?: boolean;\r
  /** Tile side length in px when tiled=true (default 256, clamped 64..512). */\r
  tileSizePx?: number;\r
  /** Optional CSS mix-blend-mode override. */\r
  blendMode?: React.CSSProperties['mixBlendMode'];\r
  zIndex?: number;\r
}\r
\r
const hashSeedNumber = (seed: string): number => {\r
  let hash = 0;\r
  for (let i = 0; i < seed.length; i++) {\r
    hash = (hash * 31 + seed.charCodeAt(i)) % 9973;\r
  }\r
  return Math.max(1, hash);\r
};\r
\r
export const FilmGrainOverlay: React.FC<FilmGrainOverlayProps> = ({\r
  variant = 'silver-halide',\r
  opacity,\r
  baseFrequency,\r
  numOctaves = 2,\r
  animated = false,\r
  holdFrames = 4,\r
  tiled,\r
  tileSizePx = 256,\r
  blendMode,\r
  zIndex = STAGE_Z_LAYERS.atmosphere,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  seed,\r
  style,\r
}) => {\r
  const filterId = useSvgId('film-grain');\r
  const tilePatternId = useSvgId('film-tile');\r
  const resolvedSeed = useDeterministicSeed(seed, 'film-grain');\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const frame = useSafeFrame();\r
  const {\r
    width: canvasWidth,\r
    height: canvasHeight,\r
    isStatic,\r
    hasExplicitFrame,\r
  } = useSafeVideoConfig();\r
\r
  const resolvedQuality = quality ?? capabilities.quality;\r
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;\r
\r
  if (disabled || resolvedQuality === 'fast') {\r
    return null;\r
  }\r
\r
  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled') {\r
    return null;\r
  }\r
\r
  const clampedIntensity = Math.max(0, Math.min(1, intensity));\r
  const resolvedOpacity =\r
    (opacity ?? theme.effects?.grainOpacity ?? 0.035) * clampedIntensity;\r
\r
  if (resolvedOpacity <= 0.001) {\r
    return null;\r
  }\r
\r
  const baseSeed = hashSeedNumber(resolvedSeed);\r
  const safeHold = Math.max(1, holdFrames);\r
  const shouldAnimateGrain =\r
    animated && !(isStatic && !hasExplicitFrame) && !capabilities.reducedMotion;\r
  const grainSeed = shouldAnimateGrain\r
    ? baseSeed + Math.floor(Math.max(0, frame) / safeHold)\r
    : baseSeed;\r
\r
  const resolvedOctaves =\r
    resolvedQuality === 'high' ? Math.max(1, Math.min(3, numOctaves)) : 1;\r
\r
  const resolvedBaseFreq =\r
    baseFrequency ?? (variant === 'paper-fibers' ? '0.18 0.92' : 0.78);\r
\r
  const useTiledPattern =\r
    tiled !== undefined ? tiled : resolvedQuality !== 'high';\r
  const safeTileSize = Math.max(64, Math.min(512, Math.round(tileSizePx)));\r
\r
  const resolvedBlendMode: React.CSSProperties['mixBlendMode'] | undefined =\r
    blendMode ??\r
    (variant === 'paper-fibers'\r
      ? theme.mode === 'light'\r
        ? 'multiply'\r
        : 'overlay'\r
      : undefined);\r
\r
  return (\r
    <svg\r
      width="100%"\r
      height="100%"\r
      viewBox={\`0 0 \${canvasWidth} \${canvasHeight}\`}\r
      preserveAspectRatio="none"\r
      aria-hidden="true"\r
      data-film-grain-variant={variant}\r
      data-film-grain-tiled={useTiledPattern ? 'true' : 'false'}\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        pointerEvents: 'none',\r
        zIndex,\r
        opacity: resolvedOpacity,\r
        mixBlendMode: resolvedBlendMode,\r
        ...style,\r
      }}\r
    >\r
      <defs>\r
        <filter id={filterId} x="0%" y="0%" width="100%" height="100%">\r
          <feTurbulence\r
            type="fractalNoise"\r
            baseFrequency={resolvedBaseFreq}\r
            numOctaves={resolvedOctaves}\r
            seed={grainSeed}\r
            stitchTiles="stitch"\r
          />\r
          <feColorMatrix type="saturate" values="0" />\r
        </filter>\r
        {useTiledPattern && (\r
          <pattern\r
            id={tilePatternId}\r
            width={safeTileSize}\r
            height={safeTileSize}\r
            patternUnits="userSpaceOnUse"\r
          >\r
            <rect\r
              x={0}\r
              y={0}\r
              width={safeTileSize}\r
              height={safeTileSize}\r
              fill={theme.colors.surface}\r
              filter={\`url(#\${filterId})\`}\r
            />\r
          </pattern>\r
        )}\r
      </defs>\r
      {useTiledPattern ? (\r
        <rect\r
          x={0}\r
          y={0}\r
          width={canvasWidth}\r
          height={canvasHeight}\r
          fill={\`url(#\${tilePatternId})\`}\r
        />\r
      ) : (\r
        <rect\r
          x={0}\r
          y={0}\r
          width={canvasWidth}\r
          height={canvasHeight}\r
          fill={theme.colors.surface}\r
          filter={\`url(#\${filterId})\`}\r
        />\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};