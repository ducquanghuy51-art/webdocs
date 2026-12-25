import React, { type CSSProperties, type ReactNode } from 'react';
import { useRenderCapabilities } from '@lib/core';

export type VideoTransitionKind =
  // Subtle (5)
  | 'fade'
  | 'cross-dissolve'
  | 'blur-dissolve'
  | 'scale'
  | 'zoom-out'
  // Directional (6)
  | 'slide-up'
  | 'slide-down'
  | 'slide-left'
  | 'slide-right'
  | 'push-left'
  | 'push-up'
  // Wipe / Mask (6)
  | 'wipe-left'
  | 'wipe-right'
  | 'wipe-up'
  | 'iris-circle'
  | 'split-vertical'
  | 'curtain-open'
  // Spatial / 3D (3)
  | 'flip-x'
  | 'flip-y'
  | 'prism-shift';

export type VideoTransitionEasing = 'linear' | 'ease-out' | 'ease-in-out' | 'snappy' | 'spring-soft';

export const VIDEO_TRANSITION_KINDS: ReadonlyArray<VideoTransitionKind> = [
  'fade',
  'cross-dissolve',
  'blur-dissolve',
  'scale',
  'zoom-out',
  'slide-up',
  'slide-down',
  'slide-left',
  'slide-right',
  'push-left',
  'push-up',
  'wipe-left',
  'wipe-right',
  'wipe-up',
  'iris-circle',
  'split-vertical',
  'curtain-open',
  'flip-x',
  'flip-y',
  'prism-shift',
];

export interface VideoTransitionTrackProps {
  kind?: VideoTransitionKind;
  progress: number;
  easing?: VideoTransitionEasing;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * Pure deterministic easing curve mapping t ∈ [0, 1] -> [0, 1] (or gentle overshoot for spring-soft).
 */
export function evaluateTransitionEasing(easing: VideoTransitionEasing, rawT: number): number {
  const safe = Number.isFinite(rawT) ? rawT : 1;
  const t = Math.max(0, Math.min(1, safe));
  switch (easing) {
    case 'linear':
      return t;
    case 'ease-out':
      return 1 - Math.pow(1 - t, 3);
    case 'ease-in-out':
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    case 'snappy':
      return 1 - Math.pow(1 - t, 4);
    case 'spring-soft': {
      // Damped overshoot that settles cleanly at 1 when t = 1.
      if (t === 0 || t === 1) return t;
      const decay = Math.exp(-6.5 * t);
      return 1 - decay * Math.cos(t * Math.PI * 1.95);
    }
    default:
      return t;
  }
}

/**
 * Computes pure deterministic CSS properties for a frame-driven video transition.
 */
export function resolveVideoTransitionStyle(
  kind: VideoTransitionKind,
  progress: number,
  reducedMotion: boolean,
  easing: VideoTransitionEasing = 'linear',
): CSSProperties {
  const safeProgress = Number.isFinite(progress) ? progress : 1;
  const clamped = Math.max(0, Math.min(1, safeProgress));
  if (reducedMotion) {
    return {
      opacity: 1,
      transform: 'none',
      clipPath: undefined,
      filter: undefined,
      willChange: 'auto',
    };
  }

  const t = evaluateTransitionEasing(easing, clamped);
  const pct = (v: number) => `${(Math.max(0, Math.min(100, v))).toFixed(2)}%`;
  const inv = 1 - t;

  let opacity = clamped;
  let transform = 'none';
  let clipPath: string | undefined;
  let filter: string | undefined;

  switch (kind) {
    case 'fade':
      opacity = t;
      break;
    case 'cross-dissolve':
      opacity = Math.pow(clamped, 0.85);
      transform = `scale(${(0.985 + 0.015 * t).toFixed(4)})`;
      break;
    case 'blur-dissolve':
      opacity = t;
      filter = `blur(${(inv * 12).toFixed(2)}px)`;
      transform = `scale(${(0.97 + 0.03 * t).toFixed(4)})`;
      break;
    case 'scale':
      opacity = t;
      transform = `scale(${(0.92 + 0.08 * t).toFixed(4)})`;
      break;
    case 'zoom-out':
      opacity = Math.min(1, clamped * 1.25);
      transform = `scale(${(1.18 - 0.18 * t).toFixed(4)})`;
      break;
    case 'slide-up':
      opacity = t;
      transform = `translateY(${(inv * 24).toFixed(2)}px)`;
      break;
    case 'slide-down':
      opacity = t;
      transform = `translateY(${(-inv * 24).toFixed(2)}px)`;
      break;
    case 'slide-left':
      opacity = t;
      transform = `translateX(${(inv * 32).toFixed(2)}px)`;
      break;
    case 'slide-right':
      opacity = t;
      transform = `translateX(${(-inv * 32).toFixed(2)}px)`;
      break;
    case 'push-left':
      opacity = 1;
      transform = `translateX(${(inv * 100).toFixed(2)}%)`;
      break;
    case 'push-up':
      opacity = 1;
      transform = `translateY(${(inv * 100).toFixed(2)}%)`;
      break;
    case 'wipe-left':
      opacity = 1;
      clipPath = `inset(0 ${pct(inv * 100)} 0 0)`;
      break;
    case 'wipe-right':
      opacity = 1;
      clipPath = `inset(0 0 0 ${pct(inv * 100)})`;
      break;
    case 'wipe-up':
      opacity = 1;
      clipPath = `inset(${pct(inv * 100)} 0 0 0)`;
      break;
    case 'iris-circle':
      opacity = Math.min(1, clamped * 1.35);
      clipPath = `circle(${pct(t * 78)} at 50% 50%)`;
      break;
    case 'split-vertical':
      opacity = 1;
      clipPath = `inset(0 ${pct(inv * 50)} 0 ${pct(inv * 50)})`;
      break;
    case 'curtain-open':
      opacity = Math.min(1, 0.25 + 0.75 * t);
      clipPath = `inset(${pct(inv * 50)} 0 ${pct(inv * 50)} 0)`;
      break;
    case 'flip-x':
      opacity = clamped < 0.08 ? clamped / 0.08 : 1;
      transform = `perspective(900px) rotateX(${(inv * 72).toFixed(2)}deg)`;
      break;
    case 'flip-y':
      opacity = clamped < 0.08 ? clamped / 0.08 : 1;
      transform = `perspective(900px) rotateY(${(-inv * 72).toFixed(2)}deg)`;
      break;
    case 'prism-shift':
      opacity = Math.min(1, 0.15 + 0.85 * t);
      transform = `perspective(900px) translateX(${(inv * 28).toFixed(2)}px) rotateY(${(inv * 22).toFixed(2)}deg) scale(${(0.94 + 0.06 * t).toFixed(4)})`;
      filter = `saturate(${(0.7 + 0.3 * t).toFixed(3)})`;
      break;
    default:
      opacity = t;
      break;
  }

  return {
    opacity: Number(Math.max(0, Math.min(1, opacity)).toFixed(4)),
    transform,
    clipPath,
    filter,
    willChange: 'opacity, transform, clip-path',
  };
}

/**
 * Frame-driven entrance transition wrapper for video beats.
 * 100% deterministic for Remotion MP4 rendering (no timers or CSS transitions).
 */
export const VideoTransitionTrack: React.FC<VideoTransitionTrackProps> = ({
  kind = 'fade',
  progress,
  easing = 'linear',
  style,
  children,
}) => {
  const { reducedMotion } = useRenderCapabilities();
  const transitionStyle = resolveVideoTransitionStyle(kind, progress, reducedMotion, easing);

  return (
    <div
      style={{
        ...transitionStyle,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
