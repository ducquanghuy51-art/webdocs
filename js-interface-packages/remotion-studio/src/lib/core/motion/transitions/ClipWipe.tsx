import React from 'react';
import {
  EasingPreset,
  NonSpringEasingPreset,
  StaticBehavior,
  useMotionProgress,
} from '../../timeline/useMotionProgress';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import type {MotionTimingProps} from '../../tokens/tokens';

export type WipeDirection =
  | 'ltr'
  | 'rtl'
  | 'ttb'
  | 'btt'
  | 'center-x'
  | 'center-y'
  | 'circle'
  | 'diagonal';

export interface ClipWipeProps extends MotionTimingProps {
  children: React.ReactNode;
  direction?: WipeDirection;
  /** Reveal easing curve (default `'editorialOut'`). */
  easing?: EasingPreset;
  /** Optional soft feathered gradient edge (in pixels) during linear wipe transitions. */
  featherPx?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  exitEasing?: NonSpringEasingPreset;
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const ClipWipe: React.FC<ClipWipeProps> = ({
  children,
  direction = 'ltr',
  durationFrames,
  durationSec,
  delayFrames,
  delaySec,
  easing = 'editorialOut',
  featherPx = 0,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = 'none',
  exitEasing = 'emphasizedAccelerate',
  staticBehavior,
  style,
}) => {
  const hasExplicitDuration =
    typeof durationFrames === 'number' || typeof durationSec === 'number';

  const {progress} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 30,
    durationSec,
    easing,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior,
  });

  const {reducedMotion} = useRenderCapabilities();
  const p = reducedMotion ? 1 : clamp01(progress);
  const hiddenPct = ((1 - p) * 100).toFixed(2);
  let clipPath = 'inset(0% 0% 0% 0%)';

  if (direction === 'ltr') {
    clipPath = `inset(0% ${hiddenPct}% 0% 0%)`;
  } else if (direction === 'rtl') {
    clipPath = `inset(0% 0% 0% ${hiddenPct}%)`;
  } else if (direction === 'ttb') {
    clipPath = `inset(0% 0% ${hiddenPct}% 0%)`;
  } else if (direction === 'btt') {
    clipPath = `inset(${hiddenPct}% 0% 0% 0%)`;
  } else if (direction === 'center-x') {
    const half = ((1 - p) * 50).toFixed(2);
    clipPath = `inset(0% ${half}% 0% ${half}%)`;
  } else if (direction === 'center-y') {
    const half = ((1 - p) * 50).toFixed(2);
    clipPath = `inset(${half}% 0% ${half}% 0%)`;
  } else if (direction === 'circle') {
    const radiusPct = (p * 75).toFixed(2);
    clipPath = `circle(${radiusPct}% at 50% 50%)`;
  } else if (direction === 'diagonal') {
    const topEdge = Math.min(100, p * 200).toFixed(2);
    const bottomEdge = Math.max(0, p * 200 - 100).toFixed(2);
    clipPath = `polygon(0% 0%, ${topEdge}% 0%, ${bottomEdge}% 100%, 0% 100%)`;
  }

  let maskImage: string | undefined;
  if (
    featherPx > 0 &&
    p > 0.005 &&
    p < 0.995 &&
    (direction === 'ltr' ||
      direction === 'rtl' ||
      direction === 'ttb' ||
      direction === 'btt')
  ) {
    const pct = (p * 100).toFixed(2);
    const dirMap = {
      ltr: 'to right',
      rtl: 'to left',
      ttb: 'to bottom',
      btt: 'to top',
    } as const;
    maskImage = `linear-gradient(${dirMap[direction]}, #000 max(0%, calc(${pct}% - ${featherPx}px)), transparent ${pct}%)`;
  }

  return (
    <div
      style={{
        ...style,
        clipPath,
        WebkitMaskImage: maskImage ?? style?.WebkitMaskImage,
        maskImage: maskImage ?? style?.maskImage,
      }}
    >
      {children}
    </div>
  );
};
