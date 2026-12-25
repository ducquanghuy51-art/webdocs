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

export interface SequencePoint {
  n: number;
  value: number;
}

export interface CalcSequencePlotProps extends MotionTimingProps {
  /** Explicit `(n, u_n)` terms (or pass `values` starting from `startIndex`). */
  points?: SequencePoint[];
  /** Convenience array of `u_n` values starting at `startIndex` (default `1`). */
  values?: number[];
  startIndex?: number;
  /** Optional limit line $L = \lim u_n$. */
  limit?: number;
  /** Optional $\varepsilon$-neighborhood band $(L - \varepsilon, L + \varepsilon)$. */
  epsilon?: number;
  /** Draw vertical stems from $y = 0$ to each term $(n, u_n)$. */
  showStems?: boolean;
  /** Connect consecutive terms with a light polygonal guide. */
  connectLine?: boolean;
  color?: string;
  limitColor?: string;
}

export const CalcSequencePlot: React.FC<CalcSequencePlotProps> = ({
  points,
  values,
  startIndex = 1,
  limit,
  epsilon,
  showStems = true,
  connectLine = false,
  color,
  limitColor,
  delayFrames = 0,
  durationFrames = 48,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.accent;
  const resolvedLimit = limitColor ?? theme.colors.tones.warning.ink;
  const frame = useSafeFrame();
  const {xDomain, plotClipId, toSvgX, toSvgY} = useCoordinateSystem();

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

  const terms = useMemo<SequencePoint[]>(() => {
    if (points && points.length > 0) return points;
    if (values && values.length > 0) {
      return values.map((value, idx) => ({n: startIndex + idx, value}));
    }
    return [];
  }, [points, values, startIndex]);

  if (progress <= 0.002 || terms.length === 0) {
    return null;
  }

  const visibleCount = Math.max(1, Math.ceil(terms.length * progress));
  const visibleTerms = terms.slice(0, visibleCount);
  const baseZeroY = toSvgY(0);

  const linePath = connectLine
    ? visibleTerms
        .map(
          (t, idx) =>
            `${idx === 0 ? 'M' : 'L'} ${toSvgX(t.n).toFixed(2)} ${toSvgY(t.value).toFixed(2)}`,
        )
        .join(' ')
    : '';

  return (
    <g clipPath={plotClipId ? `url(#${plotClipId})` : undefined}>
      {limit !== undefined && epsilon !== undefined && epsilon > 0 && (
        <rect
          x={toSvgX(xDomain[0])}
          y={toSvgY(limit + epsilon)}
          width={Math.max(0, toSvgX(xDomain[1]) - toSvgX(xDomain[0]))}
          height={Math.max(
            0,
            toSvgY(limit - epsilon) - toSvgY(limit + epsilon),
          )}
          fill={toRgba(resolvedLimit, 0.14)}
        />
      )}

      {limit !== undefined && (
        <g>
          <line
            x1={toSvgX(xDomain[0])}
            y1={toSvgY(limit)}
            x2={toSvgX(xDomain[1])}
            y2={toSvgY(limit)}
            stroke={resolvedLimit}
            strokeWidth={2}
            strokeDasharray="7 5"
          />
          <SvgLatex
            latex={`L = ${limit}`}
            x={toSvgX(xDomain[1]) - 46}
            y={toSvgY(limit) - 18}
            fontSize={18}
            color={resolvedLimit}
          />
        </g>
      )}

      {connectLine && visibleTerms.length > 1 && (
        <path
          d={linePath}
          fill="none"
          stroke={toRgba(resolvedColor, 0.45)}
          strokeWidth={1.8}
        />
      )}

      {visibleTerms.map((term) => {
        const sx = toSvgX(term.n);
        const sy = toSvgY(term.value);
        return (
          <g key={`seq-${term.n}`}>
            {showStems && (
              <line
                x1={sx}
                y1={baseZeroY}
                x2={sx}
                y2={sy}
                stroke={toRgba(resolvedColor, 0.55)}
                strokeWidth={2}
              />
            )}
            <circle
              cx={sx}
              cy={sy}
              r={4.5}
              fill={resolvedColor}
              stroke={theme.colors.background}
              strokeWidth={1.6}
            />
          </g>
        );
      })}
    </g>
  );
};
