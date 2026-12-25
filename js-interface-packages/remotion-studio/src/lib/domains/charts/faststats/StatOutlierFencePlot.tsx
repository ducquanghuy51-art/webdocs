'use client';

import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface StatOutlierFencePlotProps extends MotionTimingProps {
  /** Tiêu đề biểu đồ. */
  title?: string;
  /** Toàn bộ giá trị mẫu. */
  values: readonly number[];
  q1: number;
  median: number;
  q3: number;
  lowerFence: number;
  upperFence: number;
  outliers: readonly number[];
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

/**
 * Biểu đồ phát hiện ngoại lai theo rào Tukey `[Q1 - 1.5*IQR, Q3 + 1.5*IQR]` (`statOutliers` của `faststats`).
 */
export const StatOutlierFencePlot: React.FC<StatOutlierFencePlotProps> = ({
  title = 'Phát hiện Ngoại lai (Tukey IQR Fences)',
  values,
  q1,
  median,
  q3,
  lowerFence,
  upperFence,
  outliers,
  width = 680,
  height = 240,
  delayFrames = 0,
  durationFrames = 26,
  style,
}) => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const safeDur = Math.max(1, durationFrames);
  const progress = interpolate(frame, [delayFrames, delayFrames + safeDur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const allNums = [...values, lowerFence, upperFence];
  const minVal = Math.min(...allNums);
  const maxVal = Math.max(...allNums);
  const span = Math.max(1e-6, maxVal - minVal);
  const padX = 48;
  const plotW = width - padX * 2;
  const toX = (v: number) => padX + ((v - minVal) / span) * plotW;

  const outlierSet = new Set(outliers);
  const cy = height * 0.48;

  return (
    <div
      style={{
        background: theme.colors.surface,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 18,
        padding: '18px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <span style={{fontFamily: theme.fonts.display, fontSize: 17, fontWeight: theme.fonts.displayWeight, color: theme.colors.textPrimary}}>
          {title}
        </span>
        <span
          style={{
            fontSize: 14,
            fontFamily: theme.fonts.mono,
            fontWeight: 600,
            padding: '3px 10px',
            borderRadius: 999,
            background: toRgba(
              outliers.length > 0 ? theme.colors.tones.warning.ink : theme.colors.tones.success.ink,
              0.16,
            ),
            color: outliers.length > 0 ? theme.colors.tones.warning.ink : theme.colors.tones.success.ink,
          }}
        >
          {outliers.length} ngoại lai
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={title}
        style={{ fontVariantNumeric: 'tabular-nums',width: '100%', height: 'auto', display: 'block'}}
      >
        {/* Axis */}
        <line
          x1={padX}
          y1={cy + 46}
          x2={width - padX}
          y2={cy + 46}
          stroke={theme.colors.border}
          strokeWidth={1.5}
        />

        {/* Lower & Upper Fences */}
        <line
          x1={toX(lowerFence)}
          y1={cy - 44}
          x2={toX(lowerFence)}
          y2={cy + 44}
          stroke={theme.colors.tones.warning.ink}
          strokeWidth={2}
          strokeDasharray="5 4"
          opacity={progress}
        />
        <line
          x1={toX(upperFence)}
          y1={cy - 44}
          x2={toX(upperFence)}
          y2={cy + 44}
          stroke={theme.colors.tones.warning.ink}
          strokeWidth={2}
          strokeDasharray="5 4"
          opacity={progress}
        />

        {/* IQR Box */}
        <rect
          x={toX(q1)}
          y={cy - 24}
          width={Math.max(2, (toX(q3) - toX(q1)) * progress)}
          height={48}
          rx={6}
          fill={toRgba(theme.colors.accent, 0.2)}
          stroke={theme.colors.accent}
          strokeWidth={2}
        />

        {/* Median */}
        <line
          x1={toX(median)}
          y1={cy - 26}
          x2={toX(median)}
          y2={cy + 26}
          stroke={theme.colors.tones.success.ink}
          strokeWidth={3}
          opacity={progress}
        />

        {/* Sample Points */}
        {values.map((v, idx) => {
          const isOut = outlierSet.has(v);
          return (
            <circle
              key={`${idx}-${v}`}
              cx={toX(v)}
              cy={cy}
              r={isOut ? 6.5 : 4.5}
              fill={isOut ? theme.colors.tones.warning.ink : theme.colors.textPrimary}
              opacity={progress}
            />
          );
        })}

        {/* Fence Labels */}
        <text
          x={toX(lowerFence)}
          y={cy + 66}
          fill={theme.colors.tones.warning.ink}
          fontSize={14}
          fontFamily={theme.fonts.mono}
          textAnchor="middle"
        >
          L={lowerFence.toFixed(1)}
        </text>
        <text
          x={toX(upperFence)}
          y={cy + 66}
          fill={theme.colors.tones.warning.ink}
          fontSize={14}
          fontFamily={theme.fonts.mono}
          textAnchor="middle"
        >
          U={upperFence.toFixed(1)}
        </text>
      </svg>
    </div>
  );
};
