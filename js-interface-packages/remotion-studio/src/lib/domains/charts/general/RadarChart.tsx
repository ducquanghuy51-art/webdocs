import React, {useMemo} from 'react';
import {
  spring} from 'remotion';
import {
  generatePolygonVertices,
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface RadarAxis {
  key: string;
  label?: string;
  labelLatex?: string;
  min?: number;
  max?: number;
}

export interface RadarSeries {
  id: string;
  label: string;
  color?: string;
  values: Record<string, number> | number[];
  fillOpacity?: number;
  dashed?: boolean;
}

export interface RadarChartProps {
  axes: RadarAxis[];
  series: RadarSeries[];
  title?: string;
  gridShape?: 'polygon' | 'circle';
  levels?: number;
  maxValue?: number;
  showLevelValues?: boolean;
  showPoints?: boolean;
  showValues?: boolean;
  showLegend?: boolean;
  width?: number;
  height?: number;
  staggerFrames?: number;
  delayFrames?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const getSeriesValue = (
  values: Record<string, number> | number[],
  axis: RadarAxis,
  axisIdx: number
): number => {
  if (Array.isArray(values)) {
    return values[axisIdx] ?? 0;
  }
  return values[axis.key] ?? 0;
};

export const RadarChart: React.FC<RadarChartProps> = ({
  axes,
  series,
  title,
  gridShape = 'polygon',
  levels = 4,
  maxValue = 100,
  showLevelValues = true,
  showPoints = true,
  showValues = false,
  showLegend = true,
  width = 960,
  height = 660,
  staggerFrames = 3,
  delayFrames = 0,
  ariaLabel = 'Multi-axis radar spider chart',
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

  const resolvedSeries = useMemo(
    () =>
      series.map((s, idx) => ({
        ...s,
        color: s.color ?? palette[idx % palette.length],
        fillOpacity: s.fillOpacity ?? 0.22,
      })),
    [series, theme.colors]
  );

  const safeAxes: RadarAxis[] =
    axes.length >= 3
      ? axes
      : [
          ...axes,
          ...Array.from({length: Math.max(0, 3 - axes.length)}, (_, i) => ({
            key: `pad-${i}`,
            label: `Axis ${axes.length + i + 1}`,
          })),
        ];

  const numAxes = safeAxes.length;
  const hasTitle = Boolean(title);
  const hasLegend = showLegend && resolvedSeries.length > 0;
  const legendSpace = hasLegend ? 46 : 0;
  const titleSpace = hasTitle ? 48 : 16;
  const cx = width / 2;
  const cy = titleSpace + (height - titleSpace - legendSpace) / 2;
  const radius = Math.max(80, Math.min(width * 0.34, (height - titleSpace - legendSpace) * 0.36));

  const ringLevels = Array.from({length: Math.max(1, levels)}, (_, i) => (i + 1) / levels);

  const axisAngles = useMemo(
    () =>
      safeAxes.map((_, idx) => -Math.PI / 2 + (2 * Math.PI * idx) / numAxes),
    [numAxes]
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
      {title && (
        <text
          fontFamily={theme.fonts.display}
          x={width / 2}
          y={34}
          fill={theme.colors.textPrimary}
          fontSize={26}
          fontWeight={theme.fonts.displayWeight}
          textAnchor="middle"
        >
          {title}
        </text>
      )}

      {/* Concentric Grid Rings */}
      {ringLevels.map((frac, rIdx) => {
        const ringR = radius * frac;
        if (gridShape === 'circle') {
          return (
            <circle
              key={`rring-${rIdx}`}
              cx={cx}
              cy={cy}
              r={ringR}
              fill="none"
              stroke={theme.colors.grid}
              strokeWidth={1.6}
            />
          );
        }
        const verts = generatePolygonVertices(cx, cy, numAxes, ringR, -90);
        const ptsAttr = verts.map((v) => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(' ');
        return (
          <polygon
            key={`rring-${rIdx}`}
            points={ptsAttr}
            fill="none"
            stroke={theme.colors.grid}
            strokeWidth={1.6}
          />
        );
      })}

      {/* Radial Spoke Axes & Labels */}
      {safeAxes.map((axis, idx) => {
        const theta = axisAngles[idx];
        const endX = cx + radius * Math.cos(theta);
        const endY = cy + radius * Math.sin(theta);
        const labelR = radius + 28;
        const lx = cx + labelR * Math.cos(theta);
        const ly = cy + labelR * Math.sin(theta);
        const cosVal = Math.cos(theta);
        const anchor: 'start' | 'middle' | 'end' =
          cosVal > 0.2 ? 'start' : cosVal < -0.2 ? 'end' : 'middle';
        const latexAnchor: 'start' | 'center' | 'end' =
          anchor === 'middle' ? 'center' : anchor;

        return (
          <g key={`raxis-${axis.key}`}>
            <line
              x1={cx}
              y1={cy}
              x2={endX}
              y2={endY}
              stroke={theme.colors.axis}
              strokeOpacity={0.45}
              strokeWidth={1.6}
            />
            {axis.labelLatex ? (
              <SvgLatex
                latex={axis.labelLatex}
                x={lx}
                y={ly}
                fontSize={19}
                anchor={latexAnchor}
                color={theme.colors.textPrimary}
              />
            ) : (
              <text
                x={lx}
                y={ly + 6}
                fill={theme.colors.textPrimary}
                fontSize={18}
                fontWeight={600}
                textAnchor={anchor}
              >
                {axis.label ?? axis.key}
              </text>
            )}
          </g>
        );
      })}

      {/* Concentric Level Labels along top axis */}
      {showLevelValues &&
        ringLevels.map((frac, rIdx) => {
          const val = Math.round((safeAxes[0]?.max ?? maxValue) * frac);
          return (
            <text
              key={`rlvl-${rIdx}`}
              x={cx + 8}
              y={cy - radius * frac + 5}
              fill={theme.colors.textSecondary}
              fontSize={14}
              fontWeight={600}
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {val}
            </text>
          );
        })}

      {/* Radar Polygons */}
      {resolvedSeries.map((s, sIdx) => {
        const localFrame = Math.max(0, frame - delayFrames - sIdx * staggerFrames);
        const prog = Math.max(
          0,
          (reducedMotion ? 1 : spring({
            frame: localFrame,
            fps,
            config: {damping: 17, stiffness: 115},
          }))
        );

        const polyVerts = safeAxes.map((axis, aIdx) => {
          const minA = axis.min ?? 0;
          const maxA = axis.max ?? maxValue;
          const rawVal = getSeriesValue(s.values, axis, aIdx);
          const norm = Math.max(0, Math.min(1, (rawVal - minA) / Math.max(1e-6, maxA - minA)));
          const r = radius * norm * prog;
          const theta = axisAngles[aIdx];
          return {
            x: cx + r * Math.cos(theta),
            y: cy + r * Math.sin(theta),
            rawVal,
          };
        });

        const pointsAttr = polyVerts
          .map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
          .join(' ');

        return (
          <g key={`rseries-${s.id}`}>
            <polygon
              points={pointsAttr}
              fill={s.color}
              fillOpacity={s.fillOpacity}
              stroke={s.color}
              strokeWidth={3.5}
              strokeDasharray={s.dashed ? '8 5' : undefined}
              strokeLinejoin="round"
            />
            {showPoints &&
              polyVerts.map((pt, pIdx) => (
                <g key={`rpt-${s.id}-${pIdx}`}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={5.5}
                    fill={s.color}
                    stroke={theme.colors.background}
                    strokeWidth={2}
                    opacity={Math.min(1, prog * 2)}
                  />
                  {showValues && (
                    <text
                      x={pt.x + 8}
                      y={pt.y - 8}
                      fill={s.color}
                      fontSize={14}
                      fontWeight={600}
                      opacity={Math.min(1, prog * 1.5)}
                      style={{fontVariantNumeric: 'tabular-nums'}}
                    >
                      {Number.isInteger(pt.rawVal) ? pt.rawVal : pt.rawVal.toFixed(1)}
                    </text>
                  )}
                </g>
              ))}
          </g>
        );
      })}

      {/* Bottom Legend */}
      {hasLegend && (
        <g transform={`translate(${width / 2}, ${height - 28})`}>
          {resolvedSeries.map((s, idx) => {
            const totalW = resolvedSeries.length * 200;
            const lx = -totalW / 2 + idx * 200 + 20;
            return (
              <g key={`rleg-${s.id}`} transform={`translate(${lx}, 0)`}>
                <rect x={0} y={-8} width={16} height={16} rx={4} fill={s.color} />
                <text
                  x={24}
                  y={6}
                  fill={theme.colors.textPrimary}
                  fontSize={18}
                  fontWeight={600}
                >
                  {s.label}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
};
