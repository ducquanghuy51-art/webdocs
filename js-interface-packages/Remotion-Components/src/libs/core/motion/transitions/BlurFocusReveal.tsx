import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {
  EasingPreset,
  EffectQuality,
  NonSpringEasingPreset,
  SpringPresetName,
  StaticBehavior,
  useMotionProgress,
} from '../../timeline/useMotionProgress';
import type {MotionTimingProps} from '../../kernel/tokens';

export interface BlurFocusRevealProps extends MotionTimingProps {
  children: React.ReactNode;
  /** Starting optical blur radius in px (default `12`; automatically bypassed when `quality='fast'` or `reducedMotion`). */
  fromBlurPx?: number;
  /** Initial subtle scale factor (default `0.96`; try `1.04` for focus-in from foreground). */
  fromScale?: number;
  /** Initial vertical offset in px (default `8`). */
  fromY?: number;
  /** Entrance easing preset (default `'editorialOut'`). */
  easing?: EasingPreset;
  /** Exit easing preset (default `'emphasizedAccelerate'`). */
  exitEasing?: NonSpringEasingPreset;
  springPreset?: SpringPresetName;
  bounce?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  quality?: EffectQuality;
  staticBehavior?: StaticBehavior;
  disabled?: boolean;
  style?: React.CSSProperties;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const BlurFocusReveal: React.FC<BlurFocusRevealProps> = ({
  children,
  fromBlurPx = 12,
  fromScale = 0.96,
  fromY = 8,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  easing = 'editorialOut',
  exitEasing = 'emphasizedAccelerate',
  springPreset,
  bounce,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = 'none',
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const capabilities = useRenderCapabilities();
  const hasExplicitDuration =
    typeof durationFrames === 'number' || typeof durationSec === 'number';

  const {progress, inProgress, outProgress, phase} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 22,
    durationSec,
    easing,
    springPreset,
    bounce,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior,
    disabled,
  });

  if (disabled) {
    return <div style={style}>{children}</div>;
  }

  const resolvedQuality = quality ?? capabilities.quality;
  const clamped = clamp01(progress);

  if (capabilities.reducedMotion) {
    return (
      <div
        style={{
          ...style,
          opacity: clamped,
          transform: 'translate3d(0.00px, 0.00px, 0)',
        }}
      >
        {children}
      </div>
    );
  }

  const isExiting = phase === 'exiting' || phase === 'exited';
  const currentScale = fromScale + (1 - fromScale) * progress;
  const currentY = isExiting ? -fromY * 0.65 * outProgress : fromY * (1 - inProgress);
  const useBlur = resolvedQuality !== 'fast' && fromBlurPx > 0;
  const blurPx = useBlur ? Math.max(0, fromBlurPx * (1 - clamped)) : 0;

  return (
    <div
      style={{
        ...style,
        opacity: clamped,
        transform: `translate3d(0.00px, ${currentY.toFixed(2)}px, 0) scale(${currentScale.toFixed(4)})`,
        filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : style?.filter,
      }}
    >
      {children}
    </div>
  );
};
