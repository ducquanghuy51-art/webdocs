'use client';

import type { CSSProperties } from 'react';
import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideCallout } from '../../../../primitives/overlays/SlideCallout';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { contentParts } from '../../opening/content';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { TemplateStep } from '../../shared/TemplateStep';
import { splitComparisonProfile } from './profile';

export type SlideSplitComparisonTemplateProps = TemplateProps<'slide', 'split-comparison'>;

/** Bảng đối chiếu (điểm nhấn) → kết luận. */
function SplitComparisonBody({ left, right, rows, verdict, headings }: SlideSplitComparisonTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const dense = rows.length > 3;
  const cell: CSSProperties = {
    padding: `${spacing[dense ? 8 : 16]}px ${spacing[16]}px`,
    borderTop: `${theme.stroke.grid}px solid ${colors.border}`,
    verticalAlign: 'top',
    textAlign: 'left',
  };
  const body = dense ? textSizes.body : textSizes.body + 2;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[dense ? 12 : 24] }}>
      <table
        style={{
          width: '100%',
          tableLayout: 'fixed',
          borderCollapse: 'collapse',
          backgroundColor: colors.surface,
          borderTop: `${theme.stroke.emphasis}px solid ${colors.accent}`,
        }}
      >
        <colgroup>
          <col style={{ width: '24%' }} />
          <col style={{ width: '38%' }} />
          <col style={{ width: '38%' }} />
        </colgroup>
        <thead>
          <tr>
            <td />
            {[left, right].map((side, index) => {
              const { title, detail } = contentParts(side);
              return (
                <th key={index} scope="col" style={{ ...cell, borderTop: 'none' }}>
                  <div style={{ fontFamily: theme.fonts.display, fontSize: textSizes.subtitle, lineHeight: 1.25 }}>
                    <SlideRichMathText content={title} lineHeight={1.25} />
                  </div>
                  {detail ? (
                    <SlideRichMathText
                      content={detail}
                      lineHeight={1.35}
                      style={{ fontSize: textSizes.label + 2, fontWeight: 400, color: colors.textSecondary }}
                    />
                  ) : null}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.criterion}>
              <th scope="row" style={{ ...cell, fontSize: textSizes.label + 3, fontWeight: 600, color: colors.textSecondary }}>
                <SlideRichMathText content={row.criterion} lineHeight={1.35} />
              </th>
              {[row.left, row.right].map((value, index) => (
                <td key={index} style={{ ...cell, fontSize: body }}>
                  <SlideRichMathText content={value} lineHeight={1.35} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {verdict ? (
        <TemplateStep order={1}>
          <SlideCallout title={headings?.verdict ?? 'Kết luận'} style={dense ? { paddingBlock: spacing[8] } : undefined}>
            <SlideRichMathText content={verdict} lineHeight={1.4} style={{ fontSize: textSizes.label + 2 }} />
          </SlideCallout>
        </TemplateStep>
      ) : null}
    </div>
  );
}

export const SlideSplitComparisonTemplate = defineSlideTemplate(splitComparisonProfile, SplitComparisonBody);
