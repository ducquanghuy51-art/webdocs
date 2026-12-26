'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { FitMath } from '../../shared/FitMath';
import { panelStyle } from '../parts';
import { propertyAxiomsProfile } from './profile';

export type SlidePropertyAxiomsTemplateProps = TemplateProps<'slide', 'property-axioms'>;

/** Các tiên đề ngang hàng: một hàng khi ít, hai hàng khi từ bốn mục. */
function PropertyAxiomsBody({ axioms }: SlidePropertyAxiomsTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const columns = axioms.length === 4 ? 2 : Math.min(axioms.length, 3);
  const dense = axioms.length > 3;

  return (
    <ol style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap: spacing[dense ? 16 : 24], margin: 0, padding: 0, listStyle: 'none' }}>
      {axioms.map((axiom, index) => (
        <li key={axiom.latex} style={{ ...panelStyle(theme, true, dense), ...(columns === 3 ? { paddingInline: spacing[12] } : {}), display: 'flex', flexDirection: 'column', gap: spacing[dense ? 8 : 16] }}>
          <div style={{ fontSize: dense ? textSizes.label + 1 : textSizes.body, fontWeight: 600 }}>
            <span style={{ color: colors.accent, marginRight: spacing[8] }}>{axiom.badge ?? index + 1}</span>
            {axiom.title}
          </div>
          <div style={{ paddingBlock: spacing[dense ? 4 : 16] }}>
            <FitMath latex={axiom.latex} fontSize={Math.round(textSizes.title * (dense ? 0.7 : 0.85))} />
          </div>
          {axiom.detail ? (
            <SlideRichMathText content={axiom.detail} lineHeight={1.4} style={{ fontSize: dense ? textSizes.label : textSizes.label + 3, color: colors.textSecondary }} />
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export const SlidePropertyAxiomsTemplate = defineSlideTemplate(propertyAxiomsProfile, PropertyAxiomsBody);
