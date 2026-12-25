import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {useCoordinateSystem} from '../contexts/CoordinateContext';

export interface TaylorApproximationItem {
  label?: string;
  fn: (x: number) => number;
}

export interface CalcTaylorApproximationProps extends MotionTimingProps {
  /** Target function $f(x)$ drawn as dashed reference. */
  targetFn?: (x: number) => number;
  /** Ordered polynomial/Fourier approximations ($P_1, P_3, P_5, \dots$). */
  approximations: TaylorApproximationItem[];
  /** Number of samples across `xDomain` (default `160`). */
  samples?: number;
  targetColor?: string;
  approxColor?: string;
  strokeWidth?: number;
}

export const CalcTaylorApproximation: React.FC<CalcTaylorApproximationProps> = ({
  targetFn,
  approximations,
  samples = 160,
  targetColor,
  approxColor,
  strokeWidth = 3,
  delayFrames = 0,
  durationFrames = 60,
}) => {
  const theme = useVideoTheme();
  const resolvedTarget = targetColor ?? theme.colors.textSecondary;
  const resolvedApprox = approxColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {xDomain, yDomain, plotClipId, toSvgX, toSvgY} = useCoordinateSystem();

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

  const activeIdx =
    approximations.length > 0
      ? Math.min(
          approximations.length - 1,
          Math.floor(progress * approximations.length),
        )
      : 0;

  const {targetPath, approxPath} = useMemo(() => {
    const samplePath = (fn: (x: number) => number): string => {
      const [x0, x1] = xDomain;
      const yPad = (yDomain[1] - yDomain[0]) * 1.5;
      const cmds: string[] = [];
      let penDown = false;
      for (let i = 0; i <= samples; i++) {
        const x = x0 + ((x1 - x0) * i) / samples;
        const y = fn(x);
        if (
          !Number.isFinite(y) ||
          y < yDomain[0] - yPad ||
          y > yDomain[1] + yPad
        ) {
          penDown = false;
          continue;
        }
        cmds.push(
          `${penDown ? 'L' : 'M'} ${toSvgX(x).toFixed(2)} ${toSvgY(y).toFixed(2)}`,
        );
        penDown = true;
      }
      return cmds.join(' ');
    };

    return {
      targetPath: targetFn ? samplePath(targetFn) : '',
      approxPath:
        approximations.length > 0
          ? samplePath(approximations[activeIdx].fn)
          : '',
    };
  }, [targetFn, approximations, activeIdx, xDomain, yDomain, samples, toSvgX, toSvgY]);

  if (progress <= 0.002 || approximations.length === 0) {
    return null;
  }

  const activeLabel = approximations[activeIdx].label;

  return (
    <g clipPath={plotClipId ? `url(#${plotClipId})` : undefined}>
      {targetPath && (
        <path
          d={targetPath}
          fill="none"
          stroke={toRgba(resolvedTarget, 0.75)}
          strokeWidth={2}
          strokeDasharray="7 5"
        />
      )}
      {approxPath && (
        <path
          d={approxPath}
          fill="none"
          stroke={resolvedApprox}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {activeLabel && (
        <SvgLatex
          latex={activeLabel}
          x={toSvgX(xDomain[1]) - 68}
          y={toSvgY(yDomain[1]) + 28}
          fontSize={20}
          color={resolvedApprox}
        />
      )}
    </g>
  );
};
