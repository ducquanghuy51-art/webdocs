import React from 'react';
import {
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';

export interface ConnectorAnnotationProps extends MotionTimingProps {
  from: { x: number; y: number };
  to: { x: number; y: number };
  label: string;
  accentColor?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const ConnectorAnnotation: React.FC<ConnectorAnnotationProps> = ({
  from,
  to,
  label,
  accentColor,
  width = 480,
  height = 240,
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const theme = useVideoTheme();
  const accent = accentColor ?? theme.colors.accent;
  const { progress } = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });

  const midX = (from.x + to.x) / 2;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.typography.fontFamily,
        opacity: progress,
        ...style,
      }}
    >
      <path
        d={`M ${from.x} ${from.y} L ${midX} ${to.y} L ${to.x} ${to.y}`}
        fill="none"
        stroke={accent}
        strokeWidth={theme.layout.strokeScale.axis}
      />
      <circle cx={from.x} cy={from.y} r={5} fill={accent} />
      <text
        x={to.x + 8}
        y={to.y + 6}
        fill={theme.colors.textPrimary}
        fontSize={18}
        fontWeight={700}
      >
        {label.normalize('NFC')}
      </text>
    </svg>
  );
};
