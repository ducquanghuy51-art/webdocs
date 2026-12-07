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

export interface SvgMotionGroupProps extends MotionTimingProps {
  children: React.ReactNode;
  /** Transform anchor `[ox, oy]` in SVG user-space coordinates (eliminates CSS transform-origin browser differences). */
  origin?: [number, number];
  /** Initial horizontal offset in SVG user-space units (default `0`). */
  fromX?: number;
  /** Initial vertical offset in SVG user-space units (default `0`). */
  fromY?: number;
  /** Initial scale multiplier around `origin` (default `1`). */
  fromScale?: number;
  /** Target settled scale multiplier (default `1`). */
  toScale?: number;
  /** Initial rotation in degrees around `origin` (default `0`). */
  fromRotateDeg?: number;
  /** Initial SVG opacity (default `0`). */
  fromOpacity?: number;
  /** Area-preserving velocity squash & stretch factor in `[0, 0.25]` (default `0`). */
  squashStretch?: number;
  easing?: EasingPreset;
  exitEasing?: NonSpringEasingPreset;
  springPreset?: SpringPresetName;
  bounce?: number;
  damping?: number;
  stiffness?: number;
  mass?: number;
  overshootClamping?: boolean;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  exitX?: number;
  exitY?: number;
  staticBehavior?: StaticBehavior;
  disabled?: boolean;
  style?: React.CSSProperties;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const SvgMotionGroup: React.FC<SvgMotionGroupProps> = ({
  children,
  origin = [0, 0],
  fromX = 0,
  fromY = 0,
  fromScale = 1,
  toScale = 1,
  fromRotateDeg = 0,
  fromOpacity = 0,
  squashStretch = 0,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  easing = 'spring',
  exitEasing = 'emphasizedAccelerate',
  springPreset,
  bounce,
  damping,
  stiffness,
  mass = 1,
  overshootClamping = false,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = 'none',
  exitX,
  exitY,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const capabilities = useRenderCapabilities();
  const {progress, inProgress, outProgress, velocity, phase} = useMotionProgress({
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
    return <g style={style}>{children}</g>;
  }

  const clampedOpacity =
    fromOpacity + (1 - fromOpacity) * clamp01(progress);

  if (capabilities.reducedMotion) {
    return (
      <g opacity={clampedOpacity} style={style}>
        {children}
      </g>
    );
  }

  const isExiting = phase === 'exiting' || phase === 'exited';
  const tx = isExiting
    ? (exitX ?? fromX) * outProgress
    : fromX * (1 - inProgress);
  const ty = isExiting
    ? (exitY ?? fromY) * outProgress
    : fromY * (1 - inProgress);
  const rotDeg = isExiting
    ? fromRotateDeg * outProgress
    : fromRotateDeg * (1 - inProgress);

  const baseScale = Math.max(0.0001, fromScale + (toScale - fromScale) * progress);
  let sx = baseScale;
  let sy = baseScale;
  if (
    squashStretch > 0 &&
    (phase === 'entering' || phase === 'exiting')
  ) {
    const velNorm = Math.tanh(velocity * 0.25);
    const alpha = Math.min(0.28, Math.max(0, squashStretch));
    const stretch = 1 + alpha * Math.abs(velNorm);
    sx = baseScale * stretch;
    sy = baseScale / stretch;
  }

  const [ox, oy] = origin;
  const hasOrigin = Math.abs(ox) > 1e-4 || Math.abs(oy) > 1e-4;
  const scaleCmd =
    Math.abs(sx - sy) < 1e-4
      ? `scale(${sx.toFixed(4)})`
      : `scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;

  const transformParts = [
    `translate(${(tx + ox).toFixed(3)}, ${(ty + oy).toFixed(3)})`,
  ];
  if (Math.abs(rotDeg) > 0.005) {
    transformParts.push(`rotate(${rotDeg.toFixed(3)})`);
  }
  if (Math.abs(sx - 1) > 1e-4 || Math.abs(sy - 1) > 1e-4) {
    transformParts.push(scaleCmd);
  }
  if (hasOrigin) {
    transformParts.push(`translate(${(-ox).toFixed(3)}, ${(-oy).toFixed(3)})`);
  }

  return (
    <g
      opacity={clampedOpacity}
      transform={transformParts.join(' ')}
      style={style}
    >
      {children}
    </g>
  );
};
