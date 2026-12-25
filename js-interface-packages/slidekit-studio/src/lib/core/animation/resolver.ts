import {
  DEFAULT_ANIMATION_ACCENT,
  clampAnimationDelayMs,
  clampAnimationDistancePx,
  clampAnimationDurationMs,
  clampAnimationIntensity,
  clampAnimationPlaybackRate,
  clampAnimationStaggerMs,
  resolveAnimationDirection,
  resolveAnimationMotionTransition,
  resolveAnimationRepeat,
  resolveEffectiveAnimationDelaySec,
  resolveEffectiveAnimationDurationSec,
  resolveEffectiveAnimationStaggerSec,
} from '../motion/physics';
import { EMPHASIS_ANIMATION_PRESETS } from './presets/emphasis';
import { ENTRANCE_ANIMATION_PRESETS } from './presets/entrance';
import { EXIT_ANIMATION_PRESETS } from './presets/exit';
import { MOTION_PATH_ANIMATION_PRESETS } from './presets/motion-paths';
import { SIGNATURE_ANIMATION_PRESETS } from './presets/signature';
import type {
  AnimationMotionTargets,
  AnimationName,
  AnimationPhase,
  AnimationPreset,
  AnimationRuntimeConfig,
  ResolvedAnimationContext,
} from './types';

export interface AnimationPhaseMeta {
  id: AnimationPhase;
  label: string;
  shortLabel: string;
  description: string;
}

export const ANIMATION_PHASE_META: Record<AnimationPhase, AnimationPhaseMeta> = {
  entrance: {
    id: 'entrance',
    label: 'Build In / Entrance',
    shortLabel: 'Build In',
    description: 'Hiệu ứng xuất hiện đối tượng chuẩn Apple Keynote & Microsoft PowerPoint.',
  },
  emphasis: {
    id: 'emphasis',
    label: 'Action / Emphasis',
    shortLabel: 'Action',
    description: 'Nhấn mạnh trọng tâm tại chỗ bằng nhịp thở, hào quang, bút dạ quang hoặc lăn số.',
  },
  exit: {
    id: 'exit',
    label: 'Build Out / Exit',
    shortLabel: 'Build Out',
    description: 'Rút lui gọn gàng nhường sân khấu mà không gây giật bố cục xung quanh.',
  },
  'motion-path': {
    id: 'motion-path',
    label: 'Motion Paths & SVG',
    shortLabel: 'Paths & SVG',
    description: 'Vẽ nét SVG kiểu Keynote Line Draw, quỹ đạo cong Bezier và đồng bộ mã nguồn.',
  },
  signature: {
    id: 'signature',
    label: 'Ultra-Aesthetic Signature',
    shortLabel: 'Signature',
    description: 'Bộ hiệu ứng nghệ thuật độc quyền tối ưu cho Typography, KaTeX và 3 phong cách SlideKit.',
  },
};

export const ANIMATION_PRESETS: Record<AnimationName, AnimationPreset> = {
  ...ENTRANCE_ANIMATION_PRESETS,
  ...EMPHASIS_ANIMATION_PRESETS,
  ...EXIT_ANIMATION_PRESETS,
  ...MOTION_PATH_ANIMATION_PRESETS,
  ...SIGNATURE_ANIMATION_PRESETS,
};

