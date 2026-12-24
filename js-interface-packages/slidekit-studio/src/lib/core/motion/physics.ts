import type { Transition } from 'motion/react';
import { EASING_CURVES, type EasingCurveMeta } from '../transitions/easing';
import type {
  AnimationDirection,
  AnimationEasingId,
  AnimationRuntimeConfig,
  ParsedNumericDisplay,
  ResolvedAnimationDirection,
} from '../animation/types';

export const ANIMATION_EASING_CURVES: Record<
  Exclude<AnimationEasingId, 'default'>,
  EasingCurveMeta
> = EASING_CURVES;

export const DEFAULT_ANIMATION_ACCENT = '#38BDF8';
export const DEFAULT_ANIMATION_DISTANCE_PX = 24;

export function clampAnimationDurationMs(
  durationMs: number | undefined,
  fallbackMs: number,
): number {
  if (fallbackMs <= 0 && durationMs === undefined) return 0;
  const candidate = durationMs ?? fallbackMs;
  if (!Number.isFinite(candidate)) return Math.max(0, Math.round(fallbackMs));
  if (candidate <= 0) return 0;
  return Math.min(3000, Math.max(100, Math.round(candidate)));
}

export function clampAnimationDelayMs(delayMs?: number): number {
  if (delayMs === undefined || !Number.isFinite(delayMs)) return 0;
  return Math.min(3000, Math.max(0, Math.round(delayMs)));
}

export function clampAnimationStaggerMs(staggerMs?: number): number {
  if (staggerMs === undefined || !Number.isFinite(staggerMs)) return 0;
  return Math.min(240, Math.max(0, Math.round(staggerMs)));
}

export function clampAnimationDistancePx(
  distancePx: number | undefined,
  fallbackPx = DEFAULT_ANIMATION_DISTANCE_PX,
): number {
  const candidate = distancePx ?? fallbackPx;
  if (!Number.isFinite(candidate)) return fallbackPx;
  return Math.min(240, Math.max(0, Math.round(candidate)));
}

export function clampAnimationIntensity(intensity?: number): number {
  if (intensity === undefined || !Number.isFinite(intensity)) return 1;
  return Math.min(1.5, Math.max(0.5, intensity));
}

export function clampAnimationPlaybackRate(playbackRate?: number): number {
  if (playbackRate === undefined || !Number.isFinite(playbackRate)) return 1;
  return Math.min(2, Math.max(0.2, playbackRate));
}

export function resolveAnimationRepeat(repeat?: number | 'infinite'): number {
  if (repeat === 'infinite') return Number.POSITIVE_INFINITY;
  if (repeat === undefined || !Number.isFinite(repeat)) return 0;
  return Math.max(0, Math.floor(repeat));
}

export function resolveAnimationDirection(
  configDirection: AnimationDirection | undefined,
  defaultDirection: ResolvedAnimationDirection = 'up',
): ResolvedAnimationDirection {
  if (!configDirection || configDirection === 'auto') {
    return defaultDirection;
  }
  return configDirection;
}

/**
 * Converts a resolved animation direction + pixel distance into an initial `(x, y)` offset vector
 * for ENTRANCE effects:
 * - `'up'` rises upward into place (starts at `+distance` on Y).
 * - `'down'` descends into place (starts at `-distance` on Y).
 * - `'left'` enters moving leftward (starts at `+distance` on X).
 * - `'right'` enters moving rightward (starts at `-distance` on X).
 */
export function resolveDirectionOffset(
  direction: ResolvedAnimationDirection,
  distancePx: number,
): { x: number; y: number } {
  switch (direction) {
    case 'up':
      return { x: 0, y: distancePx };
    case 'down':
      return { x: 0, y: -distancePx };
    case 'left':
      return { x: distancePx, y: 0 };
    case 'right':
      return { x: -distancePx, y: 0 };
    case 'center':
      return { x: 0, y: 0 };
  }
}

/**
 * Converts a resolved animation direction + pixel distance into a destination `(x, y)` offset vector
 * for EXIT effects (flying outward along the named direction):
 * - `'up'` flies upward out (`-distance` on Y).
 * - `'down'` flies downward out (`+distance` on Y).
 * - `'left'` flies leftward out (`-distance` on X).
 * - `'right'` flies rightward out (`+distance` on X).
 */
export function resolveExitDirectionOffset(
  direction: ResolvedAnimationDirection,
  distancePx: number,
): { x: number; y: number } {
  switch (direction) {
    case 'up':
      return { x: 0, y: -distancePx };
    case 'down':
      return { x: 0, y: distancePx };
    case 'left':
      return { x: -distancePx, y: 0 };
    case 'right':
      return { x: distancePx, y: 0 };
    case 'center':
      return { x: 0, y: distancePx };
  }
}

/**
 * Returns the hidden `clip-path: inset(...)` polygon corresponding to a directional wipe.
 * - For `mode === 'reveal'`, sweeping `'right'` uncovers from left→right (starts clipped on right: `inset(0% 100% 0% 0%)`).
 * - For `mode === 'dismiss'`, sweeping `'right'` hides left→right (ends clipped on left: `inset(0% 0% 0% 100%)`).
 */
