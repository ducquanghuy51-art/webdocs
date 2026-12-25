'use client';

import { useEffect, useMemo } from 'react';
import { useSlideStep } from '../../../core/state/StepContext';
import { SlideMorphElement } from '../../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../../../primitives/shared/tokens';
import type { DataTableColumn, DataTableRow } from '../../../primitives/shared/charts/types';
import type { PrimitiveSurface } from '../../../primitives/shared/types';
import { formatMetricValue } from '../../../primitives/shared/charts/utils';

export interface DataTableBlockProps {
  /** Column schema definitions with optional numeric alignment and inline micro-bars. */
  columns: DataTableColumn[];
  /** Table rows keyed by `column.key`. */
  rows: DataTableRow[];
  /** Optional editorial table title. */
  title?: string;
  /** Optional subtitle or dataset note. */
  subtitle?: string;
  /** Optional 0-based row indices to highlight statically. */
  highlightRows?: number[];
  /** Connects row spotlight progression to `StepContext` (`Step 1` -> row 0, etc.). Defaults to `false`. */
  stepSync?: boolean;
  /** Optional explicit 1-based step override. */
  activeStep?: number;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Compact row height variant for dense slides. Defaults to `false`. */
  compact?: boolean;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Reveals all rows at full opacity for print/PDF export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Apple Keynote-inspired Magic Table primitive.
 * Enforces horizontal hairlines only (no noisy vertical grids), right-aligned `tabular-nums`,
 * optional inline micro-bar magnitude fills, and StepContext-synced row spotlighting.
 */
export function DataTableBlock({
  columns,
  rows,
  title,
  subtitle,
  highlightRows,
  stepSync = false,
  activeStep: activeStepProp,
  surface = 'editorial',
  compact = false,
  morphId,
  printMode: printModeProp,
  className = '',
}: DataTableBlockProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  useEffect(() => {
    if (!stepSync || !isWithinDeck || rows.length <= 0) return;
    return registerStep(rows.length);
  }, [stepSync, isWithinDeck, rows.length, registerStep]);

  const effectiveStep = useMemo(() => {
    if (effectivePrintMode || !stepSync) return 0;
    if (typeof activeStepProp === 'number' && Number.isFinite(activeStepProp)) {
      return Math.max(0, Math.min(rows.length, activeStepProp));
    }
    return isWithinDeck ? Math.max(0, Math.min(rows.length, currentStep)) : 0;
  }, [effectivePrintMode, stepSync, activeStepProp, rows.length, isWithinDeck, currentStep]);

  const activeRowSet = useMemo(() => {
    const set = new Set<number>();
    if (!effectivePrintMode && stepSync && effectiveStep > 0) {
      set.add(effectiveStep - 1);
      return set;
    }
    if (highlightRows && highlightRows.length > 0) {
      for (const idx of highlightRows) set.add(idx);
    }
    return set;
  }, [effectivePrintMode, stepSync, effectiveStep, highlightRows]);

  const hasRowFocus = !effectivePrintMode && activeRowSet.size > 0;

  const table = (
    <div
      data-testid="data-table-block"
      data-primitive="data-table-block"
      data-surface={tokens.surface}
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
          className="px-4 py-2.5 border-b flex items-baseline justify-between gap-3"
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
              <span style={{ color: tokens.inkMuted }} className="text-[11.5px] truncate">
                {subtitle}
              </span>
            )}
          </div>
          {stepSync && (
            <span
              style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
              className="text-[11px] tabular-nums shrink-0"
            >
              {effectivePrintMode ? `${rows.length} dòng` : `Dòng ${effectiveStep}/${rows.length}`}
            </span>
          )}
        </div>
      )}

      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr style={{ borderBottom: `1px solid ${tokens.borderStrong}` }}>
              {columns.map((col) => {
                const align = col.align ?? (col.numeric ? 'right' : 'left');
                return (
                  <th
                    key={col.key}
                    scope="col"
                    style={{
                      width: col.width,
                      color: tokens.inkMuted,
                      textAlign: align,
                      fontFamily: col.numeric ? tokens.fontMono : tokens.fontBody,
                    }}
                    className={`${
                      compact ? 'px-3.5 py-2' : 'px-4 py-2.5'
                    } text-[11.5px] font-semibold tracking-[0.01em] whitespace-nowrap`}
                  >
                    {col.label}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, rowIdx) => {
              const isHighlighted = activeRowSet.has(rowIdx);
              const isEmphasis = Boolean(row.emphasis);
              const rowBg = isHighlighted
                ? tokens.accentSoft
                : isEmphasis
                  ? tokens.panelElevatedBg
                  : 'transparent';
              const rowOpacity = hasRowFocus && !isHighlighted ? 0.44 : 1;

              return (
                <tr
                  key={row.id}
                  data-row-index={rowIdx}
                  data-row-highlighted={isHighlighted ? 'true' : 'false'}
                  style={{
                    backgroundColor: rowBg,
                    borderBottom:
                      rowIdx < rows.length - 1 ? `1px solid ${tokens.border}` : undefined,
                    opacity: rowOpacity,
                    transition: 'opacity 180ms ease, background-color 180ms ease',
                  }}
                >
                  {columns.map((col, colIdx) => {
                    const rawVal = row.cells[col.key];
                    const align = col.align ?? (col.numeric ? 'right' : 'left');
                    const isNum = typeof rawVal === 'number';
                    const formatted = isNum
                      ? formatMetricValue(rawVal, col.unit ?? '')
                      : String(rawVal ?? '—');

                    const barRatio =
                      col.inlineBarMax && col.inlineBarMax > 0 && isNum
                        ? Math.max(0, Math.min(1, rawVal / col.inlineBarMax))
                        : null;

                    return (
                      <td
                        key={col.key}
                        style={{
                          textAlign: align,
                          fontFamily: col.numeric ? tokens.fontMono : tokens.fontBody,
                          color:
                            isHighlighted || isEmphasis || colIdx === 0
                              ? tokens.inkPrimary
                              : tokens.inkSecondary,
                          fontWeight: isHighlighted || isEmphasis || colIdx === 0 ? 600 : 400,
                        }}
                        className={`relative ${
                          compact ? 'px-3.5 py-2 text-[12px]' : 'px-4 py-4 text-[13.5px]'
                        } tabular-nums whitespace-nowrap`}
                      >
                        {barRatio !== null ? (
                          <div className="inline-flex flex-col items-end gap-1.5 w-full min-w-[96px]">
                            <span>{formatted}</span>
                            <div
                              aria-hidden="true"
                              style={{ backgroundColor: tokens.panelElevatedBg }}
                              className="w-full h-[4px] rounded-full overflow-hidden"
                            >
                              <div
                                style={{
                                  width: `${Math.round(barRatio * 100)}%`,
                                  backgroundColor:
                                    isHighlighted || isEmphasis
                                      ? tokens.accent
                                      : tokens.seriesPalette[1],
                                  opacity: isHighlighted || isEmphasis ? 1 : 0.65,
                                }}
                                className="h-full rounded-full"
                              />
                            </div>
                          </div>
                        ) : (
                          formatted
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {table}
      </SlideMorphElement>
    );
  }

  return table;
}
