'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { defineCoverTemplate } from '../cover-template';
import { sectionDividerProfile } from './profile';

export type SlideSectionDividerTemplateProps = TemplateProps<'slide', 'section-divider'>;

/** Số hiệu phần cỡ rất lớn là điểm nhấn; tên phần và lời dẫn đứng cạnh. */
function SectionDividerBody({ sectionNumber, title, subtitle, lead, courseLabel, durationLabel }: SlideSectionDividerTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const numberScale = sectionNumber.length <= 2 ? 3.4 : sectionNumber.length <= 3 ? 2.6 : 1.9;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: spacing[64] }}>
      <div
        style={{
          flexShrink: 0,
          minWidth: '28%',
          textAlign: 'center',
          fontFamily: theme.fonts.display,
          fontWeight: theme.fonts.displayWeight,
          fontSize: Math.round(textSizes.display * numberScale),
          lineHeight: 1,
          color: colors.accent,
          fontVariantNumeric: 'lining-nums',
        }}
      >
        {sectionNumber}
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: spacing[24],
          minWidth: 0,
          padding: `${spacing[24]}px 0 ${spacing[24]}px ${spacing[64]}px`,
          borderLeft: `${theme.stroke.grid}px solid ${colors.borderStrong}`,
        }}
      >
        {courseLabel ? <div style={{ fontSize: textSizes.label + 4, fontWeight: 600, color: colors.textSecondary }}>{courseLabel}</div> : null}
        <h1
          style={{
            margin: 0,
            fontFamily: theme.fonts.display,
            fontWeight: theme.fonts.displayWeight,
            fontSize: title.length <= 28 ? textSizes.display : Math.round(textSizes.display * 0.76),
            lineHeight: theme.lineHeights.display,
            letterSpacing: theme.letterSpacing.display,
            textWrap: 'balance',
          }}
        >
          <SlideRichMathText content={title} lineHeight={theme.lineHeights.display} />
        </h1>
        {subtitle ? <SlideRichMathText content={subtitle} lineHeight={1.4} style={{ fontSize: textSizes.subtitle }} /> : null}
        {lead ? (
          <SlideRichMathText content={lead} style={{ fontSize: textSizes.body, color: colors.textSecondary }} lineHeight={1.5} />
        ) : null}
        {durationLabel ? <div style={{ fontSize: textSizes.label + 4, color: colors.textSecondary }}>{durationLabel}</div> : null}
      </div>
    </div>
  );
}

export const SlideSectionDividerTemplate = defineCoverTemplate(sectionDividerProfile, SectionDividerBody);
