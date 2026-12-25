'use client';

import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';
import type { TimelineMilestoneItem } from './types';

export interface TimelineRailProps {
  /** Chronological milestones along the rail. */
  milestones: TimelineMilestoneItem[];
  /** Optional card title. */
  title?: string;
  /** Optional card subtitle. */
  subtitle?: string;
  /** Rail orientation (`'horizontal'` alternating top/bottom or `'vertical'` stepped list). Defaults to `'horizontal'`. */
  orientation?: 'horizontal' | 'vertical';
  /** Connects milestone focus & active rail progress to `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based active milestone override. */
  activeStep?: number;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Apple Keynote-grade Milestone Timeline Rail with `tabular-nums` dates,
 * progressive active track fill, phase tags, and alternating top/bottom cards.
 */
export function TimelineRail({
  milestones,
  title,
  subtitle,
  orientation = 'horizontal',
  stepSync = false,
  activeStep: activeStepProp,
  surface = 'editorial',
  morphId,
  printMode: printModeProp,
  className = '',
}: TimelineRailProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    milestones.forEach((_, idx) => registerStep(idx + 1));
  }, [stepSync, isWithinDeck, milestones, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 0;
  const hasFocus = effectiveStep > 0 && !effectivePrintMode;

  const progressRatio =
    !hasFocus || milestones.length <= 1
      ? 1
      : Math.max(0, Math.min(1, (effectiveStep - 1) / (milestones.length - 1)));

  const card = (
    <div
      data-testid="timeline-rail"
      data-primitive="timeline-rail"
      data-surface={tokens.surface}
      data-orientation={orientation}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontBody,
      }}
      className={`w-full border px-4 py-3.5 flex flex-col gap-3 ${className}`}
    >
      {(title || subtitle) && (
        <div className="flex items-baseline justify-between gap-3 shrink-0">
          <div className="min-w-0">
            {title && (
              <div
                style={{ color: tokens.inkPrimary }}
                className="text-[13.5px] font-semibold tracking-[-0.01em] truncate"
              >
                {title}
              </div>
            )}
            {subtitle && (
              <div style={{ color: tokens.inkMuted }} className="text-[11.5px] truncate">
                {subtitle}
              </div>
            )}
          </div>
          <span
            style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
            className="text-[11px] tabular-nums shrink-0"
          >
            {milestones[0]?.date ?? ''} — {milestones[milestones.length - 1]?.date ?? ''}
          </span>
        </div>
      )}

