import React from 'react';
import {
  Fade,
  resolveTimingFrames,
  SpringSlide,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';

export interface VideoLowerThirdProps {
  heading: string;
  subheading?: string;
  position?: 'bottom-left' | 'bottom-right';
  accentColor?: string;
  delayFrames?: number;
  delaySec?: number;
  outFrames?: number;
  totalFrames?: number;
  style?: React.CSSProperties;
}

export const VideoLowerThird: React.FC<VideoLowerThirdProps> = ({
  heading,
  subheading,
  position = 'bottom-left',
  accentColor,
  delayFrames,
  delaySec,
  outFrames = 0,
  totalFrames,
  style,
}) => {
  const theme = useVideoTheme();
  const { fps, durationInFrames } = useSafeVideoConfig();
  const stage = useStageContext();
  const isLeft = position === 'bottom-left';
  const resolvedTotal = totalFrames ?? durationInFrames;
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });

  const anchorStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: Math.max(Math.round(stage.height * 0.08), stage.safeInsets.bottom),
    left: isLeft
      ? Math.max(Math.round(stage.width * 0.05), stage.safeInsets.left)
      : undefined,
    right: !isLeft
      ? Math.max(Math.round(stage.width * 0.05), stage.safeInsets.right)
      : undefined,
    fontFamily: theme.fonts.body,
    zIndex: stage.zLayers.hud,
    ...style,
  };

  const cardStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 18,
    backgroundColor: theme.colors.surfaceOverlay,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.md,
    padding: `${Math.round(theme.spacing[24] * 0.65)}px ${theme.spacing[24]}px`,
  };

  const barStyle: React.CSSProperties = {
    width: Math.max(4, Math.round(theme.stroke.emphasis + 1)),
    borderRadius: Math.max(2, Math.round(theme.radius.sm * 0.5)),
    backgroundColor: resolvedAccent,
    flexShrink: 0,
  };

  const textStackStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    textAlign: isLeft ? 'left' : 'right',
  };

  const headingStyle: React.CSSProperties = {
    fontFamily: theme.fonts.display,
    fontSize: Math.round(theme.textSizes.title * 0.607),
    fontWeight: theme.fonts.displayWeight,
    color: theme.colors.textPrimary,
    lineHeight: 1.2,
  };

  const subheadingStyle: React.CSSProperties = {
    fontSize: theme.textSizes.label,
    fontWeight: 400,
    color: theme.colors.textSecondary,
    lineHeight: 1.3,
  };

  return (
    <div style={anchorStyle}>
      <Fade
        delayFrames={resolvedDelay}
        inFrames={14}
        outFrames={outFrames}
        totalFrames={resolvedTotal}
      >
        <SpringSlide
          delayFrames={resolvedDelay}
          fromX={isLeft ? -48 : 48}
          fromY={0}
          damping={18}
          stiffness={130}
        >
          <div style={cardStyle}>
            {isLeft && <div style={barStyle} />}
            <div style={textStackStyle}>
              <div style={headingStyle}>{heading}</div>
              {subheading && <div style={subheadingStyle}>{subheading}</div>}
            </div>
            {!isLeft && <div style={barStyle} />}
          </div>
        </SpringSlide>
      </Fade>
    </div>
  );
};
