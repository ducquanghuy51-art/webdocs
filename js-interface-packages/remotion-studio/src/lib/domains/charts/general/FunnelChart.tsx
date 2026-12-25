import React, {useMemo} from 'react';
import {
  spring} from 'remotion';
import {
  isBrightColor,
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';

export interface FunnelStage {
  id: string;
  label: string;
  value: number;
  sublabel?: string;
  color?: string;
}

export interface FunnelChartProps {
  stages: FunnelStage[];
  title?: string;
  shape?: 'trapezoid' | 'bar-centered';
  unit?: string;
  showPercentages?: boolean;
  showStepConversion?: boolean;
  decimalPlaces?: number;
  width?: number;
  height?: number;
  staggerFrames?: number;
  delayFrames?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const fmtFunnelNum = (val: number, decimals: number): string => {
  if (!Number.isFinite(val)) return '0';
  if (decimals > 0) return val.toFixed(decimals);
  return Math.round(val).toLocaleString('en-US');
};

export const FunnelChart: React.FC<FunnelChartProps> = ({
  stages,
  title,
  shape = 'trapezoid',
  unit = '',
  showPercentages = true,
  showStepConversion = true,
  decimalPlaces = 0,
  width = 1040,
  height = 640,
  staggerFrames = 3,
  delayFrames = 0,
  ariaLabel = 'Conversion funnel stage chart',
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const palette =
    theme.colors.series.length > 0
      ? theme.colors.series
      : [theme.colors.accent, theme.colors.tones.success.ink, theme.colors.tones.warning.ink];

  const resolvedStages = useMemo(() => {
    const topValue = Math.max(1e-6, stages[0]?.value ?? 1);
    return stages.map((st, idx) => {
      const prevValue = idx > 0 ? Math.max(1e-6, stages[idx - 1].value) : topValue;
      const overallPct = (st.value / topValue) * 100;
      const stepPct = idx > 0 ? (st.value / prevValue) * 100 : 100;
      const nextVal = idx < stages.length - 1 ? stages[idx + 1].value : st.value * 0.72;
      return {
        ...st,
        color: st.color ?? palette[idx % palette.length],
        topFrac: Math.max(0.14, Math.min(1, st.value / topValue)),
        bottomFrac:
          shape === 'trapezoid'
            ? Math.max(0.12, Math.min(1, nextVal / topValue))
            : Math.max(0.14, Math.min(1, st.value / topValue)),
        overallPct,
        stepPct,
      };
    });
  }, [stages, shape, theme.colors]);

  const hasTitle = Boolean(title);
  const padTop = hasTitle ? 72 : 34;
  const padBottom = 34;
  const padLeft = 260;
  const padRight = showPercentages ? 240 : 60;
  const funnelW = Math.max(200, width - padLeft - padRight);
  const funnelH = Math.max(160, height - padTop - padBottom);
  const cx = padLeft + funnelW / 2;

  const n = Math.max(1, resolvedStages.length);
  const gap = shape === 'trapezoid' ? 6 : 12;
  const rowH = (funnelH - gap * Math.max(0, n - 1)) / n;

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
      {title && (
        <text
          fontFamily={theme.fonts.display}
          x={width / 2}
          y={36}
          fill={theme.colors.textPrimary}
          fontSize={26}
          fontWeight={theme.fonts.displayWeight}
          textAnchor="middle"
        >
          {title}
        </text>
      )}

      {resolvedStages.map((stage, idx) => {
        const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);
        const prog = Math.max(
          0,
          (reducedMotion ? 1 : spring({
            frame: localFrame,
            fps,
            config: {damping: 18, stiffness: 120},
          }))
        );

        const y1 = padTop + idx * (rowH + gap);
        const y2 = y1 + rowH;
        const cy = (y1 + y2) / 2;
        const topHalf = (funnelW * stage.topFrac * prog) / 2;
        const botHalf = (funnelW * stage.bottomFrac * prog) / 2;

        return (
          <g key={`fn-${stage.id}`} opacity={Math.min(1, prog * 1.5)}>
            {/* Left Stage Label */}
            <text
              x={padLeft - 24}
              y={stage.sublabel ? cy - 4 : cy + 6}
              fill={theme.colors.textPrimary}
              fontSize={20}
              fontWeight={600}
              textAnchor="end"
            >
              {stage.label}
            </text>
            {stage.sublabel && (
              <text
                x={padLeft - 24}
                y={cy + 20}
                fill={theme.colors.textSecondary}
                fontSize={15}
                textAnchor="end"
              >
                {stage.sublabel}
              </text>
            )}

            {/* Funnel Geometry */}
            {shape === 'trapezoid' ? (
              <polygon
                points={`${cx - topHalf},${y1} ${cx + topHalf},${y1} ${cx + botHalf},${y2} ${cx - botHalf},${y2}`}
                fill={stage.color}
                fillOpacity={0.9}
              />
            ) : (
              <rect
                x={cx - topHalf}
                y={y1}
                width={Math.max(4, topHalf * 2)}
                height={rowH}
                rx={10}
                fill={stage.color}
                fillOpacity={0.9}
              />
            )}

            {/* Centered Stage Value */}
            <text
              x={cx}
              y={cy + 7}
              fill={
                isBrightColor(stage.color)
                  ? theme.mode === 'light'
                    ? theme.colors.textPrimary
                    : theme.colors.textOnAccent
                  : theme.mode === 'dark'
                    ? theme.colors.textPrimary
                    : theme.colors.textOnAccent
              }
              fontSize={22}
              fontWeight={600}
              textAnchor="middle"
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {fmtFunnelNum(stage.value * Math.min(1, prog), decimalPlaces)}
              {unit}
            </text>

            {/* Right-side Percentages & Step Conversion */}
            {showPercentages && (
              <g style={{fontVariantNumeric: 'tabular-nums'}}>
                <text
                  x={padLeft + funnelW + 24}
                  y={showStepConversion && idx > 0 ? cy - 2 : cy + 6}
                  fill={theme.colors.textPrimary}
                  fontSize={20}
                  fontWeight={600}
                  textAnchor="start"
                >
                  {stage.overallPct.toFixed(1)}% tổng
                </text>
                {showStepConversion && idx > 0 && (
                  <text
                    x={padLeft + funnelW + 24}
                    y={cy + 20}
                    fill={stage.stepPct >= 50 ? theme.colors.tones.success.ink : theme.colors.tones.warning.ink}
                    fontSize={15}
                    fontWeight={600}
                    textAnchor="start"
                  >
                    ↳ {stage.stepPct.toFixed(1)}% so với tầng trước
                  </text>
                )}
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};
