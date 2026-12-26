'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { FocusSlideLayout } from '../../../../layouts/focus';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { TemplateStep } from '../../shared/TemplateStep';
import { defineCoverTemplate } from '../cover-template';
import { narrativeHookProfile } from './profile';

export type SlideNarrativeHookTemplateProps = TemplateProps<'slide', 'narrative-hook'>;

/** Câu hỏi là nhân vật chính; con số (nếu có) hiện ở bước sau để làm câu hỏi đáng hỏi. */
function NarrativeHookBody({ title, subtitle, question, lead, statistic }: SlideNarrativeHookTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const length = question.length;
  const scale = length <= 40 ? 1 : length <= 100 ? 0.82 : 0.66;
  /** Không có con số thì câu hỏi được cả bề ngang nên lớn thêm một nấc. */
  const questionSize = Math.round(textSizes.display * (statistic ? scale : scale * 1.12));

  const hook = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[32] }}>
      <h1 style={{ margin: 0, fontSize: textSizes.subtitle, fontWeight: 600, color: colors.textSecondary }}>
        <SlideRichMathText content={title} lineHeight={1.3} style={{ color: colors.textSecondary }} />
        {subtitle ? <SlideRichMathText content={subtitle} lineHeight={1.4} style={{ fontSize: textSizes.label, color: colors.textSecondary, fontWeight: 400 }} /> : null}
      </h1>
      <SlideRichMathText
        content={question}
        lineHeight={1.25}
        style={{ fontFamily: theme.fonts.display, fontWeight: theme.fonts.displayWeight, fontSize: questionSize, textWrap: 'balance' }}
      />
      {lead ? <SlideRichMathText content={lead} lineHeight={1.5} style={{ fontSize: textSizes.body, color: colors.textSecondary, textWrap: 'pretty' }} /> : null}
    </div>
  );

  const figure = statistic ? (
    <TemplateStep order={1}>
      <div
        style={{
          borderTop: `${theme.stroke.emphasis}px solid ${colors.accent}`,
          backgroundColor: colors.surface,
          borderRadius: theme.radius.md,
          padding: spacing[32],
          display: 'flex',
          flexDirection: 'column',
          gap: spacing[12],
        }}
      >
        <div style={{ fontFamily: theme.fonts.display, lineHeight: 1, color: colors.accent, fontVariantNumeric: 'lining-nums' }}>
          <span style={{ fontSize: Math.round(textSizes.display * (statistic.value.length <= 2 ? 1.8 : statistic.value.length <= 5 ? 1.3 : 0.9)) }}>{statistic.value}</span>
          {statistic.unit ? <span style={{ fontSize: textSizes.title, marginLeft: spacing[8] }}>{statistic.unit}</span> : null}
        </div>
        {statistic.label ? <SlideRichMathText content={statistic.label} lineHeight={1.35} style={{ fontSize: textSizes.body, fontWeight: 600 }} /> : null}
        {statistic.detail ? (
          <SlideRichMathText content={statistic.detail} lineHeight={1.4} style={{ fontSize: textSizes.label + 3, color: colors.textSecondary }} />
        ) : null}
      </div>
    </TemplateStep>
  ) : null;

  return <FocusSlideLayout focus={hook} aside={figure} ratio={[7, 4]} gap={48} style={{ height: 'auto', alignItems: 'center' }} />;
}

export const SlideNarrativeHookTemplate = defineCoverTemplate(narrativeHookProfile, NarrativeHookBody);
