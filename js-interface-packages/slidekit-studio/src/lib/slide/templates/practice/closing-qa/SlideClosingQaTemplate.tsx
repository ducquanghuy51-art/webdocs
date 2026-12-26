'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SplitSlideLayout } from '../../../../layouts/split';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { isSparse, SparseStage } from '../../shared/SparseStage';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { TemplateStep } from '../../shared/TemplateStep';
import { BlockLabel, Marker } from '../parts';
import { closingQaProfile } from './profile';

export type SlideClosingQaTemplateProps = TemplateProps<'slide', 'closing-qa'>;

/** Thông điệp và người giảng bên trái, câu hỏi hiện lần lượt bên phải. */
function ClosingQaBody({ questions, lead, instructor, instructorRole, contact, headings }: SlideClosingQaTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const dense = questions.length > 2;
  const size = dense ? textSizes.label + 4 : textSizes.body;
  const hasAside = Boolean(lead || instructor || instructorRole || contact);

  const asked = questions.map((entry) => (typeof entry === 'string' ? { question: entry, hint: undefined, badge: undefined } : entry));
  if (!hasAside && isSparse(asked.length, asked.flatMap((item) => [item.question, item.hint]))) {
    return (
      <SparseStage
        label={headings?.questions ?? 'Câu hỏi thảo luận'}
        items={asked.map((item) => ({ mark: item.badge ?? '?', title: item.question, detail: item.hint }))}
      />
    );
  }

  const list = (
    <div>
      <BlockLabel>{headings?.questions ?? 'Câu hỏi thảo luận'}</BlockLabel>
      <ol style={{ margin: `${spacing[12]}px 0 0`, padding: 0, listStyle: 'none' }}>
        {questions.map((entry, index) => {
          const item = typeof entry === 'string' ? { question: entry, hint: undefined, badge: undefined } : entry;
          return (
            <li key={index} style={{ borderTop: `${theme.stroke.grid}px solid ${colors.border}`, padding: `${spacing[dense ? 12 : 16]}px 0` }}>
              <TemplateStep order={index + 1}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: spacing[16] }}>
                  <Marker size={textSizes.label}>{item.badge ?? index + 1}</Marker>
                  <div style={{ minWidth: 0 }}>
                    <SlideRichMathText content={item.question} lineHeight={1.4} style={{ fontSize: size, fontWeight: 600 }} />
                    {item.hint ? <SlideRichMathText content={item.hint} lineHeight={1.45} style={{ marginTop: spacing[4], fontSize: textSizes.label + 1, color: colors.textSecondary }} /> : null}
                  </div>
                </div>
              </TemplateStep>
            </li>
          );
        })}
      </ol>
    </div>
  );

  if (!hasAside) return list;

  return (
    <SplitSlideLayout
      ratio={[5, 6]}
      gap={48}
      align="stretch"
      style={{ height: '100%' }}
      primary={
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: spacing[32], height: '100%' }}>
          {lead ? (
            <div style={{ borderTop: `${theme.stroke.emphasis}px solid ${colors.accent}`, paddingTop: spacing[16] }}>
              <SlideRichMathText
                content={lead}
                lineHeight={1.35}
                style={{ fontFamily: theme.fonts.display, fontWeight: theme.fonts.displayWeight, fontSize: lead.length > 70 ? textSizes.subtitle + 2 : textSizes.subtitle + 8 }}
              />
            </div>
          ) : (
            <div />
          )}
          {instructor || instructorRole || contact ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[4] }}>
              {instructor ? <div style={{ fontSize: textSizes.body, fontWeight: 600 }}>{instructor}</div> : null}
              {instructorRole ? <div style={{ fontSize: textSizes.label + 1, color: colors.textSecondary }}>{instructorRole}</div> : null}
              {contact ? <div style={{ fontSize: textSizes.label, fontFamily: theme.fonts.mono, color: colors.textSecondary }}>{contact}</div> : null}
            </div>
          ) : null}
        </div>
      }
      secondary={list}
    />
  );
}

export const SlideClosingQaTemplate = defineSlideTemplate(closingQaProfile, ClosingQaBody);
