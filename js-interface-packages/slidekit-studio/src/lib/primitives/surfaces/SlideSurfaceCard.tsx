'use client';

import { motion } from 'motion/react';
import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { withAlpha } from '@webdocs/scene-renderer/theme';
import { useSlideTheme } from '../../core/tokens';
import { SlideBlockStep, useSlideReveal } from './slide-step';

export type SlideSurfaceCardProps = CorePrimitiveProps<'slide', 'SurfaceCard'>;

/** Thẻ nội dung của slide: ba biến thể, năm sắc thái, mặt đặc hoặc mặt kính. */
export function SlideSurfaceCard({
  children,
  title,
  meta,
  variant = 'surface',
  tone,
  material = 'solid',
  sheen = false,
  stepSync,
  activeStep,
  printMode,
  morphId,
  className = '',
  style,
}: SlideSurfaceCardProps) {
  const theme = useSlideTheme();
  const { still, printing } = useSlideReveal(0, { printMode });
  const { colors } = theme;
  const toneColors = tone ? colors.tones[tone] : undefined;
  const glass = material === 'glass';
  const fill = variant === 'elevated' ? colors.surfaceElevated : colors.surface;
  const backgroundColor =
    toneColors?.soft ?? (variant === 'outline' ? 'transparent' : glass ? withAlpha(fill, 0.72) : fill);
  const edge = toneColors?.border ?? (variant === 'outline' ? colors.borderStrong : colors.border);
  // Ánh lướt sáng hơn mặt thẻ: trên nền tối lấy màu chữ, trên nền sáng lấy màu viền tách chữ.
  const light = theme.mode === 'dark' ? colors.textPrimary : colors.halo;
  const backdropFilter = glass && !printing ? 'blur(14px) saturate(140%)' : undefined;

  return (
    <SlideBlockStep stepSync={stepSync} activeStep={activeStep} printMode={printMode} morphId={morphId}>
      <div
        data-testid="surface-card"
        data-primitive="slide-surface-card"
        data-variant={variant}
        data-tone={tone}
        data-material={material}
        style={{
          backgroundColor,
          border: `1px ${theme.stroke.borderStyle} ${edge}`,
          borderRadius: theme.radius.md,
          color: colors.textPrimary,
          fontFamily: theme.fonts.body,
          fontSize: theme.textSizes.body,
          backdropFilter,
          WebkitBackdropFilter: backdropFilter,
          ...style,
        }}
        className={`relative w-full overflow-hidden flex flex-col ${className}`}
      >
        {sheen && !still && (
          <motion.span
            aria-hidden="true"
            initial={{ x: '-120%', opacity: 0 }}
            animate={{ x: '220%', opacity: [0, 1, 0] }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            style={{
              background: `linear-gradient(108deg, transparent 35%, ${withAlpha(light, 0.25)} 50%, transparent 65%)`,
            }}
            className="pointer-events-none absolute inset-y-0 w-1/2"
          />
        )}

        {(title || meta) && (
          <div
            style={{ borderColor: edge, color: toneColors?.ink ?? colors.textPrimary, fontSize: theme.textSizes.label }}
            className="relative px-4 py-2.5 border-b flex items-baseline justify-between gap-3 shrink-0"
          >
            <span className="font-semibold">{title}</span>
            {meta && (
              <span
                style={{ color: colors.textSecondary, fontSize: theme.textSizes.figureLabel }}
                className="tabular-nums shrink-0"
              >
                {meta}
              </span>
            )}
          </div>
        )}

        <div className="relative flex-1 min-h-0 p-4">{children}</div>
      </div>
    </SlideBlockStep>
  );
}
