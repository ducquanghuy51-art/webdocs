import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  Point2D,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {useCoordinateSystem} from '../contexts/CoordinateContext';
import {normalizeScalarFn, ScalarFnInput} from '../contexts/fastcalcTypes';

export interface CalcCobwebPlotProps {
  fn: ScalarFnInput;
  u0: number;
  steps?: number;
  showDiagonal?: boolean;
  showStepLabels?: boolean;
  maxStepLabels?: number;
  color?: string;
  diagonalColor?: string;
  delayFrames?: number;
  framesPerStep?: number;
}

export const CalcCobwebPlot: React.FC<CalcCobwebPlotProps> = ({
  fn,
  u0,
  steps = 6,
  showDiagonal = true,
  showStepLabels = true,
  maxStepLabels = 4,
  color,
  diagonalColor,
  delayFrames = 0,
  framesPerStep = 14,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.tones.warning.ink;
  const resolvedDiag = diagonalColor ?? theme.colors.textSecondary;
  const frame = useSafeFrame();
  const {xDomain, yDomain, toSvgX, toSvgY} = useCoordinateSystem();

  const resolvedFn = useMemo(() => normalizeScalarFn(fn), [fn]);

  const {segments, termPoints} = useMemo(() => {
    const segs: Array<{from: Point2D; to: Point2D; stepIdx: number}> = [];
    const terms: Array<{val: number; idx: number}> = [{val: u0, idx: 0}];
    let u = u0;

    for (let i = 0; i < steps; i++) {
      const nextU = resolvedFn(u);
      if (!Number.isFinite(nextU)) {
        break;
      }
      // Vertical segment from (u, u) [or (u0, 0) on step 0] up/down to (u, nextU)
      const startY = i === 0 ? 0 : u;
      segs.push({
        from: {x: toSvgX(u), y: toSvgY(startY)},
        to: {x: toSvgX(u), y: toSvgY(nextU)},
        stepIdx: i * 2,
      });
      // Horizontal segment from (u, nextU) to diagonal (nextU, nextU)
      segs.push({
        from: {x: toSvgX(u), y: toSvgY(nextU)},
        to: {x: toSvgX(nextU), y: toSvgY(nextU)},
        stepIdx: i * 2 + 1,
      });
      terms.push({val: nextU, idx: i + 1});
      u = nextU;
    }

    return {segments: segs, termPoints: terms};
  }, [resolvedFn, u0, steps, toSvgX, toSvgY]);

  const diagMin = Math.max(xDomain[0], yDomain[0]);
  const diagMax = Math.min(xDomain[1], yDomain[1]);

  const localFrame = frame - delayFrames;
  const diagProgress = interpolate(localFrame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const halfStepFrames = Math.max(4, framesPerStep / 2);

  return (
    <g>
      {showDiagonal && diagMax > diagMin && diagProgress > 0.01 && (
        <line
          x1={toSvgX(diagMin)}
          y1={toSvgY(diagMin)}
          x2={toSvgX(diagMin + (diagMax - diagMin) * diagProgress)}
          y2={toSvgY(diagMin + (diagMax - diagMin) * diagProgress)}
          stroke={resolvedDiag}
          strokeWidth={2.2}
          strokeDasharray="8 6"
        />
      )}

      {segments.map((seg, idx) => {
        const segDelay = 10 + seg.stepIdx * halfStepFrames;
        const p = interpolate(localFrame - segDelay, [0, halfStepFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        if (p <= 0.01) {
          return null;
        }
        const cx = seg.from.x + (seg.to.x - seg.from.x) * p;
        const cy = seg.from.y + (seg.to.y - seg.from.y) * p;
        return (
          <g key={idx}>
            <line
              x1={seg.from.x}
              y1={seg.from.y}
              x2={cx}
              y2={cy}
              stroke={resolvedColor}
              strokeWidth={2.8}
              strokeLinecap="round"
            />
            {p > 0.95 && seg.stepIdx % 2 === 0 && (
              <circle cx={seg.to.x} cy={seg.to.y} r={4.5} fill={resolvedColor} />
            )}
          </g>
        );
      })}

      {showStepLabels &&
        termPoints.slice(0, maxStepLabels).map((tp) => {
          const tpDelay = 10 + tp.idx * framesPerStep;
          const op = interpolate(localFrame - tpDelay, [0, 10], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          if (op <= 0.01) {
            return null;
          }
          const sx = toSvgX(tp.val);
          const syZero = toSvgY(0);
          return (
            <g key={`ut-${tp.idx}`} opacity={op}>
              <circle cx={sx} cy={syZero} r={4} fill={resolvedColor} />
              <SvgLatex
                latex={`u_${tp.idx}`}
                x={sx}
                y={syZero + 24}
                fontSize={19}
                color={resolvedColor}
                halo
              />
            </g>
          );
        })}
    </g>
  );
};
