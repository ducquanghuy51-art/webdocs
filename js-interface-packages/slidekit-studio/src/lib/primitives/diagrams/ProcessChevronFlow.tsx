'use client';

import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';
import type { ProcessFlowStep } from './types';

export interface ProcessChevronFlowProps {
  /** Ordered sequence of 3–6 workflow stages. */
  steps: ProcessFlowStep[];
  /** Optional header title. */
  title?: string;
  /** Optional header subtitle. */
  subtitle?: string;
  /** Layout direction (`'horizontal'` or `'vertical'`). Defaults to `'horizontal'`. */
  orientation?: 'horizontal' | 'vertical';
  /** Connects `completed -> active -> upcoming` state transitions to `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based active step index (overrides `StepContext`). */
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
 * PowerPoint SmartArt-inspired geometric process flow with crisp architectural connectors,
 * `tabular-nums` step indices, and `completed -> active -> upcoming` StepContext choreography.
 */
export function ProcessChevronFlow({
  steps,
  title,
  subtitle,
  orientation = 'horizontal',
  stepSync = false,
  activeStep: activeStepProp,
  surface = 'editorial',
  morphId,
  printMode: printModeProp,
  className = '',
}: ProcessChevronFlowProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    steps.forEach((_, idx) => registerStep(idx + 1));
  }, [stepSync, isWithinDeck, steps, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 0;
  const hasActiveFocus = effectiveStep > 0 && !effectivePrintMode;
  const isVertical = orientation === 'vertical';

  const card = (
    <div
      data-testid="process-chevron-flow"
      data-primitive="process-chevron-flow"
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
            {hasActiveFocus ? `Bước ${Math.min(effectiveStep, steps.length)}/${steps.length}` : `${steps.length} giai đoạn`}
          </span>
        </div>
      )}

      <div
        className={`flex-1 min-h-0 flex ${
          isVertical ? 'flex-col justify-center gap-2' : 'flex-row items-stretch gap-1.5'
        }`}
      >
        {steps.map((step, idx) => {
          const stepNum = idx + 1;
          const status: 'completed' | 'active' | 'upcoming' | 'neutral' = !hasActiveFocus
            ? 'neutral'
            : stepNum < effectiveStep
              ? 'completed'
              : stepNum === effectiveStep
                ? 'active'
                : 'upcoming';

          const isActive = status === 'active';
          const isCompleted = status === 'completed';
          const isUpcoming = status === 'upcoming';

          const stepBg = isActive
            ? tokens.accentSoft
            : isCompleted
              ? tokens.panelElevatedBg
              : tokens.canvasBg;
          const stepBorder = isActive
            ? tokens.accent
            : isCompleted
              ? tokens.borderStrong
              : tokens.border;

          return (
            <div
              key={step.id}
              className={`flex ${isVertical ? 'flex-col' : 'flex-1 min-w-0 items-center'} gap-1.5`}
            >
              <motion.div
                data-step-index={idx}
                data-step-status={status}
                initial={disableMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: isUpcoming ? 0.42 : 1, y: 0 }}
                transition={{
                  duration: disableMotion ? 0 : 0.32,
                  delay: disableMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  backgroundColor: stepBg,
                  borderColor: stepBorder,
                  borderRadius: `${Math.max(4, tokens.radiusPx - 2)}px`,
                }}
                className={`relative border flex-1 w-full ${
                  isVertical ? 'px-3.5 py-2.5 flex items-center gap-3' : 'px-2.5 py-2.5 flex flex-col justify-between h-full'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      color: isActive
                        ? tokens.accent
                        : isCompleted
                          ? tokens.positive
                          : tokens.inkMuted,
                      fontFamily: tokens.fontMono,
                    }}
                    className="text-[11px] font-semibold tabular-nums"
                  >
                    {isCompleted ? `✓ ${String(stepNum).padStart(2, '0')}` : String(stepNum).padStart(2, '0')}
                  </span>
                  {step.meta && (
                    <span
                      style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
                      className="text-[10px] truncate"
                    >
                      {step.meta}
                    </span>
                  )}
                </div>

                <div className={isVertical ? 'min-w-0 flex-1' : 'mt-1.5 min-w-0'}>
                  <div
                    style={{ color: tokens.inkPrimary }}
                    className="text-[12px] font-semibold leading-snug"
                  >
                    {step.label}
                  </div>
                  {step.description && (
                    <p
                      style={{ color: tokens.inkSecondary }}
                      className="text-[10.5px] leading-[1.35] mt-0.5 line-clamp-3"
                    >
                      {step.description}
                    </p>
                  )}
                </div>
              </motion.div>

              {idx < steps.length - 1 && (
                <svg
                  width={isVertical ? 14 : 16}
                  height={isVertical ? 12 : 16}
                  viewBox={isVertical ? '0 0 14 12' : '0 0 16 16'}
                  aria-hidden="true"
                  className={`shrink-0 ${isVertical ? 'self-center' : ''}`}
                >
                  {isVertical ? (
                    <path
                      d="M 7 1 L 7 9 M 3.5 6 L 7 9.5 L 10.5 6"
                      fill="none"
                      stroke={isCompleted || isActive ? tokens.accent : tokens.borderStrong}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <path
                      d="M 2 8 L 12.5 8 M 8.5 4 L 13 8 L 8.5 12"
                      fill="none"
                      stroke={isCompleted || isActive ? tokens.accent : tokens.borderStrong}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </svg>
              )}
            </div>
          );
        })}
      </div>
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
