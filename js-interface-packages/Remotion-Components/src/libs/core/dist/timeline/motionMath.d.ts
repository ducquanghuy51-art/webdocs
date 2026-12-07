/**
 * Pure closed-form motion mathematics & physics utilities (0 React, 0 DOM).
 * All functions are strictly deterministic and seek-safe O(1) functions of time.
 */
export type SpringPresetName = 'spatial' | 'effects' | 'snappy' | 'gentle' | 'bouncy' | 'editorial';
export interface PerceptualSpringConfig {
    /** Target perceptual settling time in seconds (Apple SwiftUI / M3 model). */
    durationSec: number;
    /** Elastic rebound factor in [-0.95, 0.95]: 0 = critically damped (zero overshoot), >0 = bouncy, <0 = overdamped. */
    bounce: number;
    /** Effective mass (default 1). */
    mass?: number;
}
export interface ResolvedSpringParameters {
    stiffness: number;
    damping: number;
    mass: number;
    zeta: number;
    omega0: number;
    durationSec: number;
    bounce: number;
}
export interface AnalyticalSpringSample {
    /** Progress value p(t), starting at 0 and settling asymptotically at 1. */
    value: number;
    /** Instantaneous normalized velocity dp/dt in 1/seconds. */
    velocity: number;
}
export type NonSpringEasingPreset = 'linear' | 'easeInOut' | 'easeOutCubic' | 'easeInCubic' | 'easeOutExpo' | 'editorialOut' | 'emphasizedDecelerate' | 'emphasizedAccelerate' | 'easeOutBack' | 'anticipate';
export type EasingPreset = NonSpringEasingPreset | 'spring';
export type RateFunctionName = 'thereAndBack' | 'thereAndBackWithPause' | 'wiggle' | 'runningStart' | 'doubleSmooth' | 'lingering';
/**
 * Deterministic cubic-bezier easing solver (CSS / Apple Keynote / Material 3 parity)
 * using safeguarded Newton-Raphson + bisection fallback.
 */
export declare const cubicBezier: (x1: number, y1: number, x2: number, y2: number) => ((t: number) => number);
/**
 * Converts perceptual Apple SwiftUI / Material 3 spring inputs (`durationSec`, `bounce`)
 * into canonical physical spring constants (`stiffness`, `damping`, `zeta`, `omega0`).
 */
export declare const resolvePerceptualSpring: ({ durationSec, bounce, mass, }: PerceptualSpringConfig) => ResolvedSpringParameters;
/**
 * Closed-form O(1) solution of the damped harmonic oscillator
 * m*p'' + c*p' + k*(p - 1) = 0 with p(0) = 0, p'(0) = 0.
 * Returns both position `value` and instantaneous velocity `dp/dt`.
 */
export declare const evaluateAnalyticalSpring: (timeSec: number, params: Pick<ResolvedSpringParameters, 'stiffness' | 'damping' | 'mass'>) => AnalyticalSpringSample;
export declare const EASING_PRESETS: Record<NonSpringEasingPreset, (t: number) => number>;
export declare const applyEasing: (t: number, easing?: NonSpringEasingPreset | ((t: number) => number)) => number;
/**
 * Manim-inspired non-monotonic & multi-beat rate functions in t in [0, 1].
 */
export declare const RATE_FUNCTIONS: Record<RateFunctionName, (t: number) => number>;
export declare const applyRateFunction: (t: number, rateFn?: RateFunctionName | ((t: number) => number)) => number;
