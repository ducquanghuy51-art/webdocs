import React from 'react';
import {
  toRgba,
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';
import {VideoRichMathText} from './VideoRichMathText';
import {useBlockType} from './blockFrame';
import type {TextSizeName} from '@webdocs/domain-visuals/contracts';

export type VideoBulletListVariant = 'bullet' | 'numbered' | 'check';

export interface VideoBulletListItem {
  id?: string;
  title: string;
  detail?: string;
  badge?: string;
}

export interface VideoBulletRevealListProps extends MotionTimingProps {
  items: readonly VideoBulletListItem[];
  variant?: VideoBulletListVariant;
  /** Index of the currently emphasized item (`undefined` = all equal). */
  activeIndex?: number;
  /** Opacity applied to non-active items when `activeIndex` is set (default `0.42`). */
  dimInactive?: number;
  staggerFrames?: number;
  gap?: number;
  textSize?: TextSizeName;
  style?: React.CSSProperties;
}

const BulletRow: React.FC<{
  item: VideoBulletListItem;
  index: number;
  variant: VideoBulletListVariant;
  isActive: boolean;
  isDimmed: boolean;
  dimInactive: number;
  delayFrames: number;
  durationFrames: number;
  textSize: TextSizeName;
}> = ({
  item,
  index,
  variant,
  isActive,
  isDimmed,
  dimInactive,
  delayFrames,
  durationFrames,
  textSize,
}) => {
  const {theme, type} = useBlockType();
  const fontSize = type[textSize];
  const accent = theme.colors.accent;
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
          fontFamily: theme.fonts.body,
          fontWeight: 600,
          fontSize: variant === 'bullet' ? Math.round(fontSize * 0.95) : Math.round(fontSize * 0.62),
          flexShrink: 0,
        }}
      >
        {markerLabel}
      </div>
      <div style={{flex: 1, minWidth: 0}}>
        <VideoRichMathText
          content={item.title}
          textSize={textSize}
          lineHeight={1.4}
          animation="none"
          style={{fontWeight: isActive ? 600 : 400}}
        />
        {item.detail ? (
          <VideoRichMathText
            content={item.detail}
            textSize="caption"
            lineHeight={1.45}
            animation="none"
            style={{marginTop: 4, color: theme.colors.textSecondary}}
          />
        ) : null}
      </div>
    </div>
  );
};

/**
 * Staggered key-points list supporting inline LaTeX and active-item spotlighting.
 */
export const VideoBulletRevealList: React.FC<VideoBulletRevealListProps> = ({
  items,
  variant = 'numbered',
  activeIndex,
  dimInactive = 0.42,
  staggerFrames = 3,
  gap,
  textSize = 'body',
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedGap = gap ?? theme.spacing[12];
  const hasFocus = activeIndex !== undefined && activeIndex >= 0 && activeIndex < items.length;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: resolvedGap,
        maxWidth: `${theme.measureCh}ch`,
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
          textSize={textSize}
        />
      ))}
    </div>
  );
};
