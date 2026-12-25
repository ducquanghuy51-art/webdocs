import type { Transition } from 'motion/react';
import type {
  ResolvedAxisDirection,
  TransitionAxisDirection,
  TransitionEasingId,
  TransitionRuntimeConfig,
} from './types';

export interface EasingCurveMeta {
  id: Exclude<TransitionEasingId, 'default'>;
  label: string;
  kind: 'cubic-bezier' | 'spring';
  bezier?: [number, number, number, number];
  spring?: { stiffness: number; damping: number; mass: number };
}

export const EASING_CURVES: Record<Exclude<TransitionEasingId, 'default'>, EasingCurveMeta> = {
  'apple-quint': {
    id: 'apple-quint',
    label: 'Apple Quintic',
    kind: 'cubic-bezier',
    bezier: [0.22, 1, 0.36, 1],
  },
  'cinema-expo': {
    id: 'cinema-expo',
    label: 'Cinema Expo',
    kind: 'cubic-bezier',
    bezier: [0.16, 1, 0.3, 1],
  },
  'spring-snappy': {
    id: 'spring-snappy',
    label: 'Spring Snappy',
    kind: 'spring',
    spring: { stiffness: 320, damping: 30, mass: 0.9 },
  },
  'spring-silky': {
    id: 'spring-silky',
    label: 'Spring Silky',
    kind: 'spring',
    spring: { stiffness: 210, damping: 26, mass: 1.0 },
  },
};

export function clampDurationMs(durationMs: number | undefined, fallbackMs: number): number {
  if (fallbackMs <= 0 && durationMs === undefined) return 0;
  const candidate = durationMs ?? fallbackMs;
  if (!Number.isFinite(candidate)) return fallbackMs;
  if (candidate <= 0) return 0;
  return Math.min(2400, Math.max(120, Math.round(candidate)));
}

export function clampPlaybackRate(playbackRate?: number): number {
  if (playbackRate === undefined || !Number.isFinite(playbackRate)) return 1;
  return Math.min(2, Math.max(0.2, playbackRate));
}

export function clampIntensity(intensity?: number): number {
  if (intensity === undefined || !Number.isFinite(intensity)) return 1;
  return Math.min(1.5, Math.max(0.5, intensity));
}

/**
 * Computes effective duration in seconds, scaling cleanly by `playbackRate`
 * (e.g. `playbackRate: 0.25` plays 4x slower for frame-by-frame inspection).
 */
export function resolveEffectiveDurationSec(
  defaultDurationMs: number,
  config?: TransitionRuntimeConfig,
): number {
  const baseMs = clampDurationMs(config?.durationMs, defaultDurationMs);
  if (baseMs === 0) return 0;
  const rate = clampPlaybackRate(config?.playbackRate);
  return Number(((baseMs / 1000) / rate).toFixed(4));
}

/**
 * Resolves the concrete movement direction.
 * When `configDirection` is `'auto'` (or omitted), forward navigation (`+1`) uses
 * `defaultDirection` and backward navigation (`-1`) mirrors it along the same axis.
 */
export function resolveAxisDirection(
  navDirection: 1 | -1,
  configDirection: TransitionAxisDirection = 'auto',
  defaultDirection: ResolvedAxisDirection = 'left',
): ResolvedAxisDirection {
  const mirror = (dir: ResolvedAxisDirection): ResolvedAxisDirection => {
    switch (dir) {
      case 'left':
        return 'right';
      case 'right':
        return 'left';
      case 'up':
        return 'down';
      case 'down':
        return 'up';
    }
  };

  if (configDirection === 'auto') {
    return navDirection >= 0 ? defaultDirection : mirror(defaultDirection);
  }

  return navDirection >= 0 ? configDirection : mirror(configDirection);
}

/**
 * Builds a Motion `Transition` object honoring custom duration, easing preset,
 * and `playbackRate` (including spring slow-motion scaling).
 */
export function resolveTransitionMotion(
  defaultDurationMs: number,
  defaultEasing: Exclude<TransitionEasingId, 'default'>,
  config?: TransitionRuntimeConfig,
): Transition {
  const durationSec = resolveEffectiveDurationSec(defaultDurationMs, config);
  if (durationSec === 0) {
    return { duration: 0 };
  }

  const chosenEasingId =
    config?.easing && config.easing !== 'default' ? config.easing : defaultEasing;
  const curve = EASING_CURVES[chosenEasingId] ?? EASING_CURVES['apple-quint'];

  if (curve.kind === 'spring' && curve.spring) {
    const rate = clampPlaybackRate(config?.playbackRate);
    // When slowing down or customizing duration, use physics-based duration spring
    // so slow-mo (0.25x) accurately stretches spring motion without overshoot drift.
    if (rate !== 1 || config?.durationMs !== undefined) {
      return {
        type: 'spring',
        duration: durationSec,
        bounce: chosenEasingId === 'spring-snappy' ? 0.16 : 0.08,
      };
    }
    return {
      type: 'spring',
      stiffness: curve.spring.stiffness,
      damping: curve.spring.damping,
      mass: curve.spring.mass,
    };
  }

  return {
    duration: durationSec,
    ease: curve.bezier ?? [0.22, 1, 0.36, 1],
  };
}
