import React from 'react';
import {useRenderCapabilities} from '@lib/core';
import {useVideoTheme} from '@lib/core';
import {toRgba} from '@lib/core';
import {BaseEffectProps} from '@lib/core';
import {useSvgId} from '@lib/core';
import {ShimmerSheen, ShimmerSheenMode} from './ShimmerSheen';

export type GlassElevation = 'flat' | 'sm' | 'md' | 'lg' | 'floating';
export type GlassSurfaceVariant = 'glass' | 'solid' | 'outline';

export interface GlassSurfaceProps extends BaseEffectProps {
  children: React.ReactNode;
  /** Surface style variant (default `'glass'`). */
  variant?: GlassSurfaceVariant;
  /** Depth elevation level mapped directly to theme.effects.elevationShadows. */
  elevation?: GlassElevation;
  borderRadius?: number;
  padding?: number;
  /** Renders subtle 45deg Liquid Glass specular top-left rim bevel and bottom-right shadow rim. */
  rimLight?: boolean;
  /** Rim highlight intensity multiplier (0..1). */
  rimIntensity?: number;
  /** Subtle tactile glass grain texture opacity (only rendered at quality='high' when > 0). */
  frostNoiseOpacity?: number;
  /** Optional automated ShimmerSheen light pass across the glass panel. */
  sheen?: boolean;
  /** ShimmerSheen animation mode when sheen=true. */
  sheenMode?: ShimmerSheenMode;
  /** Explicit surface background override. */
  backgroundColor?: string;
  /** Explicit border color override. */
  borderColor?: string;
}

function scaleColorAlpha(colorStr: string, factor: number): string {
  if (factor >= 0.999) {
    return colorStr;
  }
  const match = colorStr.match(
    /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9.]+))?\s*\)$/i
  );
  if (!match) {
    return toRgba(colorStr, factor);
  }
  const baseAlpha = match[4] !== undefined ? Number(match[4]) : 1;
  const scaled = Math.max(0, Math.min(1, baseAlpha * factor));
  return `rgba(${match[1]}, ${match[2]}, ${match[3]}, ${scaled.toFixed(3)})`;
}

export const GlassSurface: React.FC<GlassSurfaceProps> = ({
  children,
  variant = 'glass',
  elevation = 'md',
  borderRadius = 18,
  padding = 24,
  rimLight = true,
  rimIntensity = 1,
  frostNoiseOpacity = 0,
  sheen = false,
  sheenMode = 'impulse',
  backgroundColor,
  borderColor,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frostFilterId = useSvgId('glass-frost');

  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;

  if (disabled) {
    return (
      <div
        style={{
          position: 'relative',
          borderRadius,
          padding,
          ...style,
        }}
      >
        {children}
      </div>
    );
  }

  const isFast = resolvedQuality === 'fast' || variant !== 'glass';
  const resolvedBg =
    backgroundColor ??
    (variant === 'outline'
      ? 'transparent'
      : variant === 'solid'
        ? theme.colors.surfaceOverlay
        : isFast
          ? theme.effects.glassFallbackBg
          : theme.effects.glassBg);
  const resolvedBorder =
    borderColor ??
    (variant === 'glass' ? theme.effects.glassBorder : theme.colors.border);
  const blurPx = variant === 'glass' ? theme.effects.glassBlurPx : 0;

  const clampedRim = Math.max(0, Math.min(1, rimIntensity * Math.max(0, Math.min(1, intensity))));
  const rimTop = scaleColorAlpha(theme.effects.glassRimTopLeft, clampedRim);
  const rimBottom = scaleColorAlpha(theme.effects.glassRimBottomRight, clampedRim);
  const rimShadow =
    rimLight && clampedRim > 0.01
      ? `inset 1px 1px 0 ${rimTop}, inset -1px -1px 0 ${rimBottom}`
      : '';

  const outerShadow =
    elevation === 'flat' ? '' : theme.effects.elevationShadows[elevation];
  const combinedShadow = [rimShadow, outerShadow].filter(Boolean).join(', ') || undefined;

  const showFrostNoise =
    frostNoiseOpacity > 0.001 &&
    resolvedQuality === 'high' &&
    !capabilities.reducedMotion;

  return (
    <div
      data-glass-surface={elevation}
      data-glass-quality={resolvedQuality}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius,
        padding,
        backgroundColor: resolvedBg,
        border: `1px solid ${resolvedBorder}`,
        backdropFilter: isFast ? undefined : `blur(${blurPx}px) saturate(1.15)`,
        WebkitBackdropFilter: isFast ? undefined : `blur(${blurPx}px) saturate(1.15)`,
        boxShadow: combinedShadow,
        ...style,
      }}
    >
      {showFrostNoise && (
        <svg
          aria-hidden="true"
          width="100%"
          height="100%"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            opacity: Math.max(0, Math.min(0.25, frostNoiseOpacity)),
            mixBlendMode: theme.mode === 'dark' ? 'overlay' : 'multiply',
            zIndex: 0,
          }}
        >
          <defs>
            <filter id={frostFilterId} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves={2}
                seed={7}
                stitchTiles="stitch"
              />
            </filter>
          </defs>
          <rect width="100%" height="100%" filter={`url(#${frostFilterId})`} />
        </svg>
      )}
      {sheen && (
        <ShimmerSheen
          mode={sheenMode}
          delayFrames={delayFrames}
          delaySec={delaySec}
          durationFrames={durationFrames}
          durationSec={durationSec}
          intensity={intensity}
          quality={resolvedQuality}
          staticBehavior={resolvedStaticBehavior}
          borderRadius={borderRadius}
          zIndex={2}
        />
      )}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          ...(style?.height !== undefined ? {width: '100%', height: '100%'} : null),
        }}
      >
        {children}
      </div>
    </div>
  );
};
