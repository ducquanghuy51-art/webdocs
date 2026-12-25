import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText } from '../../geometry-utils.js';
import { SvgFrame } from '../../svg-frame.js';
import type { NumberLineViewProps } from './types.js';

/**
 * Pure SVG real number line with intervals and highlighted points.
 */
export const NumberLineView: FC<NumberLineViewProps> = ({
  min,
  max,
  ticks,
  intervals = [],
  points = [],
  theme,
  edition,
  progress,
  width = 680,
  height = 140,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);

  const padX = 42;
  const lineY = title ? 86 : 70;
  const span = max - min || 1;
  const toX = (val: number) => padX + ((val - min) / span) * (width - padX * 2);
  const resolvedTicks =
    ticks ??
    Array.from({ length: 7 }, (_, i) => Number((min + (span * i) / 6).toFixed(2)));

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Number line"
      className={className}
    >
      <line x1={padX - 14} y1={lineY} x2={width - padX + 14} y2={lineY} stroke={t.colors.axis} strokeWidth={2} />
      <polygon
        points={`${width - padX + 18},${lineY} ${width - padX + 10},${lineY - 5} ${width - padX + 10},${lineY + 5}`}
        fill={t.colors.axis}
      />

      {resolvedTicks.map((tick, idx) => {
        const cx = toX(tick);
        return (
          <g key={`tick-${idx}`}>
            <line x1={cx} y1={lineY - 6} x2={cx} y2={lineY + 6} stroke={t.colors.axis} strokeWidth={1.5} />
            <text x={cx} y={lineY + 24} textAnchor="middle" fill={t.colors.textSecondary} fontSize={12}>
              {formatScientificText(String(tick))}
            </text>
          </g>
        );
      })}

      {intervals.map((iv, idx) => {
        const x1 = toX(Math.max(min, iv.start));
        const x2 = toX(Math.min(max, iv.end));
        const curX2 = x1 + (x2 - x1) * p;
        return (
          <g key={`iv-${idx}`}>
            <line x1={x1} y1={lineY} x2={curX2} y2={lineY} stroke={t.colors.accent} strokeWidth={6} strokeLinecap="round" />
            <circle
              cx={x1}
              cy={lineY}
              r={6}
              fill={iv.startInclusive ? t.colors.accent : t.colors.background}
              stroke={t.colors.accent}
              strokeWidth={2.5}
            />
            {p > 0.2 ? (
              <circle
                cx={curX2}
                cy={lineY}
                r={6}
                fill={iv.endInclusive ? t.colors.accent : t.colors.background}
                stroke={t.colors.accent}
                strokeWidth={2.5}
              />
            ) : null}
            {iv.label ? (
              <SvgMathLabel
                x={(x1 + curX2) / 2}
                y={lineY - 22}
                text={iv.label}
                fill={t.colors.accent}
                fontSize={12.5}
                fontWeight={700}
                dominantBaseline="middle"
                latexMode={latexMode}
                haloColor={t.colors.background}
              />
            ) : null}
          </g>
        );
      })}

      {points.map((pt, idx) => {
        const cx = toX(pt.value);
        return (
          <g key={`pt-${idx}`} opacity={p > 0.1 ? 1 : 0}>
            <circle
              cx={cx}
              cy={lineY}
              r={6.5}
              fill={pt.hollow ? t.colors.background : t.colors.highlight}
              stroke={t.colors.highlight}
              strokeWidth={2.5}
            />
            {pt.label ? (
              <SvgMathLabel
                x={cx}
                y={lineY - 22}
                text={pt.label}
                fill={t.colors.highlight}
                fontSize={12.5}
                fontWeight={700}
                dominantBaseline="middle"
                latexMode={latexMode}
                haloColor={t.colors.background}
              />
            ) : null}
          </g>
        );
      })}
    </SvgFrame>
  );
};
