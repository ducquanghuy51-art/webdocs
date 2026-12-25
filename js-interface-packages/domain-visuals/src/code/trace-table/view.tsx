import type { FC } from 'react';
import { clampProgress, resolveVisualTokens } from '../../theme.js';
import type { TraceTableViewProps } from './types.js';

/**
 * Pure React/HTML booktabs algorithm execution trace table highlighting active row & changed cells.
 */
export const TraceTableView: FC<TraceTableViewProps> = ({
  columns,
  steps,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 640,
  title,
  className,
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const visibleCount = Math.max(1, Math.round(steps.length * p));
  const visibleSteps = steps.slice(0, visibleCount);

  return (
    <div
      className={className}
      data-domain-code="trace-table"
      style={{
        width,
        maxWidth: '100%',
        background: t.surface,
        border: `1px solid ${t.grid}`,
        borderRadius: 12,
        overflow: 'hidden',
        fontFamily: t.fontSans,
        color: t.ink,
      }}
    >
      {title ? (
        <div
          style={{
            padding: '10px 14px',
            background: t.canvas,
            fontSize: 13.5,
            fontWeight: 700,
          }}
        >
          {title}
        </div>
      ) : null}
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: 13,
          borderTop: `2px solid ${t.axis}`,
          borderBottom: `2px solid ${t.axis}`,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <thead>
          <tr style={{ background: t.canvas, borderBottom: `1.5px solid ${t.axis}` }}>
            <th style={{ padding: '8px 12px', textAlign: 'left', color: t.muted, fontWeight: 700 }}>
              Bước
            </th>
            {columns.map((col) => (
              <th key={col} style={{ padding: '8px 12px', textAlign: 'left', color: t.ink, fontFamily: t.fontMono, fontWeight: 700 }}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visibleSteps.map((row, idx) => {
            const isActive = idx === visibleSteps.length - 1;
            const prevRow = idx > 0 ? visibleSteps[idx - 1] : undefined;
            return (
              <tr
                key={`tr-${idx}`}
                data-active-step={isActive ? 'true' : undefined}
                style={{
                  borderBottom: idx < visibleSteps.length - 1 ? `1px solid ${t.grid}` : 'none',
                  background: isActive ? `${t.primary}12` : 'transparent',
                }}
              >
                <td
                  style={{
                    padding: '7px 12px',
                    fontFamily: t.fontMono,
                    color: isActive ? t.primary : t.muted,
                    fontWeight: 700,
                  }}
                >
                  {row.step}
                </td>
                {columns.map((col) => {
                  const val = String(row.values[col] ?? '');
                  const prevVal = prevRow ? String(prevRow.values[col] ?? '') : val;
                  const changed = Boolean(prevRow && val !== prevVal);
                  return (
                    <td
                      key={`${idx}-${col}`}
                      data-changed={changed ? 'true' : undefined}
                      style={{
                        padding: '7px 12px',
                        fontFamily: t.fontMono,
                        fontWeight: changed ? 700 : 400,
                        color: changed ? t.accent : t.ink,
                        background: changed ? `${t.accent}18` : 'transparent',
                      }}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
