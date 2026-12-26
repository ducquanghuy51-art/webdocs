import React from 'react';
import type {CorePrimitiveProps, PrimitiveItem} from '@webdocs/domain-visuals/contracts';
import {toRgba, useSvgId} from '@lib/core';
import {BlockFigure, useBlockProgress, useBlockType} from '../typography/blockFrame';
import {Badge, ItemText, Rich, useCardStyle, useItemProgress, type ItemTiming} from './shared';

export type VideoCycleRadialDiagramProps = CorePrimitiveProps<'video', 'CycleRadialDiagram'>;

/** Các giai đoạn xếp quanh vòng tròn theo chiều kim đồng hồ, nối bằng cung có mũi tên. */
export const VideoCycleRadialDiagram: React.FC<VideoCycleRadialDiagramProps> = ({
  nodes,
  centerLabel,
  size,
  title,
  caption,
  delayFrames = 0,
  staggerFrames = 8,
  durationFrames = 18,
  animate = true,
  className,
  style,
}) => {
  const {theme, type, portrait} = useBlockType();
  const progress = useBlockProgress({delayFrames, durationFrames, animate});
  const arrowId = useSvgId('cycle-arrow');
  const side = size ?? Math.round((portrait ? 940 : 800) * type.unit);
  const count = nodes.length;
  const center = side / 2;
  const step = (Math.PI * 2) / Math.max(1, count);
  const radius = side * 0.36;
  // Thu nút lại cho tới khi mọi cặp tách nhau theo ít nhất một chiều.
  const spots = nodes.map((_, index) => {
    const angle = -Math.PI / 2 + index * step;
    return {x: center + Math.cos(angle) * radius, y: center + Math.sin(angle) * radius};
  });
  const fit = spots.reduce(
    (scale, a, i) =>
      spots.slice(i + 1).reduce(
        (least, b) => Math.min(least, 0.94 * Math.max(Math.abs(a.x - b.x) / (side * 0.29), Math.abs(a.y - b.y) / (side * 0.2))),
        scale,
      ),
    1,
  );
  const width = Math.round(side * 0.29 * fit);
  const height = Math.round(side * 0.2 * fit);
  const gap = Math.min(step * 0.38, Math.atan(Math.max(width, height) / 2 / radius) + 0.04);
  const point = (angle: number) => `${center + Math.cos(angle) * radius} ${center + Math.sin(angle) * radius}`;
  const timing = {delayFrames, staggerFrames, durationFrames, animate};

  return (
    <BlockFigure title={title} caption={caption} progress={progress} className={className} style={style}>
      <svg
        viewBox={`0 0 ${side} ${side}`}
        width={side}
        height={side}
        role="img"
        aria-label={(title ?? centerLabel ?? 'Chu trình').normalize('NFC')}
        style={{display: 'block', maxWidth: '100%', height: 'auto', margin: '0 auto', overflow: 'visible'}}
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={theme.colors.accent} />
          </marker>
        </defs>
        {count > 1
          ? nodes.map((node, index) => {
              const from = -Math.PI / 2 + index * step + gap;
              const to = -Math.PI / 2 + (index + 1) * step - gap;
              return (
                <path
                  key={node.id ?? index}
                  d={`M ${point(from)} A ${radius} ${radius} 0 0 1 ${point(to)}`}
                  fill="none"
                  stroke={toRgba(theme.colors.accent, 0.7)}
                  strokeWidth={theme.stroke.primary}
                  markerEnd={`url(#${arrowId})`}
                />
              );
            })
          : null}
        {centerLabel ? (
          <foreignObject
            x={center - radius * 0.55}
            y={center - radius * 0.35}
            width={radius * 1.1}
            height={radius * 0.7}
            style={{overflow: 'visible'}}
          >
            <div
              style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                fontFamily: theme.fonts.display,
                fontWeight: theme.fonts.displayWeight,
                fontSize: type.body,
                lineHeight: theme.lineHeights.heading,
                color: theme.colors.textPrimary,
              }}
            >
              <Rich text={centerLabel} align="center" />
            </div>
          </foreignObject>
        ) : null}
        {nodes.map((node, index) => (
            <Node
              key={node.id ?? index}
              node={node}
              index={index}
              x={Math.round(spots[index]!.x - width / 2)}
              y={Math.round(spots[index]!.y - height / 2)}
              width={width}
              height={height}
              compact={count > 3}
              timing={timing}
            />
        ))}
      </svg>
    </BlockFigure>
  );
};

const Node: React.FC<{
  node: PrimitiveItem;
  index: number;
  x: number;
  y: number;
  width: number;
  height: number;
  compact: boolean;
  timing: ItemTiming;
}> = ({node, index, x, y, width, height, compact, timing}) => {
  const {theme, type} = useBlockType();
  const card = useCardStyle();
  const progress = useItemProgress(timing, index);
  const series = theme.colors.series[index % theme.colors.series.length] ?? theme.colors.accent;

  return (
    <foreignObject data-node="true" x={x} y={y} width={width} height={height} style={{overflow: 'visible'}}>
      <div
        data-emphasis={node.emphasis || undefined}
        style={{
          ...card(node.emphasis, series),
          gap: 0,
          minHeight: '100%',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 8 * type.unit,
          fontFamily: theme.fonts.body,
          fontSize: type.label,
          color: theme.colors.textPrimary,
          opacity: progress,
        }}
      >
        {node.badge ? <Badge text={node.badge} color={series} /> : null}
        <ItemText title={node.title} detail={node.detail} align="center" compact={compact} />
      </div>
    </foreignObject>
  );
};
