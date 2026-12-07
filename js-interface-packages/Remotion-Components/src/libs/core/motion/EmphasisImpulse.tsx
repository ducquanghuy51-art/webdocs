import React from 'react';
import {toRgba} from '../kernel/colorUtils';
import {useRenderCapabilities} from '../runtime/RenderCapabilitiesContext';
import {useVideoTheme} from '../runtime/ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../timeline/TimelineContext';
import {RATE_FUNCTIONS} from '../timeline/motionMath';
import type {StaticBehavior} from '../timeline/useMotionProgress';

export type EmphasisType =
  | 'pop'
  | 'shake-x'
  | 'nod-y'
  | 'wiggle'
  | 'jello-squash'
  | 'heartbeat'
  | 'float-ambient';

export interface EmphasisImpulseProps {
  children: React.ReactNode;
  /** Micro-choreography emphasis pattern (default `'pop'`). */
  type?: EmphasisType;
  /** Frame index when the impulse begins (default `0`). */
  atFrame?: number;
  /** Trigger time in seconds (converted via active `fps` when `atFrame` is omitted). */
  atSec?: number;
  /** Impulse duration in frames (default `24`, or `60` for `'float-ambient'`). */
  durationFrames?: number;
  /** Impulse duration in seconds. */
  durationSec?: number;
  /** Normalized amplitude multiplier in `[0, 2]` (default `1`). */
  intensity?: number;
  /** Optional periodic repeat interval in frames (`> 0`). */
  repeatEveryFrames?: number;
  /** Optional periodic repeat interval in seconds (`> 0`). */
  repeatEverySec?: number;
  /** CSS transform origin (default `'center center'`). */
  origin?: string;
  staticBehavior?: StaticBehavior;
  disabled?: boolean;
  style?: React.CSSProperties;
}

const clamp = (v: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, v));

export const EmphasisImpulse: React.FC<EmphasisImpulseProps> = ({
  children,
  type = 'pop',
  atFrame,
  atSec,
  durationFrames,
  durationSec,
  intensity = 1,
  repeatEveryFrames,
  repeatEverySec,
  origin = 'center center',
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();

  if (disabled) {
    return <div style={style}>{children}</div>;
  }

  const resolvedAt = resolveTimingFrames({
    frames: atFrame,
    seconds: atSec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedDuration = Math.max(
    1,
    resolveTimingFrames({
      frames: durationFrames,
      seconds: durationSec,
      fps,
      fallbackFrames: type === 'float-ambient' ? 60 : 24,
    })
  );
  const hasRepeat =
    typeof repeatEveryFrames === 'number' || typeof repeatEverySec === 'number';
  const resolvedRepeat = hasRepeat
    ? resolveTimingFrames({
        frames: repeatEveryFrames,
        seconds: repeatEverySec,
        fps,
        fallbackFrames: 0,
      })
    : 0;

  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;
  const amp = clamp(Number.isFinite(intensity) ? intensity : 1, 0, 2);

  let u = 0;
  let isActive = false;

  if (isStatic && !hasExplicitFrame) {
    // At static rest/final without pinned frame, keep clean resting geometry
    isActive = resolvedStatic === 'final' && type === 'float-ambient';
    u = 0;
  } else if (frame >= resolvedAt) {
    const elapsed = frame - resolvedAt;
    if (type === 'float-ambient') {
      u = (elapsed / resolvedDuration) % 1;
      isActive = true;
    } else if (resolvedRepeat > 0) {
      const cycleElapsed = elapsed % resolvedRepeat;
      if (cycleElapsed > 0 && cycleElapsed < resolvedDuration) {
        u = cycleElapsed / resolvedDuration;
        isActive = true;
      }
    } else if (elapsed > 0 && elapsed < resolvedDuration) {
      u = elapsed / resolvedDuration;
      isActive = true;
    }
  }

  if (capabilities.reducedMotion) {
    const highlightStrength = isActive
      ? type === 'float-ambient'
        ? 0.35 * amp
        : RATE_FUNCTIONS.thereAndBack(u) * amp
      : 0;

    return (
      <div
        style={{
          ...style,
          transform: 'translate3d(0.00px, 0.00px, 0)',
          filter:
            highlightStrength > 0.02
              ? `brightness(${(1 + 0.14 * highlightStrength).toFixed(3)})`
              : style?.filter,
          boxShadow:
            highlightStrength > 0.02
              ? `0 0 0 ${(2.5 * highlightStrength).toFixed(2)}px ${toRgba(theme.colors.accent, 0.45 * Math.min(1, highlightStrength))}`
              : style?.boxShadow,
        }}
      >
        {children}
      </div>
    );
  }

  let tx = 0;
  let ty = 0;
  let rotDeg = 0;
  let sx = 1;
  let sy = 1;

  if (isActive && amp > 0) {
    if (type === 'pop') {
      const s = 1 + 0.12 * amp * RATE_FUNCTIONS.thereAndBack(u);
      sx = s;
      sy = s;
    } else if (type === 'shake-x') {
      const env = Math.sin(Math.PI * u);
      tx = 12 * amp * Math.sin(2 * Math.PI * 3.5 * u) * env;
    } else if (type === 'nod-y') {
      const env = Math.sin(Math.PI * u);
      ty = 10 * amp * Math.sin(2 * Math.PI * 2 * u) * env;
    } else if (type === 'wiggle') {
      rotDeg = 5.5 * amp * RATE_FUNCTIONS.wiggle(u);
      const s = 1 + 0.04 * amp * Math.sin(Math.PI * u);
      sx = s;
      sy = s;
    } else if (type === 'jello-squash') {
      const deform =
        0.14 * amp * Math.sin(2 * Math.PI * 2.5 * u) * Math.sin(Math.PI * u);
      sx = Math.max(0.72, 1 + deform);
      sy = 1 / sx;
    } else if (type === 'heartbeat') {
      const beat1 = Math.exp(-Math.pow((u - 0.24) / 0.11, 2));
      const beat2 = 0.72 * Math.exp(-Math.pow((u - 0.54) / 0.11, 2));
      const s = 1 + 0.14 * amp * (beat1 + beat2) * Math.sin(Math.PI * u);
      sx = s;
      sy = s;
    } else if (type === 'float-ambient') {
      ty = -6 * amp * Math.sin(2 * Math.PI * u);
      rotDeg = 0.8 * amp * Math.cos(2 * Math.PI * u);
    }
  }

  const transformParts = [
    `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`,
  ];
  if (Math.abs(rotDeg) > 0.005) {
    transformParts.push(`rotate(${rotDeg.toFixed(2)}deg)`);
  }
  if (Math.abs(sx - 1) > 0.0005 || Math.abs(sy - 1) > 0.0005) {
    transformParts.push(
      Math.abs(sx - sy) < 0.0005
        ? `scale(${sx.toFixed(4)})`
        : `scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`
    );
  }

  return (
    <div
      style={{
        ...style,
        transformOrigin: origin,
        transform: transformParts.join(' '),
      }}
    >
      {children}
    </div>
  );
};