export const ANIMATION_LIST: AnimationPreset[] = [
  // Group 1: Build In / Entrance — Keynote & PowerPoint (12)
  ANIMATION_PRESETS.appear,
  ANIMATION_PRESETS['dissolve-in'],
  ANIMATION_PRESETS['fly-in'],
  ANIMATION_PRESETS['float-in'],
  ANIMATION_PRESETS['keynote-pop'],
  ANIMATION_PRESETS['scale-expand'],
  ANIMATION_PRESETS['wipe-reveal'],
  ANIMATION_PRESETS['split-open'],
  ANIMATION_PRESETS['blur-focus-in'],
  ANIMATION_PRESETS['drop-bounce'],
  ANIMATION_PRESETS['anvil-impact'],
  ANIMATION_PRESETS['flip-3d-in'],
  // Group 2: Action / Emphasis — Keynote & PowerPoint (8)
  ANIMATION_PRESETS['pulse-glow'],
  ANIMATION_PRESETS['scale-spotlight'],
  ANIMATION_PRESETS['jiggle-attention'],
  ANIMATION_PRESETS['highlighter-sweep'],
  ANIMATION_PRESETS['border-beam-trace'],
  ANIMATION_PRESETS['color-shift-accent'],
  ANIMATION_PRESETS['levitate-float'],
  ANIMATION_PRESETS['number-counter-roll'],
  // Group 3: Build Out / Exit — Keynote & PowerPoint (6)
  ANIMATION_PRESETS['dissolve-out'],
  ANIMATION_PRESETS['fly-out'],
  ANIMATION_PRESETS['scale-vanish'],
  ANIMATION_PRESETS['blur-vaporize'],
  ANIMATION_PRESETS['wipe-dismiss'],
  ANIMATION_PRESETS['collapse-fold-out'],
  // Group 4: Motion Paths & SVG / Data Choreography (6)
  ANIMATION_PRESETS['line-draw-stroke'],
  ANIMATION_PRESETS['path-arc-glide'],
  ANIMATION_PRESETS['path-orbit-loop'],
  ANIMATION_PRESETS['spring-magnet-snap'],
  ANIMATION_PRESETS['stagger-cascade-grid'],
  ANIMATION_PRESETS['code-line-spotlight'],
  // Group 5: Ultra-Aesthetic Signature (10)
  ANIMATION_PRESETS['editorial-mask-rise'],
  ANIMATION_PRESETS['kinetic-word-blur'],
  ANIMATION_PRESETS['typewriter-cursor-cad'],
  ANIMATION_PRESETS['cipher-decode-reveal'],
  ANIMATION_PRESETS['math-term-unfold'],
  ANIMATION_PRESETS['liquid-glass-shimmer'],
  ANIMATION_PRESETS['blueprint-draft-trace'],
  ANIMATION_PRESETS['ink-brush-underline'],
  ANIMATION_PRESETS['origami-card-unfold'],
  ANIMATION_PRESETS['magnetic-card-tilt-in'],
];

export const VALID_ANIMATION_NAMES = new Set<AnimationName>(
  ANIMATION_LIST.map((preset) => preset.id),
);

export interface AnimationPresetGroup {
  phase: AnimationPhaseMeta;
  presets: AnimationPreset[];
}

const PHASE_ORDER: AnimationPhase[] = [
  'entrance',
  'emphasis',
  'exit',
  'motion-path',
  'signature',
];

export function getAnimationGroups(): AnimationPresetGroup[] {
  return PHASE_ORDER.map((phaseId) => ({
    phase: ANIMATION_PHASE_META[phaseId],
    presets: ANIMATION_LIST.filter((preset) => preset.phase === phaseId),
  })).filter((group) => group.presets.length > 0);
}

export function getAnimationPreset(name: AnimationName = 'float-in'): AnimationPreset {
  return ANIMATION_PRESETS[name] ?? ANIMATION_PRESETS['float-in'];
}

export interface EffectiveAnimationResolution {
  preset: AnimationPreset;
  requestedPreset: AnimationPreset;
  fallbackApplied: boolean;
  forceVisible: boolean;
  overrideDurationMs?: number;
  overrideDelayMs?: number;
}

/**
 * Resolves the effective animation preset honoring `?print=1` (Print Mode)
 * and `prefers-reduced-motion: reduce`.
 *
 * - In `printMode`: forces instant visibility (`opacity: 1`, `0ms` duration & delay)
 *   for ALL phases — including `exit` — so PDF exports never drop slide content.
 * - In `reducedMotion`: downgrades animated effects cleanly to `dissolve-in` /
 *   `dissolve-out` at `160ms`, or keeps `appear` at `0ms`.
 */
export function resolveEffectiveAnimationPreset(
  name: AnimationName | undefined,
  options?: { reducedMotion?: boolean; printMode?: boolean },
): EffectiveAnimationResolution {
  const requested = getAnimationPreset(name);

  if (options?.printMode) {
    return {
      preset: ANIMATION_PRESETS.appear,
      requestedPreset: requested,
      fallbackApplied: requested.id !== 'appear',
      forceVisible: true,
      overrideDurationMs: 0,
      overrideDelayMs: 0,
    };
  }

  if (options?.reducedMotion) {
    if (requested.id === 'appear') {
      return {
        preset: requested,
        requestedPreset: requested,
        fallbackApplied: false,
        forceVisible: false,
        overrideDurationMs: 0,
        overrideDelayMs: 0,
      };
    }

    const fallbackPreset = getAnimationPreset(requested.reducedMotionFallback);
    const fallbackDuration = fallbackPreset.id === 'appear' ? 0 : 160;
    return {
      preset: fallbackPreset,
      requestedPreset: requested,
      fallbackApplied: true,
      forceVisible: false,
      overrideDurationMs: fallbackDuration,
    };
  }

  return {
    preset: requested,
    requestedPreset: requested,
    fallbackApplied: false,
    forceVisible: false,
  };
}

