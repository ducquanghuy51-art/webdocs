import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { Arrow } from '../shared/arrow.js';
import { QuantityLabel } from '../shared/quantity-label.js';
import { thermoCycleDiagramProfile } from './catalog.js';
import { arrowHead, layoutThermoCycle } from './layout.js';
import type { ThermoCycleDiagramData } from './types.js';

/** Chu trình của khí trên đồ thị P–V; mỗi quá trình vẽ theo đúng phương trình của nó. */
function ThermoCycleDrawing({
  theme,
  progress: p,
  width = 520,
  height = 280,
  title,
  className,
  idPrefix = 'tc',
  latexMode,
  description,
  ...data
}: ThermoCycleDiagramData & DomainVisualDrawProps) {
  const arrowId = useSvgId('arrow', idPrefix);
  const { colors, stroke } = theme;
  const layout = layoutThermoCycle(data, theme, width, height, Boolean(title));
  const { plot, work } = layout;
  const line = Math.min(stroke.primary, 3);
  const head = arrowHead(theme);
  const markerSize = head / line;
  const label = { theme, latexMode };
  const pointsOf = (points: readonly { x: number; y: number }[]) => points.map(({ x, y }) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');

  return (
    <SvgFrame theme={theme} width={width} height={height} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} size={markerSize} />
      </defs>

      <g stroke={colors.grid} strokeWidth={stroke.grid} strokeDasharray="3 3">
        {layout.grid.map(([from, to], index) => (
          <line key={index} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />
        ))}
      </g>
      {layout.volumeTicks.map(({ at, text }) => (
        <QuantityLabel key={`v${at}`} {...label} x={at} y={layout.tickY} text={text} fontWeight={400} fill={colors.textSecondary} part="tick" />
      ))}
      {layout.pressureTicks.map(({ at, text }) => (
        <QuantityLabel
          key={`p${at}`}
          {...label}
          x={plot.left - 8}
          y={at}
          text={text}
          textAnchor="end"
          fontWeight={400}
          fill={colors.textSecondary}
          part="tick"
        />
      ))}

      <g>
        {[
          { x: plot.left, y: plot.top - 10 },
          { x: plot.right + 12, y: plot.bottom },
        ].map((to) => (
          <Arrow
            key={to.x}
            part="axis"
            from={{ x: plot.left, y: plot.bottom }}
            to={to}
            stroke={colors.axis}
            strokeWidth={stroke.axis}
            markerId={arrowId}
            head={markerSize * stroke.axis}
          />
        ))}
      </g>
      <QuantityLabel {...label} x={8} y={layout.headerY} text={layout.pressureTitle} textAnchor="start" fill={colors.textPrimary} part="axis-title" />
      <QuantityLabel {...label} x={plot.right + 20} y={plot.bottom} text={layout.volumeTitle} textAnchor="start" fill={colors.textPrimary} part="axis-title" />
      {data.cycleLabel ? (
        <text
          data-part="cycle-label"
          x={width - 14}
          y={layout.headerY + theme.textSizes.figureLabel * 0.34}
          textAnchor="end"
          fill={colors.textSecondary}
          fontSize={theme.textSizes.figureLabel}
        >
          {data.cycleLabel}
        </text>
      ) : null}

      {p > 0 ? (
        <g opacity={p}>
          <polygon data-part="cycle-area" points={pointsOf(layout.legs.flatMap((points) => points.slice(0, -1)))} fill={colors.accent} fillOpacity={0.14} />
          {layout.legs.map((points, index) => (
            <polyline
              key={index}
              data-part="process"
              points={pointsOf(points)}
              fill="none"
              stroke={colors.accent}
              strokeWidth={line}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}
        </g>
      ) : null}
      {p > 0.35
        ? layout.arrows.map(([from, to], index) => (
            <Arrow key={index} part="direction" from={from} to={to} stroke={colors.accent} strokeWidth={line} markerId={arrowId} head={head} />
          ))
        : null}

      {layout.states.map(({ x, y, label: spot }, index) => (
        <g key={index}>
          <circle data-part="state" cx={x} cy={y} r={line * 1.6} fill={colors.highlight} stroke={colors.background} strokeWidth={1.4} />
          <QuantityLabel {...label} x={spot.x} y={spot.y} text={data.states[index].label} fill={colors.textPrimary} part="state-label" />
        </g>
      ))}

      {p > 0.5 ? (
        <g>
          {work.leader ? (
            <line
              x1={work.leader[0].x}
              y1={work.leader[0].y}
              x2={work.leader[1].x}
              y2={work.leader[1].y}
              stroke={colors.textSecondary}
              strokeWidth={stroke.grid}
            />
          ) : null}
          <QuantityLabel
            {...label}
            x={work.at.x}
            y={work.at.y}
            text={work.text}
            fill={colors.accent}
            part="work"
            haloColor={work.leader ? undefined : 'transparent'}
          />
        </g>
      ) : null}
    </SvgFrame>
  );
}

export const ThermoCycleDiagramView = defineDomainVisualView(thermoCycleDiagramProfile, ThermoCycleDrawing);
