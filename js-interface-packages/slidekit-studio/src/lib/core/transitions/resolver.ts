import type { TargetAndTransition, Variants } from 'motion/react';
import {
  clampIntensity,
  clampPlaybackRate,
  resolveAxisDirection,
  resolveEffectiveDurationSec,
  resolveTransitionMotion,
} from './easing';
import { CONTINUITY_TRANSITION_PRESETS } from './presets/magic-move';
import { MECHANICAL_TRANSITION_PRESETS } from './presets/mechanical';
import { SIGNATURE_TRANSITION_PRESETS } from './presets/signature';
import { SPATIAL_3D_TRANSITION_PRESETS } from './presets/spatial-3d';
import { SUBTLE_TRANSITION_PRESETS } from './presets/subtle';
import type {
  ResolvedTransitionContext,
  TransitionCategory,
  TransitionName,
  TransitionPreset,
  TransitionRuntimeConfig,
} from './types';

export const DEFAULT_TRANSITION_ACCENT = '#38BDF8';

export interface TransitionCategoryMeta {
  id: TransitionCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export const TRANSITION_CATEGORY_META: Record<TransitionCategory, TransitionCategoryMeta> = {
  subtle: {
    id: 'subtle',
    label: 'Subtle & Editorial',
    shortLabel: 'Subtle',
    description: 'Chuyển cảnh tinh tế, hòa tan song song và nhịp nghỉ chương chuẩn biên tập.',
  },
  mechanical: {
    id: 'mechanical',
    label: 'Mechanical (PPT & Keynote)',
    shortLabel: 'Mechanical',
    description: 'Bộ hiệu ứng cơ học kinh điển: Push, Cover, Reveal, Wipe, Split, Clock & Blinds.',
  },
  'spatial-3d': {
    id: 'spatial-3d',
    label: '3D Perspective (Keynote & PPT 3D)',
    shortLabel: '3D Space',
    description: 'Sân khấu lập thể có ánh sáng & đổ bóng động: 3D Cube, Flip, Doorway, Pivot, Carousel.',
  },
  continuity: {
    id: 'continuity',
    label: 'Magic Move & Continuity',
    shortLabel: 'Magic Move',
    description: 'Liên kết biến hình vật thể xuyên slide và chuyển động camera không gian.',
  },
  signature: {
    id: 'signature',
    label: 'Signature Avant-Garde',
    shortLabel: 'Signature',
    description: 'Hiệu ứng điện ảnh & quang học thẩm mỹ cao cấp độc quyền SlideKit.',
  },
};

export const TRANSITION_PRESETS: Record<TransitionName, TransitionPreset> = {
  ...SUBTLE_TRANSITION_PRESETS,
  ...MECHANICAL_TRANSITION_PRESETS,
  ...SPATIAL_3D_TRANSITION_PRESETS,
  ...CONTINUITY_TRANSITION_PRESETS,
  ...SIGNATURE_TRANSITION_PRESETS,
};

export const TRANSITION_LIST: TransitionPreset[] = [
  // Group 1: Subtle & Editorial (6)
  TRANSITION_PRESETS['directional-slide'],
  TRANSITION_PRESETS['cross-dissolve'],
  TRANSITION_PRESETS['fade-through-black'],
  TRANSITION_PRESETS['fade-scale'],
  TRANSITION_PRESETS['vertical-lift'],
  TRANSITION_PRESETS.none,
  // Group 2: Classic Mechanical — PPT & Keynote (7)
  TRANSITION_PRESETS.push,
  TRANSITION_PRESETS.cover,
  TRANSITION_PRESETS.reveal,
  TRANSITION_PRESETS['wipe-linear'],
  TRANSITION_PRESETS['split-curtain'],
  TRANSITION_PRESETS['clock-sweep'],
  TRANSITION_PRESETS['blinds-louvers'],
  // Group 3: 3D Perspective — Keynote & PPT 3D (7 complete)
  TRANSITION_PRESETS['cube-rotate'],
  TRANSITION_PRESETS['flip-card'],
  TRANSITION_PRESETS.doorway,
  TRANSITION_PRESETS['page-curl-peel'],
  TRANSITION_PRESETS['revolve-swing'],
  TRANSITION_PRESETS['carousel-orbit'],
  TRANSITION_PRESETS['drape-curtain'],
  // Group 4: Dynamic Continuity & Object Morphing (3 complete)
  TRANSITION_PRESETS['magic-move'],
  TRANSITION_PRESETS['pan-canvas'],
  TRANSITION_PRESETS['match-zoom-portal'],
  // Group 5: Ultra-Aesthetic Signature & Avant-Garde (9 complete)
  TRANSITION_PRESETS['iris-aperture'],
  TRANSITION_PRESETS['zoom-blur'],
  TRANSITION_PRESETS['glass-prism-refract'],
  TRANSITION_PRESETS['editorial-slit-shutter'],
  TRANSITION_PRESETS['liquid-ink-bloom'],
  TRANSITION_PRESETS['kinetic-chromatic-warp'],
  TRANSITION_PRESETS['blueprint-scanline'],
  TRANSITION_PRESETS['parallax-depth-deck'],
  TRANSITION_PRESETS['origami-fold'],
];

export const VALID_TRANSITION_NAMES = new Set<TransitionName>(
  TRANSITION_LIST.map((preset) => preset.id),
);

export interface TransitionPresetGroup {
  category: TransitionCategoryMeta;
  presets: TransitionPreset[];
}

const CATEGORY_ORDER: TransitionCategory[] = [
  'subtle',
  'mechanical',
  'spatial-3d',
  'continuity',
  'signature',
];

/**
 * Returns non-empty transition categories in display order for grouped `<optgroup>` selects
 * and Transition Gallery filters.
 */
export function getTransitionGroups(): TransitionPresetGroup[] {
  return CATEGORY_ORDER.map((categoryId) => ({
    category: TRANSITION_CATEGORY_META[categoryId],
    presets: TRANSITION_LIST.filter((preset) => preset.category === categoryId),
  })).filter((group) => group.presets.length > 0);
}

export function getTransitionPreset(name: TransitionName = 'directional-slide'): TransitionPreset {
  return TRANSITION_PRESETS[name] ?? TRANSITION_PRESETS['directional-slide'];
}

export interface EffectiveTransitionResolution {
  preset: TransitionPreset;
  fallbackApplied: boolean;
  overrideDurationMs?: number;
}

/**
 * Resolves the effective transition preset taking Print Mode and `prefers-reduced-motion`
 * into account so decks stay accessible and print-safe automatically.
 */
export function resolveEffectiveTransitionPreset(
  name: TransitionName | undefined,
  options?: { reducedMotion?: boolean; printMode?: boolean },
): EffectiveTransitionResolution {
  const requested = getTransitionPreset(name);

  if (options?.printMode) {
    return {
      preset: TRANSITION_PRESETS.none,
      fallbackApplied: requested.id !== 'none',
      overrideDurationMs: 0,
    };
  }

  if (options?.reducedMotion) {
    if (requested.id === 'none') {
      return { preset: requested, fallbackApplied: false };
    }
    const fallbackPreset = getTransitionPreset(requested.reducedMotionFallback);
    return {
      preset: fallbackPreset,
      fallbackApplied: true,
      overrideDurationMs: fallbackPreset.id === 'none' ? 0 : 180,
    };
  }

  return { preset: requested, fallbackApplied: false };
}

/**
 * Builds the normalized runtime motion context passed to every v2 transition preset.
 */
export function buildResolvedTransitionContext(
  preset: TransitionPreset,
  navDirection: 1 | -1,
  config?: TransitionRuntimeConfig,
  overrideDurationMs?: number,
): ResolvedTransitionContext {
  const effectiveConfig: TransitionRuntimeConfig | undefined =
    overrideDurationMs !== undefined ? { ...config, durationMs: overrideDurationMs } : config;

  const axisDirection = resolveAxisDirection(
    navDirection,
    effectiveConfig?.direction ?? 'auto',
    preset.defaultDirection,
  );
  const intensity = clampIntensity(effectiveConfig?.intensity);
  const playbackRate = clampPlaybackRate(effectiveConfig?.playbackRate);
  const accentColor = effectiveConfig?.accentColor?.trim() || DEFAULT_TRANSITION_ACCENT;

  if (preset.id === 'none' || overrideDurationMs === 0) {
    return {
      navDirection,
      axisDirection,
      durationSec: 0,
      intensity,
      accentColor,
      playbackRate,
      motionTransition: { duration: 0 },
    };
  }

  const durationSec = resolveEffectiveDurationSec(preset.defaultDurationMs, effectiveConfig);
  const motionTransition = resolveTransitionMotion(
    preset.defaultDurationMs,
    preset.defaultEasing,
    effectiveConfig,
  );

  return {
    navDirection,
    axisDirection,
    durationSec,
    intensity,
    accentColor,
    playbackRate,
    motionTransition,
  };
}

function resolveRawTarget(
  preset: TransitionPreset,
  phase: 'enter' | 'center' | 'exit',
  ctx: ResolvedTransitionContext,
): TargetAndTransition {
  const resolvedVariants = preset.resolveVariants ? preset.resolveVariants(ctx) : preset.variants;
  const raw = resolvedVariants[phase];
  const baseTarget: TargetAndTransition =
    typeof raw === 'function'
      ? (raw(ctx.navDirection, {}, {}) as TargetAndTransition)
      : ((raw as TargetAndTransition) ?? {});

  const isConcurrent = preset.renderMode !== 'wait';
  const incomingOnTop = preset.incomingOnTop ?? true;

  const layeredTarget: TargetAndTransition = {
    ...baseTarget,
    transition: baseTarget.transition ?? ctx.motionTransition,
  };

  if (isConcurrent && layeredTarget.zIndex === undefined) {
    if (phase === 'enter') {
      layeredTarget.zIndex = incomingOnTop ? 20 : 10;
    } else if (phase === 'center') {
      layeredTarget.zIndex = 15;
    } else {
      layeredTarget.zIndex = incomingOnTop ? 10 : 20;
    }
  }

  return layeredTarget;
}

/**
 * Builds dynamic Motion variants where `enter`, `center`, and `exit` read the live
 * `ResolvedTransitionContext` from `<AnimatePresence custom={ctx}>` so reversing
 * navigation or toggling Slow-Mo mid-deck updates exiting slides seamlessly.
 */
export function buildDynamicStageVariants(preset: TransitionPreset): Variants {
  return {
    enter: (ctx: ResolvedTransitionContext) => resolveRawTarget(preset, 'enter', ctx),
    center: (ctx: ResolvedTransitionContext) => resolveRawTarget(preset, 'center', ctx),
    exit: (ctx: ResolvedTransitionContext) => resolveRawTarget(preset, 'exit', ctx),
  };
}
