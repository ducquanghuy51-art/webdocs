import React from 'react';
import type {CorePrimitiveProps} from '@webdocs/domain-visuals/contracts';
import {toRgba, useRenderCapabilities, useSvgId} from '@lib/core';
import {VideoShimmerSheen} from './VideoShimmerSheen';
import {useBlockProgress, useBlockType} from '../typography/blockFrame';

export type VideoSurfaceCardProps = CorePrimitiveProps<'video', 'SurfaceCard'>;
export type VideoSurfaceElevation = NonNullable<VideoSurfaceCardProps['elevation']>;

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

/**
 * Thẻ nội dung. `variant` chọn nền (thẻ, thẻ nổi, chỉ viền), `material` chọn đặc hay kính,
 * `tone` chọn sắc thái.
 */
export const VideoSurfaceCard: React.FC<VideoSurfaceCardProps> = ({
  children,
  title,
  variant = 'surface',
  tone,
  material = 'glass',
  elevation = 'md',
  radius = 'lg',
  padding,
  rimLight = true,
  rimIntensity = 1,
  frostNoiseOpacity = 0,
  sheen = false,
  sheenMode = 'impulse',
  intensity = 1,
  quality,
  animate = true,
  delayFrames,
  durationFrames,
  className,
  style,
}) => {
  const {theme, type, space} = useBlockType();
  const capabilities = useRenderCapabilities();
  const frostFilterId = useSvgId('glass-frost');
  const progress = useBlockProgress({delayFrames, durationFrames, animate});

  const resolvedQuality = quality ?? capabilities.quality;
  const borderRadius = theme.radius[radius];
  const glass = material === 'glass' && variant !== 'outline';
  const blurred = glass && resolvedQuality !== 'fast';
  const base =
    variant === 'outline'
      ? 'transparent'
      : variant === 'elevated'
        ? theme.colors.surfaceElevated
        : blurred
          ? theme.colors.surfaceOverlay
          : theme.colors.surface;
  const toneColors = tone ? theme.colors.tones[tone] : null;
  const borderColor = toneColors?.border ?? theme.colors.border;
  const blurPx = theme.effects.glassBlurPx;

  const clampedRim = Math.max(0, Math.min(1, rimIntensity * Math.max(0, Math.min(1, intensity))));
  const rimShadow =
    rimLight && clampedRim > 0.01
      ? `inset 1px 1px 0 ${scaleColorAlpha(theme.colors.border, clampedRim)}, inset -1px -1px 0 ${scaleColorAlpha(theme.effects.glassRimBottomRight, clampedRim)}`
      : '';
  const outerShadow = elevation === 'flat' ? '' : theme.effects.elevationShadows[elevation];
  const showFrostNoise =
    frostNoiseOpacity > 0.001 && resolvedQuality === 'high' && !capabilities.reducedMotion;

  return (
    <div
      className={className}
      data-glass-surface={elevation}
      data-glass-quality={resolvedQuality}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius,
        padding: padding ?? space(24),
        backgroundColor: base,
        backgroundImage: toneColors
          ? `linear-gradient(${toneColors.soft}, ${toneColors.soft})`
          : undefined,
        border: `1px solid ${borderColor}`,
        backdropFilter: blurred ? `blur(${blurPx}px) saturate(1.15)` : undefined,
        WebkitBackdropFilter: blurred ? `blur(${blurPx}px) saturate(1.15)` : undefined,
        boxShadow: [rimShadow, outerShadow].filter(Boolean).join(', ') || undefined,
        opacity: progress,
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
        <VideoShimmerSheen
          mode={sheenMode}
          delayFrames={delayFrames}
          durationFrames={durationFrames}
          intensity={intensity}
          quality={resolvedQuality}
          radius={radius}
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
        {title ? (
          <div
            style={{
              fontFamily: theme.fonts.display,
              fontWeight: theme.fonts.displayWeight,
              fontSize: type.subtitle,
              lineHeight: theme.lineHeights.heading,
              color: toneColors?.ink ?? theme.colors.textPrimary,
              marginBottom: space(12),
            }}
          >
            {title}
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
};
