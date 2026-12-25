import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import { formatScientificText } from '../../geometry-utils.js';
import type { LineChartViewProps } from './types.js';

/**
 * Pure SVG multi-series line chart.
 */
export const LineChartView: FC<LineChartViewProps> = ({
  series,
  xLabel,
  yLabel,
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
  const useDirectLabel = series.length < 3;
  const padL = 52;
  const padR = useDirectLabel ? 76 : 24;
  const padT = title ? 52 : useDirectLabel ? 26 : 42;
  const padB = 42;
  const allPts = series.flatMap((s) => s.points);
  const minX = allPts.length ? Math.min(...allPts.map((pt) => pt.x)) : 0;
  const maxX = allPts.length ? Math.max(...allPts.map((pt) => pt.x)) : 10;
  const minY = allPts.length ? Math.min(...allPts.map((pt) => pt.y)) : 0;
  const maxY = allPts.length ? Math.max(...allPts.map((pt) => pt.y)) : 10;
  const spanX = maxX - minX || 1;
  const spanY = maxY - minY || 1;
  const toX = (x: number) => padL + ((x - minX) / spanX) * (width - padL - padR);
  const toY = (y: number) => padT + ((maxY - y) / spanY) * (height - padT - padB);
  const palette = t.colors.series;
  const yTicks = [minY, (minY + maxY) / 2, maxY];
  const xTicks = [minX, (minX + maxX) / 2, maxX];

  return (
    <SvgFrame theme={t} width={width} height={height} title={title} ariaLabel="Line chart" className={className}>
      {yTicks.map((yt, i) => (
        <g key={`lcyt-${i}`}>
          <line x1={padL} y1={toY(yt)} x2={width - padR} y2={toY(yt)} stroke={t.colors.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={padL - 8} y={toY(yt) + 4} textAnchor="end" fill={t.colors.textSecondary} fontSize={10.5} fontFamily={t.fonts.mono}>
            {formatScientificText(fmtNum(yt, 1))}
          </text>
        </g>
      ))}
      {xTicks.map((xt, i) => (
        <text key={`lcxt-${i}`} x={toX(xt)} y={height - padB + 16} textAnchor="middle" fill={t.colors.textSecondary} fontSize={10.5} fontFamily={t.fonts.mono}>
          {formatScientificText(fmtNum(xt, 1))}
        </text>
      ))}
      <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke={t.colors.axis} strokeWidth={t.stroke.axis} />
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke={t.colors.axis} strokeWidth={t.stroke.axis} />

      {!useDirectLabel ? (
        <g>
          {series.map((s, sIdx) => {
            const color = s.color ?? palette[sIdx % palette.length];
            const lx = width - padR - (series.length - 1 - sIdx) * 86;
            const ly = padT - 16;
            return (
              <g key={`lcl-${sIdx}`}>
                <line x1={lx - 18} y1={ly} x2={lx - 4} y2={ly} stroke={color} strokeWidth={2.5} strokeLinecap="round" />
                <text x={lx} y={ly + 4} fill={t.colors.textPrimary} fontSize={11} fontWeight={600}>
                  {s.label}
                </text>
              </g>
            );
          })}
        </g>
      ) : null}

      {series.map((s, sIdx) => {
        const count = Math.max(1, Math.round(s.points.length * p));
        const vis = s.points.slice(0, count);
        const d = vis
          .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.x).toFixed(1)} ${toY(pt.y).toFixed(1)}`)
          .join(' ');
        const color = s.color ?? palette[sIdx % palette.length];
        const last = vis[vis.length - 1];
        return d ? (
          <g key={`lc-${sIdx}`}>
            <path d={d} fill="none" stroke={color} strokeWidth={t.stroke.primary} strokeLinecap="round" strokeLinejoin="round" />
            {last ? <circle cx={toX(last.x)} cy={toY(last.y)} r={3.5} fill={color} stroke={t.colors.background} strokeWidth={1.2} /> : null}
            {useDirectLabel && last && s.label ? (
              <text
                x={toX(last.x) + 8}
                y={toY(last.y) + 4}
                fill={color}
                fontSize={11.5}
                fontWeight={700}
                paintOrder="stroke fill"
                stroke={t.colors.background}
                strokeWidth={3.5}
                strokeLinejoin="round"
              >
                {s.label}
              </text>
            ) : null}
          </g>
        ) : null;
      })}
      {xLabel ? (
        <text x={(padL + width - padR) / 2} y={height - 10} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11}>
          {xLabel}
        </text>
      ) : null}
      {yLabel ? (
        <text x={16} y={(padT + height - padB) / 2} transform={`rotate(-90 16 ${(padT + height - padB) / 2})`} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11}>
          {yLabel}
        </text>
      ) : null}
    </SvgFrame>
  );
};
