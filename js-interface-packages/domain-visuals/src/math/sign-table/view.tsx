import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import type { SignTableViewProps } from './types.js';

/**
 * Pure SVG sign table (Bang xet dau) for expressions and inequalities.
 */
export const SignTableView: FC<SignTableViewProps> = ({
  xValues,
  rows,
  variableLabel = 'x',
  theme,
  edition,
  progress,
  width = 700,
  height = 240,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);

  const longestLabel = Math.max(
    variableLabel.length,
    ...rows.map((r) => r.label.length),
  );
  const labelColW = Math.max(110, Math.min(180, Math.ceil(longestLabel * 8.2 + 28)));
  const padX = 20;
  const edgePadX = 28;
  const padY = title ? 44 : 20;
  const totalRows = Math.max(1, rows.length) + 1;
  const rowH = Math.max(38, (height - padY - 20) / totalRows);
  const innerW = Math.max(180, width - padX * 2 - labelColW - edgePadX * 2);
  const count = Math.max(2, xValues.length);
  const stepX = innerW / Math.max(1, count - 1);
  const xPos = (idx: number) => padX + labelColW + edgePadX + idx * stepX;

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Sign table"
      className={className}
    >
      <rect
        x={padX}
        y={padY}
        width={width - padX * 2}
        height={rowH * totalRows}
        fill={t.colors.surface}
        stroke={t.colors.axis}
        strokeWidth={1.5}
        rx={8}
      />

      <line x1={padX + labelColW} y1={padY} x2={padX + labelColW} y2={padY + rowH * totalRows} stroke={t.colors.axis} strokeWidth={1.5} />

      <SvgMathLabel x={padX + labelColW / 2} y={padY + rowH / 2} text={variableLabel} fill={t.colors.textPrimary} fontSize={14} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} boxWidth={labelColW - 12} />

      {xValues.map((xv, i) => (
        <SvgMathLabel
          key={`st-x-${i}`}
          x={xPos(i)}
          y={padY + rowH / 2}
          text={xv}
          fill={t.colors.textPrimary}
          fontSize={13}
          fontWeight={600}
          dominantBaseline="middle"
          latexMode={latexMode}
        />
      ))}

      {rows.map((row, rIdx) => {
        const yTop = padY + (rIdx + 1) * rowH;
        const yMid = yTop + rowH / 2;
        const visibleRatio = Math.min(1, Math.max(0, p * rows.length - rIdx));
        return (
          <g key={`st-r-${rIdx}`} opacity={0.25 + 0.75 * visibleRatio}>
            <line x1={padX} y1={yTop} x2={width - padX} y2={yTop} stroke={t.colors.axis} strokeWidth={1.2} />
            <SvgMathLabel x={padX + labelColW / 2} y={yMid} text={row.label} fill={t.colors.textPrimary} fontSize={13} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} boxWidth={labelColW - 12} />
            {row.signs.map((sign, sIdx) => {
              const mx = (xPos(sIdx) + xPos(sIdx + 1)) / 2;
              const color = sign === '+' ? t.colors.accent : sign === '-' ? t.colors.secondary : t.colors.textSecondary;
              return (
                <text key={`st-s-${rIdx}-${sIdx}`} x={mx} y={yMid + 5} textAnchor="middle" fill={color} fontSize={16} fontWeight={700}>
                  {sign === '-' ? '−' : sign}
                </text>
              );
            })}
            {row.boundaries?.map((b, bIdx) => {
              if (!b) return null;
              const bx = xPos(bIdx + 1);
              if (b === '||') {
                return (
                  <g key={`st-b-${rIdx}-${bIdx}`} stroke={t.colors.axis} strokeWidth={1.4}>
                    <line x1={bx - 2} y1={yTop} x2={bx - 2} y2={yTop + rowH} />
                    <line x1={bx + 2} y1={yTop} x2={bx + 2} y2={yTop + rowH} />
                  </g>
                );
              }
              return (
                <text
                  key={`st-b-${rIdx}-${bIdx}`}
                  x={bx}
                  y={yMid + 5}
                  textAnchor="middle"
                  fill={t.colors.textSecondary}
                  fontSize={13}
                  fontWeight={700}
                >
                  {b}
                </text>
              );
            })}
          </g>
        );
      })}
    </SvgFrame>
  );
};
