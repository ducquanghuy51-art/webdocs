import React from 'react';
import type {CorePrimitiveProps, PrimitiveItem} from '@webdocs/domain-visuals/contracts';
import {BlockFigure, revealStyle, useBlockProgress, useBlockType} from '../typography/blockFrame';
import {Badge, ItemText, Rich, useCardStyle, useItemProgress, type ItemTiming} from './shared';

export type VideoMatrixQuadrant2x2Props = CorePrimitiveProps<'video', 'MatrixQuadrant2x2'>;

/** Bốn ô theo hai trục: trên trái, trên phải, dưới trái, dưới phải. */
export const VideoMatrixQuadrant2x2: React.FC<VideoMatrixQuadrant2x2Props> = ({
  quadrants,
  xAxisLabel,
  yAxisLabel,
  title,
  caption,
  delayFrames = 0,
  staggerFrames = 8,
  durationFrames = 18,
  animate = true,
  className,
  style,
}) => {
  const {theme, type, space} = useBlockType();
  const progress = useBlockProgress({delayFrames, durationFrames, animate});
  const timing = {delayFrames, staggerFrames, durationFrames, animate};
  const axis: React.CSSProperties = {fontSize: type.label, fontWeight: 600, color: theme.colors.textSecondary};

  return (
    <BlockFigure title={title} caption={caption} progress={progress} className={className} style={style}>
      <div style={{display: 'flex', flexDirection: 'column', gap: space(12)}}>
        {yAxisLabel ? (
          <div style={{...axis, display: 'flex', gap: '0.4em'}}>
            <span aria-hidden="true">↑</span>
            <Rich text={yAxisLabel} />
          </div>
        ) : null}
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: space(16)}}>
          {quadrants.map((cell, index) => (
            <Cell key={cell.id ?? index} cell={cell} index={index} timing={timing} />
          ))}
        </div>
        {xAxisLabel ? (
          <div style={{...axis, display: 'flex', justifyContent: 'flex-end', gap: '0.4em'}}>
            <Rich text={xAxisLabel} />
            <span aria-hidden="true">→</span>
          </div>
        ) : null}
      </div>
    </BlockFigure>
  );
};

const Cell: React.FC<{cell: PrimitiveItem; index: number; timing: ItemTiming}> = ({cell, index, timing}) => {
  const {theme, type, space} = useBlockType();
  const card = useCardStyle();
  const progress = useItemProgress(timing, index);
  const series = theme.colors.series[index % theme.colors.series.length] ?? theme.colors.accent;

  return (
    <div
      data-emphasis={cell.emphasis || undefined}
      style={{...card(cell.emphasis, series), padding: space(24), fontSize: type.body, ...revealStyle(progress)}}
    >
      {cell.badge ? <Badge text={cell.badge} color={series} /> : null}
      <ItemText title={cell.title} detail={cell.detail} />
    </div>
  );
};
