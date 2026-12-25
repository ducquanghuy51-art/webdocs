import React from 'react';
import {
  interpolate} from 'remotion';
import {
  MotionTimingProps,
  Point3D,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {normalizePoint3D, useSpace3D} from '../../contexts/Space3DContext';

export interface SpaceDihedralAngleMarkerProps extends MotionTimingProps {
  apex: Point3D | [number, number, number];
  ray1: Point3D | [number, number, number];
  ray2: Point3D | [number, number, number];
  radius?: number;
  showRays?: boolean;
  color?: string;
  label?: string;
}

export const SpaceDihedralAngleMarker: React.FC<SpaceDihedralAngleMarkerProps> = ({
  apex,
  ray1,
  ray2,
  radius = 0.72,
  showRays = true,
  color,
  label = '\\varphi',
  delayFrames = 0,
  durationFrames = 24,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.tones.warning.ink;
  const frame = useSafeFrame();
  const {project} = useSpace3D();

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

  const A = normalizePoint3D(apex);
  const R1 = normalizePoint3D(ray1);
  const R2 = normalizePoint3D(ray2);

  const v1 = {x: R1.x - A.x, y: R1.y - A.y, z: R1.z - A.z};
  const v2 = {x: R2.x - A.x, y: R2.y - A.y, z: R2.z - A.z};
  const l1 = Math.hypot(v1.x, v1.y, v1.z) || 1;
  const l2 = Math.hypot(v2.x, v2.y, v2.z) || 1;
  const u1 = {x: v1.x / l1, y: v1.y / l1, z: v1.z / l1};
  const u2 = {x: v2.x / l2, y: v2.y / l2, z: v2.z / l2};

  const dot = Math.max(-1, Math.min(1, u1.x * u2.x + u1.y * u2.y + u1.z * u2.z));
  const omega = Math.acos(dot);
  const sinOmega = Math.sin(omega);

  const steps = 24;
  const arcPts2D = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * progress;
    let dir: Point3D;
    if (sinOmega < 1e-4) {
      dir = u1;
    } else {
      const k1 = Math.sin((1 - t) * omega) / sinOmega;
      const k2 = Math.sin(t * omega) / sinOmega;
      dir = {
        x: k1 * u1.x + k2 * u2.x,
        y: k1 * u1.y + k2 * u2.y,
        z: k1 * u1.z + k2 * u2.z,
      };
    }
    arcPts2D.push(
      project({
        x: A.x + dir.x * radius,
        y: A.y + dir.y * radius,
        z: A.z + dir.z * radius,
      })
    );
  }

  const pApex = project(A);
  const pRay1 = project(R1);
  const pRay2 = project(R2);

  const wedgePath =
    `M ${pApex.x.toFixed(2)} ${pApex.y.toFixed(2)} ` +
    arcPts2D.map((p) => `L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ') +
    ' Z';
  const arcPath = arcPts2D
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
    .join(' ');

  const midDir = {
    x: u1.x + u2.x,
    y: u1.y + u2.y,
    z: u1.z + u2.z,
  };
  const midLen = Math.hypot(midDir.x, midDir.y, midDir.z) || 1;
  const labelPt = project({
    x: A.x + (midDir.x / midLen) * (radius * 1.45),
    y: A.y + (midDir.y / midLen) * (radius * 1.45),
    z: A.z + (midDir.z / midLen) * (radius * 1.45),
  });

  return (
    <g opacity={progress}>
      {showRays && (
        <>
          <line
            x1={pApex.x}
            y1={pApex.y}
            x2={pRay1.x}
            y2={pRay1.y}
            stroke={resolvedColor}
            strokeWidth={2.5}
          />
          <line
            x1={pApex.x}
            y1={pApex.y}
            x2={pRay2.x}
            y2={pRay2.y}
            stroke={resolvedColor}
            strokeWidth={2.5}
          />
        </>
      )}
      <path d={wedgePath} fill={resolvedColor} fillOpacity={0.25} stroke="none" />
      <path d={arcPath} fill="none" stroke={resolvedColor} strokeWidth={2.8} strokeLinecap="round" />
      {label && (
        <SvgLatex
          latex={label}
          x={labelPt.x}
          y={labelPt.y}
          fontSize={22}
          color={resolvedColor}
          halo
        />
      )}
    </g>
  );
};
