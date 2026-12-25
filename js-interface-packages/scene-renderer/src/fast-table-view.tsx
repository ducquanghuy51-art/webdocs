'use client';

import type { CSSProperties } from 'react';
import { DEFAULT_THEME_ID, resolveTheme } from './theme/index.js';
import type { CanonicalThemeId, InterfaceMedium, ReadingMode } from './theme/index.js';

export type FastTableAlign = 'left' | 'center' | 'right';
export type FastTableCell = string | number | boolean | null | undefined;

export interface FastTableData {
  readonly headers: readonly string[];
  readonly rows: readonly (readonly FastTableCell[])[];
  readonly alignments?: readonly FastTableAlign[];
  readonly caption?: string;
}

export interface FastTableViewProps {
  readonly data: FastTableData;
  readonly theme?: CanonicalThemeId;
  readonly edition?: ReadingMode;
  readonly medium?: InterfaceMedium;
  readonly compact?: boolean;
  readonly className?: string;
  readonly style?: CSSProperties;
}

function inferColumnAlignments(data: FastTableData): FastTableAlign[] {
  if (data.alignments && data.alignments.length >= data.headers.length) {
    return data.headers.map((_, idx) => data.alignments![idx] ?? 'left');
  }
  return data.headers.map((_, colIdx) => {
    const hasNumber = data.rows.some((row) => typeof row[colIdx] === 'number');
    return hasNumber ? 'right' : 'left';
  });
}

function formatCell(cell: FastTableCell): string {
  if (cell === null || cell === undefined) return '—';
  if (typeof cell === 'boolean') return cell ? 'Đúng' : 'Sai';
  return String(cell);
}

/**
 * Unified statistical & tabular data view for `faststats` / `fastgraph` outputs across all 3 Studios.
 */
export function FastTableView({
  data,
  theme = DEFAULT_THEME_ID,
  edition = 'screen',
  medium = 'slide',
  compact = false,
  className,
  style,
}: FastTableViewProps) {
  const { colors, fonts, radius, stroke, textSizes, lineHeights } = resolveTheme(theme, edition, medium);
  const alignments = inferColumnAlignments(data);

  const rule = `${stroke.grid}px solid ${colors.border}`;
  const cellPad = compact ? '6px 10px' : '9px 14px';

  return (
    <div
      data-part="fast-table-view"
      className={className}
      style={{
        overflowX: 'auto',
        borderRadius: radius.md,
        border: rule,
        background: colors.surface,
        color: colors.textPrimary,
        fontFamily: fonts.body,
        ...style,
      }}
    >
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: compact ? textSizes.figureLabel : textSizes.caption,
          lineHeight: lineHeights.body,
        }}
      >
        {data.caption ? (
          <caption
            style={{
              captionSide: 'top',
              textAlign: 'left',
              padding: cellPad,
              fontWeight: 600,
              color: colors.textSecondary,
              borderBottom: rule,
            }}
          >
            {data.caption}
          </caption>
        ) : null}
        <thead>
          <tr style={{ background: colors.surfaceElevated }}>
            {data.headers.map((header, idx) => (
              <th
                key={`${idx}-${header}`}
                scope="col"
                style={{
                  textAlign: alignments[idx] ?? 'left',
                  padding: cellPad,
                  fontWeight: 600,
                  borderBottom: rule,
                  whiteSpace: 'nowrap',
                }}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, rIdx) => (
            <tr
              key={rIdx}
              style={{
                borderTop: rIdx === 0 ? undefined : rule,
              }}
            >
              {data.headers.map((_, cIdx) => (
                <td
                  key={cIdx}
                  style={{
                    textAlign: alignments[cIdx] ?? 'left',
                    padding: cellPad,
                    fontVariantNumeric: typeof row[cIdx] === 'number' ? 'tabular-nums' : undefined,
                  }}
                >
                  {formatCell(row[cIdx])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
