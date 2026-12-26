'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { TemplateStep } from '../../shared/TemplateStep';
import { keyTakeawayQuoteProfile } from './profile';

export type SlideKeyTakeawayQuoteTemplateProps = TemplateProps<'slide', 'key-takeaway-quote'>;

/** Một câu cỡ lớn là tất cả; ý nghĩa trong bài hiện sau. */
function KeyTakeawayQuoteBody({ quote, author, context }: SlideKeyTakeawayQuoteTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const scale = quote.length <= 60 ? 0.95 : quote.length <= 130 ? 0.74 : 0.56;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[32] }}>
      <figure style={{ margin: 0, borderLeft: `${theme.stroke.emphasis}px solid ${colors.accent}`, paddingLeft: spacing[48] }}>
        <blockquote style={{ margin: 0 }}>
          <SlideRichMathText
            content={quote}
            lineHeight={1.3}
            style={{ fontFamily: theme.fonts.display, fontWeight: theme.fonts.displayWeight, fontSize: Math.round(textSizes.display * scale), textWrap: 'balance' }}
          />
        </blockquote>
        {author ? (
          <figcaption style={{ marginTop: spacing[24], fontSize: textSizes.subtitle, color: colors.textSecondary }}>— {author}</figcaption>
        ) : null}
      </figure>
      {context ? (
        <TemplateStep order={1}>
          <SlideRichMathText content={context} lineHeight={1.5} style={{ fontSize: textSizes.body, color: colors.textSecondary, textWrap: 'pretty' }} />
        </TemplateStep>
      ) : null}
    </div>
  );
}

export const SlideKeyTakeawayQuoteTemplate = defineSlideTemplate(keyTakeawayQuoteProfile, KeyTakeawayQuoteBody);
