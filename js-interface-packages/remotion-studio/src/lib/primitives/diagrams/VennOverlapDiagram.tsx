import React from 'react';
import {
  toRgba,
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';

export interface VennOverlapSet {
  label: string;
  color?: string;
}

export interface VennOverlapDiagramProps extends MotionTimingProps {
  sets: readonly VennOverlapSet[];
  intersectionLabel?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const VennOverlapDiagram: React.FC<VennOverlapDiagramProps> = ({
  sets,
  intersectionLabel,
  width = 560,
  height = 360,
  delayFrames = 0,
  durationFrames = 20,
  style,
}) => {
  const theme = useVideoTheme();
  const { progress } = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });

  const twoOrThree = sets.slice(0, 3);
  const centers =
    twoOrThree.length === 3
      ? [
          { x: 225, y: 150 },
          { x: 335, y: 150 },
          { x: 280, y: 235 },
        ]
      : [
          { x: 220, y: 180 },
          { x: 340, y: 180 },
        ];

  return (
    <svg
      viewBox="0 0 560 360"
      width={width}
      height={height}
      role="img"
      aria-label="Venn diagram"
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.typography.fontFamily,
        opacity: progress,
        ...style,
      }}
    >
      {twoOrThree.map((s, idx) => {
        const pt = centers[idx];
        const col =
          s.color ??
          theme.colors.seriesPalette[idx % theme.colors.seriesPalette.length] ??
          theme.colors.accent;
        return (
          <g key={idx}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={105}
              fill={toRgba(col, 0.18)}
              stroke={col}
              strokeWidth={theme.layout.strokeScale.primary}
            />
            <text
              x={pt.x + (idx === 0 ? -42 : idx === 1 ? 42 : 0)}
              y={pt.y + (idx === 2 ? 56 : -54)}
              textAnchor="middle"
              fill={theme.colors.textPrimary}
              fontSize={20}
              fontWeight={700}
            >
              {s.label.normalize('NFC')}
            </text>
          </g>
        );
      })}
      {intersectionLabel ? (
        <text
          x={280}
          y={twoOrThree.length === 3 ? 185 : 186}
          textAnchor="middle"
          fill={theme.colors.textPrimary}
          fontSize={18}
          fontWeight={700}
        >
          {intersectionLabel.normalize('NFC')}
        </text>
      ) : null}
    </svg>
  );
};
