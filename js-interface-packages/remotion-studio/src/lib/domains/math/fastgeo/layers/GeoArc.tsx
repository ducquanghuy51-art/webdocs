import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  type MotionTimingProps,
  type Point2D,
  useSafeFrame,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {
  type GeoCircleInput,
  type GeoPointInput,
  normalizeGeoPoint,
  useGeometryCanvas,
} from '../../contexts/GeometryContext';

export interface GeoArcProps extends MotionTimingProps {
  /** Center of the arc in math coordinates. */
  center?: GeoPointInput;
  /** Radius in math units. */
  radius?: number;
  /** Optional `fastgeo` circle/arc entity (`createArc` / `createCircle`). */
  arc?: GeoCircleInput;
  /** Start angle in degrees (counter-clockwise from +X). */
  startAngleDeg?: number;
  /** End angle in degrees (counter-clockwise from +X). */
  endAngleDeg?: number;
  /** Start angle in radians (overrides `startAngleDeg` when provided). */
  startAngleRad?: number;
  /** End angle in radians (overrides `endAngleDeg` when provided). */
  endAngleRad?: number;
  /** Sweep direction when using radian angles. */
  anticlockwise?: boolean;
  /** Draw a midpoint dot on the arc (compatible with `createArcMidpoint`). */
  showMidpoint?: boolean;
  /** Optional LaTeX label near the arc midpoint. */
  label?: string;
  /** Draw an arrowhead at the sweeping tip of the arc. */
  arrowEnd?: boolean;
  /** Dashed stroke style. */
  dashed?: boolean;
  strokeDasharray?: string;
  stroke?: string;
  strokeWidth?: number;
}

export const GeoArc: React.FC<GeoArcProps> = ({
  center,
  radius,
  arc,
  startAngleDeg = 0,
  endAngleDeg = 120,
  startAngleRad,
  endAngleRad,
  anticlockwise,
  showMidpoint = false,
  label,
  arrowEnd = false,
  dashed = false,
  strokeDasharray = '8 6',
  stroke,
  strokeWidth = 3,
  delayFrames = 0,
  durationFrames = 30,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame();
  const markerId = useSvgId('geo-arc');
  const {pxPerUnit, toSvgX, toSvgY} = useGeometryCanvas();

  const resolvedCenter = center ?? arc?.center ?? [0, 0];
  const resolvedRadius = radius ?? arc?.radius ?? 1;
  const [cxMath, cyMath] = normalizeGeoPoint(resolvedCenter);
  const cx = toSvgX(cxMath);
  const cy = toSvgY(cyMath);
  const rPx = Math.max(1, resolvedRadius * pxPerUnit);

  const effStartRad = startAngleRad ?? arc?.startAngle;
  const effEndRad = endAngleRad ?? arc?.endAngle;
  const effAnti = anticlockwise ?? arc?.anticlockwise;
  let resolvedStartDeg =
    effStartRad !== undefined ? (effStartRad * 180) / Math.PI : startAngleDeg;
  let resolvedEndDeg =
    effEndRad !== undefined ? (effEndRad * 180) / Math.PI : endAngleDeg;
  if (
    effStartRad !== undefined &&
    effEndRad !== undefined &&
    effAnti === false &&
    resolvedEndDeg > resolvedStartDeg
  ) {
    resolvedEndDeg -= 360;
  } else if (
    effStartRad !== undefined &&
    effEndRad !== undefined &&
    effAnti === true &&
    resolvedEndDeg < resolvedStartDeg
  ) {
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

  const currentEndDeg =
    resolvedStartDeg + (resolvedEndDeg - resolvedStartDeg) * progress;

  const {pathD, midPoint} = useMemo(() => {
    const steps = 64;
    const pts: Point2D[] = [];
    for (let i = 0; i <= steps; i++) {
      const deg =
        resolvedStartDeg + ((currentEndDeg - resolvedStartDeg) * i) / steps;
      const rad = (deg * Math.PI) / 180;
      pts.push({
        x: cx + rPx * Math.cos(rad),
        y: cy - rPx * Math.sin(rad),
      });
    }
    const d = pts
      .map(
        (p, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`,
      )
      .join(' ');
    const midDeg = (resolvedStartDeg + resolvedEndDeg) / 2;
    const midRad = (midDeg * Math.PI) / 180;
    return {
      pathD: d,
      midPoint: {
        x: cx + rPx * Math.cos(midRad),
        y: cy - rPx * Math.sin(midRad),
        nx: Math.cos(midRad),
        ny: -Math.sin(midRad),
      },
    };
  }, [cx, cy, rPx, resolvedStartDeg, resolvedEndDeg, currentEndDeg]);

  if (progress <= 0.002) {
    return null;
  }

  return (
    <g>
      {arrowEnd && (
        <defs>
          <marker
            id={markerId}
            markerWidth="10"
            markerHeight="10"
            refX="7"
            refY="5"
            orient="auto"
          >
            <path d="M 1 1 L 8 5 L 1 9 z" fill={resolvedStroke} />
          </marker>
        </defs>
      )}
      <path
        d={pathD}
        fill="none"
        stroke={resolvedStroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? strokeDasharray : undefined}
        markerEnd={arrowEnd ? `url(#${markerId})` : undefined}
      />
      {showMidpoint && progress >= 0.5 && (
        <circle
          cx={midPoint.x}
          cy={midPoint.y}
          r={Math.max(4, strokeWidth * 1.4)}
          fill={theme.colors.background}
          stroke={resolvedStroke}
          strokeWidth={2.2}
          opacity={Math.min(1, (progress - 0.5) * 2)}
        />
      )}
      {label && progress > 0.65 && (
        <SvgLatex
          latex={label}
          x={midPoint.x + midPoint.nx * 24}
          y={midPoint.y + midPoint.ny * 24}
          fontSize={22}
          color={resolvedStroke}
          opacity={Math.min(1, (progress - 0.65) * 2.85)}
        />
      )}
    </g>
  );
};
