'use client';

import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';
import { SlideBlockStep } from '../surfaces/slide-step';

export type SlideSectionHeaderProps = CorePrimitiveProps<'slide', 'SectionHeader'>;

/** Tiêu đề một mục trên slide: nhãn dẫn, tên mục, mô tả ngắn và số hiệu. */
export function SlideSectionHeader({
  eyebrow,
  title,
  subtitle,
  badge,
  align = 'left',
  stepSync,
  activeStep,
  printMode,
  morphId,
  className = '',
  style,
}: SlideSectionHeaderProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const centered = align === 'center';
  return (
    <SlideBlockStep stepSync={stepSync} activeStep={activeStep} printMode={printMode} morphId={morphId}>
      <header
        data-primitive="slide-section-header"
        className={`w-full flex flex-col ${centered ? 'items-center text-center' : 'items-start text-left'} ${className}`}
        style={{ gap: spacing[8], color: colors.textPrimary, fontFamily: theme.fonts.body, ...style }}
      >
        {(eyebrow || badge) && (
          <div className="flex items-center" style={{ gap: spacing[12], color: colors.accent, fontSize: textSizes.label, fontWeight: 600 }}>
            {badge && (
              <span
                className="tabular-nums"
                style={{ fontFamily: theme.fonts.mono, padding: `0 ${spacing[8]}px`, backgroundColor: colors.accentSoft, borderRadius: theme.radius.sm }}
              >
                {badge}
              </span>
            )}
            {eyebrow && <span>{eyebrow}</span>}
          </div>
        )}
        <h2 style={{ margin: 0, fontFamily: theme.fonts.display, fontSize: textSizes.title, lineHeight: 1.2, fontWeight: 700, textWrap: 'balance' }}>
          {title}
        </h2>
        {subtitle && <p style={{ margin: 0, color: colors.textSecondary, fontSize: textSizes.body, lineHeight: 1.45 }}>{subtitle}</p>}
      </header>
    </SlideBlockStep>
  );
}
