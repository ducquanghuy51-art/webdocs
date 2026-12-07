var e=`import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  type GeoPointInput,
  normalizeGeoPoint,
  useGeometryCanvas,
} from './GeometryContext';

export interface GeoSweepSegment {
  from: GeoPointInput;
  to: GeoPointInput;
}

export interface GeoSweepProps extends MotionTimingProps {
  /** Family of segments generated across a parameter sweep (\`fastgeo\` \`computeSweep\` / \`computeDistanceExtrema\`). */
  segments: GeoSweepSegment[];
  /** Optional index of the optimal (min/max) segment to highlight. */
  extremumIndex?: number;
  stroke?: string;
  extremumColor?: string;
  strokeWidth?: number;
}

export const GeoSweep: React.FC<GeoSweepProps> = ({
  segments,
  extremumIndex,
  stroke,
  extremumColor,
  strokeWidth = 2,
  delayFrames = 0,
  durationFrames = 42,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const resolvedExtremum = extremumColor ?? theme.colors.warning;
  const frame = useSafeFrame();
  const {toSvgX, toSvgY} = useGeometryCanvas();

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

  const normalizedSegments = useMemo(
    () =>
      segments.map((seg) => ({
        from: normalizeGeoPoint(seg.from),
        to: normalizeGeoPoint(seg.to),
      })),
    [segments],
  );

  if (progress <= 0.002 || normalizedSegments.length === 0) {
    return null;
  }

  const visibleCount = Math.max(
    1,
    Math.ceil(normalizedSegments.length * progress),
  );

  return (
    <g>
      {normalizedSegments.slice(0, visibleCount).map((seg, idx) => {
        const isExtremum = extremumIndex === idx;
        return (
          <line
            key={\`sweep-\${idx}\`}
            x1={toSvgX(seg.from[0])}
            y1={toSvgY(seg.from[1])}
            x2={toSvgX(seg.to[0])}
            y2={toSvgY(seg.to[1])}
            stroke={
              isExtremum
                ? resolvedExtremum
                : toRgba(resolvedStroke, 0.35 + (idx / visibleCount) * 0.45)
            }
            strokeWidth={isExtremum ? strokeWidth * 1.8 : strokeWidth}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};
`;export{e as default};