import React from 'react';
import {
  spring} from 'remotion';
import {
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {GeoPointInput, normalizeGeoPoint, useGeometryCanvas} from '../../contexts/GeometryContext';

export interface GeoPointProps {
  at: GeoPointInput;
  label?: string;
  labelAngleDeg?: number;
  labelDistance?: number;
  color?: string;
  radius?: number;
  filled?: boolean;
  delayFrames?: number;
}

export const GeoPoint: React.FC<GeoPointProps> = ({
  at,
  label,
  labelAngleDeg = 45,
  labelDistance = 26,
  color,
  radius = 6,
  filled = true,
  delayFrames = 0,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const resolvedColor = color ?? theme.colors.textPrimary;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const {toSvgX, toSvgY} = useGeometryCanvas();

  const localFrame = Math.max(0, frame - delayFrames);
  const pop = (reducedMotion ? 1 : spring({
    frame: localFrame,
    fps,
    config: {damping: 16, stiffness: 160},
  }));

  if (frame < delayFrames) {
    return null;
  }

  const [px, py] = normalizeGeoPoint(at);
  const sx = toSvgX(px);
  const sy = toSvgY(py);
  const rad = (labelAngleDeg * Math.PI) / 180;
  const lx = sx + Math.cos(rad) * labelDistance;
  const ly = sy - Math.sin(rad) * labelDistance;

  return (
    <g>
      <circle
        cx={sx}
        cy={sy}
        r={radius * pop}
        fill={filled ? resolvedColor : theme.colors.background}
        stroke={resolvedColor}
        strokeWidth={2.5}
      />
      {label && (
        <SvgLatex
          latex={label}
          x={lx}
          y={ly}
          fontSize={24}
          color={resolvedColor}
          anchor="center"
          opacity={pop}
          halo
        />
      )}
    </g>
  );
};
