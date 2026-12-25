import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  clipLineToBox,
  clipPolygonHalfPlane,
  MotionTimingProps,
  Point2D,
  useSafeFrame,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {useCoordinateSystem} from '../../contexts/CoordinateContext';

export interface CalcHalfPlaneRegionProps extends MotionTimingProps {
  a: number;
  b: number;
  c: number;
  operator: '<=' | '>=' | '<' | '>';
  shadeTarget?: 'solution' | 'excluded';
  pattern?: 'hatch' | 'solid';
  hatchAngle?: number;
  hatchSpacing?: number;
  color?: string;
  showBoundary?: boolean;
  label?: string;
}

export const CalcHalfPlaneRegion: React.FC<CalcHalfPlaneRegionProps> = ({
  a,
  b,
  c,
  operator,
  shadeTarget = 'excluded',
  pattern = 'hatch',
  hatchAngle = 45,
  hatchSpacing = 14,
  color,
  showBoundary = true,
  label,
  delayFrames = 0,
  durationFrames = 28,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const hatchId = useSvgId('halfplane-hatch');
  const {xDomain, yDomain, plotBounds, toSvgX, toSvgY} = useCoordinateSystem();

  const isExcluded = shadeTarget === 'excluded';
  const resolvedColor =
    color ?? (isExcluded ? theme.colors.tones.danger.ink : theme.colors.accent);
  const isStrict = operator === '<' || operator === '>';

  const {polygonPath, boundarySegment} = useMemo(() => {
    const domainBox: Point2D[] = [
      {x: xDomain[0], y: yDomain[0]},
      {x: xDomain[1], y: yDomain[0]},
      {x: xDomain[1], y: yDomain[1]},
      {x: xDomain[0], y: yDomain[1]},
    ];

    // Solution half-plane in form ka*x + kb*y <= kc
    const isLess = operator === '<=' || operator === '<';
    let ka = isLess ? a : -a;
    let kb = isLess ? b : -b;
    let kc = isLess ? c : -c;

    // Flip if shading the excluded region (standard Vietnamese Grade 10 convention)
    if (isExcluded) {
      ka = -ka;
      kb = -kb;
      kc = -kc;
    }

    const clippedPoly = clipPolygonHalfPlane(domainBox, ka, kb, kc);
    const polyPath =
      clippedPoly.length >= 3
        ? clippedPoly
            .map(
              (pt, idx) =>
                `${idx === 0 ? 'M' : 'L'} ${toSvgX(pt.x).toFixed(2)} ${toSvgY(pt.y).toFixed(2)}`
            )
            .join(' ') + ' Z'
        : '';

    // Boundary line a*x + b*y = c
    let seg: [Point2D, Point2D] | null = null;
    if (Math.abs(b) > 1e-9) {
      const p1 = {x: toSvgX(xDomain[0]), y: toSvgY((c - a * xDomain[0]) / b)};
      const p2 = {x: toSvgX(xDomain[1]), y: toSvgY((c - a * xDomain[1]) / b)};
      seg = clipLineToBox(p1, p2, plotBounds);
    } else if (Math.abs(a) > 1e-9) {
      const xVal = c / a;
      const p1 = {x: toSvgX(xVal), y: toSvgY(yDomain[0])};
      const p2 = {x: toSvgX(xVal), y: toSvgY(yDomain[1])};
      seg = clipLineToBox(p1, p2, plotBounds);
    }

    return {
      polygonPath: polyPath,
      boundarySegment: seg,
    };
  }, [a, b, c, operator, isExcluded, xDomain, yDomain, plotBounds, toSvgX, toSvgY]);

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

  if (progress <= 0.01) {
    return null;
  }

  return (
    <g>
      <defs>
        <pattern
          id={hatchId}
          width={hatchSpacing}
          height={hatchSpacing}
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${hatchAngle})`}
        >
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={hatchSpacing}
            stroke={resolvedColor}
            strokeWidth={2}
            strokeOpacity={0.45}
          />
        </pattern>
      </defs>

      {polygonPath && (
        <path
          d={polygonPath}
          fill={pattern === 'solid' ? resolvedColor : `url(#${hatchId})`}
          fillOpacity={pattern === 'solid' ? 0.22 * progress : progress}
        />
      )}

      {showBoundary && boundarySegment && (
        <line
          x1={boundarySegment[0].x}
          y1={boundarySegment[0].y}
          x2={boundarySegment[0].x + (boundarySegment[1].x - boundarySegment[0].x) * progress}
          y2={boundarySegment[0].y + (boundarySegment[1].y - boundarySegment[0].y) * progress}
          stroke={isExcluded ? theme.colors.axis : resolvedColor}
          strokeWidth={3}
          strokeDasharray={isStrict ? '9 7' : undefined}
          strokeLinecap="round"
        />
      )}

      {label && boundarySegment && (
        <SvgLatex
          latex={label}
          x={(boundarySegment[0].x + boundarySegment[1].x) / 2}
          y={(boundarySegment[0].y + boundarySegment[1].y) / 2 - 20}
          fontSize={22}
          color={theme.colors.textPrimary}
          opacity={progress}
          halo
        />
      )}
    </g>
  );
};
