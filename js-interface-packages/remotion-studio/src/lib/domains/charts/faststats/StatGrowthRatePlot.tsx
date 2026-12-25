import React from 'react';
import {
  interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface GrowthRatePoint {
  label: string;
  value: number;
}

export interface StatGrowthRatePlotProps extends MotionTimingProps {
  title?: string;
  points: GrowthRatePoint[];
  /** Optional compound annual growth rate label (e.g. `"CAGR: +14.2%"`). */
  cagrLabel?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const StatGrowthRatePlot: React.FC<StatGrowthRatePlotProps> = ({
  title = 'Tăng trưởng Chuỗi Thời gian',
  points,
  cagrLabel,
  width = 880,
  height = 480,
  delayFrames = 0,
  durationFrames = 42,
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

  const padLeft = 72;
  const padRight = 48;
  const padTop = 78;
  const padBottom = 68;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const vals = points.map((p) => p.value);
  const minV = vals.length > 0 ? Math.min(...vals) * 0.85 : 0;
  const maxV = vals.length > 0 ? Math.max(...vals) * 1.15 : 100;
  const span = Math.max(1, maxV - minV);

  const toX = (idx: number) =>
    padLeft + (points.length <= 1 ? 0.5 : idx / (points.length - 1)) * plotW;
  const toY = (v: number) => padTop + plotH - ((v - minV) / span) * plotH;

  const visibleCount =
    progress <= 0.002
      ? 0
      : Math.max(1, Math.ceil(points.length * progress));
  const visible = points.slice(0, visibleCount);

  const lineD = visible
    .map(
      (pt, idx) =>
        `${idx === 0 ? 'M' : 'L'} ${toX(idx).toFixed(2)} ${toY(pt.value).toFixed(2)}`,
    )
    .join(' ');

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

      {cagrLabel && (
        <g>
          <rect
            x={width - padRight - 170}
            y={18}
            width={170}
            height={32}
            rx={8}
            fill={toRgba(theme.colors.tones.success.ink, 0.16)}
            stroke={theme.colors.tones.success.ink}
            strokeWidth={1.5}
          />
          <text
            x={width - padRight - 85}
            y={39}
            textAnchor="middle"
            fill={theme.colors.tones.success.ink}
            fontSize={14}
            fontWeight={600}
            fontFamily={theme.fonts.mono}
          >
            {cagrLabel}
          </text>
        </g>
      )}

      <line
        x1={padLeft}
        y1={padTop + plotH}
        x2={width - padRight}
        y2={padTop + plotH}
        stroke={theme.colors.axis}
        strokeWidth={2}
      />

      {lineD && (
        <path
          d={lineD}
          fill="none"
          stroke={theme.colors.accent}
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {visible.map((pt, idx) => {
        const cx = toX(idx);
        const cy = toY(pt.value);
        const prev = idx > 0 ? visible[idx - 1] : null;
        const pct =
          prev && prev.value !== 0
            ? ((pt.value - prev.value) / Math.abs(prev.value)) * 100
            : null;
        return (
          <g key={`${pt.label}-${idx}`}>
            <circle
              cx={cx}
              cy={cy}
              r={5.5}
              fill={theme.colors.accent}
              stroke={theme.colors.background}
              strokeWidth={2}
            />
            <text
              x={cx}
              y={padTop + plotH + 26}
              textAnchor="middle"
              fill={theme.colors.textSecondary}
              fontSize={14}
              fontFamily={theme.fonts.body}
            >
              {pt.label}
            </text>
            {pct !== null && (
              <text
                x={(toX(idx - 1) + cx) / 2}
                y={(toY(prev!.value) + cy) / 2 - 12}
                textAnchor="middle"
                fill={pct >= 0 ? theme.colors.tones.success.ink : theme.colors.tones.danger.ink}
                fontSize={14}
                fontWeight={600}
                fontFamily={theme.fonts.mono}
              >
                {pct >= 0 ? `+${pct.toFixed(1)}%` : `${pct.toFixed(1)}%`}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};
