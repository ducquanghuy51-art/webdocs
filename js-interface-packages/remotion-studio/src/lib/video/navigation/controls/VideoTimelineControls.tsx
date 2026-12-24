import React from 'react';
import {
  toRgba,
  useSafeFrame,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';

export interface VideoTimelineControlsProps {
  currentFrame?: number;
  totalFrames?: number;
  fps?: number;
  label?: string;
  showTimecode?: boolean;
  style?: React.CSSProperties;
}

function formatTimecode(frame: number, fps: number): string {
  const safeFps = Math.max(1, fps);
  const totalSeconds = Math.max(0, Math.floor(frame / safeFps));
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Compact HUD bar showing current video frame, timecode, and scene label.
 */
export const VideoTimelineControls: React.FC<VideoTimelineControlsProps> = ({
  currentFrame,
  totalFrames,
  fps,
  label = 'Scene Timeline',
  showTimecode = true,
  style,
}) => {
  const safeFrame = useSafeFrame();
  const config = useSafeVideoConfig();
  const theme = useVideoTheme();

  const activeFrame = currentFrame ?? safeFrame;
  const activeTotal = Math.max(1, totalFrames ?? config.durationInFrames);
  const activeFps = fps ?? config.fps;
  const pct = Math.max(0, Math.min(100, Math.round((activeFrame / activeTotal) * 100)));

  return (
    <div
      data-video-timeline-controls="true"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 16,
        padding: '10px 18px',
        borderRadius: theme.layout.radiusMd,
        backgroundColor: theme.colors.surfaceOverlay,
        border: `1px solid ${theme.colors.border}`,
        color: theme.colors.textPrimary,
        fontFamily: theme.typography.fontFamily,
        fontSize: theme.typography.captionSize,
        ...style,
      }}
    >
      <span style={{ fontWeight: 700 }}>{label}</span>
      <div
        style={{
          flex: 1,
          height: 6,
          borderRadius: 999,
          backgroundColor: toRgba(theme.colors.textMuted, 0.25),
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            backgroundColor: theme.colors.accent,
          }}
        />
      </div>
      {showTimecode && (
        <span
          style={{
            fontFamily: theme.typography.monoFamily,
            fontVariantNumeric: 'tabular-nums',
            color: theme.colors.textSecondary,
            fontWeight: 600,
          }}
        >
          {formatTimecode(activeFrame, activeFps)} / {formatTimecode(activeTotal, activeFps)}
        </span>
      )}
    </div>
  );
};
