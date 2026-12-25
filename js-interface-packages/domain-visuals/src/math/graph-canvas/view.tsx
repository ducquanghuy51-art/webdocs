import type { FC } from 'react';
import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { inkFromColor, inkOnFill } from '../../figure-colors.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { MathTextLabel } from '../shared/math-text-label.js';
import { graphCanvasProfile } from './catalog.js';
import { layoutGraphCanvas, weightText } from './layout.js';
import type { GraphCanvasData, GraphCanvasViewProps } from './types.js';

const Draw: FC<GraphCanvasData & DomainVisualDrawProps> = (props) => {
  const { theme, progress, width = 520, height = 300, title, className, idPrefix = 'gc', latexMode, description, nodes, edges } = props;
  const { colors, stroke } = theme;
  const arrowId = useSvgId('arrow', idPrefix);
  const latex = latexMode === 'svg-foreign-object';
  const layout = layoutGraphCanvas({ data: props, theme, width, height, hasTitle: Boolean(title), latex });
  const label = { fontSize: layout.labelSize, latexMode };

  return (
    <SvgFrame theme={theme} width={layout.width} height={layout.height} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} size={5} />
      </defs>
      {edges.map((edge, index) => {
        const { start, end, control, bend } = layout.arcs[index];
        const placed = layout.weights[index];
        const line = {
          'data-part': 'edge',
          stroke: edge.emphasis ? colors.highlight : colors.axis,
          strokeWidth: edge.emphasis ? stroke.emphasis : stroke.axis,
          markerEnd: edge.directed ? `url(#${arrowId})` : undefined,
        };
        return (
          <g key={`${edge.from}-${edge.to}`} opacity={0.25 + 0.75 * progress}>
            {bend === 0 ? (
              <line {...line} x1={start.x} y1={start.y} x2={end.x} y2={end.y} />
            ) : (
              <path {...line} fill="none" d={`M ${start.x} ${start.y} Q ${control.x} ${control.y} ${end.x} ${end.y}`} />
            )}
            {placed ? (
              <MathTextLabel
                {...label}
                part="edge-weight"
                x={placed.x}
                y={placed.y}
                text={weightText(edge.weight!)}
                fill={edge.emphasis ? inkFromColor(theme, colors.highlight) : colors.textPrimary}
                haloColor={colors.background}
              />
            ) : null}
          </g>
        );
      })}
      {nodes.map(({ id, label: name, emphasis }, index) => {
        const { x, y } = layout.spots[index];
        return (
          <g key={id}>
            <circle
              data-part="node"
              cx={x}
              cy={y}
              r={layout.radius}
              fill={emphasis ? colors.accent : colors.surface}
              stroke={emphasis ? colors.accent : colors.axis}
              strokeWidth={stroke.axis}
            />
            <MathTextLabel {...label} part="node-label" x={x} y={y} text={name ?? id} fill={emphasis ? inkOnFill(theme, colors.accent) : colors.textPrimary} />
          </g>
        );
      })}
    </SvgFrame>
  );
};

/** Đồ thị đỉnh và cạnh, có hướng hoặc vô hướng, kèm trọng số. */
export const GraphCanvasView: FC<GraphCanvasViewProps> = defineDomainVisualView(graphCanvasProfile, Draw);