export function resolveDirectionalClipInset(
  direction: ResolvedAnimationDirection,
  mode: 'reveal' | 'dismiss',
): string {
  if (mode === 'reveal') {
    switch (direction) {
      case 'right':
        return 'inset(0% 100% 0% 0%)';
      case 'left':
        return 'inset(0% 0% 0% 100%)';
      case 'down':
        return 'inset(0% 0% 100% 0%)';
      case 'up':
        return 'inset(100% 0% 0% 0%)';
      case 'center':
        return 'inset(0% 50% 0% 50%)';
    }
  }

  // dismiss
  switch (direction) {
    case 'right':
      return 'inset(0% 0% 0% 100%)';
    case 'left':
      return 'inset(0% 100% 0% 0%)';
    case 'down':
      return 'inset(100% 0% 0% 0%)';
    case 'up':
      return 'inset(0% 0% 100% 0%)';
    case 'center':
      return 'inset(0% 50% 0% 50%)';
  }
}

/**
 * Parses a KPI/numeric display string (e.g. `"99.8%"`, `"$1,240"`, `"+42 ms"`, `"0.003"`)
 * into structured parts for smooth `number-counter-roll` odometer interpolation.
 * Returns `null` if the string does not contain a numeric value.
 */
export function parseNumericDisplay(raw: string | number): ParsedNumericDisplay | null {
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw)) return null;
    const text = String(raw);
    const dotIndex = text.indexOf('.');
    return {
      prefix: '',
      value: raw,
      decimals: dotIndex >= 0 ? text.length - dotIndex - 1 : 0,
      useGrouping: Math.abs(raw) >= 1000,
      suffix: '',
    };
  }

  const trimmed = raw.trim();
  const match = /^([^0-9+-]*?)([+-]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)(.*)$/.exec(trimmed);
  if (!match) return null;

  const [, prefix, numToken, suffix] = match;
  const normalized = numToken.replace(/,/g, '');
  const value = Number.parseFloat(normalized);
  if (!Number.isFinite(value)) return null;

  const dotIndex = normalized.indexOf('.');
  return {
    prefix,
    value,
    decimals: dotIndex >= 0 ? normalized.length - dotIndex - 1 : 0,
    useGrouping: numToken.includes(','),
    suffix,
  };
}

/**
 * Formats an interpolated numeric value at progress `t ∈ [0, 1]` using cubic ease-out,
 * preserving prefix, suffix, decimal precision, and thousands separators.
 */
export function formatInterpolatedNumber(
  parsed: ParsedNumericDisplay,
  progress: number,
): string {
  const clamped = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 1));
  const eased = 1 - (1 - clamped) ** 3;
  const current = clamped >= 1 ? parsed.value : parsed.value * eased;

  const formattedNumber = parsed.useGrouping
    ? current.toLocaleString('en-US', {
        minimumFractionDigits: parsed.decimals,
        maximumFractionDigits: parsed.decimals,
      })
    : current.toFixed(parsed.decimals);

  return `${parsed.prefix}${formattedNumber}${parsed.suffix}`;
}

export function resolveEffectiveAnimationDurationSec(
  defaultDurationMs: number,
  config?: AnimationRuntimeConfig,
): number {
  const baseMs = clampAnimationDurationMs(config?.durationMs, defaultDurationMs);
  if (baseMs === 0) return 0;
  const rate = clampAnimationPlaybackRate(config?.playbackRate);
  return Number((baseMs / 1000 / rate).toFixed(4));
}

export function resolveEffectiveAnimationDelaySec(
  delayMs: number | undefined,
  playbackRate?: number,
): number {
  const baseMs = clampAnimationDelayMs(delayMs);
  if (baseMs === 0) return 0;
  const rate = clampAnimationPlaybackRate(playbackRate);
  return Number((baseMs / 1000 / rate).toFixed(4));
}

export function resolveEffectiveAnimationStaggerSec(
  staggerMs: number | undefined,
  playbackRate?: number,
): number {
  const baseMs = clampAnimationStaggerMs(staggerMs);
  if (baseMs === 0) return 0;
  const rate = clampAnimationPlaybackRate(playbackRate);
  return Number((baseMs / 1000 / rate).toFixed(4));
}

/**
 * Builds a Motion `Transition` object honoring duration, delay, easing/spring curve,
 * repeat count, and Slow-Mo `playbackRate`.
 */
export function resolveAnimationMotionTransition(
  defaultDurationMs: number,
  defaultEasing: Exclude<AnimationEasingId, 'default'>,
  config?: AnimationRuntimeConfig,
  overrideDelayMs?: number,
): Transition {
  const durationSec = resolveEffectiveAnimationDurationSec(defaultDurationMs, config);
  const delaySec = resolveEffectiveAnimationDelaySec(
    overrideDelayMs ?? config?.delayMs,
    config?.playbackRate,
  );

  if (durationSec === 0) {
    return { duration: 0, delay: 0 };
  }

  const chosenEasingId =
    config?.easing && config.easing !== 'default' ? config.easing : defaultEasing;
  const curve = ANIMATION_EASING_CURVES[chosenEasingId] ?? ANIMATION_EASING_CURVES['apple-quint'];
  const repeat = resolveAnimationRepeat(config?.repeat);

  if (curve.kind === 'spring' && curve.spring) {
    const rate = clampAnimationPlaybackRate(config?.playbackRate);
    if (rate !== 1 || config?.durationMs !== undefined) {
      return {
        type: 'spring',
        duration: durationSec,
        delay: delaySec,
        bounce: chosenEasingId === 'spring-snappy' ? 0.2 : 0.1,
        repeat,
      };
    }
    return {
      type: 'spring',
      stiffness: curve.spring.stiffness,
      damping: curve.spring.damping,
      mass: curve.spring.mass,
      delay: delaySec,
      repeat,
    };
  }

  return {
    duration: durationSec,
    delay: delaySec,
    ease: curve.bezier ?? [0.22, 1, 0.36, 1],
    repeat,
  };
}
