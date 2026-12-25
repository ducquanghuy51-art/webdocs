import React from 'react';
import { toRgba, useVideoTheme } from '@lib/core';
import {
  VideoStageLayout,
  useStageContext,
  type VideoStageLayoutProps,
} from '../shell/VideoStageLayout';

export interface VideoVerticalShortStageProps
  extends Omit<VideoStageLayoutProps, 'platform'> {
  /** Target vertical short-video platform (defaults to `'tiktok-9x16'`). */
  platform?: 'tiktok-9x16' | 'youtube-shorts-9x16' | 'facebook-reels-9x16';
  /** Optional short hook banner pinned cleanly below the top social-vertical safe area. */
  hookBanner?: React.ReactNode;
}

const VerticalHookSlot: React.FC<{ hookBanner: React.ReactNode }> = ({
  hookBanner,
}) => {
  const theme = useVideoTheme();
  const stage = useStageContext();
  return (
    <div
      data-vertical-hook-banner="true"
      style={{
        position: 'absolute',
        top: stage.safeInsets.top + 8,
        left: stage.safeInsets.left + 16,
        right: stage.safeInsets.right + 16,
        zIndex: stage.zLayers.hud,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          padding: '8px 18px',
          borderRadius: 999,
          maxWidth: '100%',
          backgroundColor: toRgba(theme.colors.surfaceElevated, 0.85),
          border: `1px solid ${toRgba(theme.colors.accent, 0.4)}`,
          color: theme.colors.textPrimary,
          fontFamily: theme.typography.fontFamily,
          fontSize: theme.typography.labelSize,
          fontWeight: 600,
          textAlign: 'center',
        }}
      >
        {hookBanner}
      </div>
    </div>
  );
};

export const VideoVerticalShortStage: React.FC<VideoVerticalShortStageProps> = ({
  platform = 'tiktok-9x16',
  hookBanner,
  children,
  ...rest
}) => (
  <VideoStageLayout platform={platform} {...rest}>
    <div
      data-vertical-safe-zone="12/15/28/5"
      data-vertical-budget="42/38/20"
      style={{ display: 'contents' }}
    >
      {hookBanner !== undefined && hookBanner !== null && (
        <VerticalHookSlot hookBanner={hookBanner} />
      )}
      {children}
    </div>
  </VideoStageLayout>
);
