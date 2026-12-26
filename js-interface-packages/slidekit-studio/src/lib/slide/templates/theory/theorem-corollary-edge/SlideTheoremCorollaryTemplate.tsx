'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideCallout } from '../../../../primitives/overlays/SlideCallout';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { contentParts } from '../../opening/content';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { TemplateStep } from '../../shared/TemplateStep';
import { panelStyle } from '../parts';
import { theoremCorollaryProfile } from './profile';

export type SlideTheoremCorollaryTemplateProps = TemplateProps<'slide', 'theorem-corollary-edge'>;

/** Định lý và giả thiết → hệ quả → phản ví dụ khi bỏ giả thiết. */
function TheoremCorollaryBody({ statement, conditions = [], corollaries, counterexample, headings }: SlideTheoremCorollaryTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const dense = corollaries.length > 2 || statement.length > 130;
  const size = dense ? textSizes.label + 1 : textSizes.label + 4;
  const columns = Math.min(corollaries.length, 2);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[dense ? 12 : 24] }}>
      <div style={{ ...panelStyle(theme, true, dense), display: 'flex', flexDirection: 'column', gap: spacing[8] }}>
        <SlideRichMathText content={statement} lineHeight={1.4} style={{ fontSize: dense ? textSizes.body : textSizes.subtitle }} />
        {conditions.length > 0 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: spacing[24], fontSize: textSizes.label, color: colors.textSecondary }}>
            <span style={{ fontWeight: 600 }}>{headings?.conditions ?? 'Giả thiết'}:</span>
            {conditions.map((condition) => (
              <SlideRichMathText key={condition} content={condition} lineHeight={1.4} style={{ fontSize: textSizes.label, color: colors.textSecondary }} />
            ))}
          </div>
        ) : null}
      </div>
      <TemplateStep order={1}>
        <ul style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap: spacing[dense ? 12 : 24], margin: 0, padding: 0, listStyle: 'none' }}>
          {corollaries.map((entry, index) => {
            const { title, detail } = contentParts(entry);
            return (
              <li key={index} style={panelStyle(theme, false, dense)}>
                <SlideRichMathText content={title} lineHeight={1.4} style={{ fontSize: size, fontWeight: detail ? 600 : 400 }} />
                {detail ? <SlideRichMathText content={detail} lineHeight={1.45} style={{ fontSize: size, color: colors.textSecondary }} /> : null}
              </li>
            );
          })}
        </ul>
      </TemplateStep>
      {counterexample ? (
        <TemplateStep order={2}>
          <SlideCallout tone="warning" title={headings?.counterexample ?? 'Phản ví dụ'} style={dense ? { paddingBlock: spacing[8] } : undefined}>
            <SlideRichMathText content={counterexample} lineHeight={1.45} style={{ fontSize: size }} />
          </SlideCallout>
        </TemplateStep>
      ) : null}
    </div>
  );
}

export const SlideTheoremCorollaryTemplate = defineSlideTemplate(theoremCorollaryProfile, TheoremCorollaryBody);
