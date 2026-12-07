import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {useDeterministicSeed} from '../../runtime/SeedContext';
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {useSafeFrame, useSafeVideoConfig} from '../../timeline/TimelineContext';
import {BaseEffectProps} from '../../timeline/useMotionProgress';
import {useSvgId} from '../../kernel/useSvgId';

export type FilmGrainVariant = 'silver-halide' | 'paper-fibers';

export interface FilmGrainOverlayProps extends BaseEffectProps {
  /** Grain texture aesthetic ('silver-halide' cinema grain vs 'paper-fibers' woven editorial texture). */
  variant?: FilmGrainVariant;
  opacity?: number;
  baseFrequency?: number | string;
  numOctaves?: number;
  animated?: boolean;
  holdFrames?: number;
  /** Caches noise in a small tiled SVG pattern (30x faster in Chromium; defaults to true outside 'high'). */
  tiled?: boolean;
  /** Tile side length in px when tiled=true (default 256, clamped 64..512). */
  tileSizePx?: number;
  /** Optional CSS mix-blend-mode override. */
  blendMode?: React.CSSProperties['mixBlendMode'];
  zIndex?: number;
}

const hashSeedNumber = (seed: string): number => {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9973;
  }
  return Math.max(1, hash);
};

export const FilmGrainOverlay: React.FC<FilmGrainOverlayProps> = ({
  variant = 'silver-halide',
  opacity,
  baseFrequency,
  numOctaves = 2,
  animated = false,
  holdFrames = 4,
  tiled,
  tileSizePx = 256,
  blendMode,
  zIndex = STAGE_Z_LAYERS.atmosphere,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  seed,
  style,
}) => {
  const filterId = useSvgId('film-grain');
  const tilePatternId = useSvgId('film-tile');
  const resolvedSeed = useDeterministicSeed(seed, 'film-grain');
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    isStatic,
    hasExplicitFrame,
  } = useSafeVideoConfig();

  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;

  if (disabled || resolvedQuality === 'fast') {
    return null;
  }

  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled') {
    return null;
  }

  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const resolvedOpacity =
    (opacity ?? theme.effects?.grainOpacity ?? 0.035) * clampedIntensity;

  if (resolvedOpacity <= 0.001) {
    return null;
  }

  const baseSeed = hashSeedNumber(resolvedSeed);
  const safeHold = Math.max(1, holdFrames);
  const shouldAnimateGrain =
    animated && !(isStatic && !hasExplicitFrame) && !capabilities.reducedMotion;
  const grainSeed = shouldAnimateGrain
    ? baseSeed + Math.floor(Math.max(0, frame) / safeHold)
    : baseSeed;

  const resolvedOctaves =
    resolvedQuality === 'high' ? Math.max(1, Math.min(3, numOctaves)) : 1;

  const resolvedBaseFreq =
    baseFrequency ?? (variant === 'paper-fibers' ? '0.18 0.92' : 0.78);

  const useTiledPattern =
    tiled !== undefined ? tiled : resolvedQuality !== 'high';
  const safeTileSize = Math.max(64, Math.min(512, Math.round(tileSizePx)));

  const resolvedBlendMode: React.CSSProperties['mixBlendMode'] | undefined =
    blendMode ??
    (variant === 'paper-fibers'
      ? theme.mode === 'light'
        ? 'multiply'
        : 'overlay'
      : undefined);

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      data-film-grain-variant={variant}
      data-film-grain-tiled={useTiledPattern ? 'true' : 'false'}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex,
        opacity: resolvedOpacity,
        mixBlendMode: resolvedBlendMode,
        ...style,
      }}
    >
      <defs>
        <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={resolvedBaseFreq}
            numOctaves={resolvedOctaves}
            seed={grainSeed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        {useTiledPattern && (
          <pattern
            id={tilePatternId}
            width={safeTileSize}
            height={safeTileSize}
            patternUnits="userSpaceOnUse"
          >
            <rect
              x={0}
              y={0}
              width={safeTileSize}
              height={safeTileSize}
              fill={theme.colors.surface}
              filter={`url(#${filterId})`}
            />
          </pattern>
        )}
      </defs>
      {useTiledPattern ? (
        <rect
          x={0}
          y={0}
          width={canvasWidth}
          height={canvasHeight}
          fill={`url(#${tilePatternId})`}
        />
      ) : (
        <rect
          x={0}
          y={0}
          width={canvasWidth}
          height={canvasHeight}
          fill={theme.colors.surface}
          filter={`url(#${filterId})`}
        />
      )}
    </svg>
  );
};
