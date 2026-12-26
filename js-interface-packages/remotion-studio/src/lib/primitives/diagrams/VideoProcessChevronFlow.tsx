import React from 'react';
import type {CorePrimitiveProps, PrimitiveItem} from '@webdocs/domain-visuals/contracts';
import {BlockFigure, revealStyle, useBlockProgress, useBlockType} from '../typography/blockFrame';
import {Badge, ItemText, useCardStyle, useItemProgress, type ItemTiming} from './shared';

export type VideoProcessChevronFlowProps = CorePrimitiveProps<'video', 'ProcessChevronFlow'>;

/**
 * Các bước nối tiếp có mũi nối. Bước không có `badge` được đánh số. Mặc định nằm ngang,
 * khung dọc thì xếp từ trên xuống.
 */
export const VideoProcessChevronFlow: React.FC<VideoProcessChevronFlowProps> = ({
  steps,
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
          alignItems: 'stretch',
          gap: space(8),
        }}
      >
        {steps.map((step, index) => (
          <Step
            key={step.id ?? index}
            step={step}
            index={index}
            last={index === steps.length - 1}
            horizontal={horizontal}
            timing={timing}
          />
        ))}
      </ol>
    </BlockFigure>
  );
};

const Step: React.FC<{
  step: PrimitiveItem;
  index: number;
  last: boolean;
  horizontal: boolean;
  timing: ItemTiming;
}> = ({step, index, last, horizontal, timing}) => {
  const {theme, type, space} = useBlockType();
  const card = useCardStyle();
  const progress = useItemProgress(timing, index);
  const size = space(24);

  return (
    <li
      data-emphasis={step.emphasis || undefined}
      style={{
        flex: horizontal ? '1 1 0%' : undefined,
        minWidth: 0,
        display: 'flex',
        flexDirection: horizontal ? 'row' : 'column',
        alignItems: 'center',
        gap: space(8),
        ...revealStyle(progress),
      }}
    >
      <div style={{...card(step.emphasis), alignSelf: 'stretch', flex: '1 1 0%', fontSize: type.body}}>
        <Badge text={step.badge ?? String(index + 1).padStart(2, '0')} color={theme.colors.accent} />
        <ItemText title={step.title} detail={step.detail} />
      </div>
      {last ? null : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke={theme.colors.accent}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{flexShrink: 0, transform: horizontal ? undefined : 'rotate(90deg)'}}
        >
          <path d="M9 5l7 7-7 7" />
        </svg>
      )}
    </li>
  );
};
