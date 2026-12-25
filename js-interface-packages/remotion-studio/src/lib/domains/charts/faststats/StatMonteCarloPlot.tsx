import React from 'react';
import {
  interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface MonteCarloSamplePoint {
  n: number;
  value: number;
}

export interface StatMonteCarloPlotProps extends MotionTimingProps {
  title?: string;
  estimates: MonteCarloSamplePoint[];
  /** Theoretical target probability/expectation $p$. */
  theoreticalValue: number;
  theoreticalLabel?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const StatMonteCarloPlot: React.FC<StatMonteCarloPlotProps> = ({
  title = 'Hội tụ Thực nghiệm Monte Carlo',
  estimates,
  theoreticalValue,
  theoreticalLabel = 'Lý thuyết',
  width = 880,
  height = 480,
  delayFrames = 0,
  durationFrames = 48,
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

  const padLeft = 80;
  const padRight = 50;
  const padTop = 74;
  const padBottom = 64;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const allY = [...estimates.map((e) => e.value), theoreticalValue];
  const minY = Math.min(...allY);
  const maxY = Math.max(...allY);
  const spanY = Math.max(0.05, maxY - minY);
  const y0 = minY - spanY * 0.2;
  const y1 = maxY + spanY * 0.2;

  const toX = (idx: number) =>
    padLeft +
    (estimates.length <= 1 ? 0.5 : idx / (estimates.length - 1)) * plotW;
  const toY = (val: number) =>
    padTop + plotH - ((val - y0) / (y1 - y0)) * plotH;

  const visibleCount =
    progress <= 0.002
      ? 0
      : Math.max(1, Math.ceil(estimates.length * progress));
  const visible = estimates.slice(0, visibleCount);

  const pathD = visible
    .map(
      (pt, idx) =>
        `${idx === 0 ? 'M' : 'L'} ${toX(idx).toFixed(2)} ${toY(pt.value).toFixed(2)}`,
    )
    .join(' ');

  const latest = visible[visible.length - 1];
  const refY = toY(theoreticalValue);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={title}
      style={{ fontVariantNumeric: 'tabular-nums',
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        ...style,
      }}
    >
      <text
        x={padLeft}
        y={36}
        fill={theme.colors.textPrimary}
        fontSize={22}
        fontWeight={theme.fonts.displayWeight}
        fontFamily={theme.fonts.display}
      >
        {title}
      </text>

      {/* Axes */}
      <line
        x1={padLeft}
        y1={padTop + plotH}
        x2={width - padRight}
        y2={padTop + plotH}
        stroke={theme.colors.axis}
        strokeWidth={2}
      />
      <line
        x1={padLeft}
        y1={padTop}
        x2={padLeft}
        y2={padTop + plotH}
        stroke={theme.colors.axis}
        strokeWidth={2}
      />

      {/* Theoretical reference line */}
      <line
        x1={padLeft}
        y1={refY}
        x2={width - padRight}
        y2={refY}
        stroke={theme.colors.tones.success.ink}
        strokeWidth={2.2}
        strokeDasharray="7 5"
      />
      <text
        x={width - padRight}
        y={refY - 10}
        textAnchor="end"
        fill={theme.colors.tones.success.ink}
        fontSize={14}
        fontWeight={600}
        fontFamily={theme.fonts.mono}
      >
        {theoreticalLabel}: {theoreticalValue}
      </text>

      {pathD && (
        <path
          d={pathD}
          fill="none"
          stroke={theme.colors.accent}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {latest && (
        <g>
          <circle
            cx={toX(visible.length - 1)}
            cy={toY(latest.value)}
            r={5.5}
            fill={theme.colors.tones.warning.ink}
            stroke={theme.colors.background}
            strokeWidth={2}
          />
          <rect
            x={padLeft}
            y={padTop + plotH + 16}
            width={240}
            height={28}
            rx={6}
            fill={toRgba(theme.colors.surfaceElevated, 0.9)}
            stroke={toRgba(theme.colors.border, 0.8)}
          />
          <text
            x={padLeft + 12}
            y={padTop + plotH + 35}
            fill={theme.colors.textPrimary}
            fontSize={14}
            fontFamily={theme.fonts.mono}
          >
            N = {latest.n} · Ước lượng = {latest.value.toFixed(4)}
          </text>
        </g>
      )}
    </svg>
  );
};
