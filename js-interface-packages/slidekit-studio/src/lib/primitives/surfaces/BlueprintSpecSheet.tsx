'use client';

import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';
import type { SpecSheetRow } from './types';

export interface BlueprintSpecSheetProps {
  /** Technical specification rows rendered in an aligned CAD table. */
  rows: SpecSheetRow[];
  /** Primary engineering plate title. */
  title: string;
  /** Architectural drawing identifier (e.g. `"SK-STAGE-1280"`). */
  drawingCode?: string;
  /** Revision tag (e.g. `"REV 2.4"`). */
  revision?: string;
  /** Scale or dimension callout shown in the top CAD arrow strip (e.g. `"1280 × 720 px · 16:9"`). */
  dimensionLabel?: string;
  /** Connects row emphasis to `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based step override. */
  activeStep?: number;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'blueprint'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

function CornerCrosshair({
  position,
  color,
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  color: string;
}) {
  const posClass =
    position === 'tl'
      ? 'top-1.5 left-1.5'
      : position === 'tr'
        ? 'top-1.5 right-1.5'
        : position === 'bl'
          ? 'bottom-1.5 left-1.5'
          : 'bottom-1.5 right-1.5';

  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      aria-hidden="true"
      className={`pointer-events-none absolute ${posClass}`}
    >
      <path d="M 5 0 L 5 10 M 0 5 L 10 5" stroke={color} strokeWidth="1" />
    </svg>
  );
}

/**
 * CAD Engineering Specification Plate featuring 4 corner registration crosshairs (`+`),
 * a horizontal dimension callout arrow (`↔`), monospace architectural Title Block,
 * and tabular specification parameters with tolerances.
 */
