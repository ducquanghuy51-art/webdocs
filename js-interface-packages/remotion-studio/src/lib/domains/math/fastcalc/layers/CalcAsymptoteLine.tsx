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
import {useCoordinateSystem} from '../../contexts/CoordinateContext';

export interface CalcAsymptoteLineProps extends MotionTimingProps {
  type: 'vertical' | 'horizontal' | 'oblique';
  value?: number;
  slope?: number;
  intercept?: number;
  label?: string;
  labelPosition?: 'start' | 'middle' | 'end';
  color?: string;
  strokeWidth?: number;
  strokeDasharray?: string;
}

export const CalcAsymptoteLine: React.FC<CalcAsymptoteLineProps> = ({
  type,
  value = 0,
  slope = 1,
  intercept = 0,
  label,
  labelPosition = 'end',
  color,
  strokeWidth = 2.5,
  strokeDasharray = '10 7',
  delayFrames = 0,
  durationFrames = 26,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.tones.danger.ink;
  const frame = useSafeFrame();
  const {xDomain, plotBounds, toSvgX, toSvgY} = useCoordinateSystem();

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

  let startPt = {x: plotBounds.left, y: plotBounds.top};
  let endPt = {x: plotBounds.right, y: plotBounds.bottom};

  if (type === 'vertical') {
    const sx = toSvgX(value);
    startPt = {x: sx, y: plotBounds.bottom};
    endPt = {x: sx, y: plotBounds.top};
  } else if (type === 'horizontal') {
    const sy = toSvgY(value);
    startPt = {x: plotBounds.left, y: sy};
    endPt = {x: plotBounds.right, y: sy};
  } else {
    const p1 = {x: toSvgX(xDomain[0]), y: toSvgY(slope * xDomain[0] + intercept)};
    const p2 = {x: toSvgX(xDomain[1]), y: toSvgY(slope * xDomain[1] + intercept)};
    const clipped = clipLineToBox(p1, p2, plotBounds);
    if (!clipped) {
      return null;
    }
    [startPt, endPt] = clipped;
  }

  const curX = startPt.x + (endPt.x - startPt.x) * progress;
  const curY = startPt.y + (endPt.y - startPt.y) * progress;

  const tLabel = labelPosition === 'start' ? 0.14 : labelPosition === 'middle' ? 0.5 : 0.84;
  const lx = startPt.x + (endPt.x - startPt.x) * tLabel;
  const ly = startPt.y + (endPt.y - startPt.y) * tLabel;

  const labelOffsetX = type === 'vertical' ? 14 : 0;
  const labelOffsetY = type === 'vertical' ? 0 : -18;
  const anchor = type === 'vertical' ? 'start' : 'center';

  return (
    <g>
      <line
        x1={startPt.x}
        y1={startPt.y}
        x2={curX}
        y2={curY}
        stroke={resolvedColor}
        strokeWidth={strokeWidth}
        strokeDasharray={strokeDasharray}
        strokeLinecap="round"
      />
      {label && (
        <SvgLatex
          latex={label}
          x={lx + labelOffsetX}
          y={ly + labelOffsetY}
          fontSize={22}
          color={resolvedColor}
          anchor={anchor}
          opacity={progress}
          halo
        />
      )}
    </g>
  );
};
