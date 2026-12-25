import React from 'react';
import type {SpacingStep} from '@webdocs/scene-renderer/theme';
import {
  resolveSpacing,
  useMotionProgress,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';
import {computeStageType} from '../../layouts/math/layoutMath';

/** Theme, bậc chữ và khoảng cách đã nhân theo cỡ khung hình. */
export function useBlockType() {
  const theme = useVideoTheme();
  const {width, height} = useSafeVideoConfig();
  const type = computeStageType(width, height, theme.textSizes);
  return {
    theme,
    type,
    portrait: height > width,
    space: (step: SpacingStep) => resolveSpacing(theme, step, 'standard', type.unit),
  };
}

export interface BlockMotion {
  delayFrames?: number;
  durationFrames?: number;
  /** `false` để hình đứng yên ngay từ đầu. */
  animate?: boolean;
}

/** Nhịp vào khung chung của các khối: 0 → 1. */
export function useBlockProgress({delayFrames = 0, durationFrames = 18, animate = true}: BlockMotion) {
  return useMotionProgress({delayFrames, durationFrames, easing: 'editorialOut', disabled: !animate})
    .progress;
}

export const revealStyle = (progress: number, distance = 12): React.CSSProperties => ({
  opacity: progress,
  transform: progress < 1 ? `translateY(${((1 - progress) * distance).toFixed(2)}px)` : undefined,
});

export interface BlockFigureProps {
  title?: string;
  caption?: React.ReactNode;
  progress: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/** Khung có tiêu đề ở trên và chú thích ở dưới. */
export const BlockFigure: React.FC<BlockFigureProps> = ({
  title,
  caption,
  progress,
  className,
  style,
  children,
}) => {
  const {theme, type, space} = useBlockType();
  return (
    <figure
      className={className}
      style={{
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: space(12),
        minWidth: 0,
        fontFamily: theme.fonts.body,
        color: theme.colors.textPrimary,
        ...revealStyle(progress),
        ...style,
      }}
    >
      {title ? (
        <div
          style={{
            fontFamily: theme.fonts.display,
            fontWeight: theme.fonts.displayWeight,
            fontSize: type.subtitle,
            lineHeight: theme.lineHeights.heading,
          }}
        >
          {title.normalize('NFC')}
        </div>
      ) : null}
      {children}
      {caption ? (
        <figcaption
          style={{
            fontSize: type.caption,
            lineHeight: theme.lineHeights.body,
            color: theme.colors.textSecondary,
          }}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
};
