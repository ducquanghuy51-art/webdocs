'use client';

import { useEffect, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CalloutProps, PrimitiveMediumPropsMap } from '@webdocs/domain-visuals/contracts';
import { TONE_ICON_PATHS, type Tone } from '@webdocs/scene-renderer/theme';
import { SlideRichMathText } from '../typography/SlideRichMathText';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { useSlideStep } from '../../core/state/StepContext';
import { useSlideTheme } from '../../core/tokens';

export type SlideCalloutProps = CalloutProps &
  PrimitiveMediumPropsMap['slide'] & {
    /** Mã tham chiếu ngắn ở góc phải, ví dụ "Định nghĩa 2.1". */
    readonly reference?: string;
  };

/** Nhãn mặc định của từng sắc thái; hình biểu tượng dùng chung với video và sách. */
const TONE_LABELS: Readonly<Record<Tone, string>> = {
  neutral: 'Ghi chú',
  info: 'Cần nhớ',
  success: 'Mẹo',
  warning: 'Lưu ý',
  danger: 'Sai lầm thường gặp',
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
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width={textSizes.label + 2}
          height={textSizes.label + 2}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ flexShrink: 0 }}
        >
          {TONE_ICON_PATHS[tone].map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
        <span data-callout-title="" style={{ fontWeight: 600 }}>
          {title ?? TONE_LABELS[tone]}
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
