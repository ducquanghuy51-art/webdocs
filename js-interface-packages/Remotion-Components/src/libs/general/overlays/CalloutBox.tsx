import React from 'react';
import {ClipWipe, Fade, useVideoTheme} from '@lib/core';

export interface CalloutBoxProps {
  label?: string;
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

export const CalloutBox: React.FC<CalloutBoxProps> = ({
  label,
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
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const resolvedBg = backgroundColor ?? theme.colors.surfaceOverlay;

  const boxStyle: React.CSSProperties = {
    width,
    backgroundColor: resolvedBg,
    borderLeft: `${theme.layout.strokeBold}px solid ${resolvedAccent}`,
    borderTop: `1px solid ${theme.colors.border}`,
    borderRight: `1px solid ${theme.colors.border}`,
    borderBottom: `1px solid ${theme.colors.border}`,
    borderRadius: theme.layout.radiusMd,
    padding: `${Math.round(theme.layout.panelPadding * 0.85)}px ${theme.layout.panelPadding}px`,
    fontFamily: theme.typography.fontFamily,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    boxSizing: 'border-box',
    ...style,
  };

  const labelStyle: React.CSSProperties = {
    fontSize: theme.typography.labelSize,
    fontWeight: 700,
    letterSpacing: '0.02em',
    color: resolvedAccent,
  };

  const bodyStyle: React.CSSProperties = {
    fontSize: Math.round(theme.typography.bodySize * 1.071),
    fontWeight: 500,
    lineHeight: theme.typography.lineHeightRatio,
    color: theme.colors.textPrimary,
  };

  return (
    <Fade delayFrames={delayFrames} delaySec={delaySec} inFrames={12}>
      <ClipWipe
        direction="ltr"
        delayFrames={delayFrames}
        delaySec={delaySec}
        durationFrames={wipeDurationSec !== undefined ? undefined : wipeDurationFrames}
        durationSec={wipeDurationSec}
      >
        <div style={boxStyle}>
          {label && <div style={labelStyle}>{label}</div>}
          <div style={bodyStyle}>{children}</div>
        </div>
      </ClipWipe>
    </Fade>
  );
};
