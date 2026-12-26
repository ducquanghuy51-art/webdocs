'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { GridSlideLayout } from '../../../../layouts/grid';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { contentParts, isEmphasized } from '../content';
import { agendaRoadmapProfile } from './profile';

export type SlideAgendaRoadmapTemplateProps = TemplateProps<'slide', 'agenda-roadmap'>;

/** Đến bốn chặng: cột đứng theo chiều đọc. Năm, sáu chặng: hai cột. Chặng `emphasis` là điểm nhấn. */
function AgendaRoadmapBody({ agenda, durationLabel }: SlideAgendaRoadmapTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const columns = agenda.length <= 4;

  const items = agenda.map((item, index) => {
    const { title, detail } = contentParts(item);
    const duration = typeof item === 'string' ? undefined : item.durationLabel;
    const strong = isEmphasized(item);
    const number = (
      <span
        data-theme-role={strong ? 'accent' : 'textSecondary'}
        style={{
          fontFamily: theme.fonts.display,
          fontSize: columns ? textSizes.display : textSizes.title,
          lineHeight: 1,
          color: strong ? colors.accent : colors.textSecondary,
          minWidth: '1.5ch',
        }}
      >
        {index + 1}
      </span>
    );
    const content = (
      <div
        data-item={index + 1}
        data-emphasis={strong || undefined}
        style={{
          display: 'flex',
          flexDirection: columns ? 'column' : 'row',
          alignItems: columns ? 'stretch' : 'baseline',
          gap: spacing[16],
          height: '100%',
          minHeight: columns ? 320 : undefined,
          boxSizing: 'border-box',
          padding: columns ? `${spacing[24]}px ${spacing[16]}px` : `${spacing[12]}px ${spacing[16]}px`,
          borderTop: `${theme.stroke.emphasis}px solid ${strong ? colors.accent : colors.borderStrong}`,
          backgroundColor: strong ? colors.accentSoft : undefined,
        }}
      >
        {number}
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[8], flex: 1, minWidth: 0 }}>
          <SlideRichMathText
            content={title}
            lineHeight={1.3}
            style={{ fontSize: columns ? textSizes.subtitle : textSizes.body, fontWeight: 600 }}
          />
          {detail ? (
            <SlideRichMathText
              content={detail}
              lineHeight={1.4}
              style={{ fontSize: columns ? Math.round(textSizes.body * 0.88) : textSizes.label + 3, color: colors.textSecondary }}
            />
          ) : null}
          {duration ? (
            <div style={{ marginTop: columns ? 'auto' : 0, paddingTop: columns ? spacing[16] : 0, fontSize: textSizes.label + 2, color: colors.textSecondary }}>
              {duration}
            </div>
          ) : null}
        </div>
      </div>
    );
    return { id: `${index}-${title}`, content };
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[columns ? 32 : 16] }}>
      <GridSlideLayout items={items} columns={columns ? (agenda.length as 2 | 3 | 4) : 2} gap={columns ? 24 : 16} style={{ height: 'auto' }} />
      {durationLabel ? (
        <div style={{ textAlign: 'right', fontSize: textSizes.body, fontWeight: 600 }}>{durationLabel}</div>
      ) : null}
    </div>
  );
}

export const SlideAgendaRoadmapTemplate = defineSlideTemplate(agendaRoadmapProfile, AgendaRoadmapBody);
