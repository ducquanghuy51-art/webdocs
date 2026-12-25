import React from 'react';
import {
  toRgba,
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';

export interface TopicPillItem {
  label: string;
  highlighted?: boolean;
}

export interface VideoTopicPillBarProps extends MotionTimingProps {
  items: readonly TopicPillItem[];
  /** Optional right-side badge (e.g. `"THPT · 12 phút"`). */
  metaBadge?: string;
  separator?: string;
  accentColor?: string;
  style?: React.CSSProperties;
}

/**
 * Compact breadcrumb/context pill bar for keeping multi-scene lessons oriented.
 */
export const VideoTopicPillBar: React.FC<VideoTopicPillBarProps> = ({
  items,
  metaBadge,
  separator = '›',
  accentColor,
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const theme = useVideoTheme();
  const {progress} = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });

  const accent = accentColor ?? theme.colors.accent;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: theme.spacing[12],
        padding: '8px 16px',
        borderRadius: 999,
        backgroundColor: toRgba(theme.colors.surfaceElevated, 0.9),
        border: `1px solid ${toRgba(theme.colors.border, 0.85)}`,
        fontFamily: theme.fonts.body,
        fontSize: 18,
        opacity: progress,
        transform: `translateY(${((1 - progress) * -8).toFixed(2)}px)`,
        ...style,
      }}
    >
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <span
            style={{
              fontWeight: item.highlighted ? 600 : 400,
              color: item.highlighted ? accent : theme.colors.textSecondary,
              padding: item.highlighted ? '2px 10px' : 0,
              borderRadius: 999,
              backgroundColor: item.highlighted ? toRgba(accent, 0.14) : 'transparent',
            }}
          >
            {item.label}
          </span>
          {idx < items.length - 1 ? (
            <span style={{color: theme.colors.textSecondary}}>{separator}</span>
          ) : null}
        </React.Fragment>
      ))}
      {metaBadge ? (
        <span
          style={{
            marginLeft: 6,
            padding: '2px 10px',
            borderRadius: 999,
            backgroundColor: toRgba(theme.colors.textSecondary, 0.15),
            color: theme.colors.textPrimary,
            fontSize: 15,
            fontWeight: 600,
          }}
        >
          {metaBadge}
        </span>
      ) : null}
    </div>
  );
};
