import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText } from '../../geometry-utils.js';
import type { ConfidenceIntervalPlotViewProps } from './types.js';

/** Khoảng tin cậy nằm ngang (forest plot) cho một hoặc nhiều nhóm. */
export const ConfidenceIntervalPlotView: FC<ConfidenceIntervalPlotViewProps> = ({
  intervals,
  referenceValue,
  confidenceLabel = '95% CI',
  domain,
  theme,
  edition,
  progress,
  width = 560,
  height = 280,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const padL = 116;
  const rightColW = 136;
  const padR = rightColW + 16;
  const padT = title ? 52 : 30;
  const padB = 40;
  const vals = intervals.flatMap((i) => [i.lower, i.upper, i.estimate]);
  if (typeof referenceValue === 'number') vals.push(referenceValue);
  const minV = domain ? domain[0] : vals.length ? Math.min(...vals) : 0;
  const maxV = domain ? domain[1] : vals.length ? Math.max(...vals) : 1;
  const span = maxV - minV || 1;
  const toX = (v: number) => padL + ((v - minV) / span) * Math.max(80, width - padL - padR);
  const rowH = (height - padT - padB) / Math.max(1, intervals.length);
  const palette = t.colors.series;

  return (
    <SvgFrame theme={t} width={width} height={height} title={title} ariaLabel="Confidence interval plot" className={className}>
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke={t.colors.axis} strokeWidth={1.8} />
      {typeof referenceValue === 'number' ? (
        <g>
          <line x1={toX(referenceValue)} y1={padT - 6} x2={toX(referenceValue)} y2={height - padB} stroke={t.colors.textSecondary} strokeWidth={1.5} strokeDasharray="6 4" />
          <SvgMathLabel
            x={toX(referenceValue)}
            y={padT - 16}
            text="H_0"
            fill={t.colors.textSecondary}
            fontSize={11}
            fontWeight={700}
            dominantBaseline="middle"
            latexMode={latexMode}
          />
          <text x={toX(referenceValue)} y={height - padB + 16} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11} fontFamily={t.fonts.mono}>
            {formatScientificText(fmtNum(referenceValue))}
          </text>
        </g>
      ) : null}
      {intervals.map((it, idx) => {
        const cy = padT + rowH * (idx + 0.5);
        const color = palette[idx % palette.length];
        const x1 = toX(it.lower);
        const x2 = toX(it.estimate) + (toX(it.upper) - toX(it.estimate)) * p;
        const xs = toX(it.estimate) - (toX(it.estimate) - toX(it.lower)) * p;
        return (
          <g key={`ci-${idx}`}>
            <text x={padL - 12} y={cy + 4} textAnchor="end" fill={t.colors.textPrimary} fontSize={12} fontWeight={600}>
              {it.label}
            </text>
            <line x1={xs} y1={cy} x2={x2} y2={cy} stroke={color} strokeWidth={3} strokeLinecap="round" />
            <line x1={x1} y1={cy - 7} x2={x1} y2={cy + 7} stroke={color} strokeWidth={2} opacity={p > 0.6 ? 1 : 0} />
            <line x1={toX(it.upper)} y1={cy - 7} x2={toX(it.upper)} y2={cy + 7} stroke={color} strokeWidth={2} opacity={p > 0.6 ? 1 : 0} />
            <circle cx={toX(it.estimate)} cy={cy} r={5.5} fill={color} stroke={t.colors.background} strokeWidth={1.4} />
            <text x={width - 16} y={cy + 4} textAnchor="end" fill={t.colors.textSecondary} fontSize={11} fontFamily={t.fonts.mono} opacity={p > 0.6 ? 1 : 0}>
              {formatScientificText(`${fmtNum(it.estimate)} [${fmtNum(it.lower)}; ${fmtNum(it.upper)}]`)}
            </text>
          </g>
        );
      })}
      <text x={width - 16} y={padT - 10} textAnchor="end" fill={t.colors.textSecondary} fontSize={11} fontWeight={600}>
        {confidenceLabel}
      </text>
    </SvgFrame>
  );
};