export function BlueprintSpecSheet({
  rows,
  title,
  drawingCode = 'SK-CAD-04',
  revision = 'REV 2.4',
  dimensionLabel = '1280 × 720 · 16:9',
  stepSync = false,
  activeStep: activeStepProp,
  surface = 'blueprint',
  morphId,
  printMode: printModeProp,
  className = '',
}: BlueprintSpecSheetProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'blueprint');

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
  const hasFocus = effectiveStep > 0 && !effectivePrintMode;

  const sheet = (
    <section
      data-testid="blueprint-spec-sheet"
      data-primitive="blueprint-spec-sheet"
      data-surface={tokens.surface}
      aria-label={title}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.borderStrong,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontBody,
        backgroundImage: `linear-gradient(to right, ${tokens.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${tokens.gridLine} 1px, transparent 1px)`,
        backgroundSize: '20px 20px',
      }}
      className={`relative w-full border px-4 py-3 flex flex-col justify-between gap-2 overflow-hidden ${className}`}
    >
      {/* 4 Architectural Corner Registration Crosshairs */}
      <CornerCrosshair position="tl" color={tokens.accent} />
      <CornerCrosshair position="tr" color={tokens.accent} />
      <CornerCrosshair position="bl" color={tokens.accent} />
      <CornerCrosshair position="br" color={tokens.accent} />

      {/* Top Dimension Line ↔ */}
      <div className="flex items-center gap-2 text-[10px]" style={{ fontFamily: tokens.fontMono }}>
        <span style={{ color: tokens.accent }}>├</span>
        <span style={{ backgroundColor: tokens.borderStrong }} className="flex-1 h-[1px]" />
        <span
          style={{
            color: tokens.accent,
            backgroundColor: tokens.panelBg,
          }}
          className="px-1.5 tabular-nums font-semibold shrink-0"
        >
          ↔ {dimensionLabel}
        </span>
        <span style={{ backgroundColor: tokens.borderStrong }} className="flex-1 h-[1px]" />
        <span style={{ color: tokens.accent }}>┤</span>
      </div>

      {/* Specification Parameter Table */}
      <div
        style={{
          backgroundColor: tokens.panelBg,
          borderColor: tokens.border,
        }}
        className="flex-1 min-h-0 border overflow-hidden flex flex-col"
      >
        <div
          style={{
            backgroundColor: tokens.panelElevatedBg,
            borderColor: tokens.border,
            color: tokens.inkMuted,
            fontFamily: tokens.fontMono,
          }}
          className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)_minmax(0,0.8fr)] gap-2 px-2.5 py-1 border-b text-[9.5px] font-semibold uppercase tracking-[0.06em]"
        >
          <span>Thông số kỹ thuật</span>
          <span className="text-right">Giá trị chuẩn</span>
          <span className="text-right">Dung sai / Ghi chú</span>
        </div>

        <div className="divide-y flex-1 flex flex-col justify-evenly" style={{ borderColor: tokens.border }}>
          {rows.map((row, idx) => {
            const isHighlighted =
              (hasFocus && effectiveStep - 1 === idx) || (!hasFocus && Boolean(row.highlight));
            const isDimmed = hasFocus && effectiveStep - 1 !== idx;

            return (
              <motion.div
                key={row.id}
                data-spec-row={row.id}
                initial={disableMotion ? false : { opacity: 0, x: -4 }}
                animate={{ opacity: isDimmed ? 0.48 : 1, x: 0 }}
                transition={{
                  duration: disableMotion ? 0 : 0.25,
                  delay: disableMotion ? 0 : idx * 0.03,
                }}
                style={{
                  backgroundColor: isHighlighted ? tokens.accentSoft : 'transparent',
                  borderColor: tokens.border,
                }}
                className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)_minmax(0,0.8fr)] gap-2 items-baseline px-2.5 py-1 text-[11px]"
              >
                <div className="min-w-0 flex items-baseline gap-2">
                  {row.code && (
                    <span
                      style={{ color: tokens.accent, fontFamily: tokens.fontMono }}
                      className="text-[10px] font-semibold tabular-nums shrink-0"
                    >
                      {row.code}
                    </span>
                  )}
                  <span
                    style={{ color: tokens.inkPrimary }}
                    className={`${isHighlighted ? 'font-semibold' : 'font-medium'} truncate`}
                  >
                    {row.parameter}
                  </span>
                </div>

                <div
                  style={{
                    color: isHighlighted ? tokens.accent : tokens.inkPrimary,
                    fontFamily: tokens.fontMono,
                  }}
                  className="text-right font-semibold tabular-nums truncate"
                >
                  {row.value}
                  {row.unit ? ` ${row.unit}` : ''}
                </div>

                <div
                  style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
                  className="text-right text-[10.5px] tabular-nums truncate"
                >
                  {row.tolerance ?? '—'}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Architectural CAD Title Block Footer */}
      <footer
        style={{
          backgroundColor: tokens.panelElevatedBg,
          borderColor: tokens.borderStrong,
          fontFamily: tokens.fontMono,
        }}
        className="border grid grid-cols-[minmax(0,1.6fr)_auto_auto] divide-x text-[10px] shrink-0"
      >
        <div className="px-2.5 py-1 min-w-0" style={{ borderColor: tokens.border }}>
          <div style={{ color: tokens.inkMuted }} className="text-[8.5px] uppercase tracking-[0.08em]">
            Title Block
          </div>
          <div style={{ color: tokens.inkPrimary }} className="font-semibold truncate">
            {title}
          </div>
        </div>
        <div className="px-2.5 py-1 shrink-0" style={{ borderColor: tokens.border }}>
          <div style={{ color: tokens.inkMuted }} className="text-[8.5px] uppercase tracking-[0.08em]">
            Dwg No.
          </div>
          <div style={{ color: tokens.accent }} className="font-semibold tabular-nums">
            {drawingCode}
          </div>
        </div>
        <div className="px-2.5 py-1 shrink-0" style={{ borderColor: tokens.border }}>
          <div style={{ color: tokens.inkMuted }} className="text-[8.5px] uppercase tracking-[0.08em]">
            Revision
          </div>
          <div style={{ color: tokens.inkPrimary }} className="font-semibold tabular-nums">
            {revision}
          </div>
        </div>
      </footer>
    </section>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {sheet}
      </SlideMorphElement>
    );
  }

  return sheet;
}
