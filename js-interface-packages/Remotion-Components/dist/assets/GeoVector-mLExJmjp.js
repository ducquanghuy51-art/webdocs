var e=`import React from 'react';
import {interpolate} from 'remotion';
import {MotionTimingProps, SvgLatex, useSafeFrame, useSvgId, useVideoTheme} from '@lib/core';
import {
  GeoPointInput,
  GeoVectorInput,
  normalizeGeoPoint,
  useGeometryCanvas,
} from './GeometryContext';

export interface GeoVectorProps extends MotionTimingProps {
  /** Starting point of the vector (defaults to \`vector.origin\` or \`[0, 0]\`). */
  from?: GeoPointInput;
  /** Ending point of the vector (alternative to passing \`vector\`). */
  to?: GeoPointInput;
  /** \`fastgeo\`-compatible \`VectorEntity\` (\`{ dx, dy, origin? }\`). */
  vector?: GeoVectorInput;
  color?: string;
  strokeWidth?: number;
  dashed?: boolean;
  strokeDasharray?: string;
  headSize?: number;
  label?: string;
  labelOffset?: number;
}

export const GeoVector: React.FC<GeoVectorProps> = ({
  from,
  to,
  vector,
  color,
  strokeWidth = 3,
  dashed = false,
  strokeDasharray = '8 6',
  headSize = 11,
  label,
  labelOffset = 20,
  delayFrames = 0,
  durationFrames = 24,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame();
  const markerId = useSvgId('geo-vec-arrow');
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

  if (progress <= 0.01) {
    return null;
  }

  const originInput: GeoPointInput = from ?? vector?.origin ?? [0, 0];
  const [ox, oy] = normalizeGeoPoint(originInput);
  let tx = ox;
  let ty = oy;
  if (to !== undefined) {
    [tx, ty] = normalizeGeoPoint(to);
  } else if (vector !== undefined) {
    tx = ox + vector.dx;
    ty = oy + vector.dy;
  } else {
    return null;
  }

  const x1 = toSvgX(ox);
  const y1 = toSvgY(oy);
  const x2 = toSvgX(tx);
  const y2 = toSvgY(ty);

  const curX = x1 + (x2 - x1) * progress;
  const curY = y1 + (y2 - y1) * progress;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  return (
    <g>
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth={headSize}
          markerHeight={headSize}
          orient="auto-start-reverse"
          markerUnits="userSpaceOnUse"
        >
          <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill={resolvedColor} />
        </marker>
      </defs>
      <line
        x1={x1}
        y1={y1}
        x2={curX}
        y2={curY}
        stroke={resolvedColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? strokeDasharray : undefined}
        markerEnd={\`url(#\${markerId})\`}
      />
      {label && (
        <SvgLatex
          latex={label}
          x={midX + nx * labelOffset}
          y={midY + ny * labelOffset}
          fontSize={22}
          color={resolvedColor}
          opacity={progress}
          halo
        />
      )}
    </g>
  );
};
`;export{e as default};