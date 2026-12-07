import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {
  EasingPreset,
  NonSpringEasingPreset,
  StaticBehavior,
  useMotionProgress,
} from '../../timeline/useMotionProgress';

export interface FadeProps {
  children: React.ReactNode;
  inFrames?: number;
  inSec?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  delayFrames?: number;
  delaySec?: number;
  /** Starting / resting opacity (default 0). Useful for partial dimming (e.g. 0.25 → 1). */
  fromOpacity?: number;
  /** Target settled opacity (default 1). */
  toOpacity?: number;
  /** Entrance easing preset (default `'emphasizedDecelerate'`). */
  easing?: EasingPreset;
  /** Exit easing preset (default `'emphasizedAccelerate'`). */
  exitEasing?: NonSpringEasingPreset;
  /** Optional optical blur in pixels fading out as opacity enters (disabled when quality='fast' or reducedMotion). */
  blurPx?: number;
  /** Set `'auto'` alongside `totalFrames`/`totalSec` to derive exit duration via `theme.motion.exitSpeedMultiplier`. */
  exit?: 'auto' | 'none';
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const Fade: React.FC<FadeProps> = ({
  children,
  inFrames,
  inSec,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  delayFrames,
  delaySec,
  fromOpacity = 0,
  toOpacity = 1,
  easing = 'emphasizedDecelerate',
  exitEasing = 'emphasizedAccelerate',
  blurPx = 0,
  exit = 'none',
  staticBehavior,
  style,
}) => {
  const capabilities = useRenderCapabilities();
  const hasExplicitIn =
    typeof inFrames === 'number' || typeof inSec === 'number';

  const {progress} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitIn ? inFrames : 15,
    durationSec: inSec,
    easing,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior,
  });

  const clamped = clamp01(progress);
  const opacity = fromOpacity + (toOpacity - fromOpacity) * clamped;
  const shouldBlur =
    blurPx > 0 && !capabilities.reducedMotion && capabilities.quality !== 'fast';
  const currentBlur = shouldBlur ? Math.max(0, blurPx * (1 - clamped)) : 0;

  return (
    <div
      style={{
        ...style,
        opacity,
        filter:
          currentBlur > 0.05 ? `blur(${currentBlur.toFixed(2)}px)` : style?.filter,
      }}
    >
      {children}
    </div>
  );
};
