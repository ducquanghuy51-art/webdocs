import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText } from '../../geometry-utils.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import type { CoordinatePlaneViewProps } from './types.js';

/**
 * Pure SVG 2D Cartesian coordinate plane with curves and labeled points.
 */
export const CoordinatePlaneView: FC<CoordinatePlaneViewProps> = ({
  xMin,
  xMax,
  yMin,
  yMax,
  curves,
  points = [],
  theme,
  edition,
  progress,
  width = 560,
  height = 340,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'cp'}-arrow-${reactId}`;
  const padL = 48;
  const padR = 32;
  const padT = title ? 48 : 28;
  const padB = 38;
  const spanX = xMax - xMin || 1;
  const spanY = yMax - yMin || 1;
  const toX = (x: number) => padL + ((x - xMin) / spanX) * (width - padL - padR);
  const toY = (y: number) => padT + ((yMax - y) / spanY) * (height - padT - padB);
  const axisY = yMin <= 0 && yMax >= 0 ? toY(0) : height - padB;
  const axisX = xMin <= 0 && xMax >= 0 ? toX(0) : padL;
  const palette = t.colors.series;
  const xTicks = Array.from({ length: 5 }, (_, i) => Number((xMin + (spanX * i) / 4).toFixed(2)));
  const yTicks = Array.from({ length: 5 }, (_, i) => Number((yMin + (spanY * i) / 4).toFixed(2)));

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Coordinate plane"
      className={className}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.colors.axis} />
        </marker>
      </defs>
      <rect x={padL} y={padT} width={width - padL - padR} height={height - padT - padB} fill={t.colors.surface} stroke={t.colors.grid} />
      {xTicks.map((tx, idx) => (
        <g key={`cpx-${idx}`}>
          <line x1={toX(tx)} y1={padT} x2={toX(tx)} y2={height - padB} stroke={t.colors.grid} strokeWidth={1} />
          <text x={toX(tx)} y={height - padB + 16} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11}>
            {formatScientificText(fmtNum(tx, 1))}
          </text>
        </g>
      ))}
      {yTicks.map((ty, idx) => (
        <g key={`cpy-${idx}`}>
          <line x1={padL} y1={toY(ty)} x2={width - padR} y2={toY(ty)} stroke={t.colors.grid} strokeWidth={1} />
          <text x={padL - 8} y={toY(ty) + 4} textAnchor="end" fill={t.colors.textSecondary} fontSize={11}>
            {formatScientificText(fmtNum(ty, 1))}
          </text>
        </g>
      ))}
      <line x1={padL} y1={axisY} x2={width - padR + 8} y2={axisY} stroke={t.colors.axis} strokeWidth={1.7} markerEnd={`url(#${arrowId})`} />
      <line x1={axisX} y1={height - padB} x2={axisX} y2={padT - 8} stroke={t.colors.axis} strokeWidth={1.7} markerEnd={`url(#${arrowId})`} />
      <SvgMathLabel x={width - padR + 16} y={axisY} text="x" fill={t.colors.axis} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />
      <SvgMathLabel x={axisX} y={padT - 16} text="y" fill={t.colors.axis} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />
      {xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0 ? (
        <SvgMathLabel x={axisX - 10} y={axisY + 13} text="O" fill={t.colors.textSecondary} fontSize={11.5} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.surface} />
      ) : null}
      {curves.map((curve, idx) => {
        const count = Math.max(1, Math.round(curve.points.length * p));
        const visiblePts = curve.points.slice(0, count);
        const d = visiblePts
          .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.x).toFixed(1)} ${toY(pt.y).toFixed(1)}`)
          .join(' ');
        const color = curve.color ?? palette[idx % palette.length];
        const last = visiblePts[visiblePts.length - 1];
        return d ? (
          <g key={`cp-${idx}`}>
            <path d={d} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            {curve.label && last && p > 0.7 ? (
              <SvgMathLabel
                x={Math.min(width - padR - 4, toX(last.x) - 4)}
                y={Math.max(padT + 14, Math.min(height - padB - 14, toY(last.y) - 14))}
                text={curve.label}
                fill={color}
                fontSize={12}
                fontWeight={700}
                textAnchor="end"
                dominantBaseline="middle"
                latexMode={latexMode}
                haloColor={t.colors.surface}
              />
            ) : null}
          </g>
        ) : null;
      })}
      {points.map((pt, idx) => (
        <g key={`cpt-${idx}`} opacity={p > 0.1 ? 1 : 0}>
          <circle cx={toX(pt.x)} cy={toY(pt.y)} r={4.5} fill={t.colors.highlight} stroke={t.colors.background} strokeWidth={1.6} />
          {pt.label ? (
            <SvgMathLabel
              x={toX(pt.x) + 8}
              y={toY(pt.y) - 10}
              text={pt.label}
              fill={t.colors.textPrimary}
              fontSize={11.5}
              fontWeight={600}
              textAnchor="start"
              dominantBaseline="middle"
              latexMode={latexMode}
              haloColor={t.colors.surface}
            />
          ) : null}
        </g>
      ))}
    </SvgFrame>
  );
};
