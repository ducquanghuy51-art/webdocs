'use client';

import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';
import { SlideBlockStep } from '../surfaces/slide-step';

export type SlideQuoteBlockProps = CorePrimitiveProps<'slide', 'QuoteBlock'>;

/** Câu trích lớn trên slide, kèm người nói và nguồn. */
export function SlideQuoteBlock({
  quote,
  author,
  source,
  align = 'left',
  stepSync,
  activeStep,
  printMode,
  morphId,
  className = '',
  style,
}: SlideQuoteBlockProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const centered = align === 'center';
  return (
    <SlideBlockStep stepSync={stepSync} activeStep={activeStep} printMode={printMode} morphId={morphId}>
      <figure
        data-primitive="slide-quote-block"
        className={`w-full flex flex-col ${centered ? 'items-center text-center' : 'items-start text-left'} ${className}`}
        style={{
          margin: 0,
          boxSizing: 'border-box',
          gap: spacing[12],
          padding: `${spacing[24]}px ${spacing[32]}px`,
          backgroundColor: colors.surface,
          border: `1px ${theme.stroke.borderStyle} ${colors.border}`,
          borderRadius: theme.radius.md,
          color: colors.textPrimary,
          fontFamily: theme.fonts.body,
          ...style,
        }}
      >
        <span aria-hidden="true" className="select-none" style={{ color: colors.accent, fontFamily: theme.fonts.display, fontSize: textSizes.title, lineHeight: 0.8 }}>
          “
        </span>
        <blockquote style={{ margin: 0, fontFamily: theme.fonts.display, fontSize: textSizes.subtitle, lineHeight: 1.45 }}>{quote}</blockquote>
        {(author || source) && (
          <figcaption
            className={`w-full flex flex-wrap items-baseline ${centered ? 'justify-center' : 'justify-between'}`}
            style={{ gap: spacing[12], paddingTop: spacing[12], borderTop: `1px solid ${colors.border}`, fontSize: textSizes.label }}
          >
            {author && <cite style={{ fontStyle: 'normal', fontWeight: 600 }}>— {author}</cite>}
            {source && <span style={{ color: colors.textSecondary, fontSize: textSizes.caption }}>{source}</span>}
          </figcaption>
        )}
      </figure>
    </SlideBlockStep>
  );
}
