import React from 'react';
import {ClipWipe, Fade, toRgba, useVideoTheme} from '@lib/core';
import {
  CalloutToneIcon,
  resolveCalloutToneStyle,
  type CalloutTone,
} from './calloutTone';

export type CalloutBoxVariant = 'accent-bar' | 'subtle' | 'outline';

export interface CalloutBoxProps {
  label?: string;
  tone?: CalloutTone;
  variant?: CalloutBoxVariant;
  showIcon?: boolean;
  /** Enable Fade + ClipWipe entrance (default `true`). */
  animate?: boolean;
  children: React.ReactNode;
  accentColor?: string;
  backgroundColor?: string;
  delayFrames?: number;
  delaySec?: number;
  wipeDurationFrames?: number;
  wipeDurationSec?: number;
  width?: number | string;
  style?: React.CSSProperties;
}

/**
 * Animated semantic callout box with theme-aware tones, optional icon, and ClipWipe reveal.
 */
export const CalloutBox: React.FC<CalloutBoxProps> = ({
  label,
  tone = 'info',
  variant = 'accent-bar',
  showIcon = true,
  animate = true,
  children,
  accentColor,
  backgroundColor,
  delayFrames,
  delaySec,
  wipeDurationFrames = 26,
  wipeDurationSec,
  width = '100%',
  style,
}) => {
  const theme = useVideoTheme();
  const toneStyle = resolveCalloutToneStyle(theme, tone);
  const resolvedAccent = accentColor ?? toneStyle.accent;
  const resolvedBg =
    backgroundColor ??
    (variant === 'outline'
      ? 'transparent'
      : variant === 'subtle'
        ? toneStyle.background
        : theme.colors.surfaceElevated);

  const boxStyle: React.CSSProperties = {
    width,
    backgroundColor: resolvedBg,
    borderLeft:
      variant === 'accent-bar'
        ? `${theme.layout.strokeBold}px solid ${resolvedAccent}`
        : `1.5px solid ${toRgba(resolvedAccent, 0.45)}`,
    borderTop: `1px solid ${variant === 'subtle' ? toneStyle.border : theme.colors.border}`,
    borderRight: `1px solid ${variant === 'subtle' ? toneStyle.border : theme.colors.border}`,
    borderBottom: `1px solid ${variant === 'subtle' ? toneStyle.border : theme.colors.border}`,
    borderRadius: theme.layout.radiusMd,
    padding: `${Math.round(theme.layout.panelPadding * 0.85)}px ${theme.layout.panelPadding}px`,
    fontFamily: theme.typography.fontFamily,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.layout.spacing.s3,
    boxSizing: 'border-box',
    ...style,
  };

  const labelStyle: React.CSSProperties = {
    fontSize: theme.typography.labelSize,
    fontWeight: 700,
    letterSpacing: '0.02em',
    color: resolvedAccent,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  };

  const bodyStyle: React.CSSProperties = {
    fontSize: Math.max(
      theme.typography.scaleFloors.minBodyPx,
      Math.round(theme.typography.bodySize * 1.071),
    ),
    fontWeight: 500,
    lineHeight: theme.typography.lineHeights.body,
    textWrap: 'pretty',
    maxWidth: `${theme.typography.measureMaxCh}ch`,
    color: theme.colors.textPrimary,
  };

  const resolvedLabel = label ?? (showIcon ? toneStyle.defaultLabel : undefined);

  const content = (
    <div style={boxStyle}>
      {resolvedLabel ? (
        <div style={labelStyle}>
          {showIcon ? <CalloutToneIcon tone={tone} color={resolvedAccent} size={20} /> : null}
          <span>{resolvedLabel}</span>
        </div>
      ) : null}
      <div style={bodyStyle}>{children}</div>
    </div>
  );

  if (!animate) {
    return content;
  }

  return (
    <Fade delayFrames={delayFrames} delaySec={delaySec} inFrames={12}>
      <ClipWipe
        direction="ltr"
        delayFrames={delayFrames}
        delaySec={delaySec}
        durationFrames={wipeDurationSec !== undefined ? undefined : wipeDurationFrames}
        durationSec={wipeDurationSec}
      >
        {content}
      </ClipWipe>
    </Fade>
  );
};
