import React from 'react';
import {Fade, SpringSlide, useVideoTheme} from '@lib/core';

export interface DataTableColumn {
  key: string;
  label: React.ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: number | string;
}

export interface DataTableProps {
  columns: DataTableColumn[];
  rows: Array<Record<string, React.ReactNode>>;
  highlightRow?: number;
  highlightCol?: string;
  /** Stagger interval between rows in frames. */
  staggerFrames?: number;
  /** @deprecated Use `staggerFrames` instead. */
  rowStaggerFrames?: number;
  delayFrames?: number;
  accentColor?: string;
  width?: number | string;
  style?: React.CSSProperties;
}

export const DataTable: React.FC<DataTableProps> = ({
  columns,
  rows,
  highlightRow,
  highlightCol,
  staggerFrames,
  rowStaggerFrames = 5,
  delayFrames = 0,
  accentColor,
  width = 1120,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedStagger = staggerFrames ?? rowStaggerFrames;
  const resolvedAccent = accentColor ?? theme.colors.accent;

  const wrapperStyle: React.CSSProperties = {
    width,
    backgroundColor: theme.colors.surfaceOverlay,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: 12,
    overflow: 'hidden',
    fontFamily: theme.typography.fontFamily,
    ...style,
  };

  const headerRowStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceElevated,
    borderBottom: `1px solid ${theme.colors.border}`,
  };

  const baseCellStyle: React.CSSProperties = {
    padding: '18px 24px',
    fontSize: Math.round(theme.typography.bodySize * 0.857),
    fontVariantNumeric: 'tabular-nums',
    boxSizing: 'border-box',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  };

  return (
    <div style={wrapperStyle}>
      {/* Table Header */}
      <Fade delayFrames={delayFrames} inFrames={12}>
        <div style={headerRowStyle}>
          {columns.map((col) => {
            const isHighlightedCol = highlightCol === col.key;
            return (
              <div
                key={col.key}
                style={{
                  ...baseCellStyle,
                  flex: col.width ? undefined : 1,
                  width: col.width,
                  textAlign: col.align ?? 'left',
                  fontWeight: 700,
                  color: isHighlightedCol ? resolvedAccent : theme.colors.textPrimary,
                }}
              >
                {col.label}
              </div>
            );
          })}
        </div>
      </Fade>

      {/* Staggered Rows */}
      <div>
        {rows.map((row, rowIdx) => {
          const rowDelay = delayFrames + 8 + rowIdx * resolvedStagger;
          const isHighlightedRow = highlightRow === rowIdx;

          return (
            <Fade key={`row-${rowIdx}`} delayFrames={rowDelay} inFrames={12}>
              <SpringSlide delayFrames={rowDelay} fromY={14} damping={20} stiffness={130}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: isHighlightedRow
                      ? theme.colors.accentSoft
                      : 'transparent',
                    borderBottom:
                      rowIdx < rows.length - 1
                        ? `1px solid ${theme.colors.borderSubtle}`
                        : 'none',
                  }}
                >
                  {columns.map((col) => {
                    const isHighlightedCell =
                      isHighlightedRow || highlightCol === col.key;
                    return (
                      <div
                        key={`${rowIdx}-${col.key}`}
                        style={{
                          ...baseCellStyle,
                          flex: col.width ? undefined : 1,
                          width: col.width,
                          textAlign: col.align ?? 'left',
                          fontWeight: isHighlightedCell ? 600 : 400,
                          color: isHighlightedCell
                            ? theme.colors.textPrimary
                            : theme.colors.textSecondary,
                        }}
                      >
                        {row[col.key]}
                      </div>
                    );
                  })}
                </div>
              </SpringSlide>
            </Fade>
          );
        })}
      </div>
    </div>
  );
};
