import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText } from '../../geometry-utils.js';
import type { HypothesisTestStageViewProps } from './types.js';

/** Đường cong chuẩn với miền bác bỏ, thống kê kiểm định và kết luận bác bỏ/không bác bỏ H0. */
export const HypothesisTestStageView: FC<HypothesisTestStageViewProps> = ({
  h0,
  h1,
  statisticLabel = 'z',
  statisticValue,
  criticalValue,
  pValue,
  alpha = 0.05,
  tails = 'two',
  theme,
  edition,
  progress,
  width = 560,
  height = 320,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const padL = 30;
  const padR = 30;
  const padT = title ? 82 : 62;
  const padB = 58;
  const xr = 4;
  const toX = (x: number) => padL + ((x + xr) / (2 * xr)) * (width - padL - padR);
  const pdf = (x: number) => Math.exp(-(x * x) / 2);
  const baseY = height - padB;
  const peak = height - padB - padT;
  const toY = (x: number) => baseY - pdf(x) * peak;
  const steps = 80;
  const xsAll = Array.from({ length: steps + 1 }, (_, i) => -xr + (2 * xr * i) / steps);
  const curve = xsAll.map((x, i) => `${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(x).toFixed(1)}`).join(' ');
  const region = (from: number, to: number) => {
    const pts = xsAll.filter((x) => x >= from && x <= to);
    if (pts.length < 2) return '';
    return `M ${toX(pts[0]).toFixed(1)} ${baseY} ${pts.map((x) => `L ${toX(x).toFixed(1)} ${toY(x).toFixed(1)}`).join(' ')} L ${toX(pts[pts.length - 1]).toFixed(1)} ${baseY} Z`;
  };
  const normTails =
    tails === 'two-tailed'
      ? 'two'
      : tails === 'right-tailed'
        ? 'right'
        : tails === 'left-tailed'
          ? 'left'
          : tails;
  const c = Math.abs(criticalValue);
  const regions: string[] = [];
  if (normTails !== 'left') regions.push(region(c, xr));
  if (normTails !== 'right') regions.push(region(-xr, -c));
  const reject =
    normTails === 'two' ? Math.abs(statisticValue) > c : normTails === 'right' ? statisticValue > c : statisticValue < -c;
  const sx = toX(Math.max(-xr, Math.min(xr, statisticValue)));

  return (
    <SvgFrame theme={t} width={width} height={height} title={title} ariaLabel="Hypothesis test" className={className}>
      {h0 ? (
        <SvgMathLabel x={padL} y={padT - 34} text={`H_0:\\; ${h0}`} textAnchor="start" dominantBaseline="middle" fill={t.colors.textPrimary} fontSize={12.5} fontWeight={600} latexMode={latexMode} />
      ) : null}
      {h1 ? (
        <SvgMathLabel x={padL} y={padT - 14} text={`H_1:\\; ${h1}`} textAnchor="start" dominantBaseline="middle" fill={t.colors.textSecondary} fontSize={12} fontWeight={600} latexMode={latexMode} />
      ) : null}
      {regions.map((d, i) => (
        <path key={`rej-${i}`} d={d} fill={t.colors.highlight} fillOpacity={0.35 * p} />
      ))}
      <path d={curve} fill="none" stroke={t.colors.accent} strokeWidth={2.6} />
      <line x1={padL} y1={baseY} x2={width - padR} y2={baseY} stroke={t.colors.axis} strokeWidth={1.8} />
      <line x1={sx} y1={baseY} x2={sx} y2={toY(statisticValue) - 6} stroke={t.colors.tones.danger.ink} strokeWidth={2.6} opacity={p > 0.3 ? 1 : 0} />
      <SvgMathLabel
        x={sx}
        y={baseY + 18}
        text={`${statisticLabel} = ${fmtNum(statisticValue)}`}
        fill={t.colors.tones.danger.ink}
        fontSize={12}
        fontWeight={700}
        dominantBaseline="middle"
        latexMode={latexMode}
      />
      <text x={width - padR} y={baseY + 42} textAnchor="end" fill={reject ? t.colors.highlight : t.colors.secondary} fontSize={12.5} fontWeight={700} opacity={p > 0.7 ? 1 : 0}>
        {reject ? 'Bác bỏ H₀' : 'Không bác bỏ H₀'}
        {typeof pValue === 'number' ? formatScientificText(` · p = ${fmtNum(pValue, 4)} ${pValue < alpha ? '<' : '≥'} α = ${fmtNum(alpha, 3)}`) : ''}
      </text>
    </SvgFrame>
  );
};
