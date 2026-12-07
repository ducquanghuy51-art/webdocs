import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {
  EasingPreset,
  NonSpringEasingPreset,
  SpringPresetName,
  StaticBehavior,
  useMotionProgress,
} from '../../timeline/useMotionProgress';

export interface SpringSlideProps {
  children: React.ReactNode;
  fromX?: number;
  fromY?: number;
  delayFrames?: number;
  delaySec?: number;
  durationFrames?: number;
  durationSec?: number;
  damping?: number;
  stiffness?: number;
  mass?: number;
  overshootClamping?: boolean;
  /** Motion easing or `'spring'` (default `'spring'`). */
  easing?: EasingPreset;
  /** Semantic spring personality preset from `theme.motion.springs`. */
  springPreset?: SpringPresetName;
  /** Perceptual bounce factor in `[-0.95, 0.95]` (0 = critically damped). */
  bounce?: number;
  /** Optional entrance/exit opacity paired with the slide (avoids nesting `<Fade>`). */
  fromOpacity?: number;
  /** Optional parabolic vertical arc height (px) during motion following Disney Arcs principle (0 at start & end). */
  arcHeight?: number;
  /** Optional exit animation duration in frames (requires `totalFrames`/`totalSec`). */
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  exitX?: number;
  exitY?: number;
  exitEasing?: NonSpringEasingPreset;
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const SpringSlide: React.FC<SpringSlideProps> = ({
  children,
  fromX = 0,
  fromY = 24,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  damping,
  stiffness,
  mass = 1,
  overshootClamping = false,
  easing = 'spring',
  springPreset,
  bounce,
  fromOpacity,
  arcHeight = 0,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = 'none',
  exitX,
  exitY,
  exitEasing = 'emphasizedAccelerate',
  staticBehavior,
  style,
}) => {
  const capabilities = useRenderCapabilities();
  const {progress, inProgress, outProgress, phase} = useMotionProgress({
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
  });

  if (capabilities.reducedMotion) {
    return (
      <div
        style={{
          ...style,
          opacity:
            fromOpacity !== undefined
              ? fromOpacity + (1 - fromOpacity) * clamp01(progress)
              : style?.opacity,
          transform: 'translate3d(0.00px, 0.00px, 0)',
        }}
      >
        {children}
      </div>
    );
  }

  let translateX = 0;
  let translateY = 0;

  if (phase === 'exiting' || phase === 'exited') {
    const targetExitX = exitX ?? fromX;
    const targetExitY = exitY ?? fromY;
    translateX = targetExitX * outProgress;
    translateY = targetExitY * outProgress;
    if (arcHeight !== 0) {
      const arcU = clamp01(outProgress);
      translateY += arcHeight * 4 * arcU * (1 - arcU);
    }
  } else {
    translateX = fromX * (1 - inProgress);
    translateY = fromY * (1 - inProgress);
    if (arcHeight !== 0) {
      const arcU = clamp01(inProgress);
      translateY += arcHeight * 4 * arcU * (1 - arcU);
    }
  }

  const computedOpacity =
    fromOpacity !== undefined
      ? fromOpacity + (1 - fromOpacity) * clamp01(progress)
      : style?.opacity;

  return (
    <div
      style={{
        ...style,
        opacity: computedOpacity,
        transform: `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0)`,
      }}
    >
      {children}
    </div>
  );
};
