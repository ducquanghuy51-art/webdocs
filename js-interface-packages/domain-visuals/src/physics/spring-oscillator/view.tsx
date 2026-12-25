import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { inkOnFill } from '../../figure-colors.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { Arrow } from '../shared/arrow.js';
import { QuantityLabel } from '../shared/quantity-label.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import { themeInk } from '../shared/theme-ink.js';
import { springOscillatorProfile } from './catalog.js';
import { layoutSpringOscillator } from './layout.js';
import { displacementAt, positionText } from './model.js';
import type { SpringOscillatorData } from './types.js';

const COILS = 9;
const SAMPLES_PER_PERIOD = 60;

/** Con lắc lò xo nằm ngang và đồ thị x(t) tại cùng thời điểm. */
function SpringOscillatorDrawing({
  theme,
  progress: p,
  width = 560,
  height = 300,
  title,
  className,
  idPrefix = 'sp',
  latexMode,
  description,
  ...data
}: SpringOscillatorData & DomainVisualDrawProps) {
  const arrowId = useSvgId('arrow', idPrefix);
  const { colors, stroke, textSizes } = theme;
  const { amplitude, period } = data;
  const layout = layoutSpringOscillator(data, theme, width, height, Boolean(title));
  const { wallX, equilibriumX, reach, railY, blockSize, graph, row, markY } = layout;
  const label = { theme, latexMode };

  const now = data.time ?? p * 2 * period;
  const ratio = displacementAt(data, now) / amplitude;
  const massX = equilibriumX + ratio * reach;
  const centerY = railY - blockSize / 2;
  const springEnd = massX - blockSize / 2;
  const lead = 8;
  const coil = Math.min(11, blockSize / 3);
  const springPoints = [
    [wallX, centerY],
    ...Array.from({ length: COILS * 2 }, (_, i) => [
      wallX + lead + ((springEnd - wallX - 2 * lead) * (i + 0.5)) / (COILS * 2),
      centerY + (i % 2 === 0 ? -coil : coil),
    ]),
    [springEnd, centerY],
  ];

  // Cửa sổ đồ thị rộng hai chu kì, trượt theo thời điểm đang xét.
  const first = now > 2 * period ? Math.ceil(now / period - 1e-9) - 2 : 0;
  const perPeriod = (graph.right - graph.left) / 2;
  const toX = (time: number) => graph.left + (time / period - first) * perPeriod;
  const toY = (value: number) => graph.axisY - value * graph.half;
  const start = first * period;
  const count = Math.ceil(((now - start) / period) * SAMPLES_PER_PERIOD);
  const curve = Array.from({ length: count + 1 }, (_, i) => {
    const time = count === 0 ? start : start + ((now - start) * i) / count;
    return `${toX(time).toFixed(2)},${toY(displacementAt(data, time) / amplitude).toFixed(2)}`;
  }).join(' ');

  // `{T}` để `2T` là hai lần chu kì, không phải 2 tesla.
  const periodName = (k: number) => (k === 1 ? 'T' : `${formatNumberVi(k)}{T}`);
  const head = textSizes.figureLabel * 0.55;
  const thin = { stroke: colors.textSecondary, strokeWidth: stroke.grid, strokeDasharray: '4 4' };

  return (
    <SvgFrame theme={theme} width={width} height={height} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} size={head / stroke.axis} />
      </defs>

      {layout.header.map(({ text, x, y }) => (
        <QuantityLabel key={text} {...label} x={x} y={y} text={text} textAnchor="start" fill={colors.textPrimary} part="parameter" />
      ))}

      <g stroke={colors.textSecondary} strokeWidth={stroke.grid}>
        {Array.from({ length: 6 }, (_, i) => {
          const y = railY - blockSize + (i * blockSize) / 6;
          return <line key={i} x1={wallX} y1={y} x2={wallX - 8} y2={y + 7} />;
        })}
      </g>
      <line data-part="wall" x1={wallX} y1={railY - blockSize - 4} x2={wallX} y2={railY} stroke={colors.axis} strokeWidth={stroke.emphasis} />
      <line x1={wallX} y1={railY} x2={equilibriumX + reach + blockSize / 2 + 4} y2={railY} stroke={colors.axis} strokeWidth={stroke.axis} />

      <line data-part="equilibrium" x1={equilibriumX} y1={railY - blockSize - 8} x2={equilibriumX} y2={railY + 7} {...thin} />
      {[-1, 1].map((side) => (
        <line
          key={side}
          data-part="amplitude-mark"
          x1={equilibriumX + side * reach}
          y1={railY}
          x2={equilibriumX + side * reach}
          y2={railY + 7}
          stroke={colors.axis}
          strokeWidth={stroke.axis}
        />
      ))}
      {[
        { text: '−A', x: equilibriumX - reach },
        { text: 'x = 0', x: equilibriumX },
        { text: 'A', x: equilibriumX + reach },
      ].map(({ text, x }) => (
        <QuantityLabel key={text} {...label} x={x} y={markY + row * 0.1} text={text} fontWeight={400} fill={colors.textSecondary} part="mark-label" />
      ))}

      <polyline
        data-part="spring"
        points={springPoints.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')}
        fill="none"
        stroke={colors.secondary}
        strokeWidth={stroke.primary}
        strokeLinejoin="round"
      />
      <rect data-part="mass" x={massX - blockSize / 2} y={railY - blockSize} width={blockSize} height={blockSize} rx={theme.radius.sm} fill={colors.accent} />
      <line data-part="position" x1={massX} y1={railY} x2={massX} y2={railY + 7} stroke={colors.highlight} strokeWidth={stroke.emphasis} />
      <QuantityLabel {...label} x={massX} y={centerY} text={layout.onBlock} fill={inkOnFill(theme, colors.accent)} haloColor={colors.accent} part="mass-label" />
      <QuantityLabel
        {...label}
        x={wallX + layout.restLength / 2}
        y={railY - blockSize - row / 2}
        text={layout.onSpring}
        fill={themeInk(theme, colors.secondary)}
        part="spring-label"
      />
      <QuantityLabel
        {...label}
        x={16}
        y={layout.readoutY}
        text={`x = ${positionText(data, now)}`}
        textAnchor="start"
        fill={colors.textPrimary}
        part="readout"
      />
      <QuantityLabel
        {...label}
        x={16 + layout.widthOf(`x = ${positionText(data, now)}`) + textSizes.figureLabel * 1.4}
        y={layout.readoutY}
        text={`t = ${formatNumberVi(now, 2)} s`}
        textAnchor="start"
        fill={colors.textPrimary}
        part="readout"
      />

      {[1, -1].map((side) => (
        <line key={side} data-part="level" x1={graph.left} y1={toY(side)} x2={graph.right} y2={toY(side)} {...thin} stroke={colors.grid} />
      ))}
      <Arrow
        part="time-axis"
        from={{ x: graph.left, y: graph.axisY }}
        to={{ x: graph.right + 14, y: graph.axisY }}
        stroke={colors.axis}
        strokeWidth={stroke.axis}
        markerId={arrowId}
        head={head}
      />
      <Arrow
        part="value-axis"
        from={{ x: graph.left, y: toY(-1) + 6 }}
        to={{ x: graph.left, y: toY(1) - 12 }}
        stroke={colors.axis}
        strokeWidth={stroke.axis}
        markerId={arrowId}
        head={head}
      />
      {/* Cửa sổ đã trượt: ghi mốc ở gốc, nếu không vạch đầu dễ bị đọc là một chu kì. */}
      {first > 0 ? (
        <QuantityLabel
          {...label}
          x={graph.left - 4}
          y={toY(-1) + row * 0.6}
          text={periodName(first)}
          textAnchor="start"
          fontWeight={400}
          fill={colors.textSecondary}
          part="time-label"
        />
      ) : null}
      {[1, 2].map((k) => (
        <g key={k}>
          <line data-part="time-mark" x1={toX((first + k) * period)} y1={graph.axisY - 4} x2={toX((first + k) * period)} y2={graph.axisY + 4} stroke={colors.axis} strokeWidth={stroke.axis} />
          <line x1={toX((first + k) * period)} y1={toY(1)} x2={toX((first + k) * period)} y2={toY(-1)} stroke={colors.grid} strokeWidth={stroke.grid} strokeDasharray="4 4" />
          <QuantityLabel
            {...label}
            x={toX((first + k) * period)}
            y={toY(-1) + row * 0.6}
            text={periodName(first + k)}
            fontWeight={400}
            fill={colors.textSecondary}
            part="time-label"
          />
        </g>
      ))}
      <QuantityLabel {...label} x={graph.left - 8} y={toY(1)} text="A" textAnchor="end" fontWeight={400} fill={colors.textSecondary} part="value-label" />
      <QuantityLabel {...label} x={graph.left - 8} y={toY(-1)} text="−A" textAnchor="end" fontWeight={400} fill={colors.textSecondary} part="value-label" />
      <QuantityLabel {...label} x={graph.left + 8} y={toY(1) - row * 0.7} text={data.unit ? `x (${data.unit})` : 'x'} textAnchor="start" fill={colors.textPrimary} part="axis-title" />
      <QuantityLabel {...label} x={graph.right + 18} y={graph.axisY} text="t" textAnchor="start" fill={colors.textPrimary} part="axis-title" />

      {count > 0 ? (
        <polyline data-part="curve" points={curve} fill="none" stroke={colors.accent} strokeWidth={stroke.primary} strokeLinejoin="round" strokeLinecap="round" />
      ) : null}
      <line data-part="now" x1={toX(now)} y1={graph.axisY} x2={toX(now)} y2={toY(ratio)} stroke={colors.highlight} strokeWidth={stroke.axis} />
      <circle data-part="now-dot" cx={toX(now)} cy={toY(ratio)} r={stroke.primary * 1.7} fill={colors.highlight} stroke={colors.background} strokeWidth={1.4} />
    </SvgFrame>
  );
}

export const SpringOscillatorView = defineDomainVisualView(springOscillatorProfile, SpringOscillatorDrawing);
