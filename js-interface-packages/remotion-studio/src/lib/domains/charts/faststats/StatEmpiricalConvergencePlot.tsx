'use client';

import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface StatEmpiricalConvergencePlotProps extends MotionTimingProps {
  title?: string;
  trials: number;
  successes: number;
  probability: number;
  theoreticalProb?: number;
  upperTailBound?: number;
  lowerInsideBound?: number | null;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

/**
 * Biểu đồ so sánh tần suất thực nghiệm `f_n = k/n`, xác suất lý thuyết và cận bất đẳng thức (`statEmpiricalProb`, `statProbBound`).
 */
export const StatEmpiricalConvergencePlot: React.FC<StatEmpiricalConvergencePlotProps> = ({
  title = 'Tần suất Thực nghiệm & Cận Xác suất',
  trials,
  successes,
  probability,
  theoreticalProb,
  upperTailBound,
  lowerInsideBound,
  width = 640,
  height = 240,
  delayFrames = 0,
  durationFrames = 24,
  style,
}) => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const safeDur = Math.max(1, durationFrames);
  const progress = interpolate(frame, [delayFrames, delayFrames + safeDur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const barRows = [
    {
      label: `Thực nghiệm (${successes}/${trials})`,
      val: probability,
      color: theme.colors.accent,
    },
    ...(theoreticalProb !== undefined
      ? [{label: 'Lý thuyết P(A)', val: theoreticalProb, color: theme.colors.tones.success.ink}]
      : []),
    ...(upperTailBound !== undefined
      ? [{label: 'Cận trên (Markov/Chebyshev)', val: Math.min(1, upperTailBound), color: theme.colors.tones.warning.ink}]
      : []),
    ...(lowerInsideBound !== undefined && lowerInsideBound !== null
      ? [{label: 'Cận dưới miền trong', val: Math.max(0, lowerInsideBound), color: theme.colors.textSecondary}]
      : []),
  ];

  const padL = 210;
  const padR = 64;
  const barMaxW = width - padL - padR;

  return (
    <div
      style={{
        background: theme.colors.surface,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 18,
        padding: '18px 22px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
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
            color: theme.colors.accent,
            background: toRgba(theme.colors.accent, 0.14),
            padding: '3px 10px',
            borderRadius: 999,
            fontWeight: 600,
          }}
        >
          n = {trials}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={title}
        style={{ fontVariantNumeric: 'tabular-nums',width: '100%', height: 'auto', display: 'block'}}
      >
        {barRows.map((row, idx) => {
          const y = 26 + idx * 48;
          const w = Math.max(2, Math.min(1, row.val) * barMaxW * progress);
          return (
            <g key={row.label}>
              <text
                x={10}
                y={y + 18}
                fill={theme.colors.textPrimary}
                fontSize={14}
                fontWeight={600}
                fontFamily={theme.fonts.body}
              >
                {row.label}
              </text>
              <rect
                x={padL}
                y={y}
                width={barMaxW}
                height={26}
                rx={6}
                fill={toRgba(theme.colors.textPrimary, 0.06)}
              />
              <rect
                x={padL}
                y={y}
                width={w}
                height={26}
                rx={6}
                fill={row.color}
              />
              <text
                x={padL + barMaxW + 10}
                y={y + 18}
                fill={row.color}
                fontSize={14}
                fontWeight={600}
                fontFamily={theme.fonts.mono}
              >
                {(row.val * 100).toFixed(1)}%
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
