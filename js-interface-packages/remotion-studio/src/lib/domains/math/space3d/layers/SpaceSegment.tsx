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
import {normalizePoint3D, SpacePointInput, useSpace3D} from '../../contexts/Space3DContext';

export interface SpaceSegmentProps extends MotionTimingProps {
  from: SpacePointInput;
  to: SpacePointInput;
  kind?: 'solid' | 'dashed' | 'altitude';
  dashed?: boolean;
  showRightAngle?: boolean;
  rightAngleRef?: SpacePointInput;
  rightAngleSize?: number;
  color?: string;
  strokeWidth?: number;
  label?: string;
}

export const SpaceSegment: React.FC<SpaceSegmentProps> = ({
  from,
  to,
  kind = 'solid',
  dashed,
  showRightAngle = false,
  rightAngleRef,
  rightAngleSize = 0.32,
  color,
  strokeWidth = 3,
  label,
  delayFrames = 0,
  durationFrames = 26,
}) => {
  const theme = useVideoTheme();
  const resolvedColor =
    color ?? (kind === 'altitude' ? theme.colors.tones.warning.ink : theme.colors.accent);
  const isDashed = dashed ?? (kind === 'dashed' || kind === 'altitude');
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

  const p1_3d = normalizePoint3D(from);
  const p2_3d = normalizePoint3D(to);
  const p1 = project(p1_3d);
  const p2 = project(p2_3d);

  const cx = p1.x + (p2.x - p1.x) * progress;
  const cy = p1.y + (p2.y - p1.y) * progress;

  // Projected 3D parallelogram right-angle symbol at `to` (the foot of perpendicular)
  const renderRightAngle = () => {
    if (!showRightAngle || !rightAngleRef) {
      return null;
    }
    const ref3d = normalizePoint3D(rightAngleRef);
    const vUp = {x: p1_3d.x - p2_3d.x, y: p1_3d.y - p2_3d.y, z: p1_3d.z - p2_3d.z};
    const vRef = {x: ref3d.x - p2_3d.x, y: ref3d.y - p2_3d.y, z: ref3d.z - p2_3d.z};
    const lenUp = Math.hypot(vUp.x, vUp.y, vUp.z) || 1;
    const lenRef = Math.hypot(vRef.x, vRef.y, vRef.z) || 1;

    const u1 = {
      x: (vUp.x / lenUp) * rightAngleSize,
      y: (vUp.y / lenUp) * rightAngleSize,
      z: (vUp.z / lenUp) * rightAngleSize,
    };
    const u2 = {
      x: (vRef.x / lenRef) * rightAngleSize,
      y: (vRef.y / lenRef) * rightAngleSize,
      z: (vRef.z / lenRef) * rightAngleSize,
    };

    const q1 = project({x: p2_3d.x + u1.x, y: p2_3d.y + u1.y, z: p2_3d.z + u1.z});
    const q2 = project({x: p2_3d.x + u2.x, y: p2_3d.y + u2.y, z: p2_3d.z + u2.z});
    const qCorner = project({
      x: p2_3d.x + u1.x + u2.x,
      y: p2_3d.y + u1.y + u2.y,
      z: p2_3d.z + u1.z + u2.z,
    });

    return (
      <polyline
        points={`${q1.x},${q1.y} ${qCorner.x},${qCorner.y} ${q2.x},${q2.y}`}
        fill="none"
        stroke={resolvedColor}
        strokeWidth={2}
        opacity={progress}
      />
    );
  };

  return (
    <g>
      <line
        x1={p1.x}
        y1={p1.y}
        x2={cx}
        y2={cy}
        stroke={resolvedColor}
        strokeWidth={strokeWidth}
        strokeDasharray={isDashed ? '8 6' : undefined}
        strokeLinecap="round"
      />
      {renderRightAngle()}
      {label && (
        <SvgLatex
          latex={label}
          x={(p1.x + p2.x) / 2 + 16}
          y={(p1.y + p2.y) / 2 - 12}
          fontSize={22}
          color={resolvedColor}
          opacity={progress}
          halo
        />
      )}
    </g>
  );
};
