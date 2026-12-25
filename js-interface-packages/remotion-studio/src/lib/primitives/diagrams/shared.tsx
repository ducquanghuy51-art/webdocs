import React from 'react';
import {toRgba} from '@lib/core';
import {VideoRichMathText} from '../typography/VideoRichMathText';
import {useBlockProgress, useBlockType} from '../typography/blockFrame';

export interface ItemTiming {
  delayFrames: number;
  staggerFrames: number;
  durationFrames: number;
  animate: boolean;
}

/** Nhịp vào của mục thứ `index`: mục sau trễ hơn mục trước `staggerFrames` khung. */
export function useItemProgress(timing: ItemTiming, index: number): number {
  return useBlockProgress({
    delayFrames: timing.delayFrames + index * timing.staggerFrames,
    durationFrames: timing.durationFrames,
    animate: timing.animate,
  });
}

/** Chữ viết được `$công thức$`, nhận phông, cỡ và màu của phần tử chứa. */
export const Rich: React.FC<{text: string; align?: 'left' | 'center' | 'right'}> = ({text, align = 'left'}) => (
  <VideoRichMathText
    content={text.normalize('NFC')}
    align={align}
    animation="none"
    style={{fontFamily: 'inherit', fontSize: 'inherit', fontWeight: 'inherit', color: 'inherit', lineHeight: 'inherit'}}
  />
);

/** Nhãn ngắn cạnh mục (số thứ tự, mã, giai đoạn). */
export const Badge: React.FC<{text: string; color: string}> = ({text, color}) => {
  const {theme, type, space} = useBlockType();
  return (
    <span
      data-badge="true"
      style={{
        display: 'inline-block',
        alignSelf: 'flex-start',
        padding: `0 ${space(8)}px`,
        borderRadius: theme.radius.sm,
        border: `${theme.stroke.axis}px solid ${color}`,
        backgroundColor: toRgba(color, 0.12),
        color: theme.colors.textPrimary,
        fontSize: type.caption,
        fontWeight: 600,
        fontVariantNumeric: 'tabular-nums',
        lineHeight: theme.lineHeights.heading,
      }}
    >
      {text.normalize('NFC')}
    </span>
  );
};

/** Tiêu đề và giải thích của một mục. */
export const ItemText: React.FC<{
  title: string;
  detail?: string;
  align?: 'left' | 'center';
  /** Chữ nhỏ hơn một bậc, cho chỗ hẹp. */
  compact?: boolean;
}> = ({title, detail, align = 'left', compact = false}) => {
  const {theme, type} = useBlockType();
  return (
    <>
      <div
        style={{
          fontSize: compact ? type.label : type.body,
          fontWeight: 600,
          lineHeight: theme.lineHeights.heading,
          textAlign: align,
          textWrap: 'balance',
        }}
      >
        <Rich text={title} align={align} />
      </div>
      {detail ? (
        <div
          style={{
            fontSize: type.caption,
            color: theme.colors.textSecondary,
            lineHeight: theme.lineHeights.body,
            textAlign: align,
          }}
        >
          <Rich text={detail} align={align} />
        </div>
      ) : null}
    </>
  );
};

/** Nền và viền của thẻ mục; mục nhấn mạnh mang viền màu nhấn đậm và nền nhạt. */
export function useCardStyle() {
  const {theme, space} = useBlockType();
  return (emphasis: boolean | undefined, edge: string = theme.colors.border): React.CSSProperties => ({
    boxSizing: 'border-box',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: space(8),
    padding: space(16),
    borderRadius: theme.radius.md,
    backgroundColor: emphasis ? theme.colors.surfaceElevated : theme.colors.surface,
    border: `${emphasis ? theme.stroke.emphasis : theme.stroke.axis}px solid ${emphasis ? theme.colors.accent : edge}`,
  });
}
