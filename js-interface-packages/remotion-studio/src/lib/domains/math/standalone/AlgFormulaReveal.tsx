import React from 'react';
import {Fade, SpringSlide, useVideoTheme} from '@lib/core';
import {Latex} from '@lib/primitives';

export interface AlgFormulaRevealProps {
  latex: string;
  displayMode?: boolean;
  caption?: React.ReactNode;
  delayFrames?: number;
  captionDelayFrames?: number;
  accentColor?: string;
  boxed?: boolean;
  boxPadding?: string | number;
  fontSize?: number;
  style?: React.CSSProperties;
}

export const AlgFormulaReveal: React.FC<AlgFormulaRevealProps> = ({
  latex,
  displayMode = true,
  caption,
  delayFrames = 0,
  captionDelayFrames,
  accentColor,
  boxed = false,
  boxPadding = '20px 32px',
  fontSize,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const resolvedCaptionDelay = captionDelayFrames ?? delayFrames;
  const resolvedFontSize = fontSize ?? Math.round(theme.typography.headingSize * 1.07);

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 20,
    fontFamily: theme.typography.fontFamily,
  };

  const captionStyle: React.CSSProperties = {
    fontSize: Math.round(theme.typography.bodySize * 1.143),
    fontWeight: 500,
    color: theme.colors.textMuted,
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  };

  const boxStyle: React.CSSProperties = boxed
    ? {
        padding: boxPadding,
        borderRadius: 14,
        border: `2px solid ${resolvedAccent}`,
        backgroundColor: theme.colors.surface,
      }
    : {};

  return (
    <div style={{...containerStyle, ...style}}>
      {caption && (
        <Fade delayFrames={resolvedCaptionDelay} inFrames={16}>
          <div style={captionStyle}>{caption}</div>
        </Fade>
      )}
      <Fade delayFrames={delayFrames} inFrames={18}>
        <SpringSlide delayFrames={delayFrames} fromY={20} damping={18} stiffness={120}>
          <div style={boxStyle}>
            <Latex
              latex={latex}
              displayMode={displayMode}
              fontSize={resolvedFontSize}
              color={resolvedAccent}
            />
          </div>
        </SpringSlide>
      </Fade>
    </div>
  );
};
