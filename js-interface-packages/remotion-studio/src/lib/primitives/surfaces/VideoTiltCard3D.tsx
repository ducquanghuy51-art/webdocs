import React from 'react';
import {useRenderCapabilities} from '@lib/core';
import {useVideoTheme} from '@lib/core';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '@lib/core';
import {toRgba} from '@lib/core';
import {
  BaseEffectProps,
  EasingPreset,
  useMotionProgress,
} from '@lib/core';
import {computeFresnelSheenParams} from '../effects/opticsMath';
import type {RadiusName} from '@webdocs/domain-visuals/contracts';
import {VideoSurfaceCard, type VideoSurfaceElevation} from './VideoSurfaceCard';
import type {VideoShimmerSheenMode} from './VideoShimmerSheen';

export type TiltCardMode = 'float' | 'entrance';

export interface VideoTiltCard3DProps extends BaseEffectProps {
  children: React.ReactNode;
  mode?: TiltCardMode;
  perspective?: number;
  maxRotateX?: number;
  maxRotateY?: number;
  tiltX?: number;
  tiltY?: number;
  fromRotateX?: number;
  fromRotateY?: number;
  periodFrames?: number;
  periodSec?: number;
  easing?: EasingPreset;
  showSheen?: boolean;
  glass?: boolean;
  /** Depth elevation preset mapped to theme.effects.elevationShadows. */
  elevation?: VideoSurfaceElevation;
  /** Enables 45deg Liquid Glass edge rim light modulated by Fresnel tilt intensity. */
  rimLight?: boolean;
  /** Enables optional ShimmerSheen light pass across the card face. */
  shimmer?: boolean;
  /** ShimmerSheen mode when shimmer=true. */
  shimmerMode?: VideoShimmerSheenMode;
  /** Frost noise opacity when glass=true at quality='high'. */
  frostNoiseOpacity?: number;
  radius?: RadiusName;
  padding?: number;
}

export const VideoTiltCard3D: React.FC<VideoTiltCard3DProps> = ({
  children,
  mode = 'float',
  perspective = 1200,
  maxRotateX = 5,
  maxRotateY = 7,
  tiltX = 0,
  tiltY = 0,
  fromRotateX = 14,
  fromRotateY = -16,
  periodFrames,
  periodSec,
  easing = 'spring',
  showSheen = true,
  glass = true,
  elevation = 'lg',
  rimLight = true,
  shimmer = false,
  shimmerMode = 'impulse',
  frostNoiseOpacity = 0,
  radius = 'lg',
  padding = 0,
  delayFrames,
  delaySec,
  durationFrames = 28,
  durationSec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const borderRadius = theme.radius[radius];
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();

  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;

  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedPeriod = resolveTimingFrames({
    frames: periodFrames,
    seconds: periodSec,
    fps,
    fallbackFrames: 150,
  });

  const {progress} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== undefined ? undefined : durationFrames,
    durationSec,
    easing,
    staticBehavior: resolvedStaticBehavior,
    disabled,
  });

  if (disabled) {
    return (
      <div
        style={{
          borderRadius,
          padding,
          ...style,
        }}
      >
        {children}
      </div>
    );
  }

  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  let rotX = tiltX;
  let rotY = tiltY;
  let cardOpacity = 1;

  if (capabilities.reducedMotion) {
    rotX = tiltX;
    rotY = tiltY;
    cardOpacity = frame - resolvedDelay >= 0 ? 1 : 0;
  } else if (mode === 'entrance') {
    rotX = fromRotateX + (tiltX - fromRotateX) * progress;
    rotY = fromRotateY + (tiltY - fromRotateY) * progress;
    cardOpacity = Math.max(0, Math.min(1, progress * 1.15));
  } else {
    const effectiveFrame =
      isStatic && !hasExplicitFrame
        ? resolvedPeriod * 0.2
        : Math.max(0, frame - resolvedDelay);
    const theta = (effectiveFrame / Math.max(1, resolvedPeriod)) * Math.PI * 2;
    rotX = tiltX + Math.sin(theta) * maxRotateX * clampedIntensity;
    rotY = tiltY + Math.cos(theta) * maxRotateY * clampedIntensity;
  }

  const {sheenX, sheenY, specularIntensity, fresnelRim} =
    computeFresnelSheenParams(rotX, rotY);
  const sheenColor = theme.effects.sheenColor;
  const dynamicSheenFade = toRgba(sheenColor, 0);
  const sheenBoostOpacity = Math.max(0.55, Math.min(1, 0.55 + specularIntensity * 0.5));
  const modulatedRimIntensity = Math.max(0.35, Math.min(1, 0.55 + fresnelRim * 1.35));

  const sheenOverlay = showSheen ? (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: sheenBoostOpacity,
        background: `radial-gradient(circle at ${sheenX.toFixed(1)}% ${sheenY.toFixed(1)}%, ${sheenColor} 0%, ${dynamicSheenFade} 62%)`,
        zIndex: 2,
      }}
    />
  ) : null;

  const transformStyle: React.CSSProperties = {
    position: 'relative',
    overflow: 'hidden',
    borderRadius,
    opacity: cardOpacity,
    transform: `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(0, 0, 0)`,
    transformStyle: 'preserve-3d',
  };

  return (
    <div
      style={{
        perspective: `${perspective}px`,
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {glass ? (
        <VideoSurfaceCard
          animate={false}
          elevation={elevation}
          radius={radius}
          padding={0}
          rimLight={rimLight}
          rimIntensity={modulatedRimIntensity}
          frostNoiseOpacity={frostNoiseOpacity}
          sheen={shimmer}
          sheenMode={shimmerMode}
          delayFrames={resolvedDelay}
          durationFrames={durationFrames}
          intensity={intensity}
          quality={resolvedQuality}
          style={transformStyle}
        >
          {sheenOverlay}
          <div style={{position: 'relative', zIndex: 1, padding}}>{children}</div>
        </VideoSurfaceCard>
      ) : (
        <div
          style={{
            padding,
            boxShadow:
              elevation === 'flat'
                ? undefined
                : theme.effects.elevationShadows[elevation],
            ...transformStyle,
          }}
        >
          {sheenOverlay}
          <div style={{position: 'relative', zIndex: 1}}>{children}</div>
        </div>
      )}
    </div>
  );
};
