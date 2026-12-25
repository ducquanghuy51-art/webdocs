import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import { formatScientificText } from '../../geometry-utils.js';
import type { BoxPlotViewProps } from './types.js';

/**
 * Pure SVG box-and-whisker plot for descriptive statistics.
 */
export const BoxPlotView: FC<BoxPlotViewProps> = ({
  groups,
  orientation = 'vertical',
  domain,
  showOutliers = true,
  showMean = false,
  referenceLine,
  highlightGroupId,
  theme,
  edition,
  progress,
  width = 560,
  height = 280,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);

  const isHorizontal = orientation === 'horizontal';
  const padL = isHorizontal ? 96 : 56;
  const padR = 28;
  const padT = title ? 46 : 24;
  const padB = 42;
  const allVals = groups.flatMap((g) => [
    g.min,
    g.max,
    ...(showOutliers && g.outliers ? g.outliers : []),
    ...(showMean && typeof g.mean === 'number' ? [g.mean] : []),
  ]);
  if (typeof referenceLine === 'number') allVals.push(referenceLine);
  const minV = domain ? domain[0] : allVals.length ? Math.min(...allVals) : 0;
  const maxV = domain ? domain[1] : allVals.length ? Math.max(...allVals) : 10;
  const span = maxV - minV || 1;
  const toY = (v: number) => padT + ((maxV - v) / span) * (height - padT - padB);
  const toX = (v: number) => padL + ((v - minV) / span) * (width - padL - padR);
  const ticks = Array.from({ length: 5 }, (_, i) => minV + (span * i) / 4);

  const slotW = (width - padL - padR) / Math.max(1, groups.length);
  const slotH = (height - padT - padB) / Math.max(1, groups.length);
  const palette = t.colors.series;

  return (
    <SvgFrame theme={t} width={width} height={height} title={title} ariaLabel="Box plot" className={className}>
      {ticks.map((tk, i) =>
        isHorizontal ? (
          <g key={`bpt-${i}`}>
            <line x1={toX(tk)} y1={padT} x2={toX(tk)} y2={height - padB} stroke={t.colors.grid} strokeWidth={1} strokeDasharray="3 3" />
            <text x={toX(tk)} y={height - padB + 16} textAnchor="middle" fill={t.colors.textSecondary} fontSize={10.5} fontFamily={t.fonts.mono}>
              {formatScientificText(fmtNum(tk, 1))}
            </text>
          </g>
        ) : (
          <g key={`bpt-${i}`}>
            <line x1={padL} y1={toY(tk)} x2={width - padR} y2={toY(tk)} stroke={t.colors.grid} strokeWidth={1} strokeDasharray="3 3" />
            <text x={padL - 8} y={toY(tk) + 4} textAnchor="end" fill={t.colors.textSecondary} fontSize={10.5} fontFamily={t.fonts.mono}>
              {formatScientificText(fmtNum(tk, 1))}
            </text>
          </g>
        ),
      )}

      <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke={t.colors.axis} strokeWidth={t.stroke.axis} />
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke={t.colors.axis} strokeWidth={t.stroke.axis} />

      {typeof referenceLine === 'number' ? (
        isHorizontal ? (
          <line x1={toX(referenceLine)} y1={padT} x2={toX(referenceLine)} y2={height - padB} stroke={t.colors.tones.danger.ink} strokeWidth={1.8} strokeDasharray="6 4" />
        ) : (
          <line x1={padL} y1={toY(referenceLine)} x2={width - padR} y2={toY(referenceLine)} stroke={t.colors.tones.danger.ink} strokeWidth={1.8} strokeDasharray="6 4" />
        )
      ) : null}

      {groups.map((g, idx) => {
        const isHighlighted = Boolean(highlightGroupId && (g.id === highlightGroupId || g.label === highlightGroupId));
        const color = palette[idx % palette.length];
        const strokeW = isHighlighted ? 3 : 2;
        const fillOp = isHighlighted ? 0.4 : 0.25;

        if (isHorizontal) {
          const cy = padT + slotH * (idx + 0.5);
          const xMin = toX(g.min);
          const xQ1 = toX(g.q1);
          const xMed = toX(g.median);
          const xQ3 = toX(g.q3);
          const xMax = toX(g.max);
          const boxH = Math.min(36, slotH * 0.52);
          return (
            <g key={`bp-${idx}`} opacity={0.25 + 0.75 * p}>
              <line x1={xMin} y1={cy} x2={xMax} y2={cy} stroke={t.colors.axis} strokeWidth={1.8} />
              <line x1={xMin} y1={cy - 8} x2={xMin} y2={cy + 8} stroke={t.colors.axis} strokeWidth={1.8} />
              <line x1={xMax} y1={cy - 8} x2={xMax} y2={cy + 8} stroke={t.colors.axis} strokeWidth={1.8} />
              <rect x={xQ1} y={cy - boxH / 2} width={Math.max(2, xQ3 - xQ1)} height={boxH} fill={color} fillOpacity={fillOp} stroke={color} strokeWidth={strokeW} rx={4} />
              <line x1={xMed} y1={cy - boxH / 2} x2={xMed} y2={cy + boxH / 2} stroke={t.colors.textPrimary} strokeWidth={2.5} />
              {showMean && typeof g.mean === 'number' ? (
                <circle cx={toX(g.mean)} cy={cy} r={4} fill={t.colors.highlight} />
              ) : null}
              {showOutliers && g.outliers?.map((ov, oi) => (
                <circle key={`out-${oi}`} cx={toX(ov)} cy={cy} r={3.5} fill="none" stroke={color} strokeWidth={1.8} />
              ))}
              <text x={padL - 10} y={cy + 4} textAnchor="end" fill={t.colors.textPrimary} fontSize={12} fontWeight={600}>
                {g.label}
              </text>
            </g>
          );
        }

        const cx = padL + slotW * (idx + 0.5);
        const yMin = toY(g.min);
        const yQ1 = toY(g.q1);
        const yMed = toY(g.median);
        const yQ3 = toY(g.q3);
        const yMax = toY(g.max);
        const boxW = Math.min(48, slotW * 0.48);

        return (
          <g key={`bp-${idx}`} opacity={0.25 + 0.75 * p}>
            <line x1={cx} y1={yMax} x2={cx} y2={yMin} stroke={t.colors.axis} strokeWidth={1.8} />
            <line x1={cx - 10} y1={yMax} x2={cx + 10} y2={yMax} stroke={t.colors.axis} strokeWidth={1.8} />
            <line x1={cx - 10} y1={yMin} x2={cx + 10} y2={yMin} stroke={t.colors.axis} strokeWidth={1.8} />
            <rect
              x={cx - boxW / 2}
              y={yQ3}
              width={boxW}
              height={Math.max(2, yQ1 - yQ3)}
              fill={color}
              fillOpacity={fillOp}
              stroke={color}
              strokeWidth={strokeW}
              rx={4}
            />
            <line x1={cx - boxW / 2} y1={yMed} x2={cx + boxW / 2} y2={yMed} stroke={t.colors.textPrimary} strokeWidth={2.5} />
            {showMean && typeof g.mean === 'number' ? (
              <circle cx={cx} cy={toY(g.mean)} r={4} fill={t.colors.highlight} />
            ) : null}
            {showOutliers && g.outliers?.map((ov, oi) => (
              <circle key={`out-${oi}`} cx={cx} cy={toY(ov)} r={3.5} fill="none" stroke={color} strokeWidth={1.8} />
            ))}
            <text x={cx} y={height - 16} textAnchor="middle" fill={t.colors.textPrimary} fontSize={12} fontWeight={600}>
              {g.label}
            </text>
          </g>
        );
      })}
    </SvgFrame>
  );
};
