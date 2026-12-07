import React from 'react';
import type { MotionTimingProps } from '../kernel/tokens';
import { applyEasing, applyRateFunction, cubicBezier, EASING_PRESETS, type EasingPreset, evaluateAnalyticalSpring, type NonSpringEasingPreset, type PerceptualSpringConfig, RATE_FUNCTIONS, type RateFunctionName, type ResolvedSpringParameters, resolvePerceptualSpring, type SpringPresetName } from './motionMath';
export { applyEasing, applyRateFunction, cubicBezier, EASING_PRESETS, evaluateAnalyticalSpring, RATE_FUNCTIONS, resolvePerceptualSpring, };
export type { EasingPreset, NonSpringEasingPreset, PerceptualSpringConfig, RateFunctionName, ResolvedSpringParameters, SpringPresetName, };
export type EffectQuality = 'fast' | 'balanced' | 'high';
export type StaticBehavior = 'final' | 'rest' | 'disabled';
export type MotionPhase = 'before' | 'entering' | 'holding' | 'exiting' | 'exited';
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
export declare function useMotionProgress(options?: UseMotionProgressOptions): MotionProgressResult;
