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

export type RiemannMethod = 'left' | 'right' | 'midpoint' | 'trapezoid';

export interface CalcRiemannSumProps extends MotionTimingProps {
  fn: ScalarFnInput;
  fromX: number;
  toX: number;
  subdivisions?: number | number[];
  method?: RiemannMethod;
  fill?: string;
  stroke?: string;
  showSumLabel?: boolean;
}

export const CalcRiemannSum: React.FC<CalcRiemannSumProps> = ({
  fn,
  fromX,
  toX,
  subdivisions = 8,
  method = 'left',
  fill,
  stroke,
  showSumLabel = true,
  delayFrames = 0,
  durationFrames = 56,
}) => {
  const theme = useVideoTheme();
  const resolvedFill = fill ?? theme.colors.accentSoft;
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {plotBounds, toSvgX, toSvgY} = useCoordinateSystem();
  const resolvedFn = normalizeScalarFn(fn);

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

  const isMultiStage = Array.isArray(subdivisions);
  const stages = isMultiStage ? subdivisions : [subdivisions];
  const stageIdx = isMultiStage
    ? Math.min(stages.length - 1, Math.floor(progress * stages.length))
    : 0;
  const n = Math.max(1, Math.round(stages[stageIdx] ?? 8));

  const minX = Math.min(fromX, toX);
  const maxX = Math.max(fromX, toX);
  const dx = (maxX - minX) / n;
  const yZeroSvg = toSvgY(0);

  let approxSum = 0;

  const shapes = Array.from({length: n}).map((_, i) => {
    const xL = minX + i * dx;
    const xR = xL + dx;
    const sxL = toSvgX(xL);
    const sxR = toSvgX(xR);

    const itemProgress = isMultiStage
      ? 1
      : interpolate(progress * n - i * 0.5, [0, 1], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

    if (method === 'trapezoid') {
      const yL = resolvedFn(xL);
      const yR = resolvedFn(xR);
      if (!Number.isFinite(yL) || !Number.isFinite(yR)) {
        return null;
      }
      approxSum += 0.5 * (yL + yR) * dx;
      const syL = yZeroSvg + (toSvgY(yL) - yZeroSvg) * itemProgress;
      const syR = yZeroSvg + (toSvgY(yR) - yZeroSvg) * itemProgress;
      const d = `M ${sxL.toFixed(2)} ${yZeroSvg.toFixed(2)} L ${sxL.toFixed(2)} ${syL.toFixed(2)} L ${sxR.toFixed(2)} ${syR.toFixed(2)} L ${sxR.toFixed(2)} ${yZeroSvg.toFixed(2)} Z`;
      return (
        <path
          key={i}
          d={d}
          fill={resolvedFill}
          stroke={resolvedStroke}
          strokeWidth={1.8}
        />
      );
    }

    const sampleX =
      method === 'right' ? xR : method === 'midpoint' ? (xL + xR) / 2 : xL;
    const yVal = resolvedFn(sampleX);
    if (!Number.isFinite(yVal)) {
      return null;
    }
    approxSum += yVal * dx;

    const syTarget = toSvgY(yVal);
    const syCur = yZeroSvg + (syTarget - yZeroSvg) * itemProgress;
    const rectY = Math.min(yZeroSvg, syCur);
    const rectH = Math.abs(syCur - yZeroSvg);

    return (
      <rect
        key={i}
        x={sxL}
        y={rectY}
        width={Math.max(0.5, sxR - sxL)}
        height={rectH}
        fill={resolvedFill}
        stroke={resolvedStroke}
        strokeWidth={1.8}
      />
    );
  });

  return (
    <g>
      {shapes}
      {showSumLabel && (
        <SvgLatex
          latex={`n = ${n}, \\quad S_n \\approx ${approxSum.toFixed(3)}`}
          x={plotBounds.left + 16}
          y={plotBounds.top + 24}
          fontSize={22}
          color={resolvedStroke}
          anchor="start"
          boxWidth={320}
          boxHeight={40}
          halo
        />
      )}
    </g>
  );
};
