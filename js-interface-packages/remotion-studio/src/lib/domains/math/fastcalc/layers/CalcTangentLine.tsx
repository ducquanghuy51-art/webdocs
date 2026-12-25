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
import {useCoordinateSystem} from '../../contexts/CoordinateContext';
import {normalizeScalarFn, ScalarFnInput} from '../../contexts/fastcalcTypes';

export interface CalcTangentLineProps extends MotionTimingProps {
  fn: ScalarFnInput;
  derivativeFn?: ScalarFnInput;
  x0: number | ((progress: number) => number);
  span?: number;
  color?: string;
  strokeWidth?: number;
  showPoint?: boolean;
  showSlopeTriangle?: boolean;
  slopeTriangleDx?: number;
  label?: string;
}

const numericalDerivative = (fn: (x: number) => number, x: number): number => {
  const h = 1e-4;
  return (fn(x + h) - fn(x - h)) / (2 * h);
};

export const CalcTangentLine: React.FC<CalcTangentLineProps> = ({
  fn,
  derivativeFn,
  x0,
  span = 1.8,
  color,
  strokeWidth = 3.5,
  showPoint = true,
  showSlopeTriangle = false,
  slopeTriangleDx = 0.75,
  label,
  delayFrames = 0,
  durationFrames = 42,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.tones.warning.ink;
  const frame = useSafeFrame();
  const {toSvgX, toSvgY} = useCoordinateSystem();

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

  const isDynamicX0 = typeof x0 === 'function';
  const currentX0 = isDynamicX0 ? x0(progress) : x0;
  const resolvedFn = normalizeScalarFn(fn);
  const y0 = resolvedFn(currentX0);
  if (!Number.isFinite(y0)) {
    return null;
  }

  const slope = derivativeFn
    ? normalizeScalarFn(derivativeFn)(currentX0)
    : numericalDerivative(resolvedFn, currentX0);
  if (!Number.isFinite(slope)) {
    return null;
  }

  const halfDx = span / Math.hypot(1, slope);
  const drawScale = isDynamicX0 ? 1 : progress;
  const effDx = halfDx * drawScale;

  const xA = currentX0 - effDx;
  const yA = y0 - slope * effDx;
  const xB = currentX0 + effDx;
  const yB = y0 + slope * effDx;

  const sx0 = toSvgX(currentX0);
  const sy0 = toSvgY(y0);
  const sxA = toSvgX(xA);
  const syA = toSvgY(yA);
  const sxB = toSvgX(xB);
  const syB = toSvgY(yB);

  const triCornerX = toSvgX(currentX0 + slopeTriangleDx);
  const triCornerY = toSvgY(y0);
  const triTopY = toSvgY(y0 + slope * slopeTriangleDx);

  return (
    <g>
      {showSlopeTriangle && (
        <g opacity={0.85}>
          <line
            x1={sx0}
            y1={sy0}
            x2={triCornerX}
            y2={triCornerY}
            stroke={resolvedColor}
            strokeWidth={2}
            strokeDasharray="6 5"
          />
          <line
            x1={triCornerX}
            y1={triCornerY}
            x2={triCornerX}
            y2={triTopY}
            stroke={resolvedColor}
            strokeWidth={2}
            strokeDasharray="6 5"
          />
        </g>
      )}

      <line
        x1={sxA}
        y1={syA}
        x2={sxB}
        y2={syB}
        stroke={resolvedColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      {showPoint && (
        <circle
          cx={sx0}
          cy={sy0}
          r={6.5}
          fill={resolvedColor}
          stroke={theme.colors.background}
          strokeWidth={2}
        />
      )}

      {label && (
        <SvgLatex
          latex={label}
          x={sxB + 10}
          y={syB - 14}
          fontSize={22}
          color={resolvedColor}
          anchor="start"
          opacity={progress}
          halo
        />
      )}
    </g>
  );
};
