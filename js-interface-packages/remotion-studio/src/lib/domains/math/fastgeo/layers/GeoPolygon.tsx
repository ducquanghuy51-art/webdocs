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
import {GeoPointInput, GeoTriangleInput, normalizeGeoPoint, useGeometryCanvas} from '../../contexts/GeometryContext';

export interface GeoPolygonProps extends MotionTimingProps {
  points?: ReadonlyArray<GeoPointInput>;
  triangle?: GeoTriangleInput;
  fill?: string;
  showFill?: boolean;
  stroke?: string;
  strokeWidth?: number;
}

export const GeoPolygon: React.FC<GeoPolygonProps> = ({
  points,
  triangle,
  fill,
  showFill = true,
  stroke,
  strokeWidth = 3.2,
  delayFrames = 0,
  durationFrames = 32,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.textPrimary;
  const resolvedFill = fill ?? theme.colors.accentSoft;
  const frame = useSafeFrame();
  const {toSvgX, toSvgY} = useGeometryCanvas();

  const resolvedPoints = points ?? triangle?.vertices ?? [];

  const {pathData, perimeter} = useMemo(() => {
    if (resolvedPoints.length < 2) {
      return {pathData: '', perimeter: 0};
    }
    const svgPts: Point2D[] = resolvedPoints.map((pt) => {
      const [x, y] = normalizeGeoPoint(pt);
      return {x: toSvgX(x), y: toSvgY(y)};
    });
    const closedPts = [...svgPts, svgPts[0]];
    const d =
      svgPts
        .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
        .join(' ') + ' Z';
    return {
      pathData: d,
      perimeter: computePolylineLength(closedPts),
    };
  }, [resolvedPoints, toSvgX, toSvgY]);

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

  if (!pathData || progress <= 0.01) {
    return null;
  }

  const fillOpacity = showFill
    ? interpolate(progress, [0.55, 1], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <g>
      {showFill && (
        <path d={pathData} fill={resolvedFill} stroke="none" opacity={fillOpacity} />
      )}
      <path
        d={pathData}
        fill="none"
        stroke={resolvedStroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeDasharray={perimeter}
        strokeDashoffset={perimeter * (1 - progress)}
      />
    </g>
  );
};
