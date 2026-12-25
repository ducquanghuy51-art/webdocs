import React from 'react';
import type {CorePrimitiveProps} from '@webdocs/domain-visuals/contracts';
import {BlockFigure, useBlockProgress, useBlockType} from '../typography/blockFrame';

export type VideoMediaFrameProps = CorePrimitiveProps<'video', 'MediaFrame'>;

/** Khung ảnh (`src` + `alt`) hoặc nội dung tùy ý (`children`), kèm chú thích và nguồn. */
export const VideoMediaFrame: React.FC<VideoMediaFrameProps> = ({
  src,
  alt,
  children,
  title,
  caption,
  source,
  aspectRatio = '16 / 9',
  fit = 'contain',
  animate = true,
  delayFrames,
  durationFrames,
  className,
  style,
}) => {
  const {theme, type} = useBlockType();
  const progress = useBlockProgress({delayFrames, durationFrames, animate});

  return (
    <BlockFigure title={title} caption={caption} progress={progress} className={className} style={style}>
      <div
        style={{
          width: '100%',
          aspectRatio,
          borderRadius: theme.radius.md,
          border: `1px solid ${theme.colors.border}`,
          backgroundColor: theme.colors.surface,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children ?? <img src={src} alt={alt} style={{width: '100%', height: '100%', objectFit: fit}} />}
      </div>
      {source ? (
        <div style={{fontSize: type.caption, color: theme.colors.textSecondary}}>Nguồn: {source}</div>
      ) : null}
    </BlockFigure>
  );
};
