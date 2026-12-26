'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SplitSlideLayout } from '../../../../layouts/split';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { contentParts } from '../../opening/content';
import { isSparse, SparseStage } from '../../shared/SparseStage';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { TemplateStep } from '../../shared/TemplateStep';
import { panelStyle } from '../../theory/parts';
import { BlockLabel } from '../parts';
import { summaryChecklistProfile } from './profile';

export type SlideSummaryChecklistTemplateProps = TemplateProps<'slide', 'summary-checklist'>;

/** Danh sách điều cần nắm bên trái; việc làm tiếp, bài sau, tài liệu bên phải. */
function SummaryChecklistBody({ checklist, nextAction, nextLesson, reading, headings }: SlideSummaryChecklistTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const dense = checklist.length > 3;
  const size = dense ? textSizes.label + 4 : textSizes.body;

  const points = checklist.map(contentParts);
  if (!nextAction && !nextLesson && !reading && isSparse(points.length, points.flatMap((point) => [point.title, point.detail]))) {
    return (
      <SparseStage
        label={headings?.checklist ?? 'Điều cần nắm'}
        firstStep={0}
        items={points.map((point) => ({ mark: '✓', title: point.title, detail: point.detail }))}
      />
    );
  }

  const list = (
    <ul aria-label={headings?.checklist ?? 'Điều cần nắm'} style={{ margin: 0, padding: 0, listStyle: 'none' }}>
      {checklist.map((entry, index) => {
        const item = contentParts(entry);
        return (
          <li key={index} style={{ borderTop: `${theme.stroke.grid}px solid ${colors.border}`, padding: `${spacing[dense ? 8 : 16]}px 0` }}>
            <TemplateStep order={index}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: spacing[16] }}>
                <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0, marginTop: size * 0.2 }}>
                  <rect x="1" y="1" width="22" height="22" rx="4" fill="none" stroke={colors.borderStrong} strokeWidth="2" />
                  <path d="M6 12.5l4 4 8-9" fill="none" stroke={colors.accent} strokeWidth="3" />
                </svg>
                <div style={{ minWidth: 0 }}>
                  {item.title ? <SlideRichMathText content={item.title} lineHeight={1.35} style={{ fontSize: size, fontWeight: 600 }} /> : null}
                  {item.detail ? <SlideRichMathText content={item.detail} lineHeight={1.45} style={{ fontSize: dense ? textSizes.label + 1 : textSizes.label + 3, color: colors.textSecondary }} /> : null}
                </div>
              </div>
            </TemplateStep>
          </li>
        );
      })}
    </ul>
  );

  if (!nextAction && !nextLesson && !reading) return list;

  const facts = [
    [headings?.nextLesson ?? 'Bài sau', nextLesson],
    [headings?.reading ?? 'Đọc thêm', reading],
  ] as const;

  return (
    <SplitSlideLayout
      ratio={[7, 4]}
      gap={48}
      align="start"
      style={{ height: 'auto' }}
      primary={list}
      secondary={
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[24] }}>
          {nextAction ? (
            <div style={panelStyle(theme, true)}>
              <BlockLabel accent>{headings?.nextAction ?? 'Việc cần làm tiếp'}</BlockLabel>
              <SlideRichMathText content={nextAction} lineHeight={1.45} style={{ marginTop: spacing[8], fontSize: textSizes.body }} />
            </div>
          ) : null}
          {facts.map(([label, value]) =>
            value ? (
              <div key={label}>
                <BlockLabel>{label}</BlockLabel>
                <SlideRichMathText content={value} lineHeight={1.45} style={{ marginTop: spacing[4], fontSize: textSizes.label + 3 }} />
              </div>
            ) : null,
          )}
        </div>
      }
    />
  );
}

export const SlideSummaryChecklistTemplate = defineSlideTemplate(summaryChecklistProfile, SummaryChecklistBody);
