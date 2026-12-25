import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText } from '../../geometry-utils.js';
import type { ScatterRegressionViewProps } from './types.js';

/**
 * Pure SVG scatter plot with optional linear regression line.
 */
export const ScatterRegressionView: FC<ScatterRegressionViewProps> = ({
  points,
  slope,
  intercept,
  rSquared,
  showEquation = false,
  showR2 = true,
  showResiduals = false,
  theme,
  edition,
  progress,
  width = 560,
  height = 300,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);

  const padL = 52;
  const padR = 28;
  const padT = title ? 48 : 26;
  const padB = 42;

  const xs = points.map((pt) => pt.x);
  const ys = points.map((pt) => pt.y);
  const minX = xs.length ? Math.min(...xs) : 0;
  const maxX = xs.length ? Math.max(...xs) : 10;
  const minY = ys.length ? Math.min(...ys) : 0;
  const maxY = ys.length ? Math.max(...ys) : 10;
  const spanX = maxX - minX || 1;
  const spanY = maxY - minY || 1;

  const toX = (x: number) => padL + ((x - minX) / spanX) * (width - padL - padR);
  const toY = (y: number) => padT + ((maxY - y) / spanY) * (height - padT - padB);
  const xTicks = Array.from({ length: 5 }, (_, i) => minX + (spanX * i) / 4);
  const yTicks = Array.from({ length: 4 }, (_, i) => minY + (spanY * i) / 3);

  const hasLine = typeof slope === 'number' && typeof intercept === 'number';
  const lx1 = minX;
  const ly1 = hasLine ? slope * lx1 + intercept : 0;
  const lx2 = minX + spanX * p;
  const ly2 = hasLine ? slope * lx2 + intercept : 0;
  const eqAnchorLeft = hasLine && slope >= 0;

  return (
    <SvgFrame theme={t} width={width} height={height} title={title} ariaLabel="Scatter regression plot" className={className}>
      {xTicks.map((tx, i) => (
        <g key={`srx-${i}`}>
          <line x1={toX(tx)} y1={padT} x2={toX(tx)} y2={height - padB} stroke={t.colors.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={toX(tx)} y={height - padB + 16} textAnchor="middle" fill={t.colors.textSecondary} fontSize={10.5} fontFamily={t.fonts.mono}>
            {formatScientificText(fmtNum(tx, 1))}
          </text>
        </g>
      ))}
      {yTicks.map((ty, i) => (
        <g key={`sry-${i}`}>
          <line x1={padL} y1={toY(ty)} x2={width - padR} y2={toY(ty)} stroke={t.colors.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={padL - 8} y={toY(ty) + 4} textAnchor="end" fill={t.colors.textSecondary} fontSize={10.5} fontFamily={t.fonts.mono}>
            {formatScientificText(fmtNum(ty, 1))}
          </text>
        </g>
      ))}
      <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke={t.colors.axis} strokeWidth={t.stroke.axis} />
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke={t.colors.axis} strokeWidth={t.stroke.axis} />

      {points.map((pt, idx) => (
        <circle
          key={`sp-${idx}`}
          cx={toX(pt.x)}
          cy={toY(pt.y)}
          r={4.5}
          fill={t.colors.accent}
          stroke={t.colors.background}
          strokeWidth={1.2}
          opacity={p > 0.05 ? 0.92 : 0}
        />
      ))}

      {showResiduals && hasLine && p > 0.1
        ? points.map((pt, idx) => (
            <line
              key={`res-${idx}`}
              x1={toX(pt.x)}
              y1={toY(pt.y)}
              x2={toX(pt.x)}
              y2={toY(slope * pt.x + intercept)}
              stroke={t.colors.tones.danger.ink}
              strokeWidth={1.4}
              strokeDasharray="3 3"
              opacity={0.75}
            />
          ))
        : null}

      {hasLine && p > 0.05 ? (
        <line
          x1={toX(lx1)}
          y1={toY(ly1)}
          x2={toX(lx2)}
          y2={toY(ly2)}
          stroke={t.colors.highlight}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
      ) : null}

      {showEquation && hasLine ? (
        <SvgMathLabel
          x={eqAnchorLeft ? padL + 10 : width - padR - 4}
          y={padT + 14}
          text={
            latexMode === 'svg-foreign-object'
              ? `\\hat{y} = ${slope.toFixed(2)}x ${intercept >= 0 ? '+' : '-'} ${Math.abs(intercept).toFixed(2)}`
              : `y = ${slope.toFixed(2)}x ${intercept >= 0 ? '+' : '−'} ${Math.abs(intercept).toFixed(2)}`
          }
          textAnchor={eqAnchorLeft ? 'start' : 'end'}
          dominantBaseline="middle"
          fill={t.colors.highlight}
          fontSize={12}
          fontWeight={700}
          latexMode={latexMode}
          haloColor={t.colors.background}
        />
      ) : null}

      {showR2 && typeof rSquared === 'number' ? (
        <SvgMathLabel
          x={eqAnchorLeft ? padL + 10 : width - padR - 4}
          y={padT + (showEquation && hasLine ? 34 : 14)}
          text={latexMode === 'svg-foreign-object' ? `R^2 = ${rSquared.toFixed(3)}` : `R² = ${rSquared.toFixed(3)}`}
          textAnchor={eqAnchorLeft ? 'start' : 'end'}
          dominantBaseline="middle"
          fill={t.colors.textSecondary}
          fontSize={12}
          fontWeight={600}
          latexMode={latexMode}
          haloColor={t.colors.background}
        />
      ) : null}
    </SvgFrame>
  );
};
