import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import type { ReactionKineticsPlotViewProps } from './types.js';

/** Đồ thị nồng độ theo thời gian của các chất trong phản ứng, kèm bậc phản ứng và thời gian bán hủy. */
export const ReactionKineticsPlotView: FC<ReactionKineticsPlotViewProps> = ({
  series,
  rateConstantLabel,
  order,
  halfLife,
  timeUnit = 's',
  theme,
  edition,
  progress,
  width = 560,
  height = 300,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'rk'}-arrow-${reactId}`;
  const padL = 60;
  const padR = 34;
  const padT = title ? 54 : 32;
  const padB = 48;
  const all = series.flatMap((s) => s.points);
  const maxT = Math.max(0.0001, ...all.map((pt) => pt.time));
  const maxC = Math.max(0.0001, ...all.map((pt) => pt.concentration));
  const toX = (v: number) => padL + (v / maxT) * (width - padL - padR);
  const toY = (v: number) => padT + ((maxC - v) / maxC) * (height - padT - padB);
  const palette = t.colors.series;

  return (
    <SvgFrame theme={t} width={width} height={height} title={title} ariaLabel="Reaction kinetics plot" className={className}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.colors.axis} />
        </marker>
      </defs>
      {[0, maxC / 2, maxC].map((cVal, i) => (
        <g key={`rkc-${i}`}>
          <line x1={padL} y1={toY(cVal)} x2={width - padR} y2={toY(cVal)} stroke={t.colors.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={padL - 8} y={toY(cVal) + 4} textAnchor="end" fill={t.colors.textSecondary} fontSize={10.5} fontFamily={t.fonts.mono}>
            {fmtNum(cVal, 2)}
          </text>
        </g>
      ))}
      {[0, maxT / 2, maxT].map((tVal, i) => (
        <text key={`rkt-${i}`} x={toX(tVal)} y={height - padB + 15} textAnchor="middle" fill={t.colors.textSecondary} fontSize={10.5} fontFamily={t.fonts.mono}>
          {fmtNum(tVal, 1)}
        </text>
      ))}
      <line x1={padL} y1={height - padB} x2={padL} y2={padT - 10} stroke={t.colors.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <line x1={padL} y1={height - padB} x2={width - padR + 10} y2={height - padB} stroke={t.colors.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      {series.map((s, si) => {
        const count = Math.max(2, Math.round(s.points.length * p));
        const d = s.points
          .slice(0, count)
          .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.time).toFixed(1)} ${toY(pt.concentration).toFixed(1)}`)
          .join(' ');
        const last = s.points[Math.min(count, s.points.length) - 1];
        const color = palette[si % palette.length];
        return (
          <g key={`rk-${si}`}>
            <path d={d} fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
            {last ? (
              <SvgMathLabel
                x={Math.min(width - padR - 4, toX(last.time) + 4)}
                y={toY(last.concentration) - 10}
                text={s.label}
                textAnchor="end"
                dominantBaseline="middle"
                fill={color}
                fontSize={11.5}
                fontWeight={700}
                latexMode={latexMode}
                haloColor={t.colors.background}
              />
            ) : null}
          </g>
        );
      })}
      {typeof halfLife === 'number' && halfLife > 0 && halfLife <= maxT ? (
        <g opacity={p > 0.6 ? 1 : 0}>
          <line x1={toX(halfLife)} y1={padT} x2={toX(halfLife)} y2={height - padB} stroke={t.colors.textSecondary} strokeWidth={1.4} strokeDasharray="5 4" />
          <SvgMathLabel
            x={toX(halfLife) + 8}
            y={padT + 14}
            text={`t_{1/2} = ${fmtNum(halfLife)}\\,${timeUnit}`}
            textAnchor="start"
            dominantBaseline="middle"
            fill={t.colors.textSecondary}
            fontSize={11.5}
            fontWeight={600}
            latexMode={latexMode}
            haloColor={t.colors.background}
          />
        </g>
      ) : null}
      <text x={(padL + width - padR) / 2} y={height - 10} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11.5}>
        Thời gian ({timeUnit})
      </text>
      <text x={16} y={(padT + height - padB) / 2} transform={`rotate(-90 16 ${(padT + height - padB) / 2})`} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11.5}>
        [C] (mol/L)
      </text>
      {(rateConstantLabel || order !== undefined) ? (
        <SvgMathLabel
          x={width - padR}
          y={padT - 12}
          text={[order !== undefined ? `\\text{bậc } ${order}` : '', rateConstantLabel ?? ''].filter(Boolean).join(',\\; ')}
          textAnchor="end"
          dominantBaseline="middle"
          fill={t.colors.textPrimary}
          fontSize={12}
          fontWeight={600}
          latexMode={latexMode}
        />
      ) : null}
    </SvgFrame>
  );
};
