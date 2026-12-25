import React, {useMemo} from 'react';
import type {CorePrimitiveProps} from '@webdocs/domain-visuals/contracts';
import {parseRichMathTokens} from '@webdocs/domain-visuals/typography';
import {Latex} from './Latex';
import {useBlockProgress, useBlockType} from './blockFrame';

export {parseRichMathTokens};
export type {RichMathToken, RichMathTokenKind} from '@webdocs/domain-visuals/typography';

export type VideoRichMathTextProps = CorePrimitiveProps<'video', 'RichMathText'>;

/**
 * Chữ thường xen `$…$`, `$$…$$`, `**đậm**`, `==nổi bật==`. Không nhận màu: khối chứa đổi màu chữ
 * qua `style.color`, đổi màu phần nổi bật qua biến CSS `--video-highlight`.
 */
export const VideoRichMathText: React.FC<VideoRichMathTextProps> = ({
  content,
  align = 'left',
  textSize = 'body',
  lineHeight,
  animation = 'fade',
  animate = true,
  delayFrames,
  durationFrames = 22,
  className,
  style,
}) => {
  const {theme, type} = useBlockType();
  const tokens = useMemo(() => parseRichMathTokens(content), [content]);
  const progress = useBlockProgress({
    delayFrames,
    durationFrames,
    animate: animate && animation !== 'none',
  });
  const fontSize = type[textSize];
  const highlight = `var(--video-highlight, ${theme.colors.accent})`;

  return (
    <div
      className={className}
      style={{
        fontFamily: theme.fonts.body,
        fontSize,
        lineHeight: lineHeight ?? theme.lineHeights.body,
        textWrap: 'pretty',
        color: theme.colors.textPrimary,
        textAlign: align,
        opacity: progress,
        transform:
          animation === 'mask-up' && progress < 1
            ? `translateY(${((1 - progress) * 14).toFixed(2)}px)`
            : undefined,
        ...style,
      }}
    >
      {tokens.map((token, index) => {
        switch (token.kind) {
          case 'display-math':
            return (
              <div key={index} style={{margin: '0.4em 0', textAlign: 'center'}}>
                <Latex
                  latex={token.content}
                  displayMode
                  fontSize={Math.round(fontSize * 1.12)}
                  color="inherit"
                />
              </div>
            );
          case 'inline-math':
            return (
              <span key={index} style={{display: 'inline-flex', verticalAlign: 'baseline', margin: '0 2px'}}>
                <Latex latex={token.content} fontSize="inherit" inlineScale={0.94} color="inherit" />
              </span>
            );
          case 'bold':
            return (
              <strong key={index} style={{fontWeight: 600}}>
                {token.content}
              </strong>
            );
          case 'highlight':
            return (
              <span
                key={index}
                style={{
                  fontWeight: 600,
                  color: highlight,
                  backgroundColor: theme.colors.highlightSoft,
                  padding: '0 0.22em',
                  borderRadius: theme.radius.sm,
                }}
              >
                {token.content}
              </span>
            );
          default:
            return <React.Fragment key={index}>{token.content}</React.Fragment>;
        }
      })}
    </div>
  );
};
