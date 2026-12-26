import React from 'react';
import {
  interpolate} from 'remotion';
import {
  clipLineToBox,
  MotionTimingProps,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {GeoLineInput, GeoPointInput, normalizeGeoPoint, useGeometryCanvas} from '../../contexts/GeometryContext';

export interface GeoLineProps extends MotionTimingProps {
  through?: readonly [GeoPointInput, GeoPointInput];
  line?: GeoLineInput;
  mode?: 'line' | 'ray';
  dashed?: boolean;
  strokeDasharray?: string;
  color?: string;
  strokeWidth?: number;
  label?: string;
  /** Vị trí nhãn dọc theo đường đã cắt: 0 là đầu vẽ trước, 1 là đầu còn lại. */
  labelAt?: number;
}

export const GeoLine: React.FC<GeoLineProps> = ({
  through,
  line,
  mode = 'line',
  dashed = false,
  strokeDasharray = '9 7',
  color,
  strokeWidth = 2.5,
  label,
  labelAt = 0.85,
  delayFrames = 0,
  durationFrames = 24,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {plotBounds, toSvgX, toSvgY} = useGeometryCanvas();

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

  const ptA = through?.[0] ?? line?.p1;
  const ptB = through?.[1] ?? line?.p2;
  if (progress <= 0.01 || !ptA || !ptB) {
    return null;
  }

  const [ax, ay] = normalizeGeoPoint(ptA);
  const [bx, by] = normalizeGeoPoint(ptB);
  const p1 = {x: toSvgX(ax), y: toSvgY(ay)};
  const p2 = {x: toSvgX(bx), y: toSvgY(by)};
  const clipped = line?.segment ? ([p1, p2] as const) : clipLineToBox(p1, p2, plotBounds, mode === 'ray');
  if (!clipped) {
    return null;
  }

  const [start, end] = clipped;
  const curX = start.x + (end.x - start.x) * progress;
  const curY = start.y + (end.y - start.y) * progress;

  return (
    <g>
      <line
        x1={start.x}
        y1={start.y}
        x2={curX}
        y2={curY}
        stroke={resolvedColor}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? strokeDasharray : undefined}
        strokeLinecap="round"
      />
      {label && (
        <SvgLatex
          latex={label}
          x={start.x + (end.x - start.x) * labelAt}
          y={start.y + (end.y - start.y) * labelAt - 18}
          fontSize={22}
          color={resolvedColor}
          opacity={progress}
          halo
        />
      )}
    </g>
  );
};
