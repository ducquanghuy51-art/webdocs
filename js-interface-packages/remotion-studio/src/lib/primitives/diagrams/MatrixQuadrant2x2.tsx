import React from 'react';
import {
  MIN_TEXT_PX,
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
        gap: theme.spacing[12],
        width: '100%',
        fontFamily: theme.fonts.body,
        opacity: progress,
        ...style,
      }}
    >
      {yAxisLabel ? (
        <div
          style={{
            fontSize: Math.max(MIN_TEXT_PX.caption, 18),
            fontWeight: 600,
            color: theme.colors.textSecondary,
          }}
        >
          ↑ {yAxisLabel.normalize('NFC')}
        </div>
      ) : null}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: theme.spacing[16],
        }}
      >
        {quadrants.map((cell, idx) => {
          const col =
            theme.colors.series[idx % theme.colors.series.length] ??
            theme.colors.accent;
          return (
            <div
              key={idx}
              style={{
                padding: theme.spacing[24],
                borderRadius: theme.radius.md,
                backgroundColor: cell.highlighted
                  ? theme.colors.surfaceElevated
                  : theme.colors.surface,
                border: `1.5px solid ${cell.highlighted ? col : theme.colors.border}`,
                display: 'flex',
                flexDirection: 'column',
                gap: theme.spacing[8],
              }}
            >
              <div
                style={{
                  fontFamily: theme.fonts.display,
                  fontSize: Math.max(MIN_TEXT_PX.body, 24),
                  fontWeight: theme.fonts.displayWeight,
                  color: theme.colors.textPrimary,
                }}
              >
                {cell.title.normalize('NFC')}
              </div>
              {cell.detail ? (
                <div
                  style={{
                    fontSize: Math.max(MIN_TEXT_PX.caption, 18),
                    color: theme.colors.textSecondary,
                    lineHeight: theme.lineHeights.body,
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
            fontSize: Math.max(MIN_TEXT_PX.caption, 18),
            fontWeight: 600,
            color: theme.colors.textSecondary,
          }}
        >
          {xAxisLabel.normalize('NFC')} →
        </div>
      ) : null}
    </div>
  );
};
