import React from 'react';
import {useRenderCapabilities} from '../runtime/RenderCapabilitiesContext';
import {useVideoTheme} from '../runtime/ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../timeline/TimelineContext';
import {toRgba} from '../kernel/colorUtils';
import {applyEasing, NonSpringEasingPreset} from '../timeline/motionMath';
import {BaseEffectProps, useMotionProgress} from '../timeline/useMotionProgress';

export type ShimmerSheenMode = 'loop' | 'impulse';

export interface ShimmerSheenProps extends BaseEffectProps {
  children?: React.ReactNode;
  /** 'loop' sweeps periodically across the surface; 'impulse' sweeps once at delay/duration. */
  mode?: ShimmerSheenMode;
  /** Sweep band angle in degrees (default 115deg diagonal). */
  angleDeg?: number;
  /** Width of the illuminated sheen band as a percentage of the container width (default 34). */
  bandWidthPct?: number;
  /** Cycle period in frames when mode='loop'. */
  periodFrames?: number;
  /** Cycle period in seconds when mode='loop' (default 3s). */
  periodSec?: number;
  /** Fraction of each loop cycle kept dark/resting between sweeps (0..0.85, default 0.45). */
  pauseRatio?: number;
  /** Specular sheen color (defaults to theme.effects.sheenColor). */
  color?: string;
  /** Border radius matching the wrapped container. */
  borderRadius?: number;
  /** Easing curve across each active sweep pass. */
  easing?: NonSpringEasingPreset | ((t: number) => number);
  /** Z-index of the sheen layer over children. */
  zIndex?: number;
}

export const ShimmerSheen: React.FC<ShimmerSheenProps> = ({
  children,
  mode = 'loop',
  angleDeg = 115,
  bandWidthPct = 34,
  periodFrames,
  periodSec,
  pauseRatio = 0.45,
  color,
  borderRadius = 0,
  easing = 'editorialOut',
  zIndex = 2,
  delayFrames,
  delaySec,
  durationFrames = 26,
  durationSec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();

  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedPeriod = Math.max(
    1,
    resolveTimingFrames({
      frames: periodFrames,
      seconds: periodSec,
      fps,
      fallbackFrames: Math.round(fps * 3),
    })
  );

  const {progress: impulseProgress} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== undefined ? undefined : durationFrames,
    durationSec,
    easing: 'linear',
    staticBehavior: resolvedStaticBehavior,
    disabled: disabled || mode !== 'impulse',
  });

  const suppressSheen =
    disabled ||
    capabilities.reducedMotion ||
    clampedIntensity <= 0 ||
    (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled');

  let sweepProgress = -1;
  let sweepOpacity = 0;

  if (!suppressSheen) {
    if (mode === 'impulse') {
      if (isStatic && !hasExplicitFrame) {
        if (resolvedStaticBehavior === 'rest') {
          sweepProgress = 0.36;
          sweepOpacity = 0.65 * clampedIntensity;
        }
      } else if (impulseProgress > 0 && impulseProgress < 1) {
        sweepProgress = applyEasing(impulseProgress, easing);
        sweepOpacity = Math.sin(impulseProgress * Math.PI) * clampedIntensity;
      }
    } else {
      if (isStatic && !hasExplicitFrame) {
        sweepProgress = resolvedStaticBehavior === 'rest' ? 0.34 : 0.42;
        sweepOpacity = 0.72 * clampedIntensity;
      } else {
        const localFrame = frame - resolvedDelay;
        if (localFrame >= 0) {
          const cyclePhase = (localFrame % resolvedPeriod) / resolvedPeriod;
          const clampedPause = Math.max(0, Math.min(0.85, pauseRatio));
          const activeRatio = Math.max(0.1, 1 - clampedPause);
          if (cyclePhase < activeRatio) {
            const rawT = cyclePhase / activeRatio;
            sweepProgress = applyEasing(rawT, easing);
            sweepOpacity = Math.sin(rawT * Math.PI) * clampedIntensity;
          }
        }
      }
    }
  }

  const baseColor = color ?? theme.effects.sheenColor;
  const edgeFade = toRgba(baseColor, 0);
  const safeBandWidth = Math.max(12, Math.min(85, bandWidthPct));
  const translateXPct = -120 + sweepProgress * 240;

  const sheenOverlay =
    sweepProgress >= 0 && sweepOpacity > 0.002 ? (
      <div
        aria-hidden="true"
        data-shimmer-sheen-active="true"
        style={{
          position: 'absolute',
          inset: '-25%',
          pointerEvents: 'none',
          zIndex,
          opacity: Math.max(0, Math.min(1, sweepOpacity)),
          transform: `translate3d(${translateXPct.toFixed(2)}%, 0, 0)`,
          background: `linear-gradient(${angleDeg}deg, ${edgeFade} ${50 - safeBandWidth / 2}%, ${baseColor} 50%, ${edgeFade} ${50 + safeBandWidth / 2}%)`,
          mixBlendMode: theme.mode === 'dark' ? 'screen' : 'normal',
          willChange: 'transform, opacity',
        }}
      />
    ) : null;

  if (children === undefined || children === null) {
    return (
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          borderRadius,
          ...style,
        }}
      >
        {sheenOverlay}
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius,
        ...style,
      }}
    >
      <div style={{position: 'relative', zIndex: 1}}>{children}</div>
      {sheenOverlay}
    </div>
  );
};
