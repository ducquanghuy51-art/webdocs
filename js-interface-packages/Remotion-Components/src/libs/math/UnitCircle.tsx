import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {MotionTimingProps, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';

export interface UnitCircleProps extends MotionTimingProps {
  fromAngle?: number;
  toAngle: number;
  width?: number;
  height?: number;
  showSpecialAngles?: boolean;
  showProjections?: boolean;
  showTanAxis?: boolean;
  showCotAxis?: boolean;
  angleLabel?: string;
  pointLabel?: string;
  style?: React.CSSProperties;
}

const SPECIAL_ANGLES: Array<{rad: number; latex: string}> = [
  {rad: Math.PI / 6, latex: '\\frac{\\pi}{6}'},
  {rad: Math.PI / 4, latex: '\\frac{\\pi}{4}'},
  {rad: Math.PI / 3, latex: '\\frac{\\pi}{3}'},
  {rad: Math.PI / 2, latex: '\\frac{\\pi}{2}'},
  {rad: (2 * Math.PI) / 3, latex: '\\frac{2\\pi}{3}'},
  {rad: Math.PI, latex: '\\pi'},
  {rad: (3 * Math.PI) / 2, latex: '\\frac{3\\pi}{2}'},
];

export const UnitCircle: React.FC<UnitCircleProps> = ({
  fromAngle = 0,
  toAngle,
  width = 760,
  height = 700,
  showSpecialAngles = true,
  showProjections = true,
  showTanAxis = false,
  showCotAxis = false,
  angleLabel = '\\alpha',
  pointLabel = 'M',
  delayFrames = 0,
  durationFrames = 48,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) * 0.31;
  const axisExtend = radius * 1.42;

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

  const currentAngle = fromAngle + (toAngle - fromAngle) * progress;
  const cosVal = Math.cos(currentAngle);
  const sinVal = Math.sin(currentAngle);
  const mx = cx + radius * cosVal;
  const my = cy - radius * sinVal;

  // Build sweep spiral arc from fromAngle -> currentAngle (supports multi-turn > 2*pi)
  const sweepArcPath = useMemo(() => {
    const span = currentAngle - fromAngle;
    if (Math.abs(span) < 1e-4) {
      return '';
    }
    const steps = Math.max(24, Math.ceil((Math.abs(span) / Math.PI) * 32));
    const baseArcR = radius * 0.24;
    const pts: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = fromAngle + span * t;
      const spiralR = baseArcR + (Math.abs(span * t) / (2 * Math.PI)) * 14;
      const px = cx + spiralR * Math.cos(a);
      const py = cy - spiralR * Math.sin(a);
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(2)} ${py.toFixed(2)}`);
    }
    return pts.join(' ');
  }, [cx, cy, radius, fromAngle, currentAngle]);

  const tanFinite = Math.abs(cosVal) > 0.12;
  const tanY = tanFinite ? cy - radius * Math.tan(currentAngle) : cy;
  const tanClampedY = Math.max(cy - axisExtend, Math.min(cy + axisExtend, tanY));

  const cotFinite = Math.abs(sinVal) > 0.12;
  const cotX = cotFinite ? cx + radius * (cosVal / sinVal) : cx;
  const cotClampedX = Math.max(cx - axisExtend, Math.min(cx + axisExtend, cotX));

  const midAngle = (fromAngle + currentAngle) / 2;
  const labelArcR = radius * 0.36;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label="Trigonometric unit circle"
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      {/* Subtle reference circle & axes */}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke={theme.colors.axis}
        strokeWidth={2.5}
      />

      {/* cos (Ox) and sin (Oy) axes */}
      <line
        x1={cx - axisExtend}
        y1={cy}
        x2={cx + axisExtend}
        y2={cy}
        stroke={theme.colors.axis}
        strokeWidth={2.2}
      />
      <polygon
        points={`${cx + axisExtend + 5},${cy} ${cx + axisExtend - 8},${cy - 5} ${cx + axisExtend - 8},${cy + 5}`}
        fill={theme.colors.axis}
      />
      <line
        x1={cx}
        y1={cy + axisExtend}
        x2={cx}
        y2={cy - axisExtend}
        stroke={theme.colors.axis}
        strokeWidth={2.2}
      />
      <polygon
        points={`${cx},${cy - axisExtend - 5} ${cx - 5},${cy - axisExtend + 8} ${cx + 5},${cy - axisExtend + 8}`}
        fill={theme.colors.axis}
      />

      <SvgLatex latex="\cos" x={cx + axisExtend + 16} y={cy} fontSize={22} color={theme.colors.textMuted} anchor="start" />
      <SvgLatex latex="\sin" x={cx} y={cy - axisExtend - 22} fontSize={22} color={theme.colors.textMuted} anchor="center" />
      <SvgLatex latex="O" x={cx - 16} y={cy + 20} fontSize={20} color={theme.colors.textMuted} anchor="end" halo />

      {/* Optional tan & cot tangent axes */}
      {showTanAxis && (
        <g>
          <line
            x1={cx + radius}
            y1={cy + axisExtend * 0.9}
            x2={cx + radius}
            y2={cy - axisExtend * 0.9}
            stroke={theme.colors.success}
            strokeWidth={2}
            strokeDasharray="6 5"
          />
          <SvgLatex latex="\tan" x={cx + radius + 14} y={cy - axisExtend * 0.88} fontSize={20} color={theme.colors.success} anchor="start" halo />
        </g>
      )}
      {showCotAxis && (
        <g>
          <line
            x1={cx - axisExtend * 0.9}
            y1={cy - radius}
            x2={cx + axisExtend * 0.9}
            y2={cy - radius}
            stroke={theme.colors.warning}
            strokeWidth={2}
            strokeDasharray="6 5"
          />
          <SvgLatex latex="\cot" x={cx + axisExtend * 0.88} y={cy - radius - 20} fontSize={20} color={theme.colors.warning} anchor="center" halo />
        </g>
      )}

      {/* Special angle ticks */}
      {showSpecialAngles &&
        SPECIAL_ANGLES.map((ang) => {
          const px = cx + radius * Math.cos(ang.rad);
          const py = cy - radius * Math.sin(ang.rad);
          const lx = cx + (radius + 28) * Math.cos(ang.rad);
          const ly = cy - (radius + 28) * Math.sin(ang.rad);
          return (
            <g key={ang.latex}>
              <circle cx={px} cy={py} r={3.5} fill={theme.colors.textMuted} />
              <SvgLatex
                latex={ang.latex}
                x={lx}
                y={ly}
                fontSize={18}
                color={theme.colors.textMuted}
                anchor="center"
                halo
              />
            </g>
          );
        })}

      {/* Sweep arc */}
      {sweepArcPath && (
        <path
          d={sweepArcPath}
          fill="none"
          stroke={theme.colors.accent}
          strokeWidth={3}
          strokeLinecap="round"
        />
      )}

      {angleLabel && progress > 0.1 && (
        <SvgLatex
          latex={angleLabel}
          x={cx + labelArcR * Math.cos(midAngle)}
          y={cy - labelArcR * Math.sin(midAngle)}
          fontSize={22}
          color={theme.colors.accent}
          halo
        />
      )}

      {/* Orthogonal projections onto cos & sin axes */}
      {showProjections && (
        <>
          <line
            x1={mx}
            y1={my}
            x2={mx}
            y2={cy}
            stroke={theme.colors.warning}
            strokeWidth={2.2}
            strokeDasharray="7 6"
          />
          <line
            x1={mx}
            y1={my}
            x2={cx}
            y2={my}
            stroke={theme.colors.success}
            strokeWidth={2.2}
            strokeDasharray="7 6"
          />
          <line x1={cx} y1={cy} x2={mx} y2={cy} stroke={theme.colors.warning} strokeWidth={5} strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={cx} y2={my} stroke={theme.colors.success} strokeWidth={5} strokeLinecap="round" />

          {Math.abs(cosVal) > 0.15 && (
            <SvgLatex
              latex={`\\cos ${angleLabel}`}
              x={mx}
              y={cy + (sinVal >= 0 ? 28 : -28)}
              fontSize={19}
              color={theme.colors.warning}
              halo
            />
          )}
          {Math.abs(sinVal) > 0.15 && (
            <SvgLatex
              latex={`\\sin ${angleLabel}`}
              x={cx + (cosVal >= 0 ? -18 : 18)}
              y={my}
              fontSize={19}
              color={theme.colors.success}
              anchor={cosVal >= 0 ? 'end' : 'start'}
              halo
            />
          )}
        </>
      )}

      {/* Optional tan & cot extension rays */}
      {showTanAxis && tanFinite && Math.abs(tanY - cy) <= axisExtend && (
        <>
          <line x1={cx} y1={cy} x2={cx + radius} y2={tanClampedY} stroke={theme.colors.success} strokeWidth={1.8} strokeDasharray="5 5" />
          <circle cx={cx + radius} cy={tanClampedY} r={5} fill={theme.colors.success} />
        </>
      )}
      {showCotAxis && cotFinite && Math.abs(cotX - cx) <= axisExtend && (
        <>
          <line x1={cx} y1={cy} x2={cotClampedX} y2={cy - radius} stroke={theme.colors.warning} strokeWidth={1.8} strokeDasharray="5 5" />
          <circle cx={cotClampedX} cy={cy - radius} r={5} fill={theme.colors.warning} />
        </>
      )}

      {/* Radius vector OM and point M */}
      <line
        x1={cx}
        y1={cy}
        x2={mx}
        y2={my}
        stroke={theme.colors.accent}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <circle
        cx={mx}
        cy={my}
        r={7.5}
        fill={theme.colors.accent}
        stroke={theme.colors.background}
        strokeWidth={2.5}
      />
      <SvgLatex
        latex={pointLabel}
        x={mx + 24 * Math.cos(currentAngle)}
        y={my - 24 * Math.sin(currentAngle)}
        fontSize={24}
        color={theme.colors.accent}
        halo
      />
    </svg>
  );
};
