'use client';

import 'katex/dist/katex.min.css';
import React, { useMemo } from 'react';
import { parseRichMathTokens } from '@webdocs/domain-visuals/typography';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';
import { renderKatexToHtml } from '../shared/utils';

export type SlideRichMathTextProps = {
  /** Mixed prose with `$inline$`, `$$display$$`, `**bold**`, and `==highlight==` markers. */
  content: string;
  fontSize?: number | string;
  lineHeight?: number;
  surface?: PrimitiveSurface;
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
  surface = 'inherit',
  align = 'left',
  className,
  style,
}) => {
  const tokens = useMemo(() => parseRichMathTokens(content), [content]);
  const tokensCss = getEffectivePrimitiveTokens(surface);

  return (
    <div
      className={className}
      data-primitive="slide-rich-math-text"
      style={{
        fontSize,
        lineHeight,
        textAlign: align,
        color: tokensCss.inkPrimary,
        ...style,
      }}
    >
      {tokens.map((tok, idx) => {
        if (tok.kind === 'text') {
          return <React.Fragment key={idx}>{tok.content}</React.Fragment>;
        }
        if (tok.kind === 'bold') {
          return (
            <strong key={idx} style={{ fontWeight: 700, color: tokensCss.inkPrimary }}>
              {tok.content}
            </strong>
          );
        }
        if (tok.kind === 'highlight') {
          return (
            <mark
              key={idx}
              style={{
                backgroundColor: tokensCss.accentSoft,
                color: tokensCss.accent,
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
              dangerouslySetInnerHTML={{ __html: renderKatexToHtml(tok.content, false) }}
            />
          );
        }
        return (
          <div
            key={idx}
            style={{ margin: '0.5em 0', textAlign: 'center' }}
            dangerouslySetInnerHTML={{ __html: renderKatexToHtml(tok.content, true) }}
          />
        );
      })}
    </div>
  );
};
