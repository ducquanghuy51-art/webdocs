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
import {normalizePoint2D, type Point2DInput} from '../contexts/fastcalcTypes';

export interface CalcLinearProgramSweepProps extends MotionTimingProps {
  /** Vertices of the feasible region polygon (from `fromFastCalcFeasibleRegion`). */
  vertices: Point2DInput[];
  /** Objective function coefficients `F(x, y) = a*x + b*y`. */
  objective: {a: number; b: number};
  /** Optimization goal (defaults to `'max'`). */
  goal?: 'max' | 'min';
  /** Optional explicit optimal point (computed from `vertices` & `objective` if omitted). */
  optimalPoint?: Point2DInput;
  /** Show coordinate markers at polygon vertices. */
  showVertices?: boolean;
  regionColor?: string;
  sweepColor?: string;
  optimalColor?: string;
}

export const CalcLinearProgramSweep: React.FC<CalcLinearProgramSweepProps> = ({
  vertices,
  objective,
  goal = 'max',
  optimalPoint,
  showVertices = true,
  regionColor,
  sweepColor,
  optimalColor,
  delayFrames = 0,
  durationFrames = 48,
}) => {
  const theme = useVideoTheme();
  const resolvedRegion = regionColor ?? theme.colors.accent;
  const resolvedSweep = sweepColor ?? theme.colors.tones.warning.ink;
  const resolvedOptimal = optimalColor ?? theme.colors.tones.success.ink;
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

  const {normVerts, mStart, mEnd, bestPt, bestVal} = useMemo(() => {
    const pts = vertices.map(normalizePoint2D);
    if (pts.length === 0) {
      return {
        normVerts: pts,
        mStart: 0,
        mEnd: 0,
        bestPt: [0, 0] as [number, number],
        bestVal: 0,
      };
    }
    const vals = pts.map(([x, y]) => objective.a * x + objective.b * y);
    const minVal = Math.min(...vals);
    const maxVal = Math.max(...vals);
    const bestIdx = vals.indexOf(goal === 'max' ? maxVal : minVal);
    const resolvedBest = optimalPoint
      ? normalizePoint2D(optimalPoint)
      : pts[bestIdx];
    const resolvedVal =
      objective.a * resolvedBest[0] + objective.b * resolvedBest[1];

    return {
      normVerts: pts,
      mStart: goal === 'max' ? minVal : maxVal,
      mEnd: resolvedVal,
      bestPt: resolvedBest,
      bestVal: resolvedVal,
    };
  }, [vertices, objective, goal, optimalPoint]);

  if (progress <= 0.002 || normVerts.length < 3) {
    return null;
  }

  const pRegion = Math.min(1, progress * 2.5);
  const pSweep = Math.max(0, Math.min(1, (progress - 0.25) / 0.65));
  const currentM = mStart + (mEnd - mStart) * pSweep;

  // Compute segment endpoints for a*x + b*y = currentM across visible domain
  const lineSeg = (() => {
    const {a, b} = objective;
    if (Math.abs(b) > 1e-6) {
      const x1 = xDomain[0] - 1;
      const x2 = xDomain[1] + 1;
      return {
        x1,
        y1: (currentM - a * x1) / b,
        x2,
        y2: (currentM - a * x2) / b,
      };
    }
    if (Math.abs(a) > 1e-6) {
      const xConst = currentM / a;
      return {x1: xConst, y1: yDomain[0] - 1, x2: xConst, y2: yDomain[1] + 1};
    }
    return null;
  })();

  const polyStr = normVerts
    .map(([x, y]) => `${toSvgX(x).toFixed(2)},${toSvgY(y).toFixed(2)}`)
    .join(' ');

  const bestSvgX = toSvgX(bestPt[0]);
  const bestSvgY = toSvgY(bestPt[1]);

  return (
    <g clipPath={plotClipId ? `url(#${plotClipId})` : undefined}>
      <polygon
        points={polyStr}
        fill={toRgba(resolvedRegion, 0.22 * pRegion)}
        stroke={resolvedRegion}
        strokeWidth={2.5}
        opacity={pRegion}
      />

      {showVertices &&
        normVerts.map(([vx, vy], idx) => (
          <circle
            key={`lp-v-${idx}`}
            cx={toSvgX(vx)}
            cy={toSvgY(vy)}
            r={4}
            fill={resolvedRegion}
            opacity={pRegion}
          />
        ))}

      {lineSeg && pSweep > 0 && (
        <line
          x1={toSvgX(lineSeg.x1)}
          y1={toSvgY(lineSeg.y1)}
          x2={toSvgX(lineSeg.x2)}
          y2={toSvgY(lineSeg.y2)}
          stroke={resolvedSweep}
          strokeWidth={2.8}
          strokeDasharray="8 5"
        />
      )}

      {pSweep >= 0.92 && (
        <g opacity={Math.min(1, (pSweep - 0.92) / 0.08)}>
          <circle
            cx={bestSvgX}
            cy={bestSvgY}
            r={7}
            fill={resolvedOptimal}
            stroke={theme.colors.background}
            strokeWidth={2.2}
          />
          <SvgLatex
            latex={`${goal === 'max' ? 'M_{\\max}' : 'M_{\\min}'} = ${Number(bestVal.toFixed(2))}`}
            x={bestSvgX + 16}
            y={bestSvgY - 22}
            fontSize={20}
            color={resolvedOptimal}
          />
        </g>
      )}
    </g>
  );
};
