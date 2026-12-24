import React from 'react';
import {interpolate} from 'remotion';
import {
  MotionTimingProps,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  GeoPointInput,
  GeoVectorInput,
  normalizeGeoPoint,
  useGeometryCanvas,
} from '../../contexts/GeometryContext';
import {VectorArrowSvg} from '../../shared/VectorArrowSvg';

export interface GeoVectorProps extends MotionTimingProps {
  /** Starting point of the vector (defaults to `vector.origin` or `[0, 0]`). */
  from?: GeoPointInput;
  /** Ending point of the vector (alternative to passing `vector`). */
  to?: GeoPointInput;
  /** `fastgeo`-compatible `VectorEntity` (`{ dx, dy, origin? }`). */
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
  const targetX = toSvgX(tx);
  const targetY = toSvgY(ty);
  const curX = x1 + (targetX - x1) * progress;
  const curY = y1 + (targetY - y1) * progress;

  return (
    <VectorArrowSvg
      x1={x1}
      y1={y1}
      x2={curX}
      y2={curY}
      targetX={targetX}
      targetY={targetY}
      color={resolvedColor}
      strokeWidth={strokeWidth}
      headSize={headSize}
      dashed={dashed}
      strokeDasharray={strokeDasharray}
      label={label}
      labelOffset={labelOffset}
      halo
      opacity={progress}
    />
  );
};
