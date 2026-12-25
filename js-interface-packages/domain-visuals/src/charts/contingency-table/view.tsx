import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import type { ContingencyTableViewProps } from './types.js';

/** Bảng tần số chéo (contingency) với tổng lề, nền nhiệt và tần số kỳ vọng tùy chọn. */
export const ContingencyTableView: FC<ContingencyTableViewProps> = ({
  rowLabels,
  columnLabels,
  counts,
  expected,
  showMarginals = true,
  highlightCell,
  theme,
  edition,
  progress,
  width = 560,
  height,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const nR = rowLabels.length;
  const nC = columnLabels.length;
  const rowSum = counts.map((r) => r.reduce((a, b) => a + b, 0));
  const colSum = columnLabels.map((_, c) => counts.reduce((a, r) => a + (r[c] ?? 0), 0));
  const total = rowSum.reduce((a, b) => a + b, 0);
  const maxCell = Math.max(1, ...counts.flat());
  const padL = 110;
  const padR = 20;
  const padT = title ? 50 : 24;
  const headH = 34;
  const cellH = expected ? 50 : 40;
  const totCols = nC + (showMarginals ? 1 : 0);
  const totRows = nR + (showMarginals ? 1 : 0);
  const h = height ?? padT + headH + totRows * cellH + 16;
  const cellW = (width - padL - padR) / Math.max(1, totCols);
  const tableBottom = padT + headH + totRows * cellH;

  return (
    <SvgFrame theme={t} width={width} height={h} title={title} ariaLabel="Contingency table" className={className}>
      {/* Booktabs horizontal rules */}
      <line x1={20} y1={padT} x2={width - padR} y2={padT} stroke={t.colors.axis} strokeWidth={1.8} />
      <line x1={20} y1={padT + headH} x2={width - padR} y2={padT + headH} stroke={t.colors.axis} strokeWidth={1.2} />
      {showMarginals ? (
        <line x1={20} y1={padT + headH + nR * cellH} x2={width - padR} y2={padT + headH + nR * cellH} stroke={t.colors.textSecondary} strokeWidth={1} />
      ) : null}
      <line x1={20} y1={tableBottom} x2={width - padR} y2={tableBottom} stroke={t.colors.axis} strokeWidth={1.8} />

      {columnLabels.map((c, ci) => (
        <text key={`ch-${ci}`} x={padL + cellW * (ci + 0.5)} y={padT + 22} textAnchor="middle" fill={t.colors.textPrimary} fontSize={12} fontWeight={700}>
          {c}
        </text>
      ))}
      {showMarginals ? (
        <text x={padL + cellW * (nC + 0.5)} y={padT + 22} textAnchor="middle" fill={t.colors.textSecondary} fontSize={12} fontWeight={700}>
          Tổng
        </text>
      ) : null}
      {rowLabels.map((rl, ri) => {
        const y = padT + headH + ri * cellH;
        return (
          <g key={`cr-${ri}`}>
            <text x={padL - 12} y={y + cellH / 2 + 4} textAnchor="end" fill={t.colors.textPrimary} fontSize={12} fontWeight={700}>
              {rl}
            </text>
            {columnLabels.map((_, ci) => {
              const v = counts[ri]?.[ci] ?? 0;
              const x = padL + ci * cellW;
              const isHighlighted = highlightCell && highlightCell[0] === ri && highlightCell[1] === ci;
              return (
                <g key={`cc-${ri}-${ci}`} opacity={Math.max(0, Math.min(1, p * 1.5 - (ri + ci) * 0.05))}>
                  <rect
                    x={x + 2}
                    y={y + 2}
                    width={cellW - 4}
                    height={cellH - 4}
                    rx={6}
                    fill={isHighlighted ? t.colors.highlight : t.colors.accent}
                    fillOpacity={isHighlighted ? 0.24 : 0.08 + 0.36 * (v / maxCell)}
                    stroke={isHighlighted ? t.colors.highlight : 'none'}
                    strokeWidth={isHighlighted ? 2.4 : 0}
                  />
                  <text x={x + cellW / 2} y={y + (expected ? 22 : cellH / 2 + 5)} textAnchor="middle" fill={t.colors.textPrimary} fontSize={15} fontWeight={700} fontFamily={t.fonts.mono}>
                    {v}
                  </text>
                  {expected ? (
                    <text x={x + cellW / 2} y={y + 40} textAnchor="middle" fill={t.colors.textSecondary} fontSize={10.5} fontFamily={t.fonts.mono}>
                      E = {fmtNum(expected[ri]?.[ci] ?? 0)}
                    </text>
                  ) : null}
                </g>
              );
            })}
            {showMarginals ? (
              <text x={padL + cellW * (nC + 0.5)} y={y + cellH / 2 + 5} textAnchor="middle" fill={t.colors.secondary} fontSize={14} fontWeight={700} fontFamily={t.fonts.mono}>
                {rowSum[ri]}
              </text>
            ) : null}
          </g>
        );
      })}
      {showMarginals ? (
        <g>
          <text x={padL - 12} y={padT + headH + nR * cellH + cellH / 2 + 4} textAnchor="end" fill={t.colors.textSecondary} fontSize={12} fontWeight={700}>
            Tổng
          </text>
          {colSum.map((s, ci) => (
            <text key={`cs-${ci}`} x={padL + cellW * (ci + 0.5)} y={padT + headH + nR * cellH + cellH / 2 + 5} textAnchor="middle" fill={t.colors.secondary} fontSize={14} fontWeight={700} fontFamily={t.fonts.mono}>
              {s}
            </text>
          ))}
          <text x={padL + cellW * (nC + 0.5)} y={padT + headH + nR * cellH + cellH / 2 + 5} textAnchor="middle" fill={t.colors.highlight} fontSize={14} fontWeight={700} fontFamily={t.fonts.mono}>
            {total}
          </text>
        </g>
      ) : null}
    </SvgFrame>
  );
};
