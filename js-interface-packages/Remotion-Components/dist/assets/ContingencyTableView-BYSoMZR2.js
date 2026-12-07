var e=`import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface ContingencyTableViewProps extends MotionTimingProps {
  title?: string;
  rowLabels: string[];
  colLabels: string[];
  /** Observed counts $O_{ij}$. */
  observed: number[][];
  /** Optional expected counts $E_{ij}$ (displayed below $O_{ij}$). */
  expected?: number[][];
  /** Optional highlighted cell \`[rowIdx, colIdx]\`. */
  highlightCell?: [number, number];
  style?: React.CSSProperties;
}

export const ContingencyTableView: React.FC<ContingencyTableViewProps> = ({
  title = 'Bảng chéo Tần số (Contingency Table)',
  rowLabels,
  colLabels,
  observed,
  expected,
  highlightCell,
  delayFrames = 0,
  durationFrames = 24,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const localFrame = frame - delayFrames;
  const progress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const rowTotals = observed.map((row) =>
    row.reduce((sum, val) => sum + val, 0),
  );
  const colTotals = colLabels.map((_, cIdx) =>
    observed.reduce((sum, row) => sum + (row[cIdx] ?? 0), 0),
  );
  const grandTotal = rowTotals.reduce((sum, val) => sum + val, 0);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        padding: 20,
        borderRadius: theme.layout.radiusLg,
        backgroundColor: toRgba(theme.colors.surfaceElevated, 0.92),
        border: \`1.5px solid \${toRgba(theme.colors.border, 0.85)}\`,
        fontFamily: theme.typography.fontFamily,
        color: theme.colors.textPrimary,
        opacity: progress,
        ...style,
      }}
    >
      <div style={{fontSize: 20, fontWeight: 700}}>{title}</div>

      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: 16,
        }}
      >
        <thead>
          <tr
            style={{
              borderBottom: \`1.5px solid \${toRgba(theme.colors.border, 0.9)}\`,
            }}
          >
            <th style={{padding: '10px 14px', textAlign: 'left'}} />
            {colLabels.map((col) => (
              <th
                key={col}
                style={{
                  padding: '10px 14px',
                  textAlign: 'center',
                  color: theme.colors.accent,
                  fontWeight: 700,
                }}
              >
                {col}
              </th>
            ))}
            <th
              style={{
                padding: '10px 14px',
                textAlign: 'center',
                color: theme.colors.textSecondary,
              }}
            >
              Tổng hàng
            </th>
          </tr>
        </thead>
        <tbody>
          {rowLabels.map((rowLabel, rIdx) => (
            <tr
              key={rowLabel}
              style={{
                borderBottom: \`1px solid \${toRgba(theme.colors.border, 0.45)}\`,
              }}
            >
              <td
                style={{
                  padding: '10px 14px',
                  fontWeight: 700,
                  color: theme.colors.textSecondary,
                }}
              >
                {rowLabel}
              </td>
              {colLabels.map((_, cIdx) => {
                const obs = observed[rIdx]?.[cIdx] ?? 0;
                const exp = expected?.[rIdx]?.[cIdx];
                const isHi =
                  highlightCell?.[0] === rIdx && highlightCell?.[1] === cIdx;
                return (
                  <td
                    key={\`cell-\${rIdx}-\${cIdx}\`}
                    style={{
                      padding: '10px 14px',
                      textAlign: 'center',
                      backgroundColor: isHi
                        ? toRgba(theme.colors.warning, 0.18)
                        : undefined,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: theme.typography.monoFamily,
                        fontWeight: 700,
                        fontSize: 18,
                        color: isHi
                          ? theme.colors.warning
                          : theme.colors.textPrimary,
                      }}
                    >
                      {obs}
                    </div>
                    {exp !== undefined && (
                      <div
                        style={{
                          fontFamily: theme.typography.monoFamily,
                          fontSize: 12,
                          color: theme.colors.textMuted,
                        }}
                      >
                        E: {exp.toFixed(1)}
                      </div>
                    )}
                  </td>
                );
              })}
              <td
                style={{
                  padding: '10px 14px',
                  textAlign: 'center',
                  fontFamily: theme.typography.monoFamily,
                  fontWeight: 600,
                  color: theme.colors.textSecondary,
                }}
              >
                {rowTotals[rIdx]}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td
              style={{
                padding: '10px 14px',
                fontWeight: 700,
                color: theme.colors.textSecondary,
              }}
            >
              Tổng cột
            </td>
            {colTotals.map((tot, cIdx) => (
              <td
                key={\`ctot-\${cIdx}\`}
                style={{
                  padding: '10px 14px',
                  textAlign: 'center',
                  fontFamily: theme.typography.monoFamily,
                  fontWeight: 600,
                  color: theme.colors.textSecondary,
                }}
              >
                {tot}
              </td>
            ))}
            <td
              style={{
                padding: '10px 14px',
                textAlign: 'center',
                fontFamily: theme.typography.monoFamily,
                fontWeight: 700,
                color: theme.colors.success,
              }}
            >
              {grandTotal}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};
`;export{e as default};