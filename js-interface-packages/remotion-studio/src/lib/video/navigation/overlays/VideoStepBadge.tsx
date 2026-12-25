import React from 'react';
import {
  Fade,
  resolveTimingFrames,
  SpringSlide,
  useMotionProgress,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';

export interface VideoStepBadgeProps {
  step: number | string;
  label: string;
  description?: string;
  accentColor?: string;
  delayFrames?: number;
  delaySec?: number;
  size?: number;
  style?: React.CSSProperties;
}

export const VideoStepBadge: React.FC<VideoStepBadgeProps> = ({
  step,
  label,
  description,
  accentColor,
  delayFrames,
  delaySec,
  size = 64,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const { fps } = useSafeVideoConfig();
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });

  const { progress: badgeScale } = useMotionProgress({
    delayFrames: resolvedDelay,
    easing: 'spring',
    damping: 14,
    stiffness: 160,
  });

  const rowStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[24],
    fontFamily: theme.fonts.body,
    ...style,
  };

  const circleStyle: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: '50%',
    backgroundColor: resolvedAccent,
    color: theme.colors.textOnAccent,
    fontSize: Math.round(size * 0.45),
    fontWeight: 600,
    fontVariantNumeric: 'tabular-nums',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transform: `scale(${badgeScale.toFixed(3)})`,
  };

  const labelStyle: React.CSSProperties = {
    fontSize: theme.textSizes.subtitle,
    fontWeight: 600,
    color: theme.colors.textPrimary,
    lineHeight: 1.2,
  };

  const descStyle: React.CSSProperties = {
    fontSize: Math.round(theme.textSizes.body * 0.857),
    fontWeight: 400,
    color: theme.colors.textSecondary,
    marginTop: 6,
    lineHeight: theme.lineHeights.body,
  };

  return (
    <Fade delayFrames={resolvedDelay} inFrames={12}>
      <div style={rowStyle}>
        <div style={circleStyle}>{step}</div>
        <SpringSlide
          delayFrames={resolvedDelay + 4}
          fromX={20}
          fromY={0}
          damping={18}
        >
          <div>
            <div style={labelStyle}>{label}</div>
            {description && <div style={descStyle}>{description}</div>}
          </div>
        </SpringSlide>
      </div>
    </Fade>
  );
};
