import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  type MotionTimingProps,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {
  type GeoPointInput,
  normalizeGeoPoint,
  useGeometryCanvas,
} from '../../contexts/GeometryContext';

export interface GeoLocusProps extends MotionTimingProps {
  /** Sampled locus points (directly compatible with `fastgeo` `computeLocusSamples`). */
  samples: GeoPointInput[];
  /** Optional synchronized driver point samples $M(t)$ that generate the locus. */
  driverSamples?: GeoPointInput[];
  /** Draw a dashed link segment between the moving driver $M(t)$ and locus point $N(t)$. */
  showLinkSegment?: boolean;
  /** Highlight the active moving point at the tip of the trace. */
  showMovingPoint?: boolean;
  /** Optional LaTeX label for the moving locus point. */
  pointLabel?: string;
  /** Optional LaTeX label for the moving driver point. */
  driverLabel?: string;
  stroke?: string;
  strokeWidth?: number;
  dashed?: boolean;
}

export const GeoLocus: React.FC<GeoLocusProps> = ({
  samples,
  driverSamples,
  showLinkSegment = true,
  showMovingPoint = true,
  pointLabel,
  driverLabel,
  stroke,
  strokeWidth = 3,
  dashed = false,
  delayFrames = 0,
  durationFrames = 48,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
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

  const {normSamples, normDrivers, pathD, tipIndex} = useMemo(() => {
    const s = samples.map(normalizeGeoPoint);
    const d = driverSamples ? driverSamples.map(normalizeGeoPoint) : null;
    if (s.length === 0) {
      return {normSamples: s, normDrivers: d, pathD: '', tipIndex: 0};
    }
    const maxIdx = Math.min(
      s.length - 1,
      Math.max(0, Math.floor((s.length - 1) * progress)),
    );
    const cmd = s
      .slice(0, maxIdx + 1)
      .map(
        ([x, y], idx) =>
          `${idx === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(2)} ${toSvgY(y).toFixed(2)}`,
      )
      .join(' ');
    return {normSamples: s, normDrivers: d, pathD: cmd, tipIndex: maxIdx};
  }, [samples, driverSamples, progress, toSvgX, toSvgY]);

  if (progress <= 0.002 || normSamples.length === 0) {
    return null;
  }

  const tip = normSamples[tipIndex];
  const tipX = toSvgX(tip[0]);
  const tipY = toSvgY(tip[1]);

  const driverTip =
    normDrivers && normDrivers.length > 0
      ? normDrivers[Math.min(tipIndex, normDrivers.length - 1)]
      : null;
  const drvX = driverTip ? toSvgX(driverTip[0]) : 0;
  const drvY = driverTip ? toSvgY(driverTip[1]) : 0;

  return (
    <g>
      <path
        d={pathD}
        fill="none"
        stroke={resolvedStroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? '7 5' : undefined}
      />

      {driverTip && showLinkSegment && (
        <line
          x1={drvX}
          y1={drvY}
          x2={tipX}
          y2={tipY}
          stroke={theme.colors.tones.warning.ink}
          strokeWidth={1.8}
          strokeDasharray="5 4"
        />
      )}

      {driverTip && (
        <g>
          <circle
            cx={drvX}
            cy={drvY}
            r={5}
            fill={theme.colors.tones.warning.ink}
            stroke={theme.colors.background}
            strokeWidth={1.8}
          />
          {driverLabel && (
            <SvgLatex
              latex={driverLabel}
              x={drvX}
              y={drvY - 22}
              fontSize={20}
              color={theme.colors.tones.warning.ink}
            />
          )}
        </g>
      )}

      {showMovingPoint && (
        <g>
          <circle
            cx={tipX}
            cy={tipY}
            r={5.5}
            fill={resolvedStroke}
            stroke={theme.colors.background}
            strokeWidth={2}
          />
          {pointLabel && (
            <SvgLatex
              latex={pointLabel}
              x={tipX}
              y={tipY - 22}
              fontSize={20}
              color={resolvedStroke}
            />
          )}
        </g>
      )}
    </g>
  );
};
