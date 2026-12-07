import React from 'react';
import {spring} from 'remotion';
import {useRenderCapabilities} from '../runtime/RenderCapabilitiesContext';
import {useVideoTheme} from '../runtime/ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from './TimelineContext';
import type {MotionTimingProps} from '../kernel/tokens';
import {
  applyEasing,
  applyRateFunction,
  cubicBezier,
  EASING_PRESETS,
  type EasingPreset,
  evaluateAnalyticalSpring,
  type NonSpringEasingPreset,
  type PerceptualSpringConfig,
  RATE_FUNCTIONS,
  type RateFunctionName,
  type ResolvedSpringParameters,
  resolvePerceptualSpring,
  type SpringPresetName,
} from './motionMath';

export {
  applyEasing,
  applyRateFunction,
  cubicBezier,
  EASING_PRESETS,
  evaluateAnalyticalSpring,
  RATE_FUNCTIONS,
  resolvePerceptualSpring,
};
export type {
  EasingPreset,
  NonSpringEasingPreset,
  PerceptualSpringConfig,
  RateFunctionName,
  ResolvedSpringParameters,
  SpringPresetName,
};

export type EffectQuality = 'fast' | 'balanced' | 'high';

export type StaticBehavior = 'final' | 'rest' | 'disabled';

export type MotionPhase =
  | 'before'
  | 'entering'
  | 'holding'
  | 'exiting'
  | 'exited';

