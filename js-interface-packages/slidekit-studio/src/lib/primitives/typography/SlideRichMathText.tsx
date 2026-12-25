'use client';

import 'katex/dist/katex.min.css';
import React, { useMemo } from 'react';
import { parseRichMathTokens } from '@webdocs/domain-visuals/typography';
import { useSlideTheme } from '../../core/tokens';
import { renderKatexToHtml } from '../shared/utils';

export type SlideRichMathTextProps = {
  /** Mixed prose with `$inline$`, `$$display$$`, `**bold**`, and `==highlight==` markers. */
  content: string;
  fontSize?: number | string;
  lineHeight?: number;
  align?: React.CSSProperties['textAlign'];
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Renders mixed scientific prose with inline/display KaTeX, bold, and highlighted spans for SlideKit.
 */
export const SlideRichMathText: React.FC<SlideRichMathTextProps> = ({
  content,
  fontSize,
  lineHeight = 1.55,
  align = 'left',
  className,
  style,
}) => {
  const tokens = useMemo(() => parseRichMathTokens(content), [content]);
  const theme = useSlideTheme();

  return (
    <div
      className={className}
      data-primitive="slide-rich-math-text"
      style={{
        fontSize,
        lineHeight,
        textAlign: align,
        color: theme.colors.textPrimary,
        ...style,
      }}
    >
      {tokens.map((tok, idx) => {
        if (tok.kind === 'text') {
          return <React.Fragment key={idx}>{tok.content}</React.Fragment>;
        }
        if (tok.kind === 'bold') {
          return (
            <strong key={idx} style={{ fontWeight: 700, color: theme.colors.textPrimary }}>
              {tok.content}
            </strong>
          );
        }
        if (tok.kind === 'highlight') {
          return (
            <mark
              key={idx}
              style={{
                backgroundColor: theme.colors.accentSoft,
                color: theme.colors.accent,
                padding: '0.08em 0.32em',
                borderRadius: '0.25em',
                fontWeight: 600,
              }}
            >
              {tok.content}
            </mark>
          );
        }
        if (tok.kind === 'inline-math') {
          return (
            <span
              key={idx}
              style={{ display: 'inline-block', verticalAlign: 'middle' }}
              dangerouslySetInnerHTML={{ __html: renderKatexToHtml(tok.content, false).html }}
            />
          );
        }
        return (
          <div
            key={idx}
            style={{ margin: '0.5em 0', textAlign: 'center' }}
            dangerouslySetInnerHTML={{ __html: renderKatexToHtml(tok.content, true).html }}
          />
        );
      })}
    </div>
  );
};
