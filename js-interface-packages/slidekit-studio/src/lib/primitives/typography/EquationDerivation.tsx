'use client';

import 'katex/dist/katex.min.css';
import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { DerivationEquationRow } from './types';
import type { PrimitiveSurface } from '../shared/types';
import { renderKatexToHtml } from '../shared/utils';

export interface EquationDerivationProps {
  /** Ordered sequence of aligned algebraic/mathematical proof steps. */
  steps: DerivationEquationRow[];
  /** Optional editorial header title (e.g., `"Chứng minh công thức tổng Gauss"`). */
  title?: string;
  /** Optional equation series number or reference (e.g., `"Proof 2.1"`). */
  subtitle?: string;
  /** Visual surface theme (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Connects row progression to `StepContext` inside `SlideDeck`. Defaults to `true`. */
  stepSync?: boolean;
  /** Optional explicit 1-based step override for standalone labs. */
  activeStep?: number;
  /** Controls how upcoming rows behave before their step: `'dim'` keeps layout previewable; `'reveal'` fades them in. */
  revealMode?: 'dim' | 'reveal';
  /** Displays tabular 2-digit step numbers (`01`, `02`, ...). Defaults to `true`. */
  showStepIndex?: boolean;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Reveals all rows at full opacity for print/PDF export. */
  printMode?: boolean;
  /** Optional wrapper classes. */
  className?: string;
}

/**
 * Multi-line aligned algebraic proof & derivation primitive (inspired by LaTeX `align*`
 * and 3Blue1Brown stepped pedagogy). Aligns relational operators cleanly, pairs each
 * step with a concise justification column, and synchronizes with `StepContext`.
 */
export function EquationDerivation({
  steps,
  title,
  subtitle,
  surface = 'editorial',
  stepSync = true,
  activeStep: activeStepProp,
  revealMode = 'dim',
  showStepIndex = true,
  morphId,
  printMode: printModeProp,
  className = '',
}: EquationDerivationProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;

  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  useEffect(() => {
    if (!stepSync || !isWithinDeck || steps.length <= 0) return;
    return registerStep(steps.length);
  }, [stepSync, isWithinDeck, steps.length, registerStep]);

  const effectiveStep = useMemo(() => {
    if (effectivePrintMode) return steps.length;
    if (typeof activeStepProp === 'number' && Number.isFinite(activeStepProp)) {
      return Math.max(0, Math.min(steps.length, activeStepProp));
    }
    if (!stepSync || !isWithinDeck) return steps.length;
    return Math.max(0, Math.min(steps.length, currentStep));
  }, [effectivePrintMode, activeStepProp, stepSync, isWithinDeck, currentStep, steps.length]);

  const hasAnyLhs = useMemo(() => steps.some((row) => Boolean(row.lhs?.trim())), [steps]);
  const hasAnyReason = useMemo(() => steps.some((row) => Boolean(row.reason?.trim())), [steps]);

  const renderedRows = useMemo(
    () =>
      steps.map((row) => ({
        lhsHtml: row.lhs ? renderKatexToHtml(row.lhs, false).html : '',
        opHtml: row.operator ? renderKatexToHtml(row.operator, false).html : '',
        rhsHtml: renderKatexToHtml(row.rhs, false).html,
      })),
    [steps],
  );

  const gridTemplateColumns = [
    showStepIndex ? '34px' : null,
    hasAnyLhs ? 'minmax(56px, max-content)' : null,
    '28px',
    'minmax(0, 1fr)',
    hasAnyReason ? 'minmax(160px, 34%)' : null,
  ]
    .filter(Boolean)
    .join(' ');

  const card = (
    <div
      data-testid="equation-derivation"
      data-primitive="equation-derivation"
      data-surface={tokens.surface}
      data-active-step={effectiveStep}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontBody,
      }}
      className={`w-full border overflow-hidden ${className}`}
    >
      {(title || subtitle) && (
        <div
          style={{
            backgroundColor: tokens.panelElevatedBg,
            borderColor: tokens.border,
          }}
          className="px-5 py-2.5 border-b flex items-baseline justify-between gap-4"
        >
          <div className="min-w-0 flex items-baseline gap-2.5">
            {title && (
              <span
                style={{ color: tokens.inkPrimary }}
                className="text-[13.5px] font-semibold tracking-[-0.01em] truncate"
              >
                {title}
              </span>
            )}
            {subtitle && (
              <span
                style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
                className="text-[11.5px] shrink-0"
              >
                {subtitle}
              </span>
            )}
          </div>
          <span
            style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
            className="text-[11.5px] tabular-nums shrink-0"
          >
            {effectivePrintMode ? `${steps.length} bước` : `${effectiveStep}/${steps.length}`}
          </span>
        </div>
      )}

      <div className="divide-y" style={{ borderColor: tokens.border }}>
        {steps.map((row, idx) => {
          const stepNumber = idx + 1;
          const isReached = effectivePrintMode || effectiveStep >= stepNumber;
          const isCurrent =
            !effectivePrintMode && stepSync && effectiveStep === stepNumber;
          const isEmphasized = isCurrent || (effectivePrintMode && Boolean(row.highlight));
          const rendered = renderedRows[idx];

          const targetOpacity = isReached
            ? isCurrent || effectivePrintMode || row.highlight
              ? 1
              : 0.86
            : revealMode === 'reveal'
              ? 0
              : 0.2;

          return (
            <motion.div
              key={stepNumber}
              data-derivation-step={stepNumber}
              data-step-reached={isReached ? 'true' : 'false'}
              data-step-current={isCurrent ? 'true' : 'false'}
              initial={false}
              animate={{
                opacity: targetOpacity,
                y: isReached || disableMotion || revealMode === 'dim' ? 0 : 8,
              }}
              transition={{
                duration: disableMotion ? 0 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                display: 'grid',
                gridTemplateColumns,
                alignItems: 'center',
                columnGap: '12px',
                backgroundColor: isEmphasized ? tokens.accentSoft : 'transparent',
                borderColor: tokens.border,
              }}
              className="px-5 py-3 text-[16px]"
            >
              {showStepIndex && (
                <span
                  style={{
                    color: isEmphasized ? tokens.accent : tokens.inkMuted,
                    fontFamily: tokens.fontMono,
                  }}
                  className="text-[11.5px] font-semibold tabular-nums select-none"
                >
                  {String(stepNumber).padStart(2, '0')}
                </span>
              )}

              {hasAnyLhs && (
                <div
                  className="text-right overflow-x-auto"
                  dangerouslySetInnerHTML={{ __html: rendered.lhsHtml }}
                />
              )}

              <div
                style={{ color: isEmphasized ? tokens.accent : tokens.inkSecondary }}
                className="text-center select-none"
                dangerouslySetInnerHTML={{ __html: rendered.opHtml }}
              />

              <div
                className="overflow-x-auto"
                style={{
                  fontWeight: row.highlight ? 600 : 400,
                }}
                dangerouslySetInnerHTML={{ __html: rendered.rhsHtml }}
              />

              {hasAnyReason && (
                <div
                  style={{
                    color: isEmphasized ? tokens.inkPrimary : tokens.inkSecondary,
                  }}
                  className="text-[12.5px] leading-[1.45] text-right pl-2"
                >
                  {row.reason ?? ''}
                </div>
              )}
            </motion.div>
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
