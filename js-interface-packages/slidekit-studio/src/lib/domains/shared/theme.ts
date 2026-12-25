'use client';

import { useReducedMotion } from 'motion/react';
import { resolveMediumProgress, type VisualThemeInput } from '@webdocs/domain-visuals/theme';
import type { SlideComputeStyleId } from '../../compute/theme/theme-mapper';
import { useSlideStep } from '../../core/state/StepContext';

export const SLIDE_STYLE_TO_DOMAIN_THEME: Record<SlideComputeStyleId, VisualThemeInput> = {
  'academic-editorial': 'slidekit-editorial',
  'obsidian-kinetic': 'slidekit-kinetic',
  'blueprint-studio': 'slidekit-blueprint',
};

export function resolveSlideDomainTheme(style: SlideComputeStyleId = 'academic-editorial'): VisualThemeInput {
  return SLIDE_STYLE_TO_DOMAIN_THEME[style] ?? 'slidekit-editorial';
}

export interface SlideDomainBaseProps {
  readonly slideStyle?: SlideComputeStyleId;
  /** Reveal progress based on SlideDeck StepContext when running inside a deck. */
  readonly animateOnStep?: boolean;
  /** Optional target step index (1-based). */
  readonly step?: number;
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
