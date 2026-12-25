import React from 'react';
import {
  toRgba,
  useSafeFrame,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';

export interface VideoProgressChapter {
  id: string;
  label: string;
  startFrame: number;
}

export interface VideoProgressTrackProps {
  chapters?: ReadonlyArray<VideoProgressChapter>;
  currentFrame?: number;
  totalFrames?: number;
  position?: 'top' | 'bottom';
  style?: React.CSSProperties;
}

/**
 * Horizontal video timeline progress track with optional chapter markers.
 */
export const VideoProgressTrack: React.FC<VideoProgressTrackProps> = ({
  chapters = [],
  currentFrame,
  totalFrames,
  position = 'bottom',
  style,
}) => {
  const safeFrame = useSafeFrame();
  const config = useSafeVideoConfig();
  const theme = useVideoTheme();

  const frame = currentFrame ?? safeFrame;
  const total = Math.max(1, totalFrames ?? config.durationInFrames);
  const progressPct = Math.max(0, Math.min(100, (frame / total) * 100));

  return (
    <div
      data-video-progress-track={position}
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing[8],
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 8,
          borderRadius: 999,
          backgroundColor: toRgba(theme.colors.textSecondary, 0.22),
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progressPct.toFixed(2)}%`,
            height: '100%',
            backgroundColor: theme.colors.accent,
          }}
        />
      </div>
      {chapters.length > 0 && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: theme.spacing[12],
            fontSize: theme.textSizes.caption,
            fontVariantNumeric: 'tabular-nums',
            color: theme.colors.textSecondary,
          }}
        >
          {chapters.map((chapter) => {
            const isActive = frame >= chapter.startFrame;
            return (
              <span
                key={chapter.id}
                style={{
                  color: isActive ? theme.colors.textPrimary : theme.colors.textSecondary,
                  fontWeight: isActive ? 600 : 400,
                }}
              >
                {chapter.label}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
};
