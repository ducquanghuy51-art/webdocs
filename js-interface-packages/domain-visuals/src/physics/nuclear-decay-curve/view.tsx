import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { Arrow } from '../shared/arrow.js';
import { QuantityLabel, measureLabel } from '../shared/quantity-label.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import { nuclearDecayCurveProfile } from './catalog.js';
import { readable, remainingRatio, settingsOf } from './model.js';
import type { NuclearDecayCurveData } from './types.js';

const SAMPLES_PER_HALF_LIFE = 32;

/** Đường cong N = N₀·2^(−t/T), đường gióng tại mỗi chu kì bán rã. */
function NuclearDecayDrawing({
  theme,
  progress: p,
  width = 560,
  height = 340,
  title,
  className,
  idPrefix = 'nd',
  latexMode,
  description,
  ...data
}: NuclearDecayCurveData & DomainVisualDrawProps) {
  const arrowId = useSvgId('arrow', idPrefix);
  const { halfLife, initialAmount, unit, timeUnit, maxHalfLives } = settingsOf(data);
  const { colors, stroke, textSizes } = theme;
  const fontSize = textSizes.figureLabel;
  const row = fontSize * 1.45;
  const widthOf = (text: string) => measureLabel(theme, text).width;
  const label = { theme, latexMode };

  const amount = (value: number) => `${readable(value)}${unit === '%' ? '%' : ''}`;
  const amountTitle = unit === '%' ? 'N' : `N (${unit})`;
  const timeTitle = timeUnit ? `t (${timeUnit})` : 't';
  const levels = Array.from({ length: maxHalfLives + 1 }, (_, k) => remainingRatio(k));

  const headerY = (title ? 40 : 4) + row / 2;
  const top = headerY + row / 2 + 10;
  const bottom = height - 2 * row - 8;
  const toY = (ratio: number) => bottom - ratio * (bottom - top);
  // Mức nào sát mức trên thì không ghi số, vẫn có đường gióng.
  const amountLabels = levels.reduce<{ text: string; y: number }[]>((list, ratio) => {
    const y = toY(ratio);
    const last = list[list.length - 1];
    if (!last || (y - last.y >= row * 0.9 && bottom - y >= row * 0.35)) list.push({ text: amount(initialAmount * ratio), y });
    return list;
  }, []);
  const left = 16 + Math.max(...amountLabels.map(({ text }) => widthOf(text)));
  const right = width - widthOf(timeTitle) - 26;
  const toX = (k: number) => left + (k / maxHalfLives) * (right - left);

  // `{T}` để `2T` là hai lần chu kì, không phải 2 tesla.
  const names = levels.map((_, k) => (k === 1 ? 'T' : `${k}{T}`));
  const values = levels.map((_, k) => formatNumberVi(k * halfLife));
  const widest = Math.max(...names.map(widthOf), ...values.map(widthOf));
  const every = Math.max(1, Math.ceil((widest + 12) / ((right - left) / maxHalfLives)));

  const count = maxHalfLives * SAMPLES_PER_HALF_LIFE;
  const shown = p > 0 ? Math.max(1, Math.round(count * p)) : 0;
  const curve = Array.from({ length: shown + 1 }, (_, i) => {
    const k = (i / count) * maxHalfLives;
    return `${toX(k).toFixed(2)},${toY(remainingRatio(k)).toFixed(2)}`;
  }).join(' ');

  const head = fontSize * 0.6;
  const guide = { stroke: colors.textSecondary, strokeWidth: stroke.grid, strokeDasharray: '4 4' };
  const reached = (k: number) => (p >= k / maxHalfLives ? 1 : 0.3);
  const header = `T = ${formatNumberVi(halfLife)}${timeUnit ? ` ${timeUnit}` : ''}`;

  return (
    <SvgFrame theme={theme} width={width} height={height} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} size={head / stroke.axis} />
      </defs>

      {levels.slice(1).map((ratio, i) => {
        const k = i + 1;
        return (
          <g key={k} opacity={reached(k)}>
            <line data-part="half-life-guide" x1={toX(k)} y1={toY(ratio)} x2={toX(k)} y2={bottom} {...guide} />
            <line x1={left} y1={toY(ratio)} x2={toX(k)} y2={toY(ratio)} {...guide} />
          </g>
        );
      })}

      <Arrow part="time-axis" from={{ x: left, y: bottom }} to={{ x: right + 16, y: bottom }} stroke={colors.axis} strokeWidth={stroke.axis} markerId={arrowId} head={head} />
      <Arrow part="amount-axis" from={{ x: left, y: bottom }} to={{ x: left, y: top - 8 }} stroke={colors.axis} strokeWidth={stroke.axis} markerId={arrowId} head={head} />
      <line data-part="n0-mark" x1={left - 5} y1={top} x2={left + 5} y2={top} stroke={colors.axis} strokeWidth={stroke.axis} />

      <QuantityLabel {...label} x={left + 10} y={headerY} text={amountTitle} textAnchor="start" fill={colors.textPrimary} part="axis-title" />
      <QuantityLabel {...label} x={right + 20} y={bottom} text={timeTitle} textAnchor="start" fill={colors.textPrimary} part="axis-title" />
      <QuantityLabel {...label} x={width - 14} y={headerY} text={header} textAnchor="end" fill={colors.textPrimary} part="formula" />
      <QuantityLabel
        {...label}
        x={width - 14 - widthOf(header) - fontSize * 1.4}
        y={headerY}
        text="N = N_0·2^{−t/T}"
        textAnchor="end"
        fill={colors.textPrimary}
        part="formula"
      />

      {amountLabels.map(({ text, y }) => (
        <QuantityLabel key={y} {...label} x={left - 8} y={y} text={text} textAnchor="end" fontWeight={400} fill={colors.textSecondary} part="amount-label" />
      ))}
      {levels.map((_, k) =>
        k > 0 && k % every === 0 ? (
          <g key={k}>
            <QuantityLabel {...label} x={toX(k)} y={bottom + 4 + row / 2} text={names[k]} fill={colors.textPrimary} part="time-label" />
            <QuantityLabel {...label} x={toX(k)} y={bottom + 4 + row * 1.5} text={values[k]} fontWeight={400} fill={colors.textSecondary} part="time-label" />
          </g>
        ) : null,
      )}

      {shown > 0 ? (
        <polyline data-part="curve" points={curve} fill="none" stroke={colors.accent} strokeWidth={stroke.primary} strokeLinecap="round" strokeLinejoin="round" />
      ) : null}
      {levels.slice(1).map((ratio, i) => (
        <circle key={i} data-part="half-life-point" cx={toX(i + 1)} cy={toY(ratio)} r={stroke.primary * 1.6} fill={colors.highlight} stroke={colors.background} strokeWidth={1.4} opacity={reached(i + 1)} />
      ))}
    </SvgFrame>
  );
}

export const NuclearDecayCurveView = defineDomainVisualView(nuclearDecayCurveProfile, NuclearDecayDrawing);