export interface BuildAnimationContextOptions {
  overrideDurationMs?: number;
  overrideDelayMs?: number;
  printMode?: boolean;
  reducedMotion?: boolean;
}

export function buildResolvedAnimationContext(
  preset: AnimationPreset,
  config?: AnimationRuntimeConfig,
  options?: BuildAnimationContextOptions,
): ResolvedAnimationContext {
  const printMode = Boolean(options?.printMode);
  const reducedMotion = Boolean(options?.reducedMotion);

  const effectiveConfig: AnimationRuntimeConfig = {
    ...config,
    ...(options?.overrideDurationMs !== undefined
      ? { durationMs: options.overrideDurationMs }
      : {}),
    ...(options?.overrideDelayMs !== undefined ? { delayMs: options.overrideDelayMs } : {}),
  };

  const direction = resolveAnimationDirection(effectiveConfig.direction, preset.defaultDirection);
  const intensity = clampAnimationIntensity(effectiveConfig.intensity);
  const playbackRate = clampAnimationPlaybackRate(effectiveConfig.playbackRate);
  const distancePx = clampAnimationDistancePx(
    effectiveConfig.distancePx,
    preset.defaultDistancePx,
  );
  const accentColor = effectiveConfig.accentColor?.trim() || DEFAULT_ANIMATION_ACCENT;
  const staggerMs = clampAnimationStaggerMs(effectiveConfig.staggerMs);
  const repeat = printMode || reducedMotion ? 0 : resolveAnimationRepeat(effectiveConfig.repeat);

  if (printMode || preset.id === 'appear' || options?.overrideDurationMs === 0) {
    return {
      direction,
      durationMs: 0,
      durationSec: 0,
      delayMs: 0,
      delaySec: 0,
      staggerMs: 0,
      staggerSec: 0,
      distancePx: 0,
      intensity,
      accentColor,
      playbackRate,
      repeat: 0,
      motionTransition: { duration: 0, delay: 0 },
      printMode,
      reducedMotion,
    };
  }

  const durationMs = clampAnimationDurationMs(effectiveConfig.durationMs, preset.defaultDurationMs);
  const delayMs = clampAnimationDelayMs(effectiveConfig.delayMs);
  const durationSec = resolveEffectiveAnimationDurationSec(preset.defaultDurationMs, {
    ...effectiveConfig,
    durationMs,
  });
  const delaySec = resolveEffectiveAnimationDelaySec(delayMs, playbackRate);
  const staggerSec = resolveEffectiveAnimationStaggerSec(staggerMs, playbackRate);
  const motionTransition = resolveAnimationMotionTransition(
    preset.defaultDurationMs,
    preset.defaultEasing,
    {
      ...effectiveConfig,
      durationMs,
      delayMs,
      repeat,
    },
    delayMs,
  );

  return {
    direction,
    durationMs,
    durationSec,
    delayMs,
    delaySec,
    staggerMs,
    staggerSec,
    distancePx,
    intensity,
    accentColor,
    playbackRate,
    repeat,
    motionTransition,
    printMode,
    reducedMotion,
  };
}

/**
 * Resolves final `inactive` and `active` Motion targets for a preset,
 * enforcing instant full visibility in Print Mode and crisp zero-delay reversal
 * when navigating backward in SlideDeck.
 */
export function resolveAnimationTargets(
  preset: AnimationPreset,
  ctx: ResolvedAnimationContext,
  forceVisible = false,
): AnimationMotionTargets {
  if (forceVisible || ctx.printMode) {
    const visibleInstant = {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      clipPath: 'inset(0% 0% 0% 0%)',
      filter: 'none',
      boxShadow: '0 0 0 0px rgba(0,0,0,0)',
      transition: { duration: 0, delay: 0 },
    };
    return {
      inactive: visibleInstant,
      active: visibleInstant,
    };
  }

  const raw = preset.resolveTargets(ctx);
  const reverseDurationSec = ctx.durationSec === 0 ? 0 : Math.min(ctx.durationSec, 0.24);

  return {
    inactive: {
      ...raw.inactive,
      transition: raw.inactive.transition ?? {
        duration: reverseDurationSec,
        delay: 0,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    active: {
      ...raw.active,
      transition: raw.active.transition ?? ctx.motionTransition,
    },
    containerStyle: raw.containerStyle,
  };
}
