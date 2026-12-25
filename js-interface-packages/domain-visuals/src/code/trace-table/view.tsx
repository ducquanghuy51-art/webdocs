import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import type { TraceTableViewProps } from './types.js';

/**
 * Pure React/HTML booktabs algorithm execution trace table highlighting active row & changed cells.
 */
export const TraceTableView: FC<TraceTableViewProps> = ({
  columns,
  steps,
  theme,
  edition,
  medium,
  progress,
  width = 640,
  title,
  className,
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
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
        background: t.colors.surface,
        border: `1px solid ${t.colors.grid}`,
        borderRadius: 12,
        overflow: 'hidden',
        fontFamily: t.fonts.body,
        color: t.colors.textPrimary,
      }}
    >
      {title ? (
        <div
          style={{
            padding: '10px 14px',
            background: t.colors.background,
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
          borderTop: `2px solid ${t.colors.axis}`,
          borderBottom: `2px solid ${t.colors.axis}`,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <thead>
          <tr style={{ background: t.colors.background, borderBottom: `1.5px solid ${t.colors.axis}` }}>
            <th style={{ padding: '8px 12px', textAlign: 'left', color: t.colors.textSecondary, fontWeight: 700 }}>
              Bước
            </th>
            {columns.map((col) => (
              <th key={col} style={{ padding: '8px 12px', textAlign: 'left', color: t.colors.textPrimary, fontFamily: t.fonts.mono, fontWeight: 700 }}>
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
                  borderBottom: idx < visibleSteps.length - 1 ? `1px solid ${t.colors.grid}` : 'none',
                  background: isActive ? `${t.colors.accent}12` : 'transparent',
                }}
              >
                <td
                  style={{
                    padding: '7px 12px',
                    fontFamily: t.fonts.mono,
                    color: isActive ? t.colors.accent : t.colors.textSecondary,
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
                        fontFamily: t.fonts.mono,
                        fontWeight: changed ? 700 : 400,
                        color: changed ? t.colors.highlight : t.colors.textPrimary,
                        background: changed ? `${t.colors.highlight}18` : 'transparent',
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
