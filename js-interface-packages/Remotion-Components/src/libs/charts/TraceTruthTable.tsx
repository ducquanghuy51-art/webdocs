import React from 'react';
import {Fade, SpringSlide, toRgba, useSafeFrame, useVideoTheme} from '@lib/core';

export type TraceCellState = 'read' | 'write' | 'compare' | 'match' | 'muted';

export interface TraceColumnGroup {
  label: React.ReactNode;
  colSpan: number;
  accent?: 'input' | 'output' | 'neutral';
}

export interface TraceTableColumn {
  key: string;
  label: React.ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: number | string;
  role?: 'step' | 'input' | 'output' | 'pointer' | 'state';
}

export interface TraceTableRow {
  stepLabel?: React.ReactNode;
  values: Record<string, React.ReactNode>;
  cellStates?: Record<string, TraceCellState>;
  rowState?: 'normal' | 'highlight' | 'match' | 'error';
  note?: React.ReactNode;
}

export interface TraceTruthTableProps {
  mode?: 'trace' | 'truth';
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  columnGroups?: TraceColumnGroup[];
  columns: TraceTableColumn[];
  rows: TraceTableRow[];
  /** Explicit step index to focus; when omitted in trace mode, advances automatically over frames. */
  activeStep?: number;
  framesPerStep?: number;
  delayFrames?: number;
  /** Stagger interval between rows in frames. */
  staggerFrames?: number;
  /** @deprecated Use `staggerFrames` instead. */
  rowStaggerFrames?: number;
  progressiveReveal?: boolean;
  showStepColumn?: boolean;
  stepColumnLabel?: React.ReactNode;
  showLegend?: boolean;
  width?: number | string;
  compact?: boolean;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const TraceTruthTable: React.FC<TraceTruthTableProps> = ({
  mode = 'trace',
  title,
  subtitle,
  columnGroups,
  columns,
  rows,
  activeStep,
  framesPerStep = 22,
  delayFrames = 0,
  staggerFrames,
  rowStaggerFrames = 4,
  progressiveReveal,
  showStepColumn = mode === 'trace',
  stepColumnLabel = 'Bước',
  showLegend = mode === 'trace',
  width = 1160,
  compact = false,
  ariaLabel,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const resolvedStagger = staggerFrames ?? rowStaggerFrames;

  const resolvedAria =
    ariaLabel ??
    (mode === 'truth' ? 'Logic truth table' : 'Algorithm execution trace table');

  const isProgressive = progressiveReveal ?? mode === 'trace';
  const totalRows = rows.length;
  const elapsed = Math.max(0, frame - delayFrames);
  const computedActiveStep =
    activeStep !== undefined
      ? Math.max(-1, Math.min(totalRows - 1, activeStep))
      : mode === 'trace' && totalRows > 0
        ? Math.min(totalRows - 1, Math.floor(elapsed / Math.max(1, framesPerStep)))
        : -1;

  const cellPad = compact ? '10px 14px' : '14px 18px';
  const fontSize = Math.round(theme.typography.bodySize * (compact ? 0.78 : 0.84));

  const getCellPalette = (state?: TraceCellState) => {
    if (state === 'write') {
      return {
        bg: theme.mode === 'dark' ? 'rgba(56, 189, 248, 0.22)' : 'rgba(2, 132, 199, 0.16)',
        border: theme.colors.accent,
        color: theme.colors.textPrimary,
      };
    }
    if (state === 'read') {
      return {
        bg: theme.mode === 'dark' ? 'rgba(251, 191, 36, 0.2)' : 'rgba(217, 119, 6, 0.15)',
        border: theme.colors.warning,
        color: theme.colors.textPrimary,
      };
    }
    if (state === 'compare') {
      const compareColor = theme.colors.seriesPalette[1] ?? theme.colors.accent;
      return {
        bg: toRgba(compareColor, theme.mode === 'dark' ? 0.22 : 0.14, theme.colors.accentSoft),
        border: compareColor,
        color: theme.colors.textPrimary,
      };
    }
    if (state === 'match') {
      return {
        bg: theme.mode === 'dark' ? 'rgba(52, 211, 153, 0.24)' : 'rgba(5, 150, 105, 0.16)',
        border: theme.colors.success,
        color: theme.colors.textPrimary,
      };
    }
    if (state === 'muted') {
      return {
        bg: 'transparent',
        border: 'transparent',
        color: theme.colors.textMuted,
      };
    }
    return null;
  };

  const activeRowNote =
    mode === 'trace' && computedActiveStep >= 0 && rows[computedActiveStep]?.note
      ? rows[computedActiveStep].note
      : null;

  const getColumnWidthStyle = (colWidth?: number | string): React.CSSProperties =>
    colWidth !== undefined ? {width: colWidth, flex: '0 0 auto'} : {flex: 1, minWidth: 0};

  return (
    <div
      aria-label={resolvedAria}
      style={{
        width,
        maxWidth: '100%',
        backgroundColor: theme.colors.surfaceOverlay,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 14,
        overflow: 'hidden',
        fontFamily: theme.typography.fontFamily,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {/* Title & Legend Header */}
      {(title || subtitle || showLegend) && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            padding: '16px 22px',
            backgroundColor: theme.colors.surfaceElevated,
            borderBottom: `1px solid ${theme.colors.border}`,
          }}
        >
          <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
            {title && (
              <div
                style={{
                  fontSize: Math.round(theme.typography.bodySize * 0.92),
                  fontWeight: 700,
                  color: theme.colors.textPrimary,
                }}
              >
                {title}
              </div>
            )}
            {subtitle && (
              <div
                style={{
                  fontSize: Math.round(theme.typography.bodySize * 0.72),
                  color: theme.colors.textSecondary,
                }}
              >
                {subtitle}
              </div>
            )}
          </div>

          {showLegend && (
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center'}}>
              {(
                [
                  {state: 'read', label: 'Đọc (Read)'},
                  {state: 'write', label: 'Ghi (Write)'},
                  {state: 'compare', label: 'So sánh'},
                  {state: 'match', label: 'Kết quả'},
                ] as const
              ).map((item) => {
                const pal = getCellPalette(item.state)!;
                return (
                  <div
                    key={item.state}
                    style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 16}}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        width: 14,
                        height: 14,
                        borderRadius: 4,
                        backgroundColor: pal.bg,
                        border: `2px solid ${pal.border}`,
                      }}
                    />
                    <span style={{color: theme.colors.textSecondary, fontWeight: 600}}>
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Optional Column Groups Row */}
      {columnGroups && columnGroups.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            backgroundColor: theme.colors.surfaceElevated,
            borderBottom: `1px solid ${theme.colors.border}`,
          }}
        >
          {showStepColumn && (
            <div
              style={{
                width: 112,
                flex: '0 0 auto',
                padding: '10px 14px',
                borderRight: `1px solid ${theme.colors.border}`,
                boxSizing: 'border-box',
              }}
            />
          )}
          {columnGroups.map((grp, gIdx) => {
            const grpAccent =
              grp.accent === 'input'
                ? theme.colors.accent
                : grp.accent === 'output'
                  ? theme.colors.success
                  : theme.colors.textSecondary;
            return (
              <div
                key={`cgrp-${gIdx}`}
                style={{
                  flex: grp.colSpan,
                  padding: '10px 14px',
                  textAlign: 'center',
                  fontSize: Math.round(fontSize * 0.88),
                  fontWeight: 700,
                  letterSpacing: '0.03em',
                  color: grpAccent,
                  borderRight:
                    gIdx < columnGroups.length - 1
                      ? `1px solid ${theme.colors.border}`
                      : 'none',
                  boxSizing: 'border-box',
                }}
              >
                {grp.label}
              </div>
            );
          })}
        </div>
      )}

      {/* Column Headers */}
      <Fade delayFrames={delayFrames} inFrames={10}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.colors.surfaceElevated,
            borderBottom: `2px solid ${theme.colors.border}`,
          }}
        >
          {showStepColumn && (
            <div
              style={{
                width: 112,
                flex: '0 0 auto',
                padding: cellPad,
                fontSize,
                fontWeight: 700,
                color: theme.colors.textMuted,
                borderRight: `1px solid ${theme.colors.borderSubtle}`,
                boxSizing: 'border-box',
              }}
            >
              {stepColumnLabel}
            </div>
          )}
          {columns.map((col, cIdx) => {
            const prevCol = cIdx > 0 ? columns[cIdx - 1] : null;
            const isOutputBoundary =
              mode === 'truth' && prevCol?.role === 'input' && col.role === 'output';
            const roleColor =
              col.role === 'output'
                ? theme.colors.success
                : col.role === 'pointer'
                  ? theme.colors.warning
                  : theme.colors.textPrimary;
            return (
              <div
                key={col.key}
                style={{
                  ...getColumnWidthStyle(col.width),
                  padding: cellPad,
                  textAlign: col.align ?? (mode === 'truth' ? 'center' : 'center'),
                  fontSize,
                  fontWeight: 700,
                  color: roleColor,
                  fontFamily:
                    col.role === 'pointer'
                      ? theme.typography.monoFamily
                      : theme.typography.fontFamily,
                  borderLeft: isOutputBoundary
                    ? `2px solid ${theme.colors.border}`
                    : cIdx > 0
                      ? `1px solid ${theme.colors.borderSubtle}`
                      : 'none',
                  boxSizing: 'border-box',
                }}
              >
                {col.label}
              </div>
            );
          })}
        </div>
      </Fade>

