import React from 'react';
import type {CorePrimitiveProps} from '@webdocs/domain-visuals/contracts';
import {VideoRichMathText} from './VideoRichMathText';
import {revealStyle, useBlockProgress, useBlockType} from './blockFrame';

export type VideoQuoteBlockProps = CorePrimitiveProps<'video', 'QuoteBlock'>;

/** Câu trích có vạch nhấn bên trái, kèm người nói và nguồn. */
export const VideoQuoteBlock: React.FC<VideoQuoteBlockProps> = ({
  quote,
  author,
  source,
  staggerFrames = 10,
  animate = true,
  delayFrames = 0,
  durationFrames = 22,
  className,
  style,
}) => {
  const {theme, type, space} = useBlockType();
  const progress = useBlockProgress({delayFrames, durationFrames, animate});
  const credit = useBlockProgress({delayFrames: delayFrames + staggerFrames, durationFrames, animate});

  return (
    <figure
      className={className}
      style={{
        margin: 0,
        paddingLeft: space(32),
        borderLeft: `${theme.stroke.emphasis}px solid ${theme.colors.accent}`,
        fontFamily: theme.fonts.body,
        color: theme.colors.textPrimary,
        ...revealStyle(progress),
        ...style,
      }}
    >
      <blockquote
        style={{
          margin: 0,
          maxWidth: `${theme.measureCh}ch`,
          fontFamily: theme.fonts.display,
          fontSize: type.subtitle,
          lineHeight: theme.lineHeights.heading,
          textWrap: 'balance',
        }}
      >
        {typeof quote === 'string' ? (
          <VideoRichMathText
            content={quote}
            animation="none"
            textSize="subtitle"
            style={{fontFamily: 'inherit', lineHeight: 'inherit'}}
          />
        ) : (
          quote
        )}
      </blockquote>
      {author || source ? (
        <figcaption style={{marginTop: space(16), fontSize: type.caption, opacity: credit}}>
          {author ? <span style={{fontWeight: 600}}>{author}</span> : null}
          {source ? (
            <span style={{color: theme.colors.textSecondary}}>
              {author ? ' · ' : ''}
              {source}
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
};
