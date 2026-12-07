/**
 * Pure closed-form motion mathematics & physics utilities (0 React, 0 DOM).
 * All functions are strictly deterministic and seek-safe O(1) functions of time.
 */

export type SpringPresetName =
  | 'spatial'
  | 'effects'
  | 'snappy'
  | 'gentle'
  | 'bouncy'
  | 'editorial';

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

export type NonSpringEasingPreset =
  | 'linear'
  | 'easeInOut'
  | 'easeOutCubic'
  | 'easeInCubic'
  | 'easeOutExpo'
  | 'editorialOut'
  | 'emphasizedDecelerate'
  | 'emphasizedAccelerate'
  | 'easeOutBack'
  | 'anticipate';

export type EasingPreset = NonSpringEasingPreset | 'spring';

export type RateFunctionName =
  | 'thereAndBack'
  | 'thereAndBackWithPause'
  | 'wiggle'
  | 'runningStart'
  | 'doubleSmooth'
  | 'lingering';

const clamp01 = (v: number): number => {
  if (!Number.isFinite(v)) {
    return 0;
  }
  return Math.max(0, Math.min(1, v));
};

const smootherstep = (rawT: number): number => {
  const t = clamp01(rawT);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

const sampleBezierComponent = (u: number, p1: number, p2: number): number => {
  const mu = 1 - u;
  return 3 * mu * mu * u * p1 + 3 * mu * u * u * p2 + u * u * u;
};

const sampleBezierDerivative = (u: number, p1: number, p2: number): number => {
  const mu = 1 - u;
  return 3 * mu * mu * p1 + 6 * mu * u * (p2 - p1) + 3 * u * u * (1 - p2);
};

/**
 * Deterministic cubic-bezier easing solver (CSS / Apple Keynote / Material 3 parity)
 * using safeguarded Newton-Raphson + bisection fallback.
 */
export const cubicBezier = (
  x1: number,
  y1: number,
  x2: number,
  y2: number
): ((t: number) => number) => {
  const cx1 = clamp01(x1);
  const cx2 = clamp01(x2);

  return (rawT: number): number => {
    const t = clamp01(rawT);
    if (t === 0) return 0;
    if (t === 1) return 1;

    let lo = 0;
    let hi = 1;
    let u = t;

    for (let i = 0; i < 6; i++) {
      const err = sampleBezierComponent(u, cx1, cx2) - t;
      if (Math.abs(err) < 1e-6) {
        return sampleBezierComponent(u, y1, y2);
      }
      if (err < 0) {
        lo = u;
      } else {
        hi = u;
      }
      const slope = sampleBezierDerivative(u, cx1, cx2);
      if (Math.abs(slope) > 1e-6) {
        const next = u - err / slope;
        u = next > lo && next < hi ? next : 0.5 * (lo + hi);
      } else {
        u = 0.5 * (lo + hi);
      }
    }

    for (let i = 0; i < 12; i++) {
      const err = sampleBezierComponent(u, cx1, cx2) - t;
      if (Math.abs(err) < 1e-6) {
        break;
      }
      if (err < 0) {
        lo = u;
      } else {
        hi = u;
      }
      u = 0.5 * (lo + hi);
    }

    return sampleBezierComponent(u, y1, y2);
  };
};

/**
 * Converts perceptual Apple SwiftUI / Material 3 spring inputs (`durationSec`, `bounce`)
 * into canonical physical spring constants (`stiffness`, `damping`, `zeta`, `omega0`).
 */
export const resolvePerceptualSpring = ({
  durationSec,
  bounce,
  mass = 1,
}: PerceptualSpringConfig): ResolvedSpringParameters => {
  const safeDuration = Math.max(0.01, Number.isFinite(durationSec) ? durationSec : 0.45);
  const safeBounce = Math.max(-0.95, Math.min(0.95, Number.isFinite(bounce) ? bounce : 0));
  const safeMass = Math.max(0.01, Number.isFinite(mass) ? mass : 1);

  const omega0 = (2 * Math.PI) / safeDuration;
  const zeta = safeBounce >= 0 ? 1 - safeBounce : 1 / (1 + safeBounce);
  const stiffness = safeMass * omega0 * omega0;
  const damping = 2 * safeMass * zeta * omega0;

  return {
    stiffness,
    damping,
    mass: safeMass,
    zeta,
    omega0,
    durationSec: safeDuration,
    bounce: safeBounce,
  };
};

/**
 * Closed-form O(1) solution of the damped harmonic oscillator
 * m*p'' + c*p' + k*(p - 1) = 0 with p(0) = 0, p'(0) = 0.
 * Returns both position `value` and instantaneous velocity `dp/dt`.
 */
export const evaluateAnalyticalSpring = (
  timeSec: number,
  params: Pick<ResolvedSpringParameters, 'stiffness' | 'damping' | 'mass'>
): AnalyticalSpringSample => {
  if (!Number.isFinite(timeSec) || timeSec <= 0) {
    return {value: 0, velocity: 0};
  }

  const m = Math.max(0.01, params.mass);
  const k = Math.max(1e-6, params.stiffness);
  const c = Math.max(0, params.damping);
  const omega0 = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(k * m));

  if (Math.abs(zeta - 1) < 1e-6) {
    const expTerm = Math.exp(-omega0 * timeSec);
    return {
      value: 1 - expTerm * (1 + omega0 * timeSec),
      velocity: omega0 * omega0 * timeSec * expTerm,
    };
  }

  if (zeta < 1) {
    const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
    const expTerm = Math.exp(-zeta * omega0 * timeSec);
    const sinTerm = Math.sin(omegaD * timeSec);
    const cosTerm = Math.cos(omegaD * timeSec);
    return {
      value: 1 - expTerm * (cosTerm + ((zeta * omega0) / omegaD) * sinTerm),
      velocity: ((omega0 * omega0) / omegaD) * expTerm * sinTerm,
    };
  }

  // Overdamped (zeta > 1)
  const gamma = omega0 * Math.sqrt(zeta * zeta - 1);
  const r1 = -omega0 * zeta + gamma;
  const r2 = -omega0 * zeta - gamma;
  const e1 = Math.exp(r1 * timeSec);
  const e2 = Math.exp(r2 * timeSec);
  const denom = r2 - r1;

  return {
    value: 1 - (r2 * e1 - r1 * e2) / denom,
    velocity: ((r1 * r2) / denom) * (e2 - e1),
  };
};

