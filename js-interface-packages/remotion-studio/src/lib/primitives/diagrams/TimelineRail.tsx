import React from 'react';
import {
  toRgba,
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';

export interface TimelineRailItem {
  id?: string;
  time: string;
  title: string;
  detail?: string;
  highlighted?: boolean;
}

export interface TimelineRailProps extends MotionTimingProps {
  items: readonly TimelineRailItem[];
  orientation?: 'horizontal' | 'vertical';
  staggerFrames?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

export const TimelineRail: React.FC<TimelineRailProps> = ({
  items,
  orientation = 'horizontal',
  staggerFrames = 3,
  accentColor,
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const theme = useVideoTheme();
  const accent = accentColor ?? theme.colors.accent;
  const isHoriz = orientation === 'horizontal';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: isHoriz ? 'row' : 'column',
        gap: theme.layout.spacing.s4,
        width: '100%',
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      {items.map((item, idx) => (
        <TimelineNode
          key={item.id ?? idx}
          item={item}
          accent={accent}
          delayFrames={delayFrames + idx * staggerFrames}
          durationFrames={durationFrames}
        />
      ))}
    </div>
  );
};

const TimelineNode: React.FC<{
  item: TimelineRailItem;
  accent: string;
  delayFrames: number;
  durationFrames: number;
}> = ({ item, accent, delayFrames, durationFrames }) => {
  const theme = useVideoTheme();
  const { progress } = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });

  return (
    <div
      style={{
        flex: 1,
        minWidth: 0,
        padding: theme.layout.spacing.s4,
        borderRadius: theme.layout.radiusMd,
        backgroundColor: item.highlighted
          ? theme.colors.surfaceElevated
          : theme.colors.surface,
        border: `1px solid ${item.highlighted ? accent : theme.colors.border}`,
        opacity: progress,
        transform: `translateY(${((1 - progress) * 10).toFixed(2)}px)`,
        display: 'flex',
        flexDirection: 'column',
        gap: theme.layout.spacing.s2,
      }}
    >
      <span
        style={{
          fontSize: Math.max(theme.typography.scaleFloors.minCaptionPx, 18),
          fontWeight: 700,
          fontVariantNumeric: 'tabular-nums',
          color: item.highlighted ? accent : theme.colors.textMuted,
        }}
      >
        {item.time.normalize('NFC')}
      </span>
      <div
        style={{
          fontSize: Math.max(theme.typography.scaleFloors.minBodyPx, 24),
          fontWeight: 700,
          color: theme.colors.textPrimary,
          lineHeight: theme.typography.lineHeights.heading,
          textWrap: 'balance',
        }}
      >
        {item.title.normalize('NFC')}
      </div>
      {item.detail ? (
        <div
          style={{
            fontSize: Math.max(theme.typography.scaleFloors.minCaptionPx, 18),
            color: theme.colors.textSecondary,
            lineHeight: theme.typography.lineHeights.body,
            textWrap: 'pretty',
          }}
        >
          {item.detail.normalize('NFC')}
        </div>
      ) : null}
    </div>
  );
};
