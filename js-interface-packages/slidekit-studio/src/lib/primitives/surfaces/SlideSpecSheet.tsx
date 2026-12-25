'use client';

import type { CSSProperties } from 'react';
import { motion } from 'motion/react';
import { useSlideTheme } from '../../core/tokens';
import { SlideMorph, useSlideReveal } from './slide-step';
import type { SpecSheetRow } from './types';

export interface SlideSpecSheetProps {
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
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
  style?: CSSProperties;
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

/** Bảng thông số kỹ thuật kiểu bản vẽ: bốn dấu định vị góc, thanh kích thước và khung tên. */
export function SlideSpecSheet({
  rows,
  title,
  drawingCode,
  revision,
  dimensionLabel,
  stepSync = false,
  activeStep,
  morphId,
  printMode,
  className = '',
  style,
}: SlideSpecSheetProps) {
  const reveal = useSlideReveal(rows.length, { stepSync, activeStep, printMode });
  const disableMotion = reveal.still;
  const effectiveStep = reveal.step;
  const hasFocus = reveal.controlled && effectiveStep > 0;
  const theme = useSlideTheme();
  const hasNotes = rows.some((row) => row.tolerance);
  const columns = hasNotes ? 'minmax(0,1.4fr) minmax(0,0.9fr) minmax(0,0.8fr)' : 'minmax(0,1.3fr) minmax(0,1fr)';

  const sheet = (
    <section
      data-testid="spec-sheet"
      data-primitive="slide-spec-sheet"
      aria-label={title}
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.borderStrong,
        color: theme.colors.textPrimary,
        borderRadius: `${theme.radius.md}px`,
        fontFamily: theme.fonts.body,
        backgroundImage: `linear-gradient(to right, ${theme.colors.grid} 1px, transparent 1px), linear-gradient(to bottom, ${theme.colors.grid} 1px, transparent 1px)`,
        backgroundSize: '20px 20px',
        fontSize: theme.textSizes.label,
        ...style,
      }}
      className={`relative w-full border px-4 py-3 flex flex-col justify-between gap-2 overflow-hidden ${className}`}
    >
      {/* 4 Architectural Corner Registration Crosshairs */}
      <CornerCrosshair position="tl" color={theme.colors.accent} />
      <CornerCrosshair position="tr" color={theme.colors.accent} />
      <CornerCrosshair position="bl" color={theme.colors.accent} />
      <CornerCrosshair position="br" color={theme.colors.accent} />

      {/* Top Dimension Line ↔ */}
      {dimensionLabel && (
      <div className="flex items-center gap-2" style={{ fontFamily: theme.fonts.mono, fontSize: theme.textSizes.figureLabel }}>
        <span style={{ color: theme.colors.accent }}>├</span>
        <span style={{ backgroundColor: theme.colors.borderStrong }} className="flex-1 h-[1px]" />
        <span
          style={{
            color: theme.colors.accent,
            backgroundColor: theme.colors.surface,
          }}
          className="px-1.5 tabular-nums font-semibold shrink-0"
        >
          ↔ {dimensionLabel}
        </span>
        <span style={{ backgroundColor: theme.colors.borderStrong }} className="flex-1 h-[1px]" />
        <span style={{ color: theme.colors.accent }}>┤</span>
      </div>
      )}

      {/* Specification Parameter Table */}
      <div
        style={{
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
        }}
        className="flex-1 min-h-0 border overflow-hidden flex flex-col"
      >
        <div
          style={{
            backgroundColor: theme.colors.surfaceElevated,
            borderColor: theme.colors.border,
            color: theme.colors.textSecondary,
            fontSize: theme.textSizes.figureLabel,
            gridTemplateColumns: columns,
          }}
          className="grid gap-2 px-2.5 py-1 border-b font-semibold"
        >
          <span>Thông số</span>
          <span className="text-right">Giá trị</span>
          {hasNotes && <span className="text-right">Dung sai / Ghi chú</span>}
        </div>

        <div className="divide-y flex-1 flex flex-col justify-evenly" style={{ borderColor: theme.colors.border }}>
          {rows.map((row, idx) => {
            const isHighlighted =
              (hasFocus && effectiveStep - 1 === idx) || (!hasFocus && Boolean(row.emphasis));

            return (
              <motion.div
                key={row.id}
                data-spec-row={row.id}
                initial={disableMotion ? false : { opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: disableMotion ? 0 : 0.25,
                  delay: disableMotion ? 0 : idx * 0.03,
                }}
                style={{
                  backgroundColor: isHighlighted ? theme.colors.accentSoft : 'transparent',
                  borderColor: theme.colors.border,
                  gridTemplateColumns: columns,
                }}
                className="grid gap-2 items-baseline px-2.5 py-1"
              >
                <div className="min-w-0 flex items-baseline gap-2">
                  {row.badge && (
                    <span
                      style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono }}
                      className="font-semibold tabular-nums shrink-0"
                    >
                      {row.badge}
                    </span>
                  )}
                  <span
                    style={{ color: theme.colors.textPrimary }}
                    className={`${isHighlighted ? 'font-semibold' : 'font-medium'} truncate`}
                  >
                    {row.title}
                  </span>
                </div>

                <div
                  style={{
                    color: isHighlighted ? theme.colors.accent : theme.colors.textPrimary,
                    fontFamily: theme.fonts.mono,
                  }}
                  className="text-right font-semibold tabular-nums"
                >
                  {row.value}
                  {row.unit ? ` ${row.unit}` : ''}
                </div>

                {hasNotes && (
                  <div
                    style={{ color: theme.colors.textSecondary, fontSize: theme.textSizes.figureLabel }}
                    className="text-right tabular-nums"
                  >
                    {row.tolerance ?? '—'}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Architectural CAD Title Block Footer */}
      <footer
        style={{
          backgroundColor: theme.colors.surfaceElevated,
          borderColor: theme.colors.borderStrong,
          fontSize: theme.textSizes.figureLabel,
        }}
        className="border flex items-baseline justify-between gap-3 px-2.5 py-1 shrink-0"
      >
        <span style={{ color: theme.colors.textPrimary }} className="font-semibold min-w-0">
          {title}
        </span>
        {(drawingCode || revision) && (
          <span style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono }} className="shrink-0">
            {[drawingCode, revision].filter(Boolean).join(' · ')}
          </span>
        )}
      </footer>
    </section>
  );

  return <SlideMorph morphId={morphId}>{sheet}</SlideMorph>;
}