      {/* Rows */}
      <div>
        {rows.map((row, rIdx) => {
          const stepDelay =
            mode === 'trace' && isProgressive
              ? delayFrames + rIdx * (activeStep !== undefined ? resolvedStagger : framesPerStep)
              : delayFrames + 4 + rIdx * resolvedStagger;
          const isVisible = frame >= stepDelay || !isProgressive;
          const isActiveStep = mode === 'trace' && computedActiveStep === rIdx;

          const rowBg =
            row.rowState === 'match'
              ? theme.mode === 'dark'
                ? 'rgba(52, 211, 153, 0.14)'
                : 'rgba(5, 150, 105, 0.10)'
              : row.rowState === 'error'
                ? theme.mode === 'dark'
                  ? 'rgba(248, 113, 113, 0.14)'
                  : 'rgba(220, 38, 38, 0.10)'
                : isActiveStep || row.rowState === 'highlight'
                  ? theme.colors.accentSoft
                  : rIdx % 2 === 1
                    ? theme.mode === 'dark'
                      ? 'rgba(255,255,255,0.02)'
                      : 'rgba(15,23,42,0.02)'
                    : 'transparent';

          return (
            <Fade
              key={`tr-${rIdx}`}
              delayFrames={isProgressive ? stepDelay : delayFrames + 4 + rIdx * resolvedStagger}
              inFrames={10}
            >
              <SpringSlide
                delayFrames={isProgressive ? stepDelay : delayFrames + 4 + rIdx * resolvedStagger}
                fromY={10}
                damping={20}
                stiffness={140}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'stretch',
                    backgroundColor: rowBg,
                    opacity: isVisible ? 1 : 0,
                    borderBottom:
                      rIdx < rows.length - 1
                        ? `1px solid ${theme.colors.borderSubtle}`
                        : 'none',
                    borderLeft: isActiveStep
                      ? `4px solid ${theme.colors.accent}`
                      : '4px solid transparent',
                  }}
                >
                  {showStepColumn && (
                    <div
                      style={{
                        width: 108,
                        flex: '0 0 auto',
                        padding: cellPad,
                        fontSize: Math.round(fontSize * 0.92),
                        fontWeight: isActiveStep ? 700 : 600,
                        color: isActiveStep ? theme.colors.accent : theme.colors.textMuted,
                        borderRight: `1px solid ${theme.colors.borderSubtle}`,
                        fontVariantNumeric: 'tabular-nums',
                        display: 'flex',
                        alignItems: 'center',
                        boxSizing: 'border-box',
                      }}
                    >
                      {row.stepLabel ?? `#${rIdx + 1}`}
                    </div>
                  )}

                  {columns.map((col, cIdx) => {
                    const prevCol = cIdx > 0 ? columns[cIdx - 1] : null;
                    const isOutputBoundary =
                      mode === 'truth' && prevCol?.role === 'input' && col.role === 'output';
                    const cellState = row.cellStates?.[col.key];
                    const cellPalette = getCellPalette(cellState);

                    return (
                      <div
                        key={`tc-${rIdx}-${col.key}`}
                        style={{
                          ...getColumnWidthStyle(col.width),
                          padding: cellPad,
                          textAlign: col.align ?? 'center',
                          fontSize,
                          fontWeight:
                            cellPalette || isActiveStep || col.role === 'output' ? 600 : 400,
                          fontFamily:
                            col.role === 'pointer' || col.role === 'state'
                              ? theme.typography.monoFamily
                              : theme.typography.fontFamily,
                          fontVariantNumeric: 'tabular-nums',
                          color: cellPalette
                            ? cellPalette.color
                            : isActiveStep
                              ? theme.colors.textPrimary
                              : theme.colors.textSecondary,
                          backgroundColor: cellPalette ? cellPalette.bg : 'transparent',
                          boxShadow: cellPalette
                            ? `inset 0 0 0 2px ${cellPalette.border}`
                            : undefined,
                          borderLeft: isOutputBoundary
                            ? `2px solid ${theme.colors.border}`
                            : cIdx > 0
                              ? `1px solid ${theme.colors.borderSubtle}`
                              : 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent:
                            col.align === 'left'
                              ? 'flex-start'
                              : col.align === 'right'
                                ? 'flex-end'
                                : 'center',
                          wordBreak: 'break-word',
                          boxSizing: 'border-box',
                        }}
                      >
                        {row.values[col.key]}
                      </div>
                    );
                  })}
                </div>
              </SpringSlide>
            </Fade>
          );
        })}
      </div>

      {/* Synchronized Step Explanation Banner */}
      {activeRowNote && (
        <div
          style={{
            padding: '12px 22px',
            backgroundColor: theme.colors.surfaceElevated,
            borderTop: `1px solid ${theme.colors.border}`,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: Math.round(fontSize * 0.9),
            color: theme.colors.textPrimary,
          }}
        >
          <span
            style={{
              padding: '3px 10px',
              borderRadius: 6,
              backgroundColor: theme.colors.accentSoft,
              color: theme.colors.accent,
              fontWeight: 700,
              fontSize: Math.round(fontSize * 0.8),
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {rows[computedActiveStep]?.stepLabel ?? `Bước ${computedActiveStep + 1}`}
          </span>
          <div style={{color: theme.colors.textSecondary}}>{activeRowNote}</div>
        </div>
      )}
    </div>
  );
};
