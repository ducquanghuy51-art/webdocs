var e=`import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {type MotionTimingProps, useSafeFrame, useVideoTheme} from '@lib/core';
import {
  type GeoPointInput,
  normalizeGeoPoint,
  useGeometryCanvas,
} from './GeometryContext';

export interface GeoSegmentMarkProps extends MotionTimingProps {
  /** Segment start point in math coordinates. */
  from: GeoPointInput;
  /** Segment end point in math coordinates. */
  to: GeoPointInput;
  /** Number of equal-length tick marks at segment midpoint (\`0\`–\`3\`). */
  tickCount?: 0 | 1 | 2 | 3;
  /** Number of parallel chevron arrows along the segment (\`0\`–\`2\`). */
  parallelCount?: 0 | 1 | 2;
  /** Optional tangent contact point to highlight with a crisp dot. */
  tangentPoint?: GeoPointInput;
  /** Length of each tick mark in SVG pixels (default \`14\`). */
  tickLength?: number;
  stroke?: string;
  strokeWidth?: number;
}

export const GeoSegmentMark: React.FC<GeoSegmentMarkProps> = ({
  from,
  to,
  tickCount = 1,
  parallelCount = 0,
  tangentPoint,
  tickLength = 14,
  stroke,
  strokeWidth = 2.4,
  delayFrames = 0,
  durationFrames = 18,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {toSvgX, toSvgY} = useGeometryCanvas();

  const [x1m, y1m] = normalizeGeoPoint(from);
  const [x2m, y2m] = normalizeGeoPoint(to);
  const x1 = toSvgX(x1m);
  const y1 = toSvgY(y1m);
  const x2 = toSvgX(x2m);
  const y2 = toSvgY(y2m);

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

  const geometry = useMemo(() => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;

    const ticks: Array<{x1: number; y1: number; x2: number; y2: number}> = [];
    const tickSpacing = 7;
    const halfSpan = ((tickCount - 1) * tickSpacing) / 2;
    const halfLen = tickLength / 2;
    for (let i = 0; i < tickCount; i++) {
      const offset = -halfSpan + i * tickSpacing;
      const cx = mx + ux * offset;
      const cy = my + uy * offset;
      ticks.push({
        x1: cx - nx * halfLen,
        y1: cy - ny * halfLen,
        x2: cx + nx * halfLen,
        y2: cy + ny * halfLen,
      });
    }

    const chevrons: string[] = [];
    const chevronSpacing = 9;
    const chevronHalfSpan = ((parallelCount - 1) * chevronSpacing) / 2;
    const tipOffset = tickCount > 0 ? 22 : 0;
    for (let i = 0; i < parallelCount; i++) {
      const offset = tipOffset - chevronHalfSpan + i * chevronSpacing;
      const tipX = mx + ux * offset;
      const tipY = my + uy * offset;
      const wing = 7;
      const backX = tipX - ux * wing;
      const backY = tipY - uy * wing;
      chevrons.push(
        \`M \${(backX + nx * wing).toFixed(2)} \${(backY + ny * wing).toFixed(2)} L \${tipX.toFixed(2)} \${tipY.toFixed(2)} L \${(backX - nx * wing).toFixed(2)} \${(backY - ny * wing).toFixed(2)}\`,
      );
    }

    return {ticks, chevrons};
  }, [x1, y1, x2, y2, tickCount, parallelCount, tickLength]);

  if (progress <= 0.002) {
    return null;
  }

  const tangentCoords = tangentPoint ? normalizeGeoPoint(tangentPoint) : null;

  return (
    <g opacity={progress}>
      {geometry.ticks.map((t, idx) => (
        <line
          key={\`tick-\${idx}\`}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke={resolvedStroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      ))}
      {geometry.chevrons.map((d, idx) => (
        <path
          key={\`chevron-\${idx}\`}
          d={d}
          fill="none"
          stroke={resolvedStroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {tangentCoords && (
        <circle
          cx={toSvgX(tangentCoords[0])}
          cy={toSvgY(tangentCoords[1])}
          r={5.5}
          fill={theme.colors.background}
          stroke={resolvedStroke}
          strokeWidth={2.5}
        />
      )}
    </g>
  );
};
`;export{e as default};