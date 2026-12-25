import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  computePolylineLength,
  MotionTimingProps,
  Point2D,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {GeoCircleInput, GeoPointInput, normalizeGeoPoint, useGeometryCanvas} from '../../contexts/GeometryContext';

export interface GeoCircleProps extends MotionTimingProps {
  center?: GeoPointInput;
  radius?: number;
  circle?: GeoCircleInput;
  startAngleDeg?: number;
  endAngleDeg?: number;
  startAngleRad?: number;
  endAngleRad?: number;
  anticlockwise?: boolean;
  dashed?: boolean;
  strokeDasharray?: string;
  showCenter?: boolean;
  stroke?: string;
  fill?: string;
  strokeWidth?: number;
  label?: string;
}

export const GeoCircle: React.FC<GeoCircleProps> = ({
  center,
  radius,
  circle,
  startAngleDeg = 0,
  endAngleDeg = 360,
  startAngleRad,
  endAngleRad,
  anticlockwise,
  dashed = false,
  strokeDasharray = '9 7',
  showCenter = false,
  stroke,
  fill = 'none',
  strokeWidth = 3,
  label,
  delayFrames = 0,
  durationFrames = 36,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {pxPerUnit, toSvgX, toSvgY} = useGeometryCanvas();

  const resolvedCenter = center ?? circle?.center ?? [0, 0];
  const resolvedRadius = radius ?? circle?.radius ?? 1;
  const [centerX, centerY] = normalizeGeoPoint(resolvedCenter);
  const cx = toSvgX(centerX);
  const cy = toSvgY(centerY);
  const rPx = Math.max(1, resolvedRadius * pxPerUnit);

  const effStartRad = startAngleRad ?? circle?.startAngle;
  const effEndRad = endAngleRad ?? circle?.endAngle;
  const effAnti = anticlockwise ?? circle?.anticlockwise;
  let resolvedStartDeg = effStartRad !== undefined ? (effStartRad * 180) / Math.PI : startAngleDeg;
  let resolvedEndDeg = effEndRad !== undefined ? (effEndRad * 180) / Math.PI : endAngleDeg;
  if (effStartRad !== undefined && effEndRad !== undefined && effAnti === false && resolvedEndDeg > resolvedStartDeg) {
    resolvedEndDeg -= 360;
  } else if (effStartRad !== undefined && effEndRad !== undefined && effAnti === true && resolvedEndDeg < resolvedStartDeg) {
    resolvedEndDeg += 360;
  }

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

  const {points, fullPath, arcLength} = useMemo(() => {
    const steps = 96;
    const pts: Point2D[] = [];
    for (let i = 0; i <= steps; i++) {
      const deg = resolvedStartDeg + ((resolvedEndDeg - resolvedStartDeg) * i) / steps;
      const rad = (deg * Math.PI) / 180;
      pts.push({
        x: cx + rPx * Math.cos(rad),
        y: cy - rPx * Math.sin(rad),
      });
    }
    const d = pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
      .join(' ');
    return {
      points: pts,
      fullPath: d,
      arcLength: computePolylineLength(pts),
    };
  }, [cx, cy, rPx, resolvedStartDeg, resolvedEndDeg]);

  if (progress <= 0.01) {
    return null;
  }

  const visibleCount = Math.max(2, Math.floor(points.length * progress));
  const dashedPartialPath = dashed
    ? points
        .slice(0, visibleCount)
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
        .join(' ')
    : fullPath;

  const midDeg = (resolvedStartDeg + resolvedEndDeg) / 2;
  const midRad = (midDeg * Math.PI) / 180;
  const lx = cx + (rPx + 24) * Math.cos(midRad);
  const ly = cy - (rPx + 24) * Math.sin(midRad);

  return (
    <g>
      {fill !== 'none' && (
        <circle
          cx={cx}
          cy={cy}
          r={rPx}
          fill={fill}
          opacity={progress}
        />
      )}

      {dashed ? (
        <path
          d={dashedPartialPath}
          fill="none"
          stroke={resolvedStroke}
          strokeWidth={strokeWidth}
          strokeDasharray={strokeDasharray}
          strokeLinecap="round"
        />
      ) : (
        <path
          d={fullPath}
          fill="none"
          stroke={resolvedStroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={arcLength}
          strokeDashoffset={arcLength * (1 - progress)}
        />
      )}

      {showCenter && (
        <circle cx={cx} cy={cy} r={4.5} fill={resolvedStroke} opacity={progress} />
      )}

      {label && (
        <SvgLatex
          latex={label}
          x={lx}
          y={ly}
          fontSize={22}
          color={resolvedStroke}
          opacity={progress}
          halo
        />
      )}
    </g>
  );
};
