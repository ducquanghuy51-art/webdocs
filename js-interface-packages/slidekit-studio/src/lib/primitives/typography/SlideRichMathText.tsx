'use client';

import 'katex/dist/katex.min.css';
import React, { useMemo } from 'react';
import { parseRichMathTokens } from '@webdocs/domain-visuals/typography';
import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';
import { renderKatexToHtml } from '../shared/utils';
import { SlideBlockStep } from '../surfaces/slide-step';

export type SlideRichMathTextProps = CorePrimitiveProps<'slide', 'RichMathText'>;

/** Chữ thường xen `$…$`, `$$…$$`, `**đậm**`, `==nổi bật==`. Không đặt `textSize` thì theo cỡ của nơi chứa. */
export function SlideRichMathText({
  content,
  textSize,
  lineHeight = 1.55,
  align = 'left',
  className,
  style,
  stepSync,
  activeStep,
  printMode,
  morphId,
}: SlideRichMathTextProps) {
  const tokens = useMemo(() => parseRichMathTokens(content), [content]);
  const theme = useSlideTheme();

  return (
    <SlideBlockStep stepSync={stepSync} activeStep={activeStep} printMode={printMode} morphId={morphId}>
      <div
        className={className}
        data-primitive="slide-rich-math-text"
        style={{
          fontSize: textSize ? theme.textSizes[textSize] : undefined,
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
    </SlideBlockStep>
  );
}
