import React from 'react';
import type {CorePrimitiveProps} from '@webdocs/domain-visuals/contracts';
import {VideoRichMathText} from '../typography/VideoRichMathText';
import {BlockFigure, revealStyle, useBlockProgress, useBlockType} from '../typography/blockFrame';

export type VideoBeforeAfterCompareProps = CorePrimitiveProps<'video', 'BeforeAfterCompare'>;

/** Hai trạng thái cạnh nhau (khung dọc thì xếp chồng); phần "sau" hiện sau và mang màu nhấn. */
export const VideoBeforeAfterCompare: React.FC<VideoBeforeAfterCompareProps> = ({
  before,
  after,
  beforeLabel = 'Trước',
  afterLabel = 'Sau',
  title,
  caption,
  staggerFrames = 18,
  animate = true,
  delayFrames = 0,
  durationFrames = 18,
  className,
  style,
}) => {
  const {theme, type, space, portrait} = useBlockType();
  const first = useBlockProgress({delayFrames, durationFrames, animate});
  const second = useBlockProgress({delayFrames: delayFrames + staggerFrames, durationFrames, animate});

  const panel = (label: string, content: React.ReactNode, progress: number, accent: boolean) => (
    <div
      style={{
        minWidth: 0,
        paddingTop: space(12),
        borderTop: `${theme.stroke.emphasis}px solid ${accent ? theme.colors.accent : theme.colors.border}`,
        ...revealStyle(progress),
      }}
    >
      <div
        style={{
          fontSize: type.label,
          fontWeight: 600,
          color: accent ? theme.colors.accent : theme.colors.textSecondary,
          marginBottom: space(8),
        }}
      >
        {label}
      </div>
      <div style={{fontSize: type.body, lineHeight: theme.lineHeights.body}}>
        {typeof content === 'string' ? <VideoRichMathText content={content} animation="none" /> : content}
      </div>
    </div>
  );

  return (
    <BlockFigure title={title} caption={caption} progress={first} className={className} style={style}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: portrait ? '1fr' : 'repeat(2, minmax(0, 1fr))',
          gap: space(32),
        }}
      >
        {panel(beforeLabel, before, first, false)}
        {panel(afterLabel, after, second, true)}
      </div>
    </BlockFigure>
  );
};
