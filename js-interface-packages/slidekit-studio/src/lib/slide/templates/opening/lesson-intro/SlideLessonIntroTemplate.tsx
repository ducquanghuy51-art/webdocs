'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { FocusSlideLayout } from '../../../../layouts/focus';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { contentParts } from '../content';
import { defineCoverTemplate } from '../cover-template';
import { lessonIntroProfile } from './profile';

export type SlideLessonIntroTemplateProps = TemplateProps<'slide', 'lesson-intro'>;

/** Bìa bài học: tên bài cỡ lớn bên trái, mục tiêu trong khối nhấn duy nhất bên phải. */
function LessonIntroBody({
  title,
  subtitle,
  lessonNumber,
  courseLabel,
  subject,
  level,
  instructor,
  durationLabel,
  objectives,
  headings,
}: SlideLessonIntroTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const titleSize = title.length <= 28 ? textSizes.display : Math.round(textSizes.display * (title.length <= 40 ? 0.86 : 0.74));
  const context = [courseLabel, subject, level].filter(Boolean).join(' · ');
  const facts = [instructor, durationLabel].filter(Boolean);
  const dense = objectives.length > 3;
  /** Dòng thông tin phụ vẫn phải đọc được từ cuối lớp. */
  const meta = Math.round(textSizes.body * 0.88);

  const heading = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[24] }}>
      {lessonNumber || context ? (
        <div style={{ fontSize: meta, color: colors.textSecondary, lineHeight: 1.4 }}>
          {lessonNumber ? (
            <div style={{ fontSize: textSizes.subtitle, fontWeight: 600, color: colors.accent }}>{lessonNumber}</div>
          ) : null}
          {context}
        </div>
      ) : null}
      <h1
        style={{
          margin: 0,
          fontFamily: theme.fonts.display,
          fontWeight: theme.fonts.displayWeight,
          fontSize: titleSize,
          lineHeight: theme.lineHeights.display,
          letterSpacing: theme.letterSpacing.display,
          textWrap: 'balance',
        }}
      >
        <SlideRichMathText content={title} lineHeight={theme.lineHeights.display} />
      </h1>
      {subtitle ? (
        <SlideRichMathText content={subtitle} lineHeight={1.4} style={{ fontSize: textSizes.body, color: colors.textSecondary }} />
      ) : null}
      {facts.length > 0 ? (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: `${spacing[4]}px ${spacing[32]}px`,
            paddingTop: spacing[16],
            borderTop: `${theme.stroke.grid}px solid ${colors.border}`,
            fontSize: meta,
          }}
        >
          {facts.map((fact) => (
            <span key={fact}>{fact}</span>
          ))}
        </div>
      ) : null}
    </div>
  );

  const goals = (
    <div
      style={{
        backgroundColor: colors.surface,
        borderTop: `${theme.stroke.emphasis}px solid ${colors.accent}`,
        borderRadius: theme.radius.md,
        padding: `${spacing[dense ? 24 : 32]}px ${spacing[32]}px`,
        display: 'flex',
        flexDirection: 'column',
        gap: spacing[dense ? 16 : 24],
      }}
    >
      <div style={{ fontSize: meta, fontWeight: 600, color: colors.textSecondary }}>
        {headings?.objectives ?? 'Mục tiêu bài học'}
      </div>
      {objectives.map((item, index) => {
        const { title: name, detail } = contentParts(item);
        return (
          <div key={name} style={{ display: 'flex', gap: spacing[16], alignItems: 'baseline' }}>
            <span style={{ fontFamily: theme.fonts.display, fontSize: textSizes.subtitle, color: colors.accent, minWidth: '1ch' }}>
              {index + 1}
            </span>
            <div style={{ minWidth: 0 }}>
              <SlideRichMathText content={name} lineHeight={1.35} style={{ fontSize: dense ? meta : textSizes.body, textWrap: 'pretty' }} />
              {detail ? (
                <SlideRichMathText content={detail} lineHeight={1.4} style={{ fontSize: textSizes.caption, color: colors.textSecondary }} />
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );

  return <FocusSlideLayout focus={heading} aside={goals} ratio={[11, 10]} gap={48} style={{ height: 'auto', alignItems: 'center' }} />;
}

export const SlideLessonIntroTemplate = defineCoverTemplate(lessonIntroProfile, LessonIntroBody);
