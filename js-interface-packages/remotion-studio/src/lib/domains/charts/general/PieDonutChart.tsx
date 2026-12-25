import React from 'react';
import {
  interpolate} from 'remotion';
import {
  MotionTimingProps,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface PieSlice {
  label: string;
  value: number;
  color: string;
}

export interface PieDonutChartProps extends MotionTimingProps {
  slices: PieSlice[];
  radius?: number;
  innerRadius?: number;
  centerLabel?: string;
  showLegend?: boolean;
  legendPlacement?: 'right' | 'bottom';
  style?: React.CSSProperties;
}

export const PieDonutChart: React.FC<PieDonutChartProps> = ({
  slices,
  radius = 200,
  innerRadius = 110,
  durationFrames = 42,
  delayFrames = 0,
  centerLabel,
  showLegend = true,
  legendPlacement = 'right',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const localFrame = frame - delayFrames;

  const progress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const total = slices.reduce((acc, s) => acc + Math.max(0, s.value), 0) || 1;
  const clampedInner = Math.max(0, Math.min(radius - 4, innerRadius));
  const strokeWidth = radius - clampedInner;
  const ringRadius = clampedInner + strokeWidth / 2;
  const circumference = 2 * Math.PI * ringRadius;
  const svgSize = radius * 2 + 32;
  const cx = svgSize / 2;
  const cy = svgSize / 2;

  let cumulativeFraction = 0;
  const computedSlices = slices.map((slice) => {
    const fraction = Math.max(0, slice.value) / total;
    const startAngleDeg = -90 + cumulativeFraction * 360;
    cumulativeFraction += fraction;
    const arcLength = fraction * circumference * progress;
    return {
      ...slice,
      fraction,
      startAngleDeg,
      arcLength,
    };
  });

  const isBottomLegend = legendPlacement === 'bottom';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: isBottomLegend ? 'column' : 'row',
        alignItems: 'center',
        gap: isBottomLegend ? 32 : 64,
        maxWidth: '100%',
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      <svg
        width={svgSize}
        height={svgSize}
        viewBox={`0 0 ${svgSize} ${svgSize}`}
        aria-label="Pie and donut chart"
        style={{
          display: 'block',
          maxWidth: '100%',
          height: 'auto',
          flexShrink: 0,
        }}
      >
        <circle
          cx={cx}
          cy={cy}
          r={ringRadius}
          fill="none"
          stroke={theme.colors.grid}
          strokeWidth={strokeWidth}
        />

        {computedSlices.map((slice, idx) => (
          <circle
            key={`slice-${slice.label}-${idx}`}
            cx={cx}
            cy={cy}
            r={ringRadius}
            fill="none"
            stroke={slice.color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${slice.arcLength.toFixed(2)} ${circumference.toFixed(2)}`}
            transform={`rotate(${slice.startAngleDeg.toFixed(2)} ${cx} ${cy})`}
          />
        ))}

        {centerLabel && clampedInner > 40 && (
          <text
            x={cx}
            y={cy + 10}
            fill={theme.colors.textPrimary}
            fontSize={32}
            fontWeight={700}
            textAnchor="middle"
            style={{fontVariantNumeric: 'tabular-nums'}}
          >
            {centerLabel}
          </text>
        )}
      </svg>

      {showLegend && (
        <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
          {computedSlices.map((slice, idx) => (
            <div
              key={`legend-${slice.label}-${idx}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                opacity: progress,
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 4,
                  backgroundColor: slice.color,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: 26,
                  fontWeight: 500,
                  color: theme.colors.textPrimary,
                  minWidth: 160,
                }}
              >
                {slice.label}
              </span>
              <span
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  color: theme.colors.textMuted,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {Math.round(slice.fraction * 100)}%
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
