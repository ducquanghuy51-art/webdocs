import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import { SvgMathLabel } from '../../math-label.js';
import type { DiscretePMFChartViewProps } from './types.js';

/** Biểu đồ hàm khối xác suất (PMF) dạng lollipop, tùy chọn đường CDF tích lũy. */
export const DiscretePMFChartView: FC<DiscretePMFChartViewProps> = ({
  points,
  highlightKs = [],
  showCumulative = false,
  expectedValue,
  accentColor,
  theme,
  edition,
  progress,
  width = 560,
  height = 290,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const padL = 56;
  const padR = 28;
  const padT = title ? 52 : 30;
  const padB = 44;
  const plotH = height - padT - padB;
  const plotW = width - padL - padR;
  const maxP = Math.max(0.0001, ...points.map((pt) => pt.probability));
  const yTicks = [0, maxP / 2, maxP];
  const slotW = plotW / Math.max(1, points.length);
  let acc = 0;
  const cum = points.map((pt) => (acc += pt.probability));
  const cdfPath = cum
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${(padL + slotW * (i + 0.5)).toFixed(1)} ${(height - padB - Math.min(1, c) * plotH * p).toFixed(1)}`)
    .join(' ');
  const numericKs = points.map((pt) => Number(pt.k));
  const allNumericK = points.length > 0 && numericKs.every((v) => Number.isFinite(v));
  const exX = (() => {
    if (typeof expectedValue !== 'number') return null;
    if (allNumericK && points.length >= 2) {
      const minK = numericKs[0];
      const maxK = numericKs[numericKs.length - 1];
      const spanK = maxK - minK;
      if (spanK !== 0) {
        const firstCx = padL + slotW * 0.5;
        const lastCx = padL + slotW * (points.length - 0.5);
        return firstCx + ((expectedValue - minK) / spanK) * (lastCx - firstCx);
      }
    }
    return padL + plotW * 0.5;
  })();

  return (
    <SvgFrame theme={t} width={width} height={height} title={title} ariaLabel="Discrete PMF chart" className={className}>
      {yTicks.map((yt, i) => {
        const y = height - padB - (yt / maxP) * plotH;
        return (
          <g key={`pmfyt-${i}`}>
            <line x1={padL} y1={y} x2={width - padR} y2={y} stroke={t.colors.grid} strokeWidth={1} strokeDasharray="3 3" />
            <text x={padL - 8} y={y + 4} textAnchor="end" fill={t.colors.textSecondary} fontSize={10.5} fontFamily={t.fonts.mono}>
              {fmtNum(yt, 2)}
            </text>
          </g>
        );
      })}
      <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke={t.colors.axis} strokeWidth={1.8} />
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke={t.colors.axis} strokeWidth={1.8} />
      {points.map((pt, i) => {
        const cx = padL + slotW * (i + 0.5);
        const h = (pt.probability / maxP) * plotH * p;
        const hi = highlightKs.some((k) => String(k) === String(pt.k));
        const color = hi ? t.colors.highlight : (accentColor ?? t.colors.accent);
        return (
          <g key={`pmf-${i}`}>
            <line x1={cx} y1={height - padB} x2={cx} y2={height - padB - h} stroke={color} strokeWidth={Math.min(8, Math.max(3, slotW * 0.28))} strokeLinecap="round" />
            <circle cx={cx} cy={height - padB - h} r={4.5} fill={color} />
            <text x={cx} y={height - padB - h - 9} textAnchor="middle" fill={t.colors.textPrimary} fontSize={10.5} fontFamily={t.fonts.mono} opacity={p > 0.6 ? 1 : 0}>
              {fmtNum(pt.probability, 3)}
            </text>
            <text x={cx} y={height - 18} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11}>
              {pt.k}
            </text>
          </g>
        );
      })}
      {showCumulative ? <path d={cdfPath} fill="none" stroke={t.colors.secondary} strokeWidth={2} strokeDasharray="5 4" /> : null}
      {exX !== null && typeof expectedValue === 'number' ? (
        <g opacity={p > 0.5 ? 1 : 0}>
          <line x1={exX} y1={padT} x2={exX} y2={height - padB} stroke={t.colors.tones.danger.ink} strokeWidth={2} strokeDasharray="5 4" />
          <SvgMathLabel
            x={exX}
            y={padT - 12}
            text={`E[X] = ${fmtNum(expectedValue, 2)}`}
            fill={t.colors.tones.danger.ink}
            fontSize={11.5}
            fontWeight={700}
            dominantBaseline="middle"
            latexMode={latexMode}
            haloColor={t.colors.background}
          />
        </g>
      ) : null}
      <text x={16} y={(padT + height - padB) / 2} transform={`rotate(-90 16 ${(padT + height - padB) / 2})`} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11}>
        P(X = k)
      </text>
    </SvgFrame>
  );
};
