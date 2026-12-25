'use client';

import { useMemo, type CSSProperties, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { useSlideTheme } from '../../core/tokens';
import { renderKatexToHtml } from '../shared/utils';
import { SlideMorph, useSlideReveal } from './slide-step';

export interface SlideTheoremCardProps {
  /** Theorem classification label (e.g. `"Định lý"`, `"Bổ đề"`, `"Theorem"`). */
  kind?: string;
  /** Numbering identifier (e.g. `"3.2"`, `"1.4"`). */
  number?: string;
  /** Optional theorem name (e.g. `"Nguyên lý Bất biến Vòng lặp"`). */
  title?: string;
  /** Formal theorem statement rendered in refined italic serif. */
  statement: ReactNode;
  /** Optional displayed KaTeX equation inside the theorem statement. */
  latex?: string;
  /** Optional progressive proof lines revealed step-by-step via `StepContext`. */
  proofSteps?: string[];
  /** Shows the classic hollow Halmos Q.E.D. square `□` at the end of the proof. Defaults to `true`. */
  showQed?: boolean;
  /** Synchronizes proof reveal with `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based step override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Thẻ định lý: phát biểu, công thức, chứng minh hiện từng bước và dấu kết thúc chứng minh. */
export function SlideTheoremCard({
  kind = 'Định lý',
  number,
  title,
  statement,
  latex,
  proofSteps = [],
  showQed = true,
  stepSync = false,
  activeStep,
  morphId,
  printMode,
  className = '',
  style,
}: SlideTheoremCardProps) {
  const reveal = useSlideReveal(Math.max(1, proofSteps.length), { stepSync, activeStep, printMode });
  const disableMotion = reveal.still;
  const hasStepControl = reveal.controlled && reveal.step > 0;
  const effectiveStep = reveal.step;
  const theme = useSlideTheme();

  const renderedFormula = useMemo(
    () => (latex ? renderKatexToHtml(latex, true) : null),
    [latex],
  );

  const allProofRevealed = !hasStepControl || effectiveStep >= proofSteps.length;

  const plate = (
    <article
      data-testid="theorem-card"
      data-primitive="slide-theorem-card"
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        color: theme.colors.textPrimary,
        borderRadius: `${theme.radius.md}px`,
        fontFamily: theme.fonts.body,
        fontSize: theme.textSizes.body,
        ...style,
      }}
      className={`w-full border px-4 py-3 flex flex-col justify-between gap-2 overflow-hidden ${className}`}
    >
      {/* Double hairline top rule — classical mathematical monograph signature */}
      <div className="space-y-2">
        <div className="space-y-[3px]">
          <div style={{ backgroundColor: theme.colors.accent }} className="h-[1.5px] w-full" />
          <div style={{ backgroundColor: theme.colors.border }} className="h-[1px] w-full" />
        </div>

        <header className="flex items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-2 min-w-0">
            <span
              style={{ color: theme.colors.accent, fontSize: theme.textSizes.figureLabel }}
              className="font-semibold uppercase tabular-nums shrink-0"
            >
              {[kind, number].filter(Boolean).join(' ')}
            </span>
            {title && (
              <>
                <span aria-hidden="true" style={{ color: theme.colors.borderStrong }}>
                  ·
                </span>
                <h3
                  style={{ color: theme.colors.textPrimary, fontFamily: theme.fonts.display }}
                  className="font-semibold truncate"
                >
                  {title}
                </h3>
              </>
            )}
          </div>
          {proofSteps.length > 0 && (
            <span
              style={{ color: theme.colors.textSecondary, fontSize: theme.textSizes.figureLabel }}
              className="tabular-nums shrink-0"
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
            color: theme.colors.textPrimary,
            fontFamily: theme.fonts.display,
          }}
          className="italic leading-[1.48]"
        >
          {statement}
        </div>

        {renderedFormula && (
          <div
            style={{
              backgroundColor: theme.colors.surfaceElevated,
              borderColor: theme.colors.border,
              borderRadius: `${Math.max(4, theme.radius.md - 2)}px`,
            }}
            className="border px-3 py-1.5 text-center overflow-x-auto"
          >
            <div
              className="[&_.katex-display]:my-0"
              dangerouslySetInnerHTML={{ __html: renderedFormula.html }}
            />
          </div>
        )}
      </div>

      {/* Stepped Proof Block + Halmos Q.E.D. □ */}
      {proofSteps.length > 0 && (
        <div
          style={{ borderColor: theme.colors.border }}
          className="border-t pt-2 flex flex-col gap-1"
        >
          <div className="flex items-center justify-between">
            <span
              style={{
                color: theme.colors.textSecondary,
                fontFamily: theme.fonts.display,
                fontSize: theme.textSizes.figureLabel,
              }}
              className="italic font-medium"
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
                    backgroundColor: isCurrent ? theme.colors.accentSoft : 'transparent',
                    borderRadius: '4px',
                    fontSize: theme.textSizes.label,
                  }}
                  className="flex items-baseline gap-2 px-1.5 py-0.5 leading-[1.4]"
                >
                  <span
                    style={{
                      color: isCurrent ? theme.colors.accent : theme.colors.textSecondary,
                      fontFamily: theme.fonts.mono,
                    }}
                    className="font-semibold tabular-nums shrink-0"
                  >
                    ({stepNum})
                  </span>
                  <span style={{ color: isCurrent ? theme.colors.textPrimary : theme.colors.textSecondary }}>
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
                  color: allProofRevealed ? theme.colors.accent : theme.colors.textSecondary,
                  fontSize: theme.textSizes.figureLabel,
                }}
                className="uppercase"
              >
                Q.E.D.
              </span>
              <span
                aria-label="Q.E.D."
                style={{
                  borderColor: allProofRevealed ? theme.colors.accent : theme.colors.borderStrong,
                  backgroundColor: allProofRevealed ? theme.colors.accentSoft : 'transparent',
                }}
                className="inline-block w-2.5 h-2.5 border-[1.4px]"
              />
            </div>
          )}
        </div>
      )}
    </article>
  );

  return <SlideMorph morphId={morphId}>{plate}</SlideMorph>;
}
