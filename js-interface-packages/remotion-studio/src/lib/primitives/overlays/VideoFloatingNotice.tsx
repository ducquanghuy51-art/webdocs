import React from 'react';
import {
  applyEasing,
  toRgba,
  useRenderCapabilities,
  useSafeFrame,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';
import type {Tone} from '@webdocs/scene-renderer/theme';
import {CALLOUT_TONE_LABELS, CalloutToneIcon} from './calloutTone';

export type VideoFloatingNoticePosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export interface VideoFloatingNoticeProps extends MotionTimingProps {
  title?: React.ReactNode;
  message: React.ReactNode;
  tone?: Tone;
  position?: VideoFloatingNoticePosition;
  /** Frames the toast stays visible after entering before exiting (default `60`). */
  holdFrames?: number;
  inFrames?: number;
  outFrames?: number;
  /** Inset margin from screen edge in px (default `48`). */
  edgeInset?: number;
  maxWidth?: number;
  style?: React.CSSProperties;
}

/**
 * Timed slide-in / auto-dismiss floating notice toast anchored to safe screen corners.
 */
export const VideoFloatingNotice: React.FC<VideoFloatingNoticeProps> = ({
  title,
  message,
  tone = 'info',
  position = 'top-right',
  holdFrames = 60,
  inFrames = 16,
  outFrames = 16,
  edgeInset = 48,
  maxWidth = 460,
  delayFrames = 0,
  style,
}) => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const {quality, reducedMotion} = useRenderCapabilities();
  const {ink, border} = theme.colors.tones[tone];

  const local = frame - delayFrames;
  const total = inFrames + holdFrames + outFrames;
  if (local < 0 || local > total) {
    return null;
  }

  let progress = 1;
  if (!reducedMotion) {
    if (local < inFrames) {
      progress = applyEasing(local / Math.max(1, inFrames), 'editorialOut');
    } else if (local > inFrames + holdFrames) {
      const outLocal = local - (inFrames + holdFrames);
      progress = 1 - applyEasing(outLocal / Math.max(1, outFrames), 'editorialOut');
    }
  }

  const isTop = position.startsWith('top-');
  const isLeft = position.endsWith('-left');
  const isCenter = position.endsWith('-center');
  const slideY = (1 - progress) * (isTop ? -18 : 18);

  const posStyle: React.CSSProperties = {
    position: 'absolute',
    ...(isTop ? {top: edgeInset} : {bottom: edgeInset}),
    ...(isCenter
      ? {left: '50%', transform: `translate(-50%, ${slideY.toFixed(2)}px)`}
      : isLeft
        ? {left: edgeInset, transform: `translateY(${slideY.toFixed(2)}px)`}
        : {right: edgeInset, transform: `translateY(${slideY.toFixed(2)}px)`}),
  };

  return (
    <div
      style={{
        ...posStyle,
        maxWidth,
        opacity: progress,
        padding: '14px 18px',
        borderRadius: theme.radius.md,
        backgroundColor: toRgba(theme.colors.surface, 0.94),
        border: `1.5px solid ${border}`,
        borderLeft: `5px solid ${ink}`,
        boxShadow: quality === 'fast' ? 'none' : theme.effects.elevationShadows.lg,
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        fontFamily: theme.fonts.body,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <div style={{marginTop: 2}}>
        <CalloutToneIcon tone={tone} color={ink} size={22} label={CALLOUT_TONE_LABELS[tone]} />
      </div>
      <div style={{flex: 1, minWidth: 0}}>
        {title ? (
          <div
            style={{
              fontFamily: theme.fonts.display,
              fontSize: 18,
              fontWeight: theme.fonts.displayWeight,
              color: ink,
              marginBottom: 3,
            }}
          >
            {title}
          </div>
        ) : null}
        <div
          style={{
            fontSize: 19,
            lineHeight: 1.4,
            color: theme.colors.textPrimary,
          }}
        >
          {message}
        </div>
      </div>
    </div>
  );
};
