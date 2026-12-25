'use client';

import type { CSSProperties } from 'react';
import { resolveUnifiedTheme } from './theme-bridge.js';
import type { InterfaceThemeName } from './types.js';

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
  readonly theme?: InterfaceThemeName;
  readonly dark?: boolean;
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
  theme = 'slidekit-editorial',
  dark,
  compact = false,
  className,
  style,
}: FastTableViewProps) {
  const resolved = resolveUnifiedTheme(theme);
  const isDark =
    dark ??
    (resolved.fastThemeId === 'obsidian-glass' ||
      resolved.fastThemeId === 'blueprint-cad' ||
      resolved.fastThemeId === 'cinema-dark');
  const alignments = inferColumnAlignments(data);

  const bg = isDark ? 'rgba(15, 23, 42, 0.85)' : '#ffffff';
  const headerBg = isDark ? 'rgba(30, 41, 59, 0.95)' : '#f8fafc';
  const border = isDark ? 'rgba(148, 163, 184, 0.25)' : '#e2e8f0';
  const text = isDark ? '#f1f5f9' : '#0f172a';
  const muted = isDark ? '#94a3b8' : '#475569';
  const cellPad = compact ? '6px 10px' : '9px 14px';

  return (
    <div
      data-part="fast-table-view"
      className={className}
      style={{
        overflowX: 'auto',
        borderRadius: 10,
        border: `1px solid ${border}`,
        background: bg,
        color: text,
        ...style,
      }}
    >
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: compact ? 13 : 14,
          lineHeight: 1.45,
        }}
      >
        {data.caption ? (
          <caption
            style={{
              captionSide: 'top',
              textAlign: 'left',
              padding: cellPad,
              fontWeight: 600,
              color: muted,
              borderBottom: `1px solid ${border}`,
            }}
          >
            {data.caption}
          </caption>
        ) : null}
        <thead>
          <tr style={{ background: headerBg }}>
            {data.headers.map((header, idx) => (
              <th
                key={`${idx}-${header}`}
                scope="col"
                style={{
                  textAlign: alignments[idx] ?? 'left',
                  padding: cellPad,
                  fontWeight: 600,
                  borderBottom: `1px solid ${border}`,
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
                borderTop: rIdx === 0 ? undefined : `1px solid ${border}`,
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
