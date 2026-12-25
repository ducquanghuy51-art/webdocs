'use client';

import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../core/motion/SlideMorphElement';
import { useSlideTheme } from '../../core/tokens';
import type { MarginaliaRowItem } from './types';
import { renderKatexToHtml } from '../shared/utils';

export interface SlideMarginaliaLayoutProps {
  /** Synchronized editorial prose rows (`68%` main body + `28%` right margin commentary). */
  rows: MarginaliaRowItem[];
  /** Optional header title for the composition. */
  title?: string;
  /** Optional margin column header label (defaults to `"Ghi chú bên lề"`). */
  marginHeader?: string;
  /** Connects row spotlighting to `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based step override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Edward Tufte *Visual Explanations*-inspired asymmetric `68% / 28%` Marginalia Layout
 * aligning main scholarly prose & KaTeX expressions directly beside crisp margin notes.
 */
export function SlideMarginaliaLayout({
  rows,
  title,
  marginHeader = 'Ghi chú lề',
  stepSync = false,
  activeStep: activeStepProp,
  morphId,
  printMode: printModeProp,
  className = '',
}: SlideMarginaliaLayoutProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const theme = useSlideTheme();

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    rows.forEach((_, idx) => registerStep(idx + 1));
  }, [stepSync, isWithinDeck, rows, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 0;
  const hasStepControl = effectiveStep > 0 && !effectivePrintMode;

  const renderedEquations = useMemo(
    () =>
      rows.map((row) => (row.latex ? renderKatexToHtml(row.latex, false) : null)),
    [rows],
  );

  const layout = (
    <div
      data-testid="marginalia-layout"
      data-primitive="marginalia-layout"
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        color: theme.colors.textPrimary,
        borderRadius: `${theme.radius.md}px`,
        fontFamily: theme.fonts.body,
      }}
      className={`w-full border px-4 py-3 flex flex-col gap-2.5 overflow-hidden ${className}`}
    >
      {/* Column Header Strip */}
      <div
        style={{ borderColor: theme.colors.border }}
        className="grid grid-cols-[minmax(0,68%)_minmax(0,32%)] gap-5 pb-2 border-b items-baseline"
      >
        <div
          style={{ color: theme.colors.textPrimary, fontFamily: theme.fonts.display }}
          className="text-[14px] font-semibold tracking-[-0.01em] truncate"
        >
          {title ?? 'Bố cục Biên tập & Chú giải Bên lề'}
        </div>
        <div
          style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono }}
          className="text-[14px] tracking-[0.08em] uppercase pl-3.5"
        >
          {marginHeader}
        </div>
      </div>

      {/* Synchronized 68% / 32% Tufte Rows */}
      <div className="flex-1 flex flex-col justify-evenly gap-2">
        {rows.map((row, idx) => {
          const stepNum = idx + 1;
          const isFocused = !hasStepControl || stepNum === effectiveStep;
          const markerLabel = row.marker ?? String(stepNum);
          const renderedMath = renderedEquations[idx];

          return (
            <motion.div
              key={row.id}
              data-marginalia-row={row.id}
              initial={disableMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: disableMotion ? 0 : 0.3,
                delay: disableMotion ? 0 : idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid grid-cols-[minmax(0,68%)_minmax(0,32%)] gap-5 items-start"
            >
              {/* Main 68% Prose Column */}
              <div className="space-y-1.5 min-w-0">
                <p
                  style={{ color: theme.colors.textPrimary }}
                  className="text-[18px] leading-[1.5]"
                >
                  {row.body}
                  <sup
                    data-text-role="caption"
                    style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono }}
                    className="ml-1 text-[14px] font-bold tabular-nums"
                  >
                    [{markerLabel}]
                  </sup>
                </p>
                {renderedMath && (
                  <div
                    style={{
                      backgroundColor: theme.colors.surfaceElevated,
                      borderColor: theme.colors.border,
                      borderRadius: '4px',
                    }}
                    className="inline-block border px-2.5 py-1 text-[14px]"
                    dangerouslySetInnerHTML={{ __html: renderedMath.html }}
                  />
                )}
              </div>

              {/* Right 32% Aligned Margin Note */}
              <aside
                style={{
                  borderColor: isFocused && hasStepControl ? theme.colors.accent : theme.colors.border,
                }}
                className="border-l pl-3.5 min-w-0 space-y-0.5 transition-colors duration-200"
              >
                <div className="flex items-baseline gap-1.5">
                  <span
                    style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono }}
                    className="text-[14px] font-bold tabular-nums shrink-0"
                  >
                    [{markerLabel}]
                  </span>
                  {row.noteTitle && (
                    <span
                      style={{ color: theme.colors.textPrimary }}
                      className="text-[14px] font-semibold truncate"
                    >
                      {row.noteTitle}
                    </span>
                  )}
                </div>
                <p
                  data-text-role="caption"
                  style={{ color: theme.colors.textSecondary }}
                  className="text-[14px] leading-[1.48]"
                >
                  {row.note}
                </p>
              </aside>
            </motion.div>
          );
        })}
      </div>
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {layout}
      </SlideMorphElement>
    );
  }

  return layout;
}
