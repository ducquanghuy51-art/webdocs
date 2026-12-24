import React, { type CSSProperties } from 'react';
import { toRgba, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';

export interface VideoBeatOverlayProps {
  label: string;
  progress: number;
  position?: 'top-right' | 'bottom-right' | 'bottom-left';
  style?: CSSProperties;
}

/**
 * Compact beat indicator & progress bar overlay for multi-beat video scenes.
 */
export const VideoBeatOverlay: React.FC<VideoBeatOverlayProps> = ({
  label,
  progress,
  position = 'bottom-right',
  style,
}) => {
  const theme = useVideoTheme();
  const stage = useStageContext();
  const safeProgress = Number.isFinite(progress) ? progress : 0;
  const clamped = Math.max(0, Math.min(1, safeProgress));
  const posStyle: CSSProperties =
    position === 'top-right'
      ? { top: Math.max(24, stage.safeInsets.top), right: Math.max(24, stage.safeInsets.right) }
      : position === 'bottom-left'
        ? { bottom: Math.max(24, stage.safeInsets.bottom), left: Math.max(24, stage.safeInsets.left) }
        : { bottom: Math.max(24, stage.safeInsets.bottom), right: Math.max(24, stage.safeInsets.right) };

  return (
    <div
      style={{
        position: 'absolute',
        ...posStyle,
        zIndex: stage.zLayers.hud,
        background: theme.colors.surfaceOverlay,
        border: `1px solid ${theme.colors.border}`,
        color: theme.colors.textPrimary,
        fontFamily: theme.typography.fontFamily,
        padding: '8px 14px',
        borderRadius: 999,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        fontSize: theme.typography.captionSize,
        fontWeight: 600,
        ...style,
      }}
    >
      <span>{label}</span>
      <span
        style={{
          width: 64,
          height: 5,
          borderRadius: 999,
          background: toRgba(theme.colors.textMuted, 0.25),
          overflow: 'hidden',
          display: 'inline-block',
        }}
      >
        <span
          style={{
            display: 'block',
            height: '100%',
            width: `${Math.round(clamped * 100)}%`,
            background: theme.colors.accent,
          }}
        />
      </span>
    </div>
  );
};
