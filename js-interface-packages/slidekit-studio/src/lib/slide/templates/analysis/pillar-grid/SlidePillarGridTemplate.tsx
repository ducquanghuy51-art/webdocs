'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { contentParts, isEmphasized } from '../../opening/content';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { panelStyle } from '../../theory/parts';
import { pillarGridProfile } from './profile';

export type SlidePillarGridTemplateProps = TemplateProps<'slide', 'pillar-grid'>;

/** Các trụ cột ngang hàng; có cột `emphasis` thì chỉ cột đó giữ vạch nhấn. */
function PillarGridBody({ pillars }: SlidePillarGridTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const dense = pillars.length > 3;
  const singled = pillars.some(isEmphasized);

  return (
    <ol
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${pillars.length}, minmax(0, 1fr))`,
        gap: spacing[dense ? 16 : 24],
        margin: 0,
        padding: 0,
        listStyle: 'none',
      }}
    >
      {pillars.map((pillar, index) => {
        const { title, detail } = contentParts(pillar);
        const extra: Partial<Exclude<typeof pillar, string>> = typeof pillar === 'string' ? {} : pillar;
        return (
          <li
            key={extra.id ?? index}
            style={{
              ...panelStyle(theme, !singled || isEmphasized(pillar), dense),
              display: 'flex',
              flexDirection: 'column',
              gap: spacing[dense ? 12 : 16],
              minHeight: 280,
            }}
          >
            <span style={{ fontFamily: theme.fonts.display, fontSize: textSizes.title, lineHeight: 1, color: colors.accent }}>
              {extra.badge ?? String(index + 1).padStart(2, '0')}
            </span>
            <div style={{ fontSize: dense ? textSizes.body : textSizes.subtitle, fontWeight: 600, lineHeight: 1.3 }}>
              <SlideRichMathText content={title} lineHeight={1.3} />
            </div>
            {detail ? (
              <SlideRichMathText
                content={detail}
                lineHeight={1.45}
                style={{ fontSize: dense ? textSizes.label + 2 : textSizes.body, color: colors.textSecondary }}
              />
            ) : null}
            {extra.metric ? (
              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: spacing[12],
                  borderTop: `${theme.stroke.grid}px solid ${colors.border}`,
                  fontSize: textSizes.label + 2,
                  fontWeight: 600,
                }}
              >
                <SlideRichMathText content={extra.metric} lineHeight={1.35} />
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

export const SlidePillarGridTemplate = defineSlideTemplate(pillarGridProfile, PillarGridBody);
