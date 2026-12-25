'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../core/motion/SlideMorphElement';
import { useSlideTheme } from '../../core/tokens';
import type { FormulaExpressionPart, FormulaTokenTerm } from './types';
import { renderKatexToHtml } from '../shared/utils';

export interface SlideLiveFormulaInspectorProps {
  /** Segmented KaTeX fragments composing the full mathematical formula. */
  parts: FormulaExpressionPart[];
  /** Color-coded symbol dissection terms paired with interactive intuition cards. */
  terms: FormulaTokenTerm[];
  /** Optional header title (e.g. `"Cơ chế Scaled Dot-Product Attention"`). */
  title?: string;
  /** Optional equation label/tag (e.g. `"Eq. (1)"`). */
  equationTag?: string;
  /** Synchronizes active symbol highlight with `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based active term override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * 3Blue1Brown / Manim-inspired Cross-Style Interactive Formula Dissector.
 * Each mathematical term is color-coded across the KaTeX formula and linked to
 * interactive intuition cards synchronized with hover, click, and `StepContext`.
 */
export function SlideLiveFormulaInspector({
  parts,
  terms,
  title,
  equationTag,
  stepSync = false,
  activeStep: activeStepProp,
  morphId,
  printMode: printModeProp,
  className = '',
}: SlideLiveFormulaInspectorProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const theme = useSlideTheme();

  const [hoveredTermId, setHoveredTermId] = useState<string | null>(null);
  const [pinnedTermId, setPinnedTermId] = useState<string | null>(null);

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    terms.forEach((_, idx) => registerStep(idx + 1));
  }, [stepSync, isWithinDeck, terms, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 0;

  const stepTermId =
    effectiveStep > 0 && !effectivePrintMode
      ? (terms[Math.min(effectiveStep - 1, terms.length - 1)]?.id ?? null)
      : null;

  const activeTermId = effectivePrintMode
    ? null
    : (hoveredTermId ?? pinnedTermId ?? stepTermId);

  const termColorMap = useMemo(() => {
    const map = new Map<string, string>();
    terms.forEach((term, idx) => {
      const paletteIdx =
        typeof term.colorIndex === 'number'
          ? Math.abs(term.colorIndex) % theme.colors.series.length
          : idx % theme.colors.series.length;
      map.set(term.id, theme.colors.series[paletteIdx]);
    });
    return map;
  }, [terms, theme.colors.series]);

  const renderedParts = useMemo(
    () =>
      parts.map((part) => ({
        ...part,
        html: renderKatexToHtml(part.latex, false).html,
      })),
    [parts],
  );

  const renderedSymbols = useMemo(
    () =>
      terms.map((term) => ({
        id: term.id,
        html: renderKatexToHtml(term.symbolLatex, false).html,
      })),
    [terms],
  );

  const inspector = (
    <section
      data-testid="live-formula-inspector"
      data-primitive="live-formula-inspector"
      aria-label={title ?? 'Phân tích công thức trực quan'}
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        color: theme.colors.textPrimary,
        borderRadius: `${theme.radius.md}px`,
        fontFamily: theme.fonts.body,
      }}
      className={`w-full border px-4 py-3 flex flex-col justify-between gap-2.5 ${className}`}
    >
      {/* Header */}
      {(title || equationTag) && (
        <div className="flex items-baseline justify-between gap-3">
          <div className="min-w-0">
            {title && (
              <h3
                style={{ color: theme.colors.textPrimary, fontFamily: theme.fonts.display }}
                className="text-[14px] font-semibold tracking-[-0.01em] truncate"
              >
                {title}
              </h3>
            )}
          </div>
          <div
            style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono }}
            className="flex items-center gap-2 text-[14px] tabular-nums shrink-0"
          >
            {equationTag && <span>{equationTag}</span>}
            {!effectivePrintMode && (
              <>
                <span aria-hidden="true">·</span>
                <span>Di chuột hoặc bấm ký hiệu</span>
              </>
            )}
          </div>
        </div>
      )}

      {/* Segmented Interactive KaTeX Display Equation */}
      <div
        style={{
          backgroundColor: theme.colors.surfaceElevated,
          borderColor: theme.colors.border,
          borderRadius: `${Math.max(4, theme.radius.md - 2)}px`,
        }}
        className="border px-3.5 py-2.5 flex flex-wrap items-center justify-center gap-x-1 gap-y-1.5"
      >
        {renderedParts.map((part, idx) => {
          const termColor = part.termId ? termColorMap.get(part.termId) : undefined;
          const isInteractive = Boolean(part.termId);
          const isHighlighted = Boolean(part.termId && activeTermId === part.termId);
          const isDimmed = Boolean(activeTermId && part.termId !== activeTermId);

          if (!isInteractive) {
            return (
              <span
                key={`frag-${idx}`}
                style={{
                  color: isDimmed ? theme.colors.textSecondary : theme.colors.textPrimary,
                  transition: 'color 180ms ease',
                }}
                className="text-[18.5px] leading-none px-0.5 select-none"
                dangerouslySetInnerHTML={{ __html: part.html }}
              />
            );
          }

          return (
            <button
              key={`frag-${idx}`}
              type="button"
              data-formula-term={part.termId}
              aria-pressed={isHighlighted}
              onMouseEnter={() => setHoveredTermId(part.termId ?? null)}
              onMouseLeave={() => setHoveredTermId(null)}
              onFocus={() => setHoveredTermId(part.termId ?? null)}
              onBlur={() => setHoveredTermId(null)}
              onClick={() =>
                setPinnedTermId((prev) => (prev === part.termId ? null : (part.termId ?? null)))
              }
              style={{
                color: isDimmed ? theme.colors.textSecondary : theme.colors.textPrimary,
                backgroundColor: isHighlighted ? theme.colors.surface : 'transparent',
                borderColor: isHighlighted ? (termColor ?? theme.colors.accent) : 'transparent',
                borderRadius: '6px',
                boxShadow: isHighlighted
                  ? `0 0 0 1px ${termColor ?? theme.colors.accent}`
                  : 'none',
                transition: 'color 180ms ease, background-color 180ms ease, box-shadow 180ms ease',
              }}
              className="relative px-1.5 py-0.5 border text-[18.5px] leading-none cursor-pointer focus-visible:outline-none"
            >
              <span dangerouslySetInnerHTML={{ __html: part.html }} />
              <span
                aria-hidden="true"
                style={{
                  backgroundColor: termColor ?? theme.colors.accent,
                }}
                className="absolute left-1.5 right-1.5 bottom-[2px] h-[2px] rounded-full"
              />
            </button>
          );
        })}
      </div>

      {/* Synchronized Intuition Cards */}
      <div
        style={{
          gridTemplateColumns: `repeat(${Math.min(4, Math.max(1, terms.length))}, minmax(0, 1fr))`,
        }}
        className="grid gap-2.5"
      >
        {terms.map((term, idx) => {
          const color = termColorMap.get(term.id) ?? theme.colors.accent;
          const isHighlighted = activeTermId === term.id;
          const isDimmed = Boolean(activeTermId && !isHighlighted);
          const symbolHtml = renderedSymbols[idx]?.html ?? '';

          return (
            <motion.button
              key={term.id}
              type="button"
              data-term-card={term.id}
              aria-pressed={isHighlighted}
              onMouseEnter={() => setHoveredTermId(term.id)}
              onMouseLeave={() => setHoveredTermId(null)}
              onFocus={() => setHoveredTermId(term.id)}
              onBlur={() => setHoveredTermId(null)}
              onClick={() =>
                setPinnedTermId((prev) => (prev === term.id ? null : term.id))
              }
              initial={disableMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: disableMotion ? 0 : 0.28,
                delay: disableMotion ? 0 : idx * 0.04,
              }}
              style={{
                color: isDimmed ? theme.colors.textSecondary : theme.colors.textPrimary,
                backgroundColor: isHighlighted ? theme.colors.surfaceElevated : theme.colors.background,
                borderColor: isHighlighted ? color : theme.colors.border,
                borderRadius: `${Math.max(4, theme.radius.md - 2)}px`,
              }}
              className="border px-2.5 py-2 text-left flex flex-col gap-1 transition-colors cursor-pointer focus-visible:outline-none"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ borderColor: color }}
                  className="text-[14px] font-semibold leading-none pb-1 border-b-2"
                  dangerouslySetInnerHTML={{ __html: symbolHtml }}
                />
                <span
                  style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono }}
                  className="text-[14px] tabular-nums"
                >
                  0{idx + 1}
                </span>
              </div>
              <div
                style={{ color: isDimmed ? theme.colors.textSecondary : theme.colors.textPrimary }}
                className="text-[14px] font-semibold leading-tight"
              >
                {term.label}
              </div>
              <p
                data-text-role="caption"
                style={{ color: theme.colors.textSecondary }}
                className="text-[14px] leading-[1.36]"
              >
                {term.description}
              </p>
            </motion.button>
          );
        })}
      </div>
    </section>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {inspector}
      </SlideMorphElement>
    );
  }

  return inspector;
}
