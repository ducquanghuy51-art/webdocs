'use client';

import { useReducedMotion } from 'motion/react';
import { resolveMediumProgress } from '@webdocs/domain-visuals/theme';
import type { CanonicalThemeId } from '@webdocs/scene-renderer/theme';
import { useSlideStep } from '../../core/state/StepContext';
import { useSlideTheme } from '../../core/tokens';

/** Theme cho hình miền: theo theme của slide, trừ khi nơi gọi chỉ định riêng. */
export function useSlideDomainTheme(theme?: CanonicalThemeId): CanonicalThemeId {
  return useSlideTheme(theme).id;
}

export interface SlideDomainBaseProps {
  /** Mặc định theo theme của slide. */
  readonly theme?: CanonicalThemeId;
  /** Reveal progress based on SlideDeck StepContext when running inside a deck. */
  readonly animateOnStep?: boolean;
  /** Optional target step index (1-based). */
  readonly step?: number;
}

/** Mọi thứ vỏ hình của slide phải truyền cho hình miền: theme, tiến trình, cỡ chữ của slide và công thức KaTeX. */
export function useSlideDomainContext(theme?: CanonicalThemeId, animateOnStep?: boolean, step?: number) {
  return {
    theme: useSlideDomainTheme(theme),
    progress: useSlideDomainProgress(animateOnStep, step),
    medium: 'slide',
    latexMode: 'svg-foreign-object',
  } as const;
}

/**
 * Compute deterministic progress (0..1) from SlideDeck StepContext, respecting reduced motion & printMode.
 */
export function useSlideDomainProgress(animateOnStep = false, step = 1): number {
  const prefersReduced = Boolean(useReducedMotion());
  const { currentStep, isWithinDeck, printMode } = useSlideStep();
  return resolveMediumProgress({
    medium: 'slide',
    animateOnStep,
    step,
    currentStep,
    printMode: printMode || !isWithinDeck,
    reducedMotion: prefersReduced,
  });
}