export interface BaseEffectProps extends MotionTimingProps {
  /** Effect strength multiplier in [0, 1]. */
  intensity?: number;
  /** Rasterization cost tier; 'fast' simplifies heavy SVG blurs/filters. */
  quality?: EffectQuality;
  /** Fallback behavior when rendered outside Remotion without an explicit StaticFrameProvider frame. */
  staticBehavior?: StaticBehavior;
  /** Disables the effect completely while preserving children. */
  disabled?: boolean;
  /** Deterministic seed for organic variations or noise. */
  seed?: string;
  style?: React.CSSProperties;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export interface UseMotionProgressOptions extends MotionTimingProps {
  /** Easing curve preset, `'spring'`, or custom pure `(t) => number` function. */
  easing?: EasingPreset | ((t: number) => number);
  /** Semantic spring personality preset from `theme.motion.springs`. */
  springPreset?: SpringPresetName;
  /** Apple SwiftUI / Material 3 perceptual bounce factor in `[-0.95, 0.95]`. */
  bounce?: number;
  damping?: number;
  stiffness?: number;
  mass?: number;
  overshootClamping?: boolean;
  /** Optional non-monotonic Manim-style rate function applied instead of monotonic entrance easing. */
  rateFunction?: RateFunctionName | ((t: number) => number);
  /** Exit duration in frames (requires `totalFrames` or `totalSec`). */
  outFrames?: number;
  /** Exit duration in seconds (requires `totalFrames` or `totalSec`). */
  outSec?: number;
  /** Total lifecycle length in frames for dual-phase in/out envelopes. */
  totalFrames?: number;
  /** Total lifecycle length in seconds for dual-phase in/out envelopes. */
  totalSec?: number;
  /** Set to `'auto'` when `totalFrames`/`totalSec` is provided to compute exit duration via `theme.motion.exitSpeedMultiplier`. */
  exit?: 'auto' | 'none';
  /** Easing curve for the exit phase (default `'emphasizedAccelerate'`). */
  exitEasing?: NonSpringEasingPreset | ((t: number) => number);
  staticBehavior?: StaticBehavior;
  reducedMotion?: boolean;
  disabled?: boolean;
}

export interface MotionProgressResult {
  /** Combined envelope progress (`inProgress * (1 - outProgress)`). */
  progress: number;
  /** Entrance progress [0..1] (may briefly exceed 1 for bouncy springs unless clamped). */
  inProgress: number;
  /** Exit progress [0..1] (0 before exit window, 1 after exit completes). */
  outProgress: number;
  /** Instantaneous normalized velocity dp/dt (1/seconds), deterministic & seek-safe O(1). */
  velocity: number;
  /** Semantic lifecycle phase of this motion at the current frame. */
  phase: MotionPhase;
  rawProgress: number;
  frame: number;
  localFrame: number;
  fps: number;
  delayFrames: number;
  durationFrames: number;
  isActive: boolean;
  isSettled: boolean;
  isStatic: boolean;
  hasExplicitFrame: boolean;
}

export function useMotionProgress(
  options: UseMotionProgressOptions = {}
): MotionProgressResult {
  const {
    delayFrames: rawDelayFrames,
    delaySec,
    durationFrames: rawDurationFrames,
    durationSec,
    easing = 'easeOutCubic',
    springPreset,
    bounce,
    damping,
    stiffness,
    mass = 1,
    overshootClamping = false,
    rateFunction,
    outFrames: rawOutFrames,
    outSec,
    totalFrames: rawTotalFrames,
    totalSec,
    exit = 'none',
    exitEasing = 'emphasizedAccelerate',
    staticBehavior: explicitStaticBehavior,
    reducedMotion: explicitReducedMotion,
    disabled = false,
  } = options;

  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();

  const staticBehavior = explicitStaticBehavior ?? capabilities.staticBehavior;
  const reducedMotion = explicitReducedMotion ?? capabilities.reducedMotion;

  const hasPerceptualSpring =
    springPreset !== undefined || bounce !== undefined;
  const presetConfig = springPreset
    ? theme.motion.springs[springPreset]
    : theme.motion.springs.spatial;

  const defaultDurationFrames = hasPerceptualSpring
    ? Math.max(1, Math.round(presetConfig.durationSec * fps))
    : 24;

  const delayFrames = resolveTimingFrames({
    frames: rawDelayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const durationFrames = resolveTimingFrames({
    frames: rawDurationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: defaultDurationFrames,
  });

  const hasTotal =
    typeof rawTotalFrames === 'number' || typeof totalSec === 'number';
  const resolvedTotal = hasTotal
    ? resolveTimingFrames({
        frames: rawTotalFrames,
        seconds: totalSec,
        fps,
        fallbackFrames: 0,
      })
    : undefined;

  const hasExplicitOut =
    typeof rawOutFrames === 'number' || typeof outSec === 'number';
  const resolvedOut = hasExplicitOut
    ? resolveTimingFrames({
        frames: rawOutFrames,
        seconds: outSec,
        fps,
        fallbackFrames: 0,
      })
    : exit === 'auto' && hasTotal
      ? Math.max(
          1,
          Math.round(durationFrames * theme.motion.exitSpeedMultiplier)
        )
      : 0;

  const localFrame = frame - delayFrames;

  if (disabled) {
    return {
      progress: 1,
      inProgress: 1,
      outProgress: 0,
      velocity: 0,
      phase: 'holding',
      rawProgress: 1,
      frame,
      localFrame,
      fps,
      delayFrames,
      durationFrames,
      isActive: true,
      isSettled: true,
      isStatic,
      hasExplicitFrame,
    };
  }

  // Outside Remotion without explicit frame pinning: obey staticBehavior contract
  if (isStatic && !hasExplicitFrame) {
    const settled = staticBehavior === 'final';
    return {
      progress: settled ? 1 : 0,
      inProgress: settled ? 1 : 0,
      outProgress: 0,
      velocity: 0,
      phase: settled ? 'holding' : 'before',
      rawProgress: settled ? 1 : 0,
      frame,
      localFrame,
      fps,
      delayFrames,
      durationFrames,
      isActive: settled,
      isSettled: settled,
      isStatic,
      hasExplicitFrame,
    };
  }

  if (localFrame < 0) {
    return {
      progress: 0,
      inProgress: 0,
      outProgress: 0,
      velocity: 0,
      phase: 'before',
      rawProgress: 0,
      frame,
      localFrame,
      fps,
      delayFrames,
      durationFrames,
      isActive: false,
      isSettled: false,
      isStatic,
      hasExplicitFrame,
    };
  }

  const hasExitWindow = resolvedOut > 0 && typeof resolvedTotal === 'number';
  const outStart = hasExitWindow
    ? Math.max(delayFrames, resolvedTotal - resolvedOut)
    : Infinity;

  if (reducedMotion) {
    const isExited = hasExitWindow && frame >= resolvedTotal;
    const settledVal = isExited ? 0 : 1;
    return {
      progress: settledVal,
      inProgress: 1,
      outProgress: isExited ? 1 : 0,
      velocity: 0,
      phase: isExited ? 'exited' : 'holding',
      rawProgress: 1,
      frame,
      localFrame,
      fps,
      delayFrames,
      durationFrames,
      isActive: true,
      isSettled: true,
      isStatic,
      hasExplicitFrame,
    };
  }

  const rawProgress =
    durationFrames > 0 ? clamp01(localFrame / durationFrames) : 1;

  let inProgress: number;
  let inVelocity = 0;

  if (rateFunction) {
    inProgress = applyRateFunction(rawProgress, rateFunction);
    if (durationFrames > 0 && rawProgress > 0 && rawProgress < 1) {
      const dt = 0.002;
      const pNext = applyRateFunction(clamp01(rawProgress + dt), rateFunction);
      const pPrev = applyRateFunction(clamp01(rawProgress - dt), rateFunction);
      const durationSecActual = durationFrames / Math.max(1, fps);
      inVelocity = (pNext - pPrev) / (2 * dt * durationSecActual);
    }
  } else if (easing === 'spring') {
    const useAnalytical =
      hasPerceptualSpring && damping === undefined && stiffness === undefined;

    if (useAnalytical) {
      const targetDurationSec =
        typeof durationSec === 'number'
          ? durationSec
          : typeof rawDurationFrames === 'number'
            ? rawDurationFrames / Math.max(1, fps)
            : presetConfig.durationSec;
      const targetBounce = bounce ?? presetConfig.bounce;
      const springParams = resolvePerceptualSpring({
        durationSec: targetDurationSec,
        bounce: targetBounce,
        mass,
      });
      const sample = evaluateAnalyticalSpring(localFrame / Math.max(1, fps), springParams);
      inProgress = overshootClamping ? clamp01(sample.value) : sample.value;
      inVelocity =
        overshootClamping && (sample.value <= 0 || sample.value >= 1)
          ? 0
          : sample.velocity;
    } else {
      const resolvedDamping = damping ?? theme.motion.defaultDamping;
      const resolvedStiffness = stiffness ?? theme.motion.defaultStiffness;
      const evalSpringAt = (f: number) =>
        spring({
          frame: Math.max(0, f),
          fps,
          config: {
            damping: resolvedDamping,
            stiffness: resolvedStiffness,
            mass,
            overshootClamping,
          },
        });
      inProgress = evalSpringAt(localFrame);
      const df = 0.25;
      inVelocity =
        ((evalSpringAt(localFrame + df) - evalSpringAt(Math.max(0, localFrame - df))) /
          (2 * df)) *
        fps;
    }
  } else if (typeof easing === 'function') {
    inProgress = easing(rawProgress);
    if (durationFrames > 0 && rawProgress > 0 && rawProgress < 1) {
      const dt = 0.002;
      const durationSecActual = durationFrames / Math.max(1, fps);
      inVelocity =
        (easing(clamp01(rawProgress + dt)) - easing(clamp01(rawProgress - dt))) /
        (2 * dt * durationSecActual);
    }
  } else if (hasPerceptualSpring) {
    // User explicitly specified springPreset / bounce alongside default easing='easeOutCubic'
    const targetDurationSec =
      typeof durationSec === 'number'
        ? durationSec
        : typeof rawDurationFrames === 'number'
          ? rawDurationFrames / Math.max(1, fps)
          : presetConfig.durationSec;
    const springParams = resolvePerceptualSpring({
      durationSec: targetDurationSec,
      bounce: bounce ?? presetConfig.bounce,
      mass,
    });
    const sample = evaluateAnalyticalSpring(localFrame / Math.max(1, fps), springParams);
    inProgress = overshootClamping ? clamp01(sample.value) : sample.value;
    inVelocity =
      overshootClamping && (sample.value <= 0 || sample.value >= 1)
        ? 0
        : sample.velocity;
  } else {
    inProgress = applyEasing(rawProgress, easing);
    if (durationFrames > 0 && rawProgress > 0 && rawProgress < 1) {
      const dt = 0.002;
      const durationSecActual = durationFrames / Math.max(1, fps);
      inVelocity =
        (applyEasing(clamp01(rawProgress + dt), easing) -
          applyEasing(clamp01(rawProgress - dt), easing)) /
        (2 * dt * durationSecActual);
    }
  }

  let outProgress = 0;
  let outVelocity = 0;
  if (hasExitWindow && frame >= outStart) {
    const outRaw = clamp01((frame - outStart) / resolvedOut);
    outProgress = applyEasing(outRaw, exitEasing);
    if (outRaw > 0 && outRaw < 1) {
      const dt = 0.002;
      const outDurationSec = resolvedOut / Math.max(1, fps);
      outVelocity =
        (applyEasing(clamp01(outRaw + dt), exitEasing) -
          applyEasing(clamp01(outRaw - dt), exitEasing)) /
        (2 * dt * outDurationSec);
    }
  }

  const progress = inProgress * (1 - outProgress);
  const velocity =
    inVelocity * (1 - outProgress) - inProgress * outVelocity;

  let phase: MotionPhase = 'holding';
  if (hasExitWindow && resolvedTotal !== undefined && frame >= resolvedTotal) {
    phase = 'exited';
  } else if (hasExitWindow && frame >= outStart) {
    phase = 'exiting';
  } else if (rawProgress < 1 && (easing !== 'spring' || Math.abs(inProgress - 1) > 0.002)) {
    phase = 'entering';
  }

  return {
    progress,
    inProgress,
    outProgress,
    velocity,
    phase,
    rawProgress,
    frame,
    localFrame,
    fps,
    delayFrames,
    durationFrames,
    isActive: true,
    isSettled:
      (phase === 'holding' && rawProgress >= 1) || phase === 'exited',
    isStatic,
    hasExplicitFrame,
  };
}
