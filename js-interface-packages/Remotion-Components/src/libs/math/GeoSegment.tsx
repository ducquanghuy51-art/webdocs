import React from 'react';
import {interpolate} from 'remotion';
import {MotionTimingProps, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';
import {GeoLineInput, GeoPointInput, normalizeGeoPoint, useGeometryCanvas} from './GeometryContext';

export interface GeoSegmentProps extends MotionTimingProps {
  from?: GeoPointInput;
  to?: GeoPointInput;
  line?: GeoLineInput;
  dashed?: boolean;
  strokeDasharray?: string;
  equalMarks?: 1 | 2 | 3;
  color?: string;
  strokeWidth?: number;
  label?: string;
  labelOffset?: number;
}

export const GeoSegment: React.FC<GeoSegmentProps> = ({
  from,
  to,
  line,
  dashed = false,
  strokeDasharray = '9 7',
  equalMarks,
  color,
  strokeWidth = 3.2,
  label,
  labelOffset = 22,
  delayFrames = 0,
  durationFrames = 24,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.textPrimary;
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

  const resolvedFrom = from ?? line?.p1;
  const resolvedTo = to ?? line?.p2;
  if (progress <= 0.01 || !resolvedFrom || !resolvedTo) {
    return null;
  }

  const [fx, fy] = normalizeGeoPoint(resolvedFrom);
  const [txRaw, tyRaw] = normalizeGeoPoint(resolvedTo);
  const x1 = toSvgX(fx);
  const y1 = toSvgY(fy);
  const x2 = toSvgX(txRaw);
  const y2 = toSvgY(tyRaw);

  const cx = x1 + (x2 - x1) * progress;
  const cy = y1 + (y2 - y1) * progress;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty;
  const ny = tx;

  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  const renderEqualTicks = () => {
    if (!equalMarks || progress < 0.75) {
      return null;
    }
    const tickOp = interpolate(progress, [0.75, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const halfTick = 7;
    const spacing = 7;
    const offsets: number[] = [];
    for (let i = 0; i < equalMarks; i++) {
      offsets.push((i - (equalMarks - 1) / 2) * spacing);
    }

    return (
      <g opacity={tickOp}>
        {offsets.map((off, idx) => {
          const px = midX + tx * off;
          const py = midY + ty * off;
          return (
            <line
              key={idx}
              x1={px - nx * halfTick}
              y1={py - ny * halfTick}
              x2={px + nx * halfTick}
              y2={py + ny * halfTick}
              stroke={resolvedColor}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          );
        })}
      </g>
    );
  };

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={cx}
        y2={cy}
        stroke={resolvedColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? strokeDasharray : undefined}
      />
      {renderEqualTicks()}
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
