import React from 'react';
import {
  toRgba,
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';
import {RichMathText} from './RichMathText';

export type BulletListVariant = 'bullet' | 'numbered' | 'check';

export interface BulletListItem {
  id?: string;
  title: string;
  detail?: string;
  badge?: string;
}

export interface BulletRevealListProps extends MotionTimingProps {
  items: readonly BulletListItem[];
  variant?: BulletListVariant;
  /** Index of the currently emphasized item (`undefined` = all equal). */
  activeIndex?: number;
  /** Opacity applied to non-active items when `activeIndex` is set (default `0.42`). */
  dimInactive?: number;
  staggerFrames?: number;
  gap?: number;
  fontSize?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

const BulletRow: React.FC<{
  item: BulletListItem;
  index: number;
  variant: BulletListVariant;
  isActive: boolean;
  isDimmed: boolean;
  dimInactive: number;
  delayFrames: number;
  durationFrames: number;
  fontSize: number;
  accent: string;
}> = ({
  item,
  index,
  variant,
  isActive,
  isDimmed,
  dimInactive,
  delayFrames,
  durationFrames,
  fontSize,
  accent,
}) => {
  const theme = useVideoTheme();
  const {progress} = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });

  const opacity = progress * (isDimmed ? dimInactive : 1);
  const translateX = (1 - progress) * -14;

  const markerLabel =
    item.badge ??
    (variant === 'numbered' ? `${index + 1}` : variant === 'check' ? '✓' : '•');

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 14,
        opacity,
        transform: `translateX(${translateX.toFixed(2)}px)`,
        padding: '8px 14px',
        borderRadius: 12,
        backgroundColor: isActive ? toRgba(accent, 0.1) : 'transparent',
        borderLeft: isActive ? `3px solid ${accent}` : '3px solid transparent',
      }}
    >
      <div
        style={{
          minWidth: variant === 'bullet' ? 18 : 30,
          height: 30,
          marginTop: 4,
          borderRadius: variant === 'bullet' ? 0 : 999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: variant === 'bullet' ? 'transparent' : toRgba(accent, 0.16),
          color: accent,
          fontFamily: theme.typography.fontFamily,
          fontWeight: 700,
          fontSize: variant === 'bullet' ? Math.round(fontSize * 0.95) : Math.round(fontSize * 0.62),
          flexShrink: 0,
        }}
      >
        {markerLabel}
      </div>
      <div style={{flex: 1, minWidth: 0}}>
        <RichMathText
          content={item.title}
          fontSize={fontSize}
          lineHeight={1.4}
          animation="none"
          style={{fontWeight: isActive ? 600 : 500}}
        />
        {item.detail ? (
          <RichMathText
            content={item.detail}
            fontSize={Math.round(fontSize * 0.8)}
            lineHeight={1.45}
            color={theme.colors.textSecondary}
            animation="none"
            style={{marginTop: 4}}
          />
        ) : null}
      </div>
    </div>
  );
};

/**
 * Staggered key-points list supporting inline LaTeX and active-item spotlighting.
 */
export const BulletRevealList: React.FC<BulletRevealListProps> = ({
  items,
  variant = 'numbered',
  activeIndex,
  dimInactive = 0.42,
  staggerFrames = 3,
  gap,
  fontSize,
  accentColor,
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedGap = gap ?? theme.layout.spacing.s3;
  const resolvedFontSize = fontSize ?? Math.max(theme.typography.scaleFloors.minBodyPx, 28);
  const accent = accentColor ?? theme.colors.accent;
  const hasFocus = activeIndex !== undefined && activeIndex >= 0 && activeIndex < items.length;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: resolvedGap,
        maxWidth: `${theme.typography.measureMaxCh}ch`,
        ...style,
      }}
    >
      {items.map((item, idx) => (
        <BulletRow
          key={item.id ?? idx}
          item={item}
          index={idx}
          variant={variant}
          isActive={hasFocus && activeIndex === idx}
          isDimmed={hasFocus && activeIndex !== idx}
          dimInactive={dimInactive}
          delayFrames={delayFrames + idx * staggerFrames}
          durationFrames={durationFrames}
          fontSize={resolvedFontSize}
          accent={accent}
        />
      ))}
    </div>
  );
};
