import React from 'react';
import {
  interpolate} from 'remotion';
import {
  MotionTimingProps,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {GeoPointInput, normalizeGeoPoint, useGeometryCanvas} from '../../contexts/GeometryContext';

export interface GeoAngleProps extends MotionTimingProps {
  vertex: GeoPointInput;
  rayA: GeoPointInput;
  rayB: GeoPointInput;
  isRightAngle?: boolean;
  arcs?: 1 | 2 | 3;
  radiusPx?: number;
  fill?: string;
  color?: string;
  label?: string;
  reflex?: boolean;
}

export const GeoAngle: React.FC<GeoAngleProps> = ({
  vertex,
  rayA,
  rayB,
  isRightAngle = false,
  arcs = 1,
  radiusPx = 30,
  fill,
  color,
  label,
  reflex = false,
  delayFrames = 0,
  durationFrames = 18,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.tones.warning.ink;
  const resolvedFill = fill ?? theme.colors.accentSoft;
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

  const [vCoordX, vCoordY] = normalizeGeoPoint(vertex);
  const [aCoordX, aCoordY] = normalizeGeoPoint(rayA);
  const [bCoordX, bCoordY] = normalizeGeoPoint(rayB);
  const vx = toSvgX(vCoordX);
  const vy = toSvgY(vCoordY);
  const ax = toSvgX(aCoordX);
  const ay = toSvgY(aCoordY);
  const bx = toSvgX(bCoordX);
  const by = toSvgY(bCoordY);

  const dAx = ax - vx;
  const dAy = ay - vy;
  const dBx = bx - vx;
  const dBy = by - vy;
  const lenA = Math.hypot(dAx, dAy) || 1;
  const lenB = Math.hypot(dBx, dBy) || 1;
  const uAx = dAx / lenA;
  const uAy = dAy / lenA;
  const uBx = dBx / lenB;
  const uBy = dBy / lenB;

  if (isRightAngle) {
    const s = radiusPx * 0.68;
    const p1x = vx + uAx * s;
    const p1y = vy + uAy * s;
    const p2x = vx + uBx * s;
    const p2y = vy + uBy * s;
    const pcx = vx + (uAx + uBx) * s;
    const pcy = vy + (uAy + uBy) * s;

    return (
      <g opacity={progress}>
        <polygon
          points={`${vx},${vy} ${p1x},${p1y} ${pcx},${pcy} ${p2x},${p2y}`}
          fill={resolvedFill}
          opacity={0.55}
        />
        <polyline
          points={`${p1x},${p1y} ${pcx},${pcy} ${p2x},${p2y}`}
          fill="none"
          stroke={resolvedColor}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
      </g>
    );
  }

  const angA = Math.atan2(uAy, uAx);
  const angB = Math.atan2(uBy, uBx);
  let delta = angB - angA;
  while (delta <= -Math.PI) delta += 2 * Math.PI;
  while (delta > Math.PI) delta -= 2 * Math.PI;
  if (reflex && Math.abs(delta) < Math.PI) {
    delta = delta >= 0 ? delta - 2 * Math.PI : delta + 2 * Math.PI;
  }

  const buildArcPath = (r: number, sweepDelta: number, closedWedge: boolean): string => {
    const steps = 32;
    const pts: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const a = angA + (sweepDelta * i) / steps;
      const px = vx + r * Math.cos(a);
      const py = vy + r * Math.sin(a);
      pts.push(`${i === 0 ? (closedWedge ? 'L' : 'M') : 'L'} ${px.toFixed(2)} ${py.toFixed(2)}`);
    }
    if (closedWedge) {
      return `M ${vx.toFixed(2)} ${vy.toFixed(2)} ${pts.join(' ')} Z`;
    }
    return pts.join(' ');
  };

  const curDelta = delta * progress;
  const bisector = angA + delta / 2;
  const labelDist = radiusPx + (arcs - 1) * 6 + 20;

  return (
    <g opacity={Math.min(1, progress * 1.4)}>
      <path d={buildArcPath(radiusPx, curDelta, true)} fill={resolvedFill} opacity={0.45} />
      {Array.from({length: arcs}).map((_, idx) => {
        const r = radiusPx + idx * 6;
        return (
          <path
            key={idx}
            d={buildArcPath(r, curDelta, false)}
            fill="none"
            stroke={resolvedColor}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        );
      })}
      {label && (
        <SvgLatex
          latex={label}
          x={vx + labelDist * Math.cos(bisector)}
          y={vy + labelDist * Math.sin(bisector)}
          fontSize={21}
          color={resolvedColor}
          opacity={progress}
          halo
        />
      )}
    </g>
  );
};
