import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import type { NuclearDecayCurveViewProps } from './types.js';

/** Đường cong phân rã phóng xạ N(t) = N₀ · 2^(-t/T) theo số chu kỳ bán rã. */
export const NuclearDecayCurveView: FC<NuclearDecayCurveViewProps> = ({
  halfLife = 1,
  initialAmount = 100,
  unit = '%',
  timeUnit = 'T',
  maxHalfLives = 4,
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
  const arrowId = `${idPrefix ?? 'nd'}-arrow-${reactId}`;
  const padL = 68;
  const padR = 32;
  const padT = title ? 56 : 32;
  const padB = 48;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const safeMaxT = Math.max(2, maxHalfLives);

  const toX = (k: number) => padL + (k / safeMaxT) * plotW;
  const toY = (ratio: number) => padT + (1 - ratio) * plotH;

  const samples = 60;
  const maxDraw = Math.max(1, Math.round(samples * p));
  const pts: string[] = [];
  for (let i = 0; i <= maxDraw; i += 1) {
    const k = (i / samples) * safeMaxT;
    const ratio = Math.pow(0.5, k);
    pts.push(`${i === 0 ? 'M' : 'L'} ${toX(k).toFixed(1)} ${toY(ratio).toFixed(1)}`);
  }

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Nuclear decay curve"
      className={className}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.colors.axis} />
        </marker>
      </defs>
      <line
        x1={padL}
        y1={padT + plotH}
        x2={padL + plotW + 10}
        y2={padT + plotH}
        stroke={t.colors.axis}
        strokeWidth={1.7}
        markerEnd={`url(#${arrowId})`}
      />
      <line
        x1={padL}
        y1={padT + plotH}
        x2={padL}
        y2={padT - 10}
        stroke={t.colors.axis}
        strokeWidth={1.7}
        markerEnd={`url(#${arrowId})`}
      />
      <SvgMathLabel x={padL - 22} y={padT - 10} text="N" fill={t.colors.axis} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />
      <SvgMathLabel x={padL + plotW + 18} y={padT + plotH} text="t" fill={t.colors.axis} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />
      {[1, 2, 3, 4].map((k) => {
        if (k > safeMaxT) return null;
        const ratio = Math.pow(0.5, k);
        const x = toX(k);
        const y = toY(ratio);
        return (
          <g key={`hl-${k}`} opacity={p >= k / safeMaxT ? 1 : 0.25}>
            <line x1={x} y1={y} x2={x} y2={padT + plotH} stroke={t.colors.grid} strokeDasharray="4 3" />
            <line x1={padL} y1={y} x2={x} y2={y} stroke={t.colors.grid} strokeDasharray="4 3" />
            <circle cx={x} cy={y} r={4.5} fill={t.colors.highlight} stroke={t.colors.background} strokeWidth={1.5} />
            <SvgMathLabel
              x={x}
              y={padT + plotH + 18}
              text={k === 1 ? `T_{1/2}` : `${k}T_{1/2}`}
              fill={t.colors.textSecondary}
              fontSize={11.5}
              fontWeight={600}
              dominantBaseline="middle"
              latexMode={latexMode}
            />
            <text
              x={padL - 8}
              y={y + 4}
              textAnchor="end"
              fill={t.colors.textSecondary}
              fontSize={11}
              fontFamily={t.fonts.mono}
            >
              {fmtNum(initialAmount * ratio, 1)}
              {unit}
            </text>
          </g>
        );
      })}
      <path
        d={pts.join(' ')}
        fill="none"
        stroke={t.colors.accent}
        strokeWidth={2.8}
        strokeLinecap="round"
      />
      <SvgMathLabel
        x={padL - 8}
        y={padT + 2}
        text={`N_0 = ${fmtNum(initialAmount, 0)}${unit === '%' ? '\\%' : ''}`}
        textAnchor="end"
        dominantBaseline="middle"
        fill={t.colors.textPrimary}
        fontSize={11.5}
        fontWeight={700}
        latexMode={latexMode}
      />
      <SvgMathLabel
        x={padL + plotW}
        y={padT + 14}
        text={`N(t) = N_0 e^{-\\lambda t},\\; T_{1/2} = ${fmtNum(halfLife)}\\,${timeUnit}`}
        textAnchor="end"
        dominantBaseline="middle"
        fill={t.colors.secondary}
        fontSize={12}
        fontWeight={700}
        latexMode={latexMode}
        haloColor={t.colors.background}
      />
    </SvgFrame>
  );
};
