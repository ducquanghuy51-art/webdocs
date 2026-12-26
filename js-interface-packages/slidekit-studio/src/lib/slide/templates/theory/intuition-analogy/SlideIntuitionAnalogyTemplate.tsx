'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SplitSlideLayout } from '../../../../layouts/split';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { contentParts } from '../../opening/content';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { FitMath } from '../../shared/FitMath';
import { TemplateStep } from '../../shared/TemplateStep';
import { panelStyle } from '../parts';
import { intuitionAnalogyProfile } from './profile';

export type SlideIntuitionAnalogyTemplateProps = TemplateProps<'slide', 'intuition-analogy'>;

/** Hình ảnh quen → khái niệm chính thức → đối chiếu từng ý. */
function IntuitionAnalogyBody({ analogy, concept, formulaLatex, mappings = [], headings }: SlideIntuitionAnalogyTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const length = [analogy, concept].reduce((sum, item) => sum + (typeof item === 'string' ? item : (item.detail ?? '')).length, 0);
  const dense = mappings.length > 0 && length > 220;
  const size = dense ? textSizes.label + 2 : textSizes.body;

  const card = (label: string, item: SlideIntuitionAnalogyTemplateProps['analogy'], accent: boolean, latex?: string) => {
    const { title, detail } = typeof item === 'string' ? { title: undefined, detail: item } : contentParts(item);
    return (
      <div style={{ ...panelStyle(theme, accent, dense), display: 'flex', flexDirection: 'column', gap: spacing[dense ? 8 : 12], height: '100%', boxSizing: 'border-box' }}>
        <div style={{ fontSize: textSizes.label, fontWeight: 600, color: accent ? colors.accent : colors.textSecondary }}>{label}</div>
        {title ? <SlideRichMathText content={title} lineHeight={1.3} style={{ fontFamily: theme.fonts.display, fontWeight: theme.fonts.displayWeight, fontSize: textSizes.subtitle }} /> : null}
        {detail ? <SlideRichMathText content={detail} lineHeight={1.45} style={{ fontSize: title ? size : textSizes.subtitle }} /> : null}
        {latex ? <FitMath latex={latex} fontSize={Math.round(textSizes.subtitle * 0.95)} /> : null}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[dense ? 16 : 32] }}>
      <SplitSlideLayout
        primary={card(headings?.analogy ?? 'Trực giác', analogy, false)}
        secondary={<TemplateStep order={1}>{card(headings?.concept ?? 'Khái niệm', concept, true, formulaLatex)}</TemplateStep>}
        gap={32}
        align="stretch"
        style={{ height: 'auto' }}
      />
      {mappings.length > 0 ? (
        <TemplateStep order={2}>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {mappings.map((mapping) => (
              <li
                key={mapping.intuition}
                style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) max-content minmax(0, 1fr)', alignItems: 'baseline', gap: spacing[24], padding: `${spacing[dense ? 4 : 8]}px 0`, borderTop: `${theme.stroke.grid}px solid ${colors.border}` }}
              >
                <SlideRichMathText content={mapping.intuition} lineHeight={1.4} align="right" style={{ fontSize: size, color: colors.textSecondary }} />
                <span aria-hidden="true" style={{ fontSize: size, color: colors.accent }}>→</span>
                <SlideRichMathText content={mapping.concept} lineHeight={1.4} style={{ fontSize: size, fontWeight: 600 }} />
              </li>
            ))}
          </ul>
        </TemplateStep>
      ) : null}
    </div>
  );
}

export const SlideIntuitionAnalogyTemplate = defineSlideTemplate(intuitionAnalogyProfile, IntuitionAnalogyBody);
