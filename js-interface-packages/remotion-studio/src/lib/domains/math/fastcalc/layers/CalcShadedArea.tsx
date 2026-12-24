import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  MotionTimingProps,
  useSafeFrame,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {useCoordinateSystem} from '../../contexts/CoordinateContext';
import {normalizeScalarFn, ScalarFnInput} from '../../contexts/fastcalcTypes';

export interface CalcShadedAreaProps extends MotionTimingProps {
  fn: ScalarFnInput;
  lowerFn?: ScalarFnInput;
  fromX: number;
  toX: number;
  samples?: number;
  fill?: string;
  boundaryColor?: string;
  showBoundary?: boolean;
  pattern?: 'solid' | 'hatch' | 'crosshatch';
  hatchAngle?: number;
  hatchSpacing?: number;
}

export const CalcShadedArea: React.FC<CalcShadedAreaProps> = ({
  fn,
  lowerFn,
  fromX,
  toX,
  samples = 60,
  fill,
  boundaryColor,
  showBoundary = true,
  pattern = 'solid',
  hatchAngle = 45,
  hatchSpacing = 12,
  delayFrames = 0,
  durationFrames = 36,
}) => {
  const theme = useVideoTheme();
  const resolvedFill = fill ?? theme.colors.accentSoft;
  const resolvedBoundary = boundaryColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const clipId = useSvgId('shaded-area');
  const patternId = useSvgId('shaded-pattern');
  const {viewBoxHeight, toSvgX, toSvgY} = useCoordinateSystem();

  const minX = Math.min(fromX, toX);
  const maxX = Math.max(fromX, toX);

  const resolvedFn = useMemo(() => normalizeScalarFn(fn), [fn]);
  const resolvedLowerFn = useMemo(
    () => (lowerFn ? normalizeScalarFn(lowerFn) : () => 0),
    [lowerFn]
  );

  const areaPath = useMemo(() => {
    const safeSamples = Math.max(2, samples);
    const upperPts: string[] = [];
    const lowerPts: string[] = [];

    for (let i = 0; i <= safeSamples; i++) {
      const x = minX + ((maxX - minX) * i) / safeSamples;
      const sx = toSvgX(x).toFixed(2);
      const yUpper = resolvedFn(x);
      const syUpper = toSvgY(Number.isFinite(yUpper) ? yUpper : 0).toFixed(2);
      upperPts.push(`${i === 0 ? 'M' : 'L'} ${sx} ${syUpper}`);
    }

    for (let i = safeSamples; i >= 0; i--) {
      const x = minX + ((maxX - minX) * i) / safeSamples;
      const sx = toSvgX(x).toFixed(2);
      const yLower = resolvedLowerFn(x);
      const syLower = toSvgY(Number.isFinite(yLower) ? yLower : 0).toFixed(2);
      lowerPts.push(`L ${sx} ${syLower}`);
    }

    return [...upperPts, ...lowerPts, 'Z'].join(' ');
  }, [resolvedFn, resolvedLowerFn, minX, maxX, samples, toSvgX, toSvgY]);

  const localFrame = frame - delayFrames;
  const wipeProgress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const startSvgX = Math.min(toSvgX(minX), toSvgX(maxX));
  const fullSpan = Math.abs(toSvgX(maxX) - toSvgX(minX));
  const wipeWidth = wipeProgress * fullSpan;

  const boundaryTopY = toSvgY(resolvedFn(toX));
  const boundaryBottomY = toSvgY(resolvedLowerFn(toX));

  const pathFill = pattern === 'solid' ? resolvedFill : `url(#${patternId})`;

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect x={startSvgX} y={0} width={wipeWidth} height={viewBoxHeight} />
        </clipPath>
        {pattern !== 'solid' && (
          <pattern
            id={patternId}
            width={hatchSpacing}
            height={hatchSpacing}
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${hatchAngle})`}
          >
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={hatchSpacing}
              stroke={resolvedBoundary}
              strokeWidth={2}
              strokeOpacity={0.55}
            />
            {pattern === 'crosshatch' && (
              <line
                x1={0}
                y1={0}
                x2={hatchSpacing}
                y2={0}
                stroke={resolvedBoundary}
                strokeWidth={2}
                strokeOpacity={0.55}
              />
            )}
          </pattern>
        )}
      </defs>

      <path d={areaPath} fill={pathFill} clipPath={`url(#${clipId})`} />

      {showBoundary && wipeProgress > 0 && (
        <line
          x1={toSvgX(toX)}
          y1={boundaryTopY}
          x2={toSvgX(toX)}
          y2={boundaryBottomY}
          stroke={resolvedBoundary}
          strokeWidth={2}
          strokeDasharray="8 6"
          opacity={wipeProgress}
        />
      )}
    </g>
  );
};
