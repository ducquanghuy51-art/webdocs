import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { ArrowMarker, SvgFrame, niceTicks, useSvgId } from '../../svg-frame.js';
import { MathTextLabel } from '../shared/math-text-label.js';
import { readableInk } from '../shared/readable-ink.js';
import { formatNumberVi, measureMath } from '../shared/math-text.js';
import { vectorField2DProfile } from './catalog.js';
import { domainOf, sampleField } from './sample.js';
import type { VectorField2DData } from './types.js';

/** Mũi tên mẫu của chú giải lấy số tròn không quá độ lớn cực đại. */
function roundMagnitude(max: number): number {
  const power = 10 ** Math.floor(Math.log10(max));
  return Number(([5, 2, 1].find((factor) => factor * power <= max) ?? 1) * power);
}

/** Trường vectơ 2D lấy mẫu trên lưới: độ dài mũi tên tỉ lệ độ lớn, màu và độ dày theo ba mức. */
function DrawVectorField2D({
  theme,
  progress,
  width,
  height,
  title,
  className,
  idPrefix,
  latexMode,
  description,
  ...data
}: VectorField2DData & DomainVisualDrawProps) {
  const { colors, textSizes, stroke, radius } = theme;
  const unit = theme.medium === 'video' ? 1.35 : 1;
  const w = width ?? 500 * unit;
  const h = height ?? 500 * unit;
  const size = textSizes.figureLabel;
  const latex = latexMode === 'svg-foreign-object';
  const arrowId = useSvgId('vf', idPrefix);

  const { xMin, xMax, yMin, yMax } = domainOf(data);
  const { samples, nx, ny } = sampleField(data);
  const max = Math.max(0, ...samples.map((sample) => sample.magnitude)) || 1;

  const yTicks = niceTicks(yMin, yMax, 4);
  const xTicks = niceTicks(xMin, xMax, 4);
  const left = Math.max(...yTicks.map((tick) => measureMath(formatNumberVi(tick), size, latex).width)) + 14;
  const top = (title ? 44 : 8) + size * 2.4;
  const legendRow = size * 1.9;
  const availableW = w - left - size * 1.6;
  const availableH = h - top - size * 2.8 - legendRow * 2 - 8;
  // Hai trục cùng tỉ lệ khi miền không quá dẹt, để góc trên hình là góc thật.
  const aspect = (xMax - xMin) / (yMax - yMin);
  const iso = aspect >= 0.4 && aspect <= 2.5;
  const scale = Math.min(availableW / (xMax - xMin), availableH / (yMax - yMin));
  const plotW = iso ? scale * (xMax - xMin) : availableW;
  const plotH = iso ? scale * (yMax - yMin) : availableH;
  const x0 = left + (availableW - plotW) / 2;
  const y0 = top + plotH;
  const sx = plotW / (xMax - xMin);
  const sy = plotH / (yMax - yMin);
  const toX = (x: number) => x0 + (x - xMin) * sx;
  const toY = (y: number) => y0 - (y - yMin) * sy;
  const longest = Math.min(plotW / nx, plotH / ny) * 0.92;

  const tiers = [
    { color: colors.secondary, width: stroke.axis },
    { color: colors.accent, width: stroke.primary },
    { color: colors.highlight, width: stroke.emphasis },
  ];
  const tierOf = (magnitude: number) => (magnitude / max > 2 / 3 ? 2 : magnitude / max > 1 / 3 ? 1 : 0);
  const thin = Math.min(1, longest / (26 * unit));

  const name = Array.isArray(data.field)
    ? latex
      ? `\\vec{F} = (${data.field[0]};\\, ${data.field[1]})`
      : `F = (${data.field[0]}; ${data.field[1]})`
    : latex
      ? '\\vec{F}(x, y)'
      : 'F(x, y)';
  const reference = roundMagnitude(max);
  const referenceLength = (reference / max) * longest;
  const number = (value: number) => formatNumberVi(value, 2);
  const tierLabels = [`|F| ≤ ${number(max / 3)}`, `≤ ${number((max * 2) / 3)}`, `> ${number((max * 2) / 3)}`];
  const tierWidths = tierLabels.map((label) => measureMath(label, size, false).width + 36);
  const tierTotal = tierWidths.reduce((sum, value) => sum + value + 14, -14);
  const referenceText = `độ lớn |F| = ${number(reference)}`;
  const referenceWidth = referenceLength + 10 + measureMath(referenceText, size, false).width;
  const legendY = y0 + size * 2.8 + legendRow / 2;

  return (
    <SvgFrame theme={theme} width={w} height={height ?? legendY + legendRow + size} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} size={4} />
      </defs>
      <rect x={x0} y={top} width={plotW} height={plotH} fill={colors.surface} rx={radius.sm} />
      {xMin < 0 && xMax > 0 ? <line x1={toX(0)} y1={top} x2={toX(0)} y2={y0} stroke={colors.axis} strokeWidth={stroke.grid} /> : null}
      {yMin < 0 && yMax > 0 ? <line x1={x0} y1={toY(0)} x2={x0 + plotW} y2={toY(0)} stroke={colors.axis} strokeWidth={stroke.grid} /> : null}
      <line data-part="x-span" x1={x0} y1={y0} x2={x0 + plotW} y2={y0} stroke={colors.borderStrong} strokeWidth={stroke.axis} />
      <line data-part="y-span" x1={x0} y1={y0} x2={x0} y2={top} stroke={colors.borderStrong} strokeWidth={stroke.axis} />
      {xTicks.map((tick) => (
        <g key={`x${tick}`}>
          <line x1={toX(tick)} y1={y0} x2={toX(tick)} y2={y0 + 5} stroke={colors.borderStrong} strokeWidth={stroke.grid} />
          <MathTextLabel part="axis" x={toX(tick)} y={y0 + size * 1.65} text={formatNumberVi(tick)} fill={colors.textSecondary} fontSize={size} latexMode={latexMode} />
        </g>
      ))}
      {yTicks.map((tick) => (
        <g key={`y${tick}`}>
          <line x1={x0 - 5} y1={toY(tick)} x2={x0} y2={toY(tick)} stroke={colors.borderStrong} strokeWidth={stroke.grid} />
          <MathTextLabel part="axis" x={x0 - 8} y={toY(tick)} text={formatNumberVi(tick)} textAnchor="end" fill={colors.textSecondary} fontSize={size} latexMode={latexMode} />
        </g>
      ))}
      <MathTextLabel part="axis" x={x0 + plotW + size * 0.8} y={y0} text="x" fill={colors.textSecondary} fontSize={size} latexMode={latexMode} />
      <MathTextLabel part="axis" x={x0} y={top - size} text="y" fill={colors.textSecondary} fontSize={size} latexMode={latexMode} />
      <MathTextLabel part="field-name" x={x0 + plotW} y={top - size * 1.2} text={name} textAnchor="end" fill={colors.accent} fontSize={textSizes.label} latexMode={latexMode} />

      {samples.map((sample, index) => {
        const length = (sample.magnitude / max) * longest * progress;
        const cx = toX(sample.x);
        const cy = toY(sample.y);
        if (sample.magnitude === 0 || length < 2.5) {
          return progress > 0 ? <circle key={index} data-part="still-point" cx={cx} cy={cy} r={2 * unit} fill={colors.textSecondary} /> : null;
        }
        const angle = Math.atan2(-sample.fy * sy, sample.fx * sx);
        const dx = (Math.cos(angle) * length) / 2;
        const dy = (Math.sin(angle) * length) / 2;
        const tier = tiers[tierOf(sample.magnitude)];
        return (
          <line
            key={index}
            data-part="vector"
            x1={cx - dx}
            y1={cy - dy}
            x2={cx + dx}
            y2={cy + dy}
            stroke={tier.color}
            strokeWidth={tier.width * thin}
            strokeLinecap="round"
            markerEnd={`url(#${arrowId})`}
          />
        );
      })}

      <g data-part="legend">
        <line
          data-part="scale-arrow"
          x1={(w - referenceWidth) / 2}
          y1={legendY}
          x2={(w - referenceWidth) / 2 + referenceLength}
          y2={legendY}
          stroke={colors.textPrimary}
          strokeWidth={stroke.primary * thin}
          markerEnd={`url(#${arrowId})`}
        />
        <text x={(w - referenceWidth) / 2 + referenceLength + 10} y={legendY + size * 0.35} fill={colors.textPrimary} fontSize={size}>
          {referenceText}
        </text>
        {tiers.map((tier, i) => {
          const x = (w - tierTotal) / 2 + tierWidths.slice(0, i).reduce((sum, value) => sum + value + 14, 0);
          return (
            <g key={i}>
              <line x1={x} y1={legendY + legendRow} x2={x + 28} y2={legendY + legendRow} stroke={tier.color} strokeWidth={tier.width} strokeLinecap="round" />
              <text x={x + 36} y={legendY + legendRow + size * 0.35} fill={readableInk(theme, tier.color)} fontSize={size}>
                {tierLabels[i]}
              </text>
            </g>
          );
        })}
      </g>
    </SvgFrame>
  );
}

export const VectorField2DView = defineDomainVisualView(vectorField2DProfile, DrawVectorField2D);
