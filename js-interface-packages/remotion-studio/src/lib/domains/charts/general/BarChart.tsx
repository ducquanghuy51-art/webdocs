import React from 'react';
import {
  spring} from 'remotion';
import {
  mapDomainToSvg,
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';

export interface BarChartDatum {
  label: string;
  value: number;
  color?: string;
}

export interface BarChartProps {
  data: BarChartDatum[];
  orientation?: 'vertical' | 'horizontal';
  maxValue?: number;
  width?: number;
  height?: number;
  staggerFrames?: number;
  delayFrames?: number;
  showValues?: boolean;
  unit?: string;
  defaultColor?: string;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const BarChart: React.FC<BarChartProps> = ({
  data,
  orientation = 'vertical',
  maxValue,
  width = 1040,
  height = 620,
  staggerFrames = 3,
  delayFrames = 0,
  showValues = true,
  unit = '',
  defaultColor,
  ariaLabel = 'Animated bar chart',
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const resolvedDefaultColor = defaultColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const resolvedMax =
    maxValue ?? Math.max(1, ...data.map((d) => d.value)) * 1.15;

  const padLeft = orientation === 'vertical' ? 84 : 180;
  const padRight = orientation === 'vertical' ? 48 : 96;
  const padTop = 56;
  const padBottom = orientation === 'vertical' ? 76 : 48;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const tickCount = 4;
  const ticks = Array.from({length: tickCount + 1}, (_, i) =>
    Math.round((resolvedMax * i) / tickCount)
  );

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      {/* Grid & Axis Ticks */}
      {orientation === 'vertical' ? (
        <g>
          {ticks.map((tv) => {
            const y = mapDomainToSvg(tv, [0, resolvedMax], [padTop + plotH, padTop]);
            return (
              <g key={`vt-${tv}`}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={padLeft + plotW}
                  y2={y}
                  stroke={theme.colors.grid}
                  strokeWidth={2}
                />
                <text
                  x={padLeft - 14}
                  y={y + 7}
                  fill={theme.colors.textSecondary}
                  fontSize={20}
                  textAnchor="end"
                  style={{fontVariantNumeric: 'tabular-nums'}}
                >
                  {tv}
                </text>
              </g>
            );
          })}
          <line
            x1={padLeft}
            y1={padTop + plotH}
            x2={padLeft + plotW}
            y2={padTop + plotH}
            stroke={theme.colors.axis}
            strokeWidth={2.5}
          />
        </g>
      ) : (
        <g>
          {ticks.map((tv) => {
            const x = mapDomainToSvg(tv, [0, resolvedMax], [padLeft, padLeft + plotW]);
            return (
              <g key={`ht-${tv}`}>
                <line
                  x1={x}
                  y1={padTop}
                  x2={x}
                  y2={padTop + plotH}
                  stroke={theme.colors.grid}
                  strokeWidth={2}
                />
                <text
                  x={x}
                  y={padTop + plotH + 30}
                  fill={theme.colors.textSecondary}
                  fontSize={20}
                  textAnchor="middle"
                  style={{fontVariantNumeric: 'tabular-nums'}}
                >
                  {tv}
                </text>
              </g>
            );
          })}
          <line
            x1={padLeft}
            y1={padTop}
            x2={padLeft}
            y2={padTop + plotH}
            stroke={theme.colors.axis}
            strokeWidth={2.5}
          />
        </g>
      )}

      {/* Bars */}
      {data.map((datum, idx) => {
        const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);
        const progress = Math.max(
          0,
          (reducedMotion ? 1 : spring({
            frame: localFrame,
            fps,
            config: {damping: 18, stiffness: 120},
          }))
        );
        const barColor = datum.color ?? resolvedDefaultColor;
        const displayValue = Math.round(datum.value * Math.min(1, progress));

        if (orientation === 'vertical') {
          const slotW = plotW / Math.max(1, data.length);
          const barW = Math.min(96, slotW * 0.58);
          const cx = padLeft + slotW * (idx + 0.5);
          const fullBarH = mapDomainToSvg(datum.value, [0, resolvedMax], [0, plotH]);
          const barH = Math.max(0, fullBarH * progress);
          const barY = padTop + plotH - barH;

          return (
            <g key={`vbar-${datum.label}-${idx}`}>
              <rect
                x={cx - barW / 2}
                y={barY}
                width={barW}
                height={barH}
                rx={6}
                fill={barColor}
              />
              {showValues && (
                <text
                  x={cx}
                  y={barY - 12}
                  fill={theme.colors.textPrimary}
                  fontSize={22}
                  fontWeight={600}
                  textAnchor="middle"
                  opacity={Math.min(1, progress * 2)}
                  style={{fontVariantNumeric: 'tabular-nums'}}
                >
                  {displayValue}
                  {unit}
                </text>
              )}
              <text
                x={cx}
                y={padTop + plotH + 36}
                fill={theme.colors.textSecondary}
                fontSize={22}
                textAnchor="middle"
              >
                {datum.label}
              </text>
            </g>
          );
        }

        const slotH = plotH / Math.max(1, data.length);
        const barH = Math.min(54, slotH * 0.58);
        const cy = padTop + slotH * (idx + 0.5);
        const fullBarW = mapDomainToSvg(datum.value, [0, resolvedMax], [0, plotW]);
        const barW = Math.max(0, fullBarW * progress);

        return (
          <g key={`hbar-${datum.label}-${idx}`}>
            <rect
              x={padLeft}
              y={cy - barH / 2}
              width={barW}
              height={barH}
              rx={6}
              fill={barColor}
            />
            <text
              x={padLeft - 16}
              y={cy + 7}
              fill={theme.colors.textSecondary}
              fontSize={22}
              textAnchor="end"
            >
              {datum.label}
            </text>
            {showValues && (
              <text
                x={padLeft + barW + 14}
                y={cy + 7}
                fill={theme.colors.textPrimary}
                fontSize={22}
                fontWeight={600}
                textAnchor="start"
                opacity={Math.min(1, progress * 2)}
                style={{fontVariantNumeric: 'tabular-nums'}}
              >
                {displayValue}
                {unit}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};