const anticipateCurve = cubicBezier(0.36, -0.6, 0.22, 1);

export const EASING_PRESETS: Record<
  NonSpringEasingPreset,
  (t: number) => number
> = {
  linear: (t) => clamp01(t),
  easeInOut: (t) => {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  },
  easeOutCubic: (t) => {
    const x = clamp01(t);
    return 1 - Math.pow(1 - x, 3);
  },
  easeInCubic: (t) => {
    const x = clamp01(t);
    return x * x * x;
  },
  easeOutExpo: (t) => {
    const x = clamp01(t);
    return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
  },
  editorialOut: cubicBezier(0.16, 1, 0.3, 1),
  emphasizedDecelerate: cubicBezier(0.05, 0.7, 0.1, 1),
  emphasizedAccelerate: cubicBezier(0.3, 0, 0.8, 0.15),
  easeOutBack: (t) => {
    const x = clamp01(t);
    if (x === 0) return 0;
    if (x === 1) return 1;
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  },
  anticipate: anticipateCurve,
};

export const applyEasing = (
  t: number,
  easing: NonSpringEasingPreset | ((t: number) => number) = 'easeOutCubic'
): number => {
  if (typeof easing === 'function') {
    return easing(clamp01(t));
  }
  return EASING_PRESETS[easing](t);
};

const lingeringCurve = cubicBezier(0.08, 0.88, 0.25, 1);

/**
 * Manim-inspired non-monotonic & multi-beat rate functions in t in [0, 1].
 */
export const RATE_FUNCTIONS: Record<RateFunctionName, (t: number) => number> = {
  thereAndBack: (t) => {
    const u = clamp01(t);
    return u < 0.5 ? smootherstep(2 * u) : smootherstep(2 * (1 - u));
  },
  thereAndBackWithPause: (t) => {
    const u = clamp01(t);
    const pauseRatio = 0.3;
    const ramp = (1 - pauseRatio) / 2;
    if (u < ramp) {
      return smootherstep(u / ramp);
    }
    if (u <= 1 - ramp) {
      return 1;
    }
    return smootherstep((1 - u) / ramp);
  },
  wiggle: (t) => {
    const u = clamp01(t);
    return Math.sin(2 * Math.PI * 3 * u) * Math.sin(Math.PI * u);
  },
  runningStart: anticipateCurve,
  doubleSmooth: (t) => {
    const u = clamp01(t);
    return u < 0.5
      ? 0.5 * smootherstep(2 * u)
      : 0.5 * (1 + smootherstep(2 * (u - 0.5)));
  },
  lingering: lingeringCurve,
};

export const applyRateFunction = (
  t: number,
  rateFn: RateFunctionName | ((t: number) => number) = 'thereAndBack'
): number => {
  if (typeof rateFn === 'function') {
    return rateFn(clamp01(t));
  }
  return RATE_FUNCTIONS[rateFn](t);
};
