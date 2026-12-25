import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { seriesLineStyle } from '../../figure-colors.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { Arrow } from '../shared/arrow.js';
import { QuantityLabel } from '../shared/quantity-label.js';
import { themeInk } from '../shared/theme-ink.js';
import { phasorDiagramProfile } from './catalog.js';
import { layoutPhasorDiagram } from './layout.js';
import type { PhasorDiagramData } from './types.js';

/** Giản đồ vectơ quay: mọi vectơ chung gốc, một thang độ dài, góc đo từ trục chuẩn. */
function PhasorDiagramDrawing({
  theme,
  progress: p,
  width = 480,
  height = 360,
  title,
  className,
  idPrefix = 'pd',
  latexMode,
  description,
  ...data
}: PhasorDiagramData & DomainVisualDrawProps) {
  const arrowId = useSvgId('arrow', idPrefix);
  const { phasors, referenceLabel = 'I', phaseAngleLabel } = data;
  const { colors, stroke, textSizes } = theme;
  const layout = layoutPhasorDiagram(data, theme, width, height, Boolean(title));
  const { center, radius } = layout;
  const label = { theme, latexMode };
  const weight = Math.max(2.4, Math.min(stroke.primary, 3.4));
  const head = textSizes.figureLabel * 0.75;

  let series = 0;
  const styles = phasors.map((phasor, index) => {
    if (index === layout.resultantIndex) return { stroke: colors.textPrimary, strokeWidth: weight * 1.4, ink: colors.textPrimary };
    const style = seriesLineStyle(theme, series++, weight);
    return {
      stroke: style.stroke,
      strokeWidth: weight,
      dash: phasor.dashed ? `2 ${weight + 2}` : style.strokeDasharray,
      ink: themeInk(theme, style.stroke),
    };
  });
  // Vectơ dài vẽ trước để không che vectơ ngắn cùng phương.
  const order = phasors.map((_, i) => i).sort((a, b) => phasors[b].magnitude - phasors[a].magnitude);
  const axisHead = head * 0.8;

  return (
    <SvgFrame theme={theme} width={width} height={height} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} size={head / weight} />
        <ArrowMarker id={`${arrowId}-axis`} size={axisHead / stroke.axis} />
      </defs>
      <circle data-part="reference-circle" cx={center.x} cy={center.y} r={radius} fill="none" stroke={colors.grid} strokeWidth={stroke.grid} strokeDasharray="3 5" />
      <line
        data-part="quadrature-axis"
        x1={center.x}
        y1={center.y + radius + 6}
        x2={center.x}
        y2={center.y - radius - 6}
        stroke={colors.grid}
        strokeWidth={stroke.grid}
      />
      <Arrow
        part="reference-axis"
        from={{ x: layout.axisStart, y: center.y }}
        to={{ x: layout.axisEnd, y: center.y }}
        stroke={colors.axis}
        strokeWidth={stroke.axis}
        markerId={`${arrowId}-axis`}
        head={axisHead}
      />
      <QuantityLabel {...label} x={layout.referenceSpot.x} y={layout.referenceSpot.y} text={referenceLabel} textAnchor="start" fill={colors.textSecondary} part="reference-label" />

      {p > 0.5
        ? layout.projections.map(([from, to], i) => (
            <line key={i} data-part="projection" x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={colors.textSecondary} strokeWidth={stroke.grid} strokeDasharray="4 4" />
          ))
        : null}

      {p > 0
        ? order.map((i) => (
            <Arrow
              key={i}
              part="phasor"
              from={center}
              to={{ x: center.x + (layout.tips[i].x - center.x) * p, y: center.y + (layout.tips[i].y - center.y) * p }}
              stroke={styles[i].stroke}
              strokeWidth={styles[i].strokeWidth}
              dash={styles[i].dash}
              markerId={arrowId}
              head={(head * styles[i].strokeWidth) / weight}
            />
          ))
        : null}
      <circle cx={center.x} cy={center.y} r={weight * 1.2} fill={colors.textPrimary} />

      {p > 0.5 && layout.arc.length > 0 ? (
        <polyline
          data-part="phase-arc"
          points={layout.arc.map(({ x, y }) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')}
          fill="none"
          stroke={colors.highlight}
          strokeWidth={stroke.primary}
        />
      ) : null}
      {p > 0.5 && layout.phaseSpot ? (
        <QuantityLabel {...label} x={layout.phaseSpot.x} y={layout.phaseSpot.y} text={phaseAngleLabel!} fill={themeInk(theme, colors.highlight)} part="phase-label" />
      ) : null}

      {p > 0
        ? phasors.map(({ label: text }, i) => (
            // Nhãn đi theo đầu vectơ khi vectơ đang dài ra.
            <QuantityLabel
              key={i}
              {...label}
              x={layout.labels[i].x - (layout.tips[i].x - center.x) * (1 - p)}
              y={layout.labels[i].y - (layout.tips[i].y - center.y) * (1 - p)}
              text={text}
              fill={styles[i].ink}
              part="phasor-label"
            />
          ))
        : null}
    </SvgFrame>
  );
}

export const PhasorDiagramView = defineDomainVisualView(phasorDiagramProfile, PhasorDiagramDrawing);
