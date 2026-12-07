var e=`import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface ConfidenceIntervalItem {
  label: string;
  estimate: number;
  lower: number;
  upper: number;
}

export interface ConfidenceIntervalPlotProps extends MotionTimingProps {
  title?: string;
  intervals: ConfidenceIntervalItem[];
  /** Optional null/target reference value $\\theta_0$. */
  referenceValue?: number;
  domain?: [number, number];
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const ConfidenceIntervalPlot: React.FC<ConfidenceIntervalPlotProps> = ({
  title = 'Biểu đồ Khoảng Tin cậy (Forest Plot)',
  intervals,
  referenceValue,
  domain,
  width = 880,
  height = 480,
  delayFrames = 0,
  durationFrames = 36,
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

  const allVals = intervals.flatMap((iv) => [iv.lower, iv.upper, iv.estimate]);
  if (referenceValue !== undefined) allVals.push(referenceValue);
  const rawMin = allVals.length > 0 ? Math.min(...allVals) : 0;
  const rawMax = allVals.length > 0 ? Math.max(...allVals) : 10;
  const span = Math.max(1, rawMax - rawMin);
  const xMin = domain ? domain[0] : rawMin - span * 0.15;
  const xMax = domain ? domain[1] : rawMax + span * 0.15;

  const padLeft = 170;
  const padRight = 50;
  const padTop = 74;
  const padBottom = 56;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const toX = (val: number) =>
    padLeft + ((val - xMin) / Math.max(1e-6, xMax - xMin)) * plotW;

  const n = Math.max(1, intervals.length);
  const rowStep = plotH / n;

  return (
    <svg
      viewBox={\`0 0 \${width} \${height}\`}
      width={width}
      height={height}
      role="img"
      aria-label={title}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        ...style,
      }}
    >
      <text
        x={36}
        y={36}
        fill={theme.colors.textPrimary}
        fontSize={22}
        fontWeight={700}
        fontFamily={theme.typography.fontFamily}
      >
        {title}
      </text>

      {referenceValue !== undefined && (
        <g>
          <line
            x1={toX(referenceValue)}
            y1={padTop}
            x2={toX(referenceValue)}
            y2={padTop + plotH}
            stroke={theme.colors.warning}
            strokeWidth={2}
            strokeDasharray="6 5"
          />
          <text
            x={toX(referenceValue)}
            y={padTop - 10}
            textAnchor="middle"
            fill={theme.colors.warning}
            fontSize={14}
            fontWeight={700}
            fontFamily={theme.typography.monoFamily}
          >
            θ₀ = {referenceValue}
          </text>
        </g>
      )}

      {intervals.map((iv, idx) => {
        const cy = padTop + rowStep * (idx + 0.5);
        const cx = toX(iv.estimate);
        const curLo = iv.estimate + (iv.lower - iv.estimate) * progress;
        const curHi = iv.estimate + (iv.upper - iv.estimate) * progress;
        const x1 = toX(curLo);
        const x2 = toX(curHi);
        const capturesRef =
          referenceValue === undefined ||
          (iv.lower <= referenceValue && referenceValue <= iv.upper);
        const tone = capturesRef ? theme.colors.success : theme.colors.danger;

        return (
          <g key={\`\${iv.label}-\${idx}\`}>
            <line
              x1={padLeft}
              y1={cy}
              x2={width - padRight}
              y2={cy}
              stroke={toRgba(theme.colors.grid, 0.35)}
              strokeWidth={1}
            />
            <text
              x={padLeft - 14}
              y={cy + 5}
              textAnchor="end"
              fill={theme.colors.textSecondary}
              fontSize={15}
              fontWeight={600}
              fontFamily={theme.typography.fontFamily}
            >
              {iv.label}
            </text>

            <line
              x1={x1}
              y1={cy}
              x2={x2}
              y2={cy}
              stroke={tone}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            <line
              x1={x1}
              y1={cy - 8}
              x2={x1}
              y2={cy + 8}
              stroke={tone}
              strokeWidth={2.4}
            />
            <line
              x1={x2}
              y1={cy - 8}
              x2={x2}
              y2={cy + 8}
              stroke={tone}
              strokeWidth={2.4}
            />
            <circle
              cx={cx}
              cy={cy}
              r={5.5}
              fill={tone}
              stroke={theme.colors.background}
              strokeWidth={1.8}
            />
          </g>
        );
      })}
    </svg>
  );
};
`;export{e as default};