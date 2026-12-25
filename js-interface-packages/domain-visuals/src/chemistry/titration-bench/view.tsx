import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import type { TitrationBenchViewProps } from './types.js';

/**
 * Pure SVG acid-base titration pH curve with equivalence point marker.
 */
export const TitrationBenchView: FC<TitrationBenchViewProps> = ({
  points,
  equivalencePoint,
  theme,
  edition,
  progress,
  width = 520,
  height = 280,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'tb'}-arrow-${reactId}`;
  const padL = 50;
  const padR = 30;
  const padT = title ? 48 : 30;
  const padB = 42;
  const maxV = Math.max(10, ...points.map((pt) => pt.volumeMl));
  const toX = (v: number) => padL + (v / maxV) * (width - padL - padR);
  const toY = (ph: number) => padT + ((14 - ph) / 14) * (height - padT - padB);
  const count = Math.max(1, Math.round(points.length * p));
  const d = points
    .slice(0, count)
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(pt.volumeMl).toFixed(1)} ${toY(pt.ph).toFixed(1)}`)
    .join(' ');

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Titration curve"
      className={className}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.colors.axis} />
        </marker>
      </defs>
      {[0, 7, 14].map((ph) => (
        <g key={`ph-${ph}`}>
          <line
            x1={padL}
            y1={toY(ph)}
            x2={width - padR}
            y2={toY(ph)}
            stroke={ph === 7 ? t.colors.textSecondary : t.colors.grid}
            strokeWidth={ph === 7 ? 1.2 : 1}
            strokeDasharray={ph === 7 ? '4 4' : '2 3'}
          />
          <text x={padL - 8} y={toY(ph) + 4} textAnchor="end" fill={t.colors.textSecondary} fontSize={11} fontFamily={t.fonts.mono}>
            {ph}
          </text>
        </g>
      ))}
      <line x1={padL} y1={height - padB} x2={padL} y2={padT - 10} stroke={t.colors.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <line x1={padL} y1={height - padB} x2={width - padR + 10} y2={height - padB} stroke={t.colors.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <text x={padL - 8} y={padT - 14} textAnchor="end" fill={t.colors.axis} fontSize={11.5} fontWeight={700}>pH</text>
      <text x={(padL + width - padR) / 2} y={height - 12} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11.5}>V (mL)</text>
      {d ? <path d={d} fill="none" stroke={t.colors.accent} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" /> : null}
      {equivalencePoint && p > 0.3 ? (() => {
        const ex = toX(equivalencePoint.volumeMl);
        const ey = toY(equivalencePoint.ph);
        return (
          <g>
            <line x1={ex} y1={ey} x2={ex} y2={height - padB} stroke={t.colors.highlight} strokeWidth={1.2} strokeDasharray="4 3" />
            <line x1={padL} y1={ey} x2={ex} y2={ey} stroke={t.colors.highlight} strokeWidth={1.2} strokeDasharray="4 3" />
            <circle cx={ex} cy={ey} r={5.5} fill={t.colors.highlight} stroke={t.colors.background} strokeWidth={1.6} />
            <text x={ex} y={height - padB + 15} textAnchor="middle" fill={t.colors.highlight} fontSize={10.5} fontWeight={700} fontFamily={t.fonts.mono}>
              {fmtNum(equivalencePoint.volumeMl, 1)}
            </text>
            <SvgMathLabel
              x={ex + 10}
              y={ey - 12}
              text={equivalencePoint.label ?? `\\mathrm{EP}:\\;\\mathrm{pH}=${equivalencePoint.ph}`}
              textAnchor="start"
              dominantBaseline="middle"
              fill={t.colors.highlight}
              fontSize={11.5}
              fontWeight={700}
              latexMode={latexMode}
              haloColor={t.colors.background}
            />
          </g>
        );
      })() : null}
    </SvgFrame>
  );
};
