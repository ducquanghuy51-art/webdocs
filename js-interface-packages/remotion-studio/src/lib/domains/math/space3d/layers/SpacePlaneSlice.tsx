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

export interface SpacePlaneSliceProps extends MotionTimingProps {
  points: Array<Point3D | [number, number, number]>;
  fill?: string;
  stroke?: string;
  dashedBorder?: boolean;
  label?: string;
}

export const SpacePlaneSlice: React.FC<SpacePlaneSliceProps> = ({
  points,
  fill,
  stroke,
  dashedBorder = false,
  label,
  delayFrames = 0,
  durationFrames = 26,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.tones.success.ink;
  const resolvedFill = fill ?? theme.colors.tones.success.ink;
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

  if (points.length < 3 || progress <= 0.01) {
    return null;
  }

  const pts = points.map((pt) => project(normalizePoint3D(pt)));
  const d =
    pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ') +
    ' Z';
  const cx = pts.reduce((acc, p) => acc + p.x, 0) / pts.length;
  const cy = pts.reduce((acc, p) => acc + p.y, 0) / pts.length;

  return (
    <g opacity={progress}>
      <path d={d} fill={resolvedFill} fillOpacity={0.22} stroke="none" />
      <path
        d={d}
        fill="none"
        stroke={resolvedStroke}
        strokeWidth={2.5}
        strokeDasharray={dashedBorder ? '8 6' : undefined}
        strokeLinejoin="round"
      />
      {label && (
        <SvgLatex
          latex={label}
          x={cx}
          y={cy}
          fontSize={22}
          color={resolvedStroke}
          halo
        />
      )}
    </g>
  );
};