      {orientation === 'vertical' ? (
        <div className="relative flex-1 flex flex-col justify-evenly pl-5">
          {/* Vertical rail track */}
          <span
            aria-hidden="true"
            style={{ backgroundColor: tokens.border }}
            className="absolute left-[7px] top-3 bottom-3 w-[2px]"
          />
          {milestones.map((ms, idx) => {
            const isReached = !hasFocus || idx < effectiveStep;
            const isCurrent = hasFocus && idx === effectiveStep - 1;
            const isHighlighted = isCurrent || (!hasFocus && Boolean(ms.highlight));
            return (
              <div
                key={ms.id}
                style={{ opacity: isReached ? 1 : 0.5, transition: 'opacity 180ms ease' }}
                className="relative py-1.5 flex items-baseline justify-between gap-3"
              >
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: isHighlighted ? tokens.accent : tokens.panelBg,
                    borderColor: isHighlighted ? tokens.accent : tokens.borderStrong,
                  }}
                  className="absolute -left-[18px] top-[11px] w-2.5 h-2.5 rounded-full border-2"
                />
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span
                      style={{ color: tokens.accent, fontFamily: tokens.fontMono }}
                      className="text-[11.5px] font-semibold tabular-nums shrink-0"
                    >
                      {ms.date}
                    </span>
                    <span
                      style={{ color: tokens.inkPrimary }}
                      className="text-[12.5px] font-semibold truncate"
                    >
                      {ms.title}
                    </span>
                  </div>
                  {ms.detail && (
                    <p style={{ color: tokens.inkSecondary }} className="text-[11.5px] mt-0.5">
                      {ms.detail}
                    </p>
                  )}
                </div>
                {ms.phase && (
                  <span
                    style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
                    className="text-[10.5px] shrink-0"
                  >
                    {ms.phase}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="relative flex-1 min-h-0 flex flex-col justify-center py-2">
          {/* Top row (even indices) */}
          <div
            style={{ gridTemplateColumns: `repeat(${Math.max(1, milestones.length)}, minmax(0, 1fr))` }}
            className="grid gap-2.5 items-end min-h-[70px] pb-3"
          >
            {milestones.map((ms, idx) => {
              if (idx % 2 !== 0) return <div key={`top-empty-${ms.id}`} />;
              const isReached = !hasFocus || idx < effectiveStep;
              const isCurrent = hasFocus && idx === effectiveStep - 1;
              const isHighlighted = isCurrent || (!hasFocus && Boolean(ms.highlight));
              return (
                <div
                  key={ms.id}
                  style={{
                    opacity: isReached ? 1 : 0.5,
                    borderColor: isHighlighted ? tokens.accent : tokens.border,
                    backgroundColor: isHighlighted ? tokens.accentSoft : tokens.canvasBg,
                    borderRadius: `${Math.max(4, tokens.radiusPx - 2)}px`,
                    transition: 'opacity 180ms ease, background-color 180ms ease',
                  }}
                  className="border px-2.5 py-2"
                >
                  <div className="flex items-baseline justify-between gap-1.5">
                    <span
                      style={{ color: tokens.accent, fontFamily: tokens.fontMono }}
                      className="text-[10.5px] font-bold tabular-nums"
                    >
                      {ms.date}
                    </span>
                    {ms.phase && (
                      <span
                        style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
                        className="text-[9.5px] truncate"
                      >
                        {ms.phase}
                      </span>
                    )}
                  </div>
                  <div
                    style={{ color: tokens.inkPrimary }}
                    className="text-[12px] font-semibold leading-tight mt-0.5"
                  >
                    {ms.title}
                  </div>
                  {ms.detail && (
                    <div
                      style={{ color: tokens.inkSecondary }}
                      className="text-[10.5px] leading-snug mt-0.5 line-clamp-2"
                    >
                      {ms.detail}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Center Horizontal Rail + Nodes */}
          <div className="relative h-6 flex items-center">
            <div
              style={{ backgroundColor: tokens.border }}
              className="absolute left-4 right-4 h-[2px] rounded-full"
            />
            <motion.div
              initial={disableMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: progressRatio }}
              transition={{ duration: disableMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: 'left center',
                backgroundColor: tokens.accent,
              }}
              className="absolute left-4 right-4 h-[2px] rounded-full"
            />
            <div
              style={{ gridTemplateColumns: `repeat(${Math.max(1, milestones.length)}, minmax(0, 1fr))` }}
              className="relative z-10 w-full grid"
            >
              {milestones.map((ms, idx) => {
                const isReached = !hasFocus || idx < effectiveStep;
                const isCurrent = hasFocus && idx === effectiveStep - 1;
                const isHighlighted = isCurrent || (!hasFocus && Boolean(ms.highlight));
                return (
                  <div key={`dot-${ms.id}`} className="flex justify-center">
                    <span
                      style={{
                        backgroundColor: isHighlighted
                          ? tokens.accent
                          : isReached
                            ? tokens.panelBg
                            : tokens.canvasBg,
                        borderColor: isReached ? tokens.accent : tokens.borderStrong,
                      }}
                      className={`w-3 h-3 rounded-full border-2 transition-transform ${
                        isHighlighted ? 'scale-125' : ''
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom row (odd indices) */}
          <div
            style={{ gridTemplateColumns: `repeat(${Math.max(1, milestones.length)}, minmax(0, 1fr))` }}
            className="grid gap-2.5 items-start min-h-[70px] pt-3"
          >
            {milestones.map((ms, idx) => {
              if (idx % 2 === 0) return <div key={`bot-empty-${ms.id}`} />;
              const isReached = !hasFocus || idx < effectiveStep;
              const isCurrent = hasFocus && idx === effectiveStep - 1;
              const isHighlighted = isCurrent || (!hasFocus && Boolean(ms.highlight));
              return (
                <div
                  key={ms.id}
                  style={{
                    opacity: isReached ? 1 : 0.5,
                    borderColor: isHighlighted ? tokens.accent : tokens.border,
                    backgroundColor: isHighlighted ? tokens.accentSoft : tokens.canvasBg,
                    borderRadius: `${Math.max(4, tokens.radiusPx - 2)}px`,
                    transition: 'opacity 180ms ease, background-color 180ms ease',
                  }}
                  className="border px-2.5 py-2"
                >
                  <div className="flex items-baseline justify-between gap-1.5">
                    <span
                      style={{ color: tokens.accent, fontFamily: tokens.fontMono }}
                      className="text-[10.5px] font-bold tabular-nums"
                    >
                      {ms.date}
                    </span>
                    {ms.phase && (
                      <span
                        style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
                        className="text-[9.5px] truncate"
                      >
                        {ms.phase}
                      </span>
                    )}
                  </div>
                  <div
                    style={{ color: tokens.inkPrimary }}
                    className="text-[12px] font-semibold leading-tight mt-0.5"
                  >
                    {ms.title}
                  </div>
                  {ms.detail && (
                    <div
                      style={{ color: tokens.inkSecondary }}
                      className="text-[10.5px] leading-snug mt-0.5 line-clamp-2"
                    >
                      {ms.detail}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {card}
      </SlideMorphElement>
    );
  }

  return card;
}
