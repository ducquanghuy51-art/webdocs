import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {
  computePolylineLength,
  mapDomainToSvg,
  MotionTimingProps,
  Point2D,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface LineChartSeries {
  id: string;
  label: string;
  points: Point2D[];
  color: string;
}

export interface LineChartProps extends MotionTimingProps {
  series: LineChartSeries[];
  xDomain?: [number, number];
  yDomain?: [number, number];
  width?: number;
  height?: number;
  /** @deprecated Use `durationFrames` instead. */
  drawDuration?: number;
  showMarkers?: boolean;
  showLegend?: boolean;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const LineChart: React.FC<LineChartProps> = ({
  series,
  xDomain,
  yDomain,
  width = 1040,
  height = 620,
  durationFrames,
  drawDuration = 45,
  delayFrames = 0,
  showMarkers = true,
  showLegend = true,
  ariaLabel = 'Multi-series line chart',
  style,
}) => {
  const resolvedDuration = durationFrames ?? drawDuration;
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const allPoints = series.flatMap((s) => s.points);
  const resolvedXDomain: [number, number] = xDomain ?? [
    Math.min(...allPoints.map((p) => p.x), 0),
    Math.max(...allPoints.map((p) => p.x), 1),
  ];
  const resolvedYDomain: [number, number] = yDomain ?? [
    Math.min(...allPoints.map((p) => p.y), 0),
    Math.max(...allPoints.map((p) => p.y), 1) * 1.1,
  ];

  const padLeft = 84;
  const padRight = 56;
  const padTop = showLegend ? 78 : 48;
  const padBottom = 72;

  const toSvgX = (x: number) =>
    mapDomainToSvg(x, resolvedXDomain, [padLeft, width - padRight]);
  const toSvgY = (y: number) =>
    mapDomainToSvg(y, resolvedYDomain, [height - padBottom, padTop]);

  const preparedSeries = useMemo(() => {
    return series.map((s) => {
      const svgPts = s.points.map((p) => ({
        x: toSvgX(p.x),
        y: toSvgY(p.y),
        rawX: p.x,
      }));
      const pathData = svgPts
        .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
        .join(' ');
      return {
        ...s,
        svgPts,
        pathData,
        length: computePolylineLength(svgPts),
      };
    });
  }, [series, resolvedXDomain, resolvedYDomain, width, height, padTop]);

  const localFrame = frame - delayFrames;
  const progress =
    resolvedDuration > 0
      ? interpolate(localFrame, [0, resolvedDuration], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const xTicks = 5;
  const yTicks = 4;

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
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      {/* Legend */}
      {showLegend && (
        <g>
          {series.map((s, idx) => {
            const lx = padLeft + idx * 200;
            return (
              <g key={`leg-${s.id}`}>
                <rect x={lx} y={18} width={18} height={6} rx={3} fill={s.color} />
                <text
                  x={lx + 28}
                  y={27}
                  fill={theme.colors.textPrimary}
                  fontSize={20}
                  fontWeight={600}
                >
                  {s.label}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {/* Y Grid & Ticks */}
      {Array.from({length: yTicks + 1}, (_, i) => {
        const val =
          resolvedYDomain[0] + ((resolvedYDomain[1] - resolvedYDomain[0]) * i) / yTicks;
        const y = toSvgY(val);
        return (
          <g key={`ly-${i}`}>
            <line
              x1={padLeft}
              y1={y}
              x2={width - padRight}
              y2={y}
              stroke={theme.colors.grid}
              strokeWidth={2}
            />
            <text
              x={padLeft - 14}
              y={y + 7}
              fill={theme.colors.textMuted}
              fontSize={20}
              textAnchor="end"
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {Math.round(val)}
            </text>
          </g>
        );
      })}

      {/* X Ticks */}
      {Array.from({length: xTicks + 1}, (_, i) => {
        const val =
          resolvedXDomain[0] + ((resolvedXDomain[1] - resolvedXDomain[0]) * i) / xTicks;
        const x = toSvgX(val);
        return (
          <text
            key={`lx-${i}`}
            x={x}
            y={height - padBottom + 34}
            fill={theme.colors.textMuted}
            fontSize={20}
            textAnchor="middle"
            style={{fontVariantNumeric: 'tabular-nums'}}
          >
            {Math.round(val)}
          </text>
        );
      })}

      {/* Axes */}
      <line
        x1={padLeft}
        y1={padTop}
        x2={padLeft}
        y2={height - padBottom}
        stroke={theme.colors.axis}
        strokeWidth={2.5}
      />
      <line
        x1={padLeft}
        y1={height - padBottom}
        x2={width - padRight}
        y2={height - padBottom}
        stroke={theme.colors.axis}
        strokeWidth={2.5}
      />

      {/* Lines and Markers */}
      {preparedSeries.map((s) => (
        <g key={s.id}>
          <path
            d={s.pathData}
            fill="none"
            stroke={s.color}
            strokeWidth={4.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={s.length}
            strokeDashoffset={s.length * (1 - progress)}
          />
          {showMarkers &&
            s.svgPts.map((pt, pIdx) => {
              const xNorm =
                (pt.rawX - resolvedXDomain[0]) /
                Math.max(1e-6, resolvedXDomain[1] - resolvedXDomain[0]);
              const visible = progress >= xNorm;
              return (
                <circle
                  key={`${s.id}-pt-${pIdx}`}
                  cx={pt.x}
                  cy={pt.y}
                  r={6}
                  fill={s.color}
                  stroke={theme.colors.background}
                  strokeWidth={2}
                  opacity={visible ? 1 : 0}
                />
              );
            })}
        </g>
      ))}
    </svg>
  );
};
