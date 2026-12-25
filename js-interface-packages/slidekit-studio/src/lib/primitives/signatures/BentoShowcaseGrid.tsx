'use client';

import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { BentoLayoutPreset, BentoShowcaseItem } from './types';
import type { PrimitiveSurface } from '../shared/types';
import { resolveBentoCellSpans } from './utils';

export interface BentoShowcaseGridProps {
  /** Structured product/architecture tiles packed into an asymmetric Bento composition. */
  items: BentoShowcaseItem[];
  /** Curated 1280×720 Bento preset (`hero-left` | `top-banner` | `four-quad` | `asymmetric-5`). Defaults to `'hero-left'`. */
  preset?: BentoLayoutPreset;
  /** Synchronizes tile emphasis to `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based step override. */
  activeStep?: number;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'kinetic'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Apple Product Keynote-grade Bento Showcase Grid normalized for `1280×720`
 * with consistent nested radius math, tabular metrics, and restrained stagger reveal.
 */
export function BentoShowcaseGrid({
  items,
  preset = 'hero-left',
  stepSync = false,
  activeStep: activeStepProp,
  surface = 'kinetic',
  morphId,
  printMode: printModeProp,
  className = '',
}: BentoShowcaseGridProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'kinetic');

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    items.forEach((_, idx) => registerStep(idx + 1));
  }, [stepSync, isWithinDeck, items, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 0;
  const hasFocus = effectiveStep > 0 && !effectivePrintMode;

  const spans = useMemo(
    () => resolveBentoCellSpans(preset, items.length),
    [preset, items.length],
  );

  const grid = (
    <div
      data-testid="bento-showcase-grid"
      data-primitive="bento-showcase-grid"
      data-preset={preset}
      data-surface={tokens.surface}
      style={{ fontFamily: tokens.fontBody }}
      className={`w-full grid grid-cols-12 auto-rows-fr gap-3 ${className}`}
    >
      {items.map((item, idx) => {
        const span = spans[idx] ?? { colSpan: 6, rowSpan: 1 };
        const isHero = idx === 0 && (preset === 'hero-left' || preset === 'top-banner');
        const isFocused = !hasFocus || effectiveStep - 1 === idx;
        const isAccented = Boolean(item.accent) || (hasFocus && effectiveStep - 1 === idx);

        return (
          <motion.div
            key={item.id}
            data-bento-tile={item.id}
            initial={disableMotion ? false : { opacity: 0, y: 8, scale: 0.985 }}
            animate={{ opacity: isFocused ? 1 : 0.44, y: 0, scale: 1 }}
            transition={{
              duration: disableMotion ? 0 : 0.34,
              delay: disableMotion ? 0 : idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              gridColumn: `span ${span.colSpan} / span ${span.colSpan}`,
              gridRow: `span ${span.rowSpan} / span ${span.rowSpan}`,
              background: isAccented
                ? tokens.isDark
                  ? `linear-gradient(150deg, ${tokens.accentSoft} 0%, ${tokens.panelBg} 78%)`
                  : tokens.accentSoft
                : tokens.panelBg,
              borderColor: isAccented ? tokens.accent : tokens.border,
              borderRadius: `${tokens.radiusPx}px`,
            }}
            className="relative border px-4 py-3.5 flex flex-col justify-between gap-2 overflow-hidden min-w-0"
          >
            {/* Subtle top hairline reflection for dark Obsidian Kinetic */}
            {tokens.isDark && (
              <span
                aria-hidden="true"
                style={{
                  background: isAccented
                    ? `linear-gradient(90deg, transparent, ${tokens.accent}80, transparent)`
                    : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)',
                }}
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1px]"
              />
            )}

            <div className="min-w-0 space-y-1">
              {item.eyebrow && (
                <div
                  style={{
                    color: isAccented ? tokens.accent : tokens.inkMuted,
                    fontFamily: tokens.fontMono,
                  }}
                  className="text-[10px] font-semibold tracking-[0.06em] uppercase truncate"
                >
                  {item.eyebrow}
                </div>
              )}
              <div
                style={{ color: tokens.inkPrimary }}
                className={`${isHero ? 'text-[16px]' : 'text-[13.5px]'} font-semibold tracking-[-0.015em] leading-snug`}
              >
                {item.title}
              </div>
            </div>

            {item.content ? (
              <div className="min-w-0 flex-1 flex items-center">{item.content}</div>
            ) : null}

            {(item.metric || item.subtitle) && (
              <div className="flex items-baseline justify-between gap-3 pt-1">
                {item.metric && (
                  <span
                    style={{
                      color: isAccented ? tokens.accent : tokens.inkPrimary,
                      fontFamily: tokens.fontMono,
                    }}
                    className={`${isHero ? 'text-[28px]' : 'text-[20px]'} font-bold tracking-[-0.025em] leading-none tabular-nums shrink-0`}
                  >
                    {item.metric}
                  </span>
                )}
                {item.subtitle && (
                  <span
                    style={{ color: tokens.inkSecondary }}
                    className="text-[11px] leading-snug truncate"
                  >
                    {item.subtitle}
                  </span>
                )}
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {grid}
      </SlideMorphElement>
    );
  }

  return grid;
}
