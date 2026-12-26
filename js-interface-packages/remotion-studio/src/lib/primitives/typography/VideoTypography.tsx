import React from 'react';
import type {CSSProperties, ReactNode} from 'react';
import type {Tone} from '@webdocs/scene-renderer/theme';
import {useMotionProgress, type MotionTimingProps} from '@lib/core';
import {useBlockType} from './blockFrame';

export interface VideoTextProps extends MotionTimingProps {
  children: ReactNode;
  /** Sắc thái chữ; bỏ trống thì dùng màu chữ của theme. */
  tone?: Tone;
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
  tone,
  align = 'left',
  animate = false,
  delayFrames = 0,
  durationFrames = 20,
  style,
}) => {
  const {theme, type} = useBlockType();
  const motionStyle = useOptionalTextReveal(animate, delayFrames, durationFrames);

  return (
    <h2
      style={{
        margin: 0,
        fontSize: type.title,
        lineHeight: theme.lineHeights.heading,
        letterSpacing: theme.letterSpacing.heading,
        textWrap: 'balance',
        maxWidth: `${theme.measureCh}ch`,
        fontWeight: theme.fonts.displayWeight,
        fontFamily: theme.fonts.display,
        color: tone ? theme.colors.tones[tone].ink : theme.colors.textPrimary,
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
  tone,
  align = 'left',
  animate = false,
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const {theme, type} = useBlockType();
  const motionStyle = useOptionalTextReveal(animate, delayFrames, durationFrames);

  return (
    <div
      style={{
        fontSize: type.label,
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        fontFamily: theme.fonts.body,
        color: tone ? theme.colors.tones[tone].ink : theme.colors.accent,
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
  tone,
  align = 'left',
  animate = false,
  delayFrames = 0,
  durationFrames = 20,
  style,
}) => {
  const {theme, type} = useBlockType();
  const motionStyle = useOptionalTextReveal(animate, delayFrames, durationFrames);

  return (
    <p
      style={{
        margin: 0,
        fontSize: type.body,
        lineHeight: theme.lineHeights.body,
        letterSpacing: theme.letterSpacing.body,
        textWrap: 'pretty',
        maxWidth: `${theme.measureCh}ch`,
        fontWeight: 400,
        fontFamily: theme.fonts.body,
        color: tone ? theme.colors.tones[tone].ink : theme.colors.textSecondary,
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
  tone,
  align = 'left',
  animate = false,
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const {theme, type} = useBlockType();
  const motionStyle = useOptionalTextReveal(animate, delayFrames, durationFrames);

  return (
    <p
      data-text-role="caption"
      style={{
        margin: 0,
        fontSize: type.caption,
        lineHeight: 1.4,
        textWrap: 'pretty',
        maxWidth: `${theme.measureCh}ch`,
        fontFamily: theme.fonts.body,
        color: tone ? theme.colors.tones[tone].ink : theme.colors.textSecondary,
        textAlign: align,
        ...motionStyle,
        ...style,
      }}
    >
      {children}
    </p>
  );
};
