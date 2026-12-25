import React from 'react';
import type {CSSProperties, ReactNode} from 'react';
import {useMotionProgress, useVideoTheme, type MotionTimingProps} from '@lib/core';

export interface VideoTextProps extends MotionTimingProps {
  children: ReactNode;
  color?: string;
  align?: CSSProperties['textAlign'];
  /** Enable subtle fade-up entrance (default `false` to preserve static layout behavior). */
  animate?: boolean;
  style?: CSSProperties;
}

const useOptionalTextReveal = (
  animate: boolean,
  delayFrames: number,
  durationFrames: number
): CSSProperties => {
  const {progress} = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
    disabled: !animate,
  });

  if (!animate) {
    return {};
  }
  return {
    opacity: progress,
    transform: `translateY(${((1 - progress) * 10).toFixed(2)}px)`,
  };
};

/**
 * Display heading primitive tuned for 16:9 video frames and VideoTheme colors.
 */
export const VideoHeading: React.FC<VideoTextProps> = ({
  children,
  color,
  align = 'left',
  animate = false,
  delayFrames = 0,
  durationFrames = 20,
  style,
}) => {
  const theme = useVideoTheme();
  const motionStyle = useOptionalTextReveal(animate, delayFrames, durationFrames);

  return (
    <h2
      style={{
        margin: 0,
        fontSize: 44,
        lineHeight: theme.typography.lineHeights.heading,
        letterSpacing: theme.typography.letterSpacings.heading,
        textWrap: 'balance',
        maxWidth: `${theme.typography.measureMaxCh}ch`,
        fontWeight: 700,
        fontFamily: theme.typography.fontFamily,
        color: color ?? theme.colors.textPrimary,
        textAlign: align,
        ...motionStyle,
        ...style,
      }}
    >
      {children}
    </h2>
  );
};

/**
 * Uppercase kicker badge text for video scene headers.
 */
export const VideoKicker: React.FC<VideoTextProps> = ({
  children,
  color,
  align = 'left',
  animate = false,
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const theme = useVideoTheme();
  const motionStyle = useOptionalTextReveal(animate, delayFrames, durationFrames);

  return (
    <div
      style={{
        fontSize: Math.max(theme.typography.scaleFloors.minCaptionPx, 18),
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        fontFamily: theme.typography.fontFamily,
        color: color ?? theme.colors.accent,
        textAlign: align,
        ...motionStyle,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Primary body paragraph primitive tuned for video readability.
 */
export const VideoBody: React.FC<VideoTextProps> = ({
  children,
  color,
  align = 'left',
  animate = false,
  delayFrames = 0,
  durationFrames = 20,
  style,
}) => {
  const theme = useVideoTheme();
  const motionStyle = useOptionalTextReveal(animate, delayFrames, durationFrames);

  return (
    <p
      style={{
        margin: 0,
        fontSize: Math.max(theme.typography.scaleFloors.minBodyPx, 28),
        lineHeight: theme.typography.lineHeights.body,
        letterSpacing: theme.typography.letterSpacings.body,
        textWrap: 'pretty',
        maxWidth: `${theme.typography.measureMaxCh}ch`,
        fontWeight: 400,
        fontFamily: theme.typography.fontFamily,
        color: color ?? theme.colors.textSecondary,
        textAlign: align,
        ...motionStyle,
        ...style,
      }}
    >
      {children}
    </p>
  );
};

/**
 * Secondary caption text for video figures and annotations.
 */
export const VideoCaption: React.FC<VideoTextProps> = ({
  children,
  color,
  align = 'left',
  animate = false,
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const theme = useVideoTheme();
  const motionStyle = useOptionalTextReveal(animate, delayFrames, durationFrames);

  return (
    <p
      style={{
        margin: 0,
        fontSize: Math.max(theme.typography.scaleFloors.minCaptionPx, 22),
        lineHeight: 1.4,
        textWrap: 'pretty',
        maxWidth: `${theme.typography.measureMaxCh}ch`,
        fontFamily: theme.typography.fontFamily,
        color: color ?? theme.colors.textMuted,
        textAlign: align,
        ...motionStyle,
        ...style,
      }}
    >
      {children}
    </p>
  );
};
