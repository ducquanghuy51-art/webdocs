import React from 'react';
import type {CorePrimitiveProps} from '@webdocs/domain-visuals/contracts';
import {BlockFigure, revealStyle, useBlockProgress, useBlockType} from '../typography/blockFrame';
import {Badge, ItemText, useCardStyle, useItemProgress, type ItemTiming} from './shared';

export type VideoTimelineRailProps = CorePrimitiveProps<'video', 'TimelineRail'>;

/**
 * Các mốc trên một đường ray có chấm. Mặc định nằm ngang, khung dọc thì xếp từ trên xuống.
 */
export const VideoTimelineRail: React.FC<VideoTimelineRailProps> = ({
  items,
  orientation,
  title,
  caption,
  delayFrames = 0,
  staggerFrames = 8,
  durationFrames = 18,
  animate = true,
  className,
  style,
}) => {
  const {space, portrait} = useBlockType();
  const progress = useBlockProgress({delayFrames, durationFrames, animate});
  const horizontal = (orientation ?? (portrait ? 'vertical' : 'horizontal')) === 'horizontal';
  const timing = {delayFrames, staggerFrames, durationFrames, animate};

  return (
    <BlockFigure title={title} caption={caption} progress={progress} className={className} style={style}>
      <ol
        data-orientation={horizontal ? 'horizontal' : 'vertical'}
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          display: 'flex',
          flexDirection: horizontal ? 'row' : 'column',
          gap: horizontal ? space(16) : space(12),
        }}
      >
        {items.map((item, index) => (
          <Milestone
            key={item.id ?? index}
            item={item}
            index={index}
            last={index === items.length - 1}
            horizontal={horizontal}
            timing={timing}
          />
        ))}
      </ol>
    </BlockFigure>
  );
};

const Milestone: React.FC<{
  item: VideoTimelineRailProps['items'][number];
  index: number;
  last: boolean;
  horizontal: boolean;
  timing: ItemTiming;
}> = ({item, index, last, horizontal, timing}) => {
  const {theme, type, space} = useBlockType();
  const card = useCardStyle();
  const progress = useItemProgress(timing, index);
  const dot = space(16);
  const gap = horizontal ? space(16) : space(12);
  const line = theme.stroke.primary;
  const marker = (
    <span
      aria-hidden="true"
      style={{
        display: 'block',
        flexShrink: 0,
        boxSizing: 'border-box',
        width: dot,
        height: dot,
        borderRadius: '50%',
        border: `${line}px solid ${theme.colors.accent}`,
        backgroundColor: item.emphasis ? theme.colors.accent : theme.colors.background,
      }}
    />
  );
  // Đoạn ray nối tới chấm kế tiếp, kéo qua cả khoảng cách giữa hai mục.
  const segment: React.CSSProperties = horizontal
    ? {position: 'absolute', left: dot, right: -gap, top: (dot - line) / 2, height: line}
    : {position: 'absolute', top: dot, bottom: -gap, left: (dot - line) / 2, width: line};

  return (
    <li
      data-emphasis={item.emphasis || undefined}
      style={{
        flex: horizontal ? '1 1 0%' : undefined,
        minWidth: 0,
        display: 'flex',
        flexDirection: horizontal ? 'column' : 'row',
        gap: space(12),
        ...revealStyle(progress),
      }}
    >
      {horizontal ? (
        <TimeLabel item={item} />
      ) : null}
      <div
        style={{
          position: 'relative',
          flexShrink: 0,
          width: horizontal ? undefined : dot,
          height: horizontal ? dot : undefined,
          marginTop: horizontal ? undefined : space(16),
        }}
      >
        {marker}
        {last ? null : <span aria-hidden="true" style={{...segment, backgroundColor: theme.colors.border}} />}
      </div>
      <div style={{...card(item.emphasis), flex: '1 1 0%', fontSize: type.body}}>
        {horizontal ? null : <TimeLabel item={item} />}
        <ItemText title={item.title} detail={item.detail} />
      </div>
    </li>
  );
};

const TimeLabel: React.FC<{item: VideoTimelineRailProps['items'][number]}> = ({item}) => {
  const {theme, type, space} = useBlockType();
  return (
    <div style={{display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: space(8)}}>
      <span
        style={{
          fontSize: type.label,
          fontWeight: 600,
          fontVariantNumeric: 'tabular-nums',
          color: item.emphasis ? theme.colors.accent : theme.colors.textSecondary,
        }}
      >
        {item.time.normalize('NFC')}
      </span>
      {item.badge ? <Badge text={item.badge} color={theme.colors.accent} /> : null}
    </div>
  );
};
