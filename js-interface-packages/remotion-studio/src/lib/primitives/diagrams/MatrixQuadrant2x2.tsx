import React from 'react';
import {
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';

export interface MatrixQuadrantCell {
  title: string;
  detail?: string;
  highlighted?: boolean;
}

export interface MatrixQuadrant2x2Props extends MotionTimingProps {
  quadrants: readonly [
    MatrixQuadrantCell,
    MatrixQuadrantCell,
    MatrixQuadrantCell,
    MatrixQuadrantCell,
  ];
  xAxisLabel?: string;
  yAxisLabel?: string;
  style?: React.CSSProperties;
}

export const MatrixQuadrant2x2: React.FC<MatrixQuadrant2x2Props> = ({
  quadrants,
  xAxisLabel,
  yAxisLabel,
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

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: theme.layout.spacing.s3,
        width: '100%',
        fontFamily: theme.typography.fontFamily,
        opacity: progress,
        ...style,
      }}
    >
      {yAxisLabel ? (
        <div
          style={{
            fontSize: Math.max(theme.typography.scaleFloors.minCaptionPx, 18),
            fontWeight: 700,
            color: theme.colors.textMuted,
          }}
        >
          ↑ {yAxisLabel.normalize('NFC')}
        </div>
      ) : null}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: theme.layout.spacing.s4,
        }}
      >
        {quadrants.map((cell, idx) => {
          const col =
            theme.colors.seriesPalette[idx % theme.colors.seriesPalette.length] ??
            theme.colors.accent;
          return (
            <div
              key={idx}
              style={{
                padding: theme.layout.spacing.s5,
                borderRadius: theme.layout.radiusMd,
                backgroundColor: cell.highlighted
                  ? theme.colors.surfaceElevated
                  : theme.colors.surface,
                border: `1.5px solid ${cell.highlighted ? col : theme.colors.border}`,
                display: 'flex',
                flexDirection: 'column',
                gap: theme.layout.spacing.s2,
              }}
            >
              <div
                style={{
                  fontSize: Math.max(theme.typography.scaleFloors.minBodyPx, 24),
                  fontWeight: 700,
                  color: theme.colors.textPrimary,
                }}
              >
                {cell.title.normalize('NFC')}
              </div>
              {cell.detail ? (
                <div
                  style={{
                    fontSize: Math.max(theme.typography.scaleFloors.minCaptionPx, 18),
                    color: theme.colors.textSecondary,
                    lineHeight: theme.typography.lineHeights.body,
                    textWrap: 'pretty',
                  }}
                >
                  {cell.detail.normalize('NFC')}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      {xAxisLabel ? (
        <div
          style={{
            textAlign: 'right',
            fontSize: Math.max(theme.typography.scaleFloors.minCaptionPx, 18),
            fontWeight: 700,
            color: theme.colors.textMuted,
          }}
        >
          {xAxisLabel.normalize('NFC')} →
        </div>
      ) : null}
    </div>
  );
};
