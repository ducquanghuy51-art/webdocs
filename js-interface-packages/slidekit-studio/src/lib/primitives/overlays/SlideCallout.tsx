'use client';

import { useEffect, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CircleCheck, FileText, Info, OctagonAlert, TriangleAlert, type LucideIcon } from 'lucide-react';
import type { CalloutProps, PrimitiveMediumPropsMap } from '@webdocs/domain-visuals/contracts';
import type { Tone } from '@webdocs/scene-renderer/theme';
import { SlideRichMathText } from '../typography/SlideRichMathText';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { useSlideStep } from '../../core/state/StepContext';
import { useSlideTheme } from '../../core/tokens';

export type SlideCalloutProps = CalloutProps &
  PrimitiveMediumPropsMap['slide'] & {
    /** Mã tham chiếu ngắn ở góc phải, ví dụ "Định nghĩa 2.1". */
    readonly reference?: string;
  };

/** Mỗi sắc thái có nhãn và hình biểu tượng riêng, để phân biệt được khi không thấy màu. */
const TONE_MARKS: Readonly<Record<Tone, { readonly labelVi: string; readonly Icon: LucideIcon }>> = {
  neutral: { labelVi: 'Ghi chú', Icon: FileText },
  info: { labelVi: 'Cần nhớ', Icon: Info },
  success: { labelVi: 'Mẹo', Icon: CircleCheck },
  warning: { labelVi: 'Lưu ý', Icon: TriangleAlert },
  danger: { labelVi: 'Sai lầm thường gặp', Icon: OctagonAlert },
};

/** Hộp ghi chú trên slide: một nền nhạt, một đường viền, tiêu đề mang màu sắc thái. */
export function SlideCallout({
  title,
  tone = 'neutral',
  reference,
  children,
  stepSync = false,
  activeStep,
  printMode,
  morphId,
  className,
  style,
}: SlideCalloutProps) {
  const theme = useSlideTheme();
  const step = useSlideStep();
  const reducedMotion = useReducedMotion();
  const { labelVi, Icon } = TONE_MARKS[tone];
  const colors = theme.colors.tones[tone];
  const { spacing, textSizes } = theme;

  useEffect(() => {
    if (stepSync && step.isWithinDeck) return step.registerStep(1);
  }, [stepSync, step.isWithinDeck, step.registerStep]);

  const visible =
    !stepSync || Boolean(printMode ?? step.printMode) || Boolean(reducedMotion) || (activeStep ?? step.currentStep) >= 1;

  const box: ReactNode = (
    <motion.aside
      data-primitive="slide-callout"
      data-tone={tone}
      data-step-visible={stepSync ? String(visible) : undefined}
      initial={false}
      animate={{ opacity: visible ? 1 : 0.14 }}
      transition={{ duration: reducedMotion ? 0 : 0.32 }}
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: spacing[4],
        width: '100%',
        boxSizing: 'border-box',
        padding: `${spacing[12]}px ${spacing[24]}px`,
        backgroundColor: colors.soft,
        border: `${theme.stroke.axis}px ${theme.stroke.borderStyle} ${colors.border}`,
        borderRadius: theme.radius.md,
        color: theme.colors.textPrimary,
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      <style>{'[data-primitive="slide-callout"] .katex { font-size: 1.08em; }'}</style>
      <div style={{ display: 'flex', alignItems: 'center', gap: spacing[8], color: colors.ink, fontSize: textSizes.label }}>
        <Icon aria-hidden="true" size={textSizes.label + 2} strokeWidth={2} style={{ flexShrink: 0 }} />
        <span data-callout-title="" style={{ fontWeight: 600 }}>
          {title ?? labelVi}
        </span>
        {reference ? (
          <span
            style={{
              marginLeft: 'auto',
              color: theme.colors.textSecondary,
              fontFamily: theme.fonts.mono,
              fontSize: textSizes.figureLabel,
            }}
          >
            {reference}
          </span>
        ) : null}
      </div>
      <div style={{ fontSize: textSizes.body, lineHeight: 1.45 }}>
        {/* Chuỗi chữ được đọc công thức `$…$` và từ nhấn `==…==` như mọi trường chữ của template. */}
        {typeof children === 'string' ? <SlideRichMathText content={children} lineHeight={1.45} /> : children}
      </div>
    </motion.aside>
  );

  return morphId ? (
    <SlideMorphElement morphId={morphId} className="w-full">
      {box}
    </SlideMorphElement>
  ) : (
    box
  );
}
