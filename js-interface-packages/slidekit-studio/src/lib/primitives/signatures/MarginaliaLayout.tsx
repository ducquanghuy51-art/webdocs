'use client';

import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { MarginaliaRowItem } from './types';
import type { PrimitiveSurface } from '../shared/types';
import { renderKatexToHtml } from '../shared/utils';

export interface MarginaliaLayoutProps {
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
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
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
export function MarginaliaLayout({
  rows,
  title,
  marginHeader = 'Ghi chú lề',
  stepSync = false,
  activeStep: activeStepProp,
  surface = 'editorial',
  morphId,
  printMode: printModeProp,
  className = '',
}: MarginaliaLayoutProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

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
      data-surface={tokens.surface}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontBody,
      }}
      className={`w-full border px-4 py-3 flex flex-col gap-2.5 overflow-hidden ${className}`}
    >
      {/* Column Header Strip */}
      <div
        style={{ borderColor: tokens.border }}
        className="grid grid-cols-[minmax(0,68%)_minmax(0,32%)] gap-5 pb-2 border-b items-baseline"
      >
        <div
          style={{ color: tokens.inkPrimary, fontFamily: tokens.fontDisplay }}
          className="text-[14px] font-semibold tracking-[-0.01em] truncate"
        >
          {title ?? 'Bố cục Biên tập & Chú giải Bên lề'}
        </div>
        <div
          style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
          className="text-[10.5px] tracking-[0.08em] uppercase pl-3.5"
        >
          {marginHeader}
        </div>
      </div>

      {/* Synchronized 68% / 32% Tufte Rows */}
      <div className="flex-1 flex flex-col justify-evenly gap-2">
        {rows.map((row, idx) => {
          const stepNum = idx + 1;
          const isFocused = !hasStepControl || stepNum === effectiveStep;
          const isReached = !hasStepControl || stepNum <= effectiveStep;
          const markerLabel = row.marker ?? String(stepNum);
          const renderedMath = renderedEquations[idx];

          return (
            <motion.div
              key={row.id}
              data-marginalia-row={row.id}
              initial={disableMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: isFocused ? 1 : isReached ? 0.72 : 0.42, y: 0 }}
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
                  style={{ color: tokens.inkPrimary }}
                  className="text-[12px] leading-[1.5]"
                >
                  {row.body}
                  <sup
                    style={{ color: tokens.accent, fontFamily: tokens.fontMono }}
                    className="ml-1 text-[10px] font-bold tabular-nums"
                  >
                    [{markerLabel}]
                  </sup>
                </p>
                {renderedMath && (
                  <div
                    style={{
                      backgroundColor: tokens.panelElevatedBg,
                      borderColor: tokens.border,
                      borderRadius: '4px',
                    }}
                    className="inline-block border px-2.5 py-1 text-[12.5px]"
                    dangerouslySetInnerHTML={{ __html: renderedMath.html }}
                  />
                )}
              </div>

              {/* Right 32% Aligned Margin Note */}
              <aside
                style={{
                  borderColor: isFocused && hasStepControl ? tokens.accent : tokens.border,
                }}
                className="border-l pl-3.5 min-w-0 space-y-0.5 transition-colors duration-200"
              >
                <div className="flex items-baseline gap-1.5">
                  <span
                    style={{ color: tokens.accent, fontFamily: tokens.fontMono }}
                    className="text-[10px] font-bold tabular-nums shrink-0"
                  >
                    [{markerLabel}]
                  </span>
                  {row.noteTitle && (
                    <span
                      style={{ color: tokens.inkPrimary }}
                      className="text-[11px] font-semibold truncate"
                    >
                      {row.noteTitle}
                    </span>
                  )}
                </div>
                <p
                  style={{ color: tokens.inkMuted }}
                  className="text-[11px] leading-[1.48]"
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
