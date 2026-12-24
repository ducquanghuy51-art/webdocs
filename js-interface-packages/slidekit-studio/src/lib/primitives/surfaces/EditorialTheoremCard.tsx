'use client';

import { useEffect, useMemo, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';
import { renderKatexToHtml } from '../shared/utils';

export interface EditorialTheoremCardProps {
  /** Theorem classification label (e.g. `"Định lý"`, `"Bổ đề"`, `"Theorem"`). */
  kind?: string;
  /** Numbering identifier (e.g. `"3.2"`, `"1.4"`). */
  number?: string;
  /** Optional theorem name (e.g. `"Nguyên lý Bất biến Vòng lặp"`). */
  title?: string;
  /** Formal theorem statement rendered in refined italic serif. */
  statement: ReactNode;
  /** Optional displayed KaTeX equation inside the theorem statement. */
  formula?: string;
  /** Optional progressive proof lines revealed step-by-step via `StepContext`. */
  proofSteps?: string[];
  /** Shows the classic hollow Halmos Q.E.D. square `□` at the end of the proof. Defaults to `true`. */
  showQed?: boolean;
  /** Synchronizes proof reveal with `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based step override. */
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
 * Donald Knuth & Swiss Academic Publishing-inspired Theorem & Proof Plate
 * featuring a double hairline top rule, tracked editorial header, italic serif
 * theorem statement, optional KaTeX display math, stepped proof lines, and
 * right-aligned hollow Q.E.D. tombstone `□`.
 */
export function EditorialTheoremCard({
  kind = 'Định lý',
  number = '3.2',
  title,
  statement,
  formula,
  proofSteps = [],
  showQed = true,
  stepSync = false,
  activeStep: activeStepProp,
  surface = 'editorial',
  morphId,
  printMode: printModeProp,
  className = '',
}: EditorialTheoremCardProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    const total = Math.max(1, proofSteps.length);
    for (let i = 1; i <= total; i += 1) {
      registerStep(i);
    }
  }, [stepSync, isWithinDeck, proofSteps.length, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 0;
  const hasStepControl = effectiveStep > 0 && !effectivePrintMode;

  const renderedFormula = useMemo(
    () => (formula ? renderKatexToHtml(formula, true) : null),
    [formula],
  );

  const allProofRevealed = !hasStepControl || effectiveStep >= proofSteps.length;

  const plate = (
    <article
      data-testid="editorial-theorem-card"
      data-primitive="editorial-theorem-card"
      data-surface={tokens.surface}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontBody,
      }}
      className={`w-full border px-4 py-3 flex flex-col justify-between gap-2 overflow-hidden ${className}`}
    >
      {/* Double hairline top rule — classical mathematical monograph signature */}
      <div className="space-y-2">
        <div className="space-y-[3px]">
          <div style={{ backgroundColor: tokens.accent }} className="h-[1.5px] w-full" />
          <div style={{ backgroundColor: tokens.border }} className="h-[1px] w-full" />
        </div>

        <header className="flex items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-2 min-w-0">
            <span
              style={{ color: tokens.accent, fontFamily: tokens.fontMono }}
              className="text-[11px] font-semibold tracking-[0.12em] uppercase tabular-nums shrink-0"
            >
              {kind} {number}
            </span>
            {title && (
              <>
                <span aria-hidden="true" style={{ color: tokens.borderStrong }}>
                  ·
                </span>
                <h3
                  style={{ color: tokens.inkPrimary, fontFamily: tokens.fontDisplay }}
                  className="text-[14.5px] font-semibold tracking-[-0.01em] truncate"
                >
                  {title}
                </h3>
              </>
            )}
          </div>
          {proofSteps.length > 0 && (
            <span
              style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
              className="text-[10.5px] tabular-nums shrink-0"
            >
              {hasStepControl
                ? `Chứng minh ${Math.min(effectiveStep, proofSteps.length)}/${proofSteps.length}`
                : `${proofSteps.length} bước chứng minh`}
            </span>
          )}
        </header>

        {/* Formal Theorem Statement */}
        <div
          style={{
            color: tokens.inkPrimary,
            fontFamily: tokens.fontDisplay,
          }}
          className="text-[13.5px] italic leading-[1.48] tracking-[-0.005em]"
        >
          {statement}
        </div>

        {renderedFormula && (
          <div
            style={{
              backgroundColor: tokens.panelElevatedBg,
              borderColor: tokens.border,
              borderRadius: `${Math.max(4, tokens.radiusPx - 2)}px`,
            }}
            className="border px-3 py-1.5 text-center overflow-x-auto"
          >
            <div
              className="text-[13px] [&_.katex-display]:my-0"
              dangerouslySetInnerHTML={{ __html: renderedFormula.html }}
            />
          </div>
        )}
      </div>

      {/* Stepped Proof Block + Halmos Q.E.D. □ */}
      {proofSteps.length > 0 && (
        <div
          style={{ borderColor: tokens.border }}
          className="border-t pt-2 flex flex-col gap-1"
        >
          <div className="flex items-center justify-between">
            <span
              style={{ color: tokens.inkMuted, fontFamily: tokens.fontDisplay }}
              className="text-[11.5px] italic font-medium"
            >
              Chứng minh.
            </span>
          </div>

          <ol className="space-y-1">
            {proofSteps.map((stepText, idx) => {
              const stepNum = idx + 1;
              const isVisible = !hasStepControl || stepNum <= effectiveStep;
              const isCurrent = hasStepControl && stepNum === effectiveStep;

              return (
                <motion.li
                  key={`proof-step-${idx}`}
                  data-proof-step={stepNum}
                  initial={disableMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: isVisible ? 1 : 0.24, y: 0 }}
                  transition={{
                    duration: disableMotion ? 0 : 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    backgroundColor: isCurrent ? tokens.accentSoft : 'transparent',
                    borderRadius: '4px',
                  }}
                  className="flex items-baseline gap-2 px-1.5 py-0.5 text-[11.5px] leading-[1.38]"
                >
                  <span
                    style={{
                      color: isCurrent ? tokens.accent : tokens.inkMuted,
                      fontFamily: tokens.fontMono,
                    }}
                    className="text-[10.5px] font-semibold tabular-nums shrink-0"
                  >
                    ({stepNum})
                  </span>
                  <span style={{ color: isCurrent ? tokens.inkPrimary : tokens.inkSecondary }}>
                    {stepText}
                  </span>
                </motion.li>
              );
            })}
          </ol>

          {showQed && (
            <div className="flex items-center justify-end gap-1.5 pt-0.5">
              <span
                style={{
                  color: allProofRevealed ? tokens.accent : tokens.inkMuted,
                  fontFamily: tokens.fontMono,
                }}
                className="text-[10px] tracking-[0.14em] uppercase"
              >
                Q.E.D.
              </span>
              <span
                aria-label="Q.E.D."
                style={{
                  borderColor: allProofRevealed ? tokens.accent : tokens.borderStrong,
                  backgroundColor: allProofRevealed ? tokens.accentSoft : 'transparent',
                }}
                className="inline-block w-2.5 h-2.5 border-[1.4px]"
              />
            </div>
          )}
        </div>
      )}
    </article>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {plate}
      </SlideMorphElement>
    );
  }

  return plate;
}
