import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {
  EasingPreset,
  NonSpringEasingPreset,
  SpringPresetName,
  StaticBehavior,
  useMotionProgress,
} from '../../timeline/useMotionProgress';
import type {MotionTimingProps} from '../../kernel/tokens';

export interface ScalePopProps extends MotionTimingProps {
  children: React.ReactNode;
  fromScale?: number;
  toScale?: number;
  fromOpacity?: number;
  origin?: string;
  easing?: EasingPreset;
  springPreset?: SpringPresetName;
  bounce?: number;
  damping?: number;
  stiffness?: number;
  mass?: number;
  overshootClamping?: boolean;
  /** Area-preserving squash & stretch factor in [0, 0.25] driven by instantaneous velocity dp/dt. */
  squashStretch?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  exitEasing?: NonSpringEasingPreset;
  staticBehavior?: StaticBehavior;
  disabled?: boolean;
  style?: React.CSSProperties;
}

export const ScalePop: React.FC<ScalePopProps> = ({
  children,
  fromScale = 0.84,
  toScale = 1,
  fromOpacity = 0,
  origin = 'center center',
  easing = 'spring',
  springPreset,
  bounce,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  damping,
  stiffness,
  mass = 1,
  overshootClamping = false,
  squashStretch = 0,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = 'none',
  exitEasing = 'emphasizedAccelerate',
  staticBehavior,
  disabled = false,
  style,
}) => {
  const capabilities = useRenderCapabilities();
  const {progress, velocity, phase} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames,
    durationSec,
    easing,
    springPreset,
    bounce,
    damping,
    stiffness,
    mass,
    overshootClamping,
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

  const clampedOpacityProgress = Math.max(0, Math.min(1, progress));
  const currentScale = fromScale + (toScale - fromScale) * progress;
  const currentOpacity =
    fromOpacity + (1 - fromOpacity) * clampedOpacityProgress;

  let transform = `scale(${currentScale.toFixed(4)}) translate3d(0, 0, 0)`;
  if (
    squashStretch > 0 &&
    !capabilities.reducedMotion &&
    (phase === 'entering' || phase === 'exiting')
  ) {
    const velNorm = Math.tanh(velocity * 0.25);
    const alpha = Math.min(0.28, Math.max(0, squashStretch));
    const stretch = 1 + alpha * Math.abs(velNorm);
    const sx = currentScale * stretch;
    const sy = currentScale / stretch;
    transform = `scale(${sx.toFixed(4)}, ${sy.toFixed(4)}) translate3d(0, 0, 0)`;
  }

  return (
    <div
      style={{
        ...style,
        opacity: currentOpacity,
        transform,
        transformOrigin: origin,
      }}
    >
      {children}
    </div>
  );
};
