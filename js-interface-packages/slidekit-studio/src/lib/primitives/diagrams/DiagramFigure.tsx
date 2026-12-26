'use client';

import type { CSSProperties, ReactNode } from 'react';
import { motion } from 'motion/react';
import type { CaptionedPrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';
import { SlideMorph, useSlideReveal, type SlideStepProps } from '../surfaces/slide-step';

/** `current`, `upcoming` chỉ có khi đang đi từng bước; ngoài ra mọi phần đều `shown`. */
export type DiagramState = 'shown' | 'current' | 'upcoming';

export interface DiagramStage {
  readonly theme: ReturnType<typeof useSlideTheme>;
  /** Đứng yên: đang in hoặc người xem tắt chuyển động. */
  readonly still: boolean;
  /** Trạng thái của phần thứ `index` (từ 0). */
  readonly stateOf: (index: number) => DiagramState;
}

type DiagramFigureProps = CaptionedPrimitiveProps &
  SlideStepProps & {
    readonly name: string;
    /** Số bước của hình. */
    readonly total: number;
    readonly children: (stage: DiagramStage) => ReactNode;
  };

/** Khung chung của các sơ đồ: thẻ, tiêu đề, chú thích và nhịp hiện theo bước. */
export function DiagramFigure({
  name,
  total,
  title,
  caption,
  className = '',
  style,
  stepSync,
  activeStep,
  printMode,
  morphId,
  children,
}: DiagramFigureProps) {
  const theme = useSlideTheme();
  const { step, still, controlled } = useSlideReveal(total, { stepSync, activeStep, printMode });
  const { colors, spacing, textSizes } = theme;
  const stateOf = (index: number): DiagramState =>
    !controlled ? 'shown' : index >= step ? 'upcoming' : index === step - 1 ? 'current' : 'shown';

  return (
    <SlideMorph morphId={morphId}>
      <figure
        data-primitive={name}
        className={`w-full flex flex-col ${className}`}
        style={{
          margin: 0,
          boxSizing: 'border-box',
          gap: spacing[12],
          padding: `${spacing[16]}px ${spacing[16]}px`,
          backgroundColor: colors.surface,
          border: `1px ${theme.stroke.borderStyle} ${colors.border}`,
          borderRadius: theme.radius.md,
          color: colors.textPrimary,
          fontFamily: theme.fonts.body,
          fontSize: textSizes.label,
          lineHeight: 1.35,
          ...style,
        }}
      >
        {title ? <div style={{ fontWeight: 700 }}>{title}</div> : null}
        {children({ theme, still, stateOf })}
        {caption ? (
          <figcaption style={{ color: colors.textSecondary, fontSize: textSizes.caption }}>{caption}</figcaption>
        ) : null}
      </figure>
    </SlideMorph>
  );
}

/** Mặt của một ô: ô đang nói hoặc được nhấn mang màu nhấn. */
export function cellStyle({ theme }: DiagramStage, lit: boolean): CSSProperties {
  return {
    backgroundColor: lit ? theme.colors.accentSoft : theme.colors.background,
    border: `1px ${theme.stroke.borderStyle} ${lit ? theme.colors.accent : theme.colors.border}`,
    borderRadius: theme.radius.sm,
  };
}

export function isLit(state: DiagramState, emphasis: boolean | undefined): boolean {
  return state === 'current' || (state === 'shown' && Boolean(emphasis));
}

/** Một phần của sơ đồ: hiện lần lượt, mờ đi khi chưa tới bước. */
export function DiagramPart({
  stage,
  state,
  index,
  className,
  style,
  children,
}: {
  readonly stage: DiagramStage;
  readonly state: DiagramState;
  readonly index: number;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children: ReactNode;
}) {
  return (
    <motion.div
      data-state={state}
      initial={stage.still ? false : { opacity: 0 }}
      animate={{ opacity: state === 'upcoming' ? 0.42 : 1 }}
      transition={{ duration: stage.still ? 0 : 0.3, delay: stage.still ? 0 : index * 0.05 }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/** Số thứ tự hoặc mã ngắn, và chi tiết của một mục. */
export function ItemText({
  stage,
  badge,
  title,
  detail,
}: {
  readonly stage: DiagramStage;
  readonly badge?: string;
  readonly title: string;
  readonly detail?: string;
}) {
  const { colors, textSizes, fonts } = stage.theme;
  return (
    <>
      {badge ? (
        <div className="tabular-nums" style={{ color: colors.accent, fontFamily: fonts.mono, fontSize: textSizes.figureLabel, fontWeight: 700 }}>
          {badge}
        </div>
      ) : null}
      <div style={{ fontWeight: 600, fontSize: textSizes.label }}>{title}</div>
      {detail ? <div style={{ color: colors.textSecondary, fontSize: textSizes.figureLabel }}>{detail}</div> : null}
    </>
  );
}
