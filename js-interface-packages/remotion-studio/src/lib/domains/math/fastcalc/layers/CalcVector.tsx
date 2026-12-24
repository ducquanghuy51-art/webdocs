import React from 'react';
import {spring} from 'remotion';
import {
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {useCoordinateSystem} from '../../contexts/CoordinateContext';
import {VectorArrowSvg} from '../../shared/VectorArrowSvg';

export interface CalcVectorProps {
  from: [number, number];
  to: [number, number];
  color?: string;
  strokeWidth?: number;
  headSize?: number;
  dashed?: boolean;
  label?: string;
  labelOffset?: number;
  halo?: boolean;
  delayFrames?: number;
}

export const CalcVector: React.FC<CalcVectorProps> = ({
  from,
  to,
  color,
  strokeWidth = 3.5,
  headSize = 14,
  dashed = false,
  label,
  labelOffset = 24,
  halo = true,
  delayFrames = 0,
}) => {
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const resolvedColor = color ?? theme.colors.accent;
  const {toSvgX, toSvgY} = useCoordinateSystem();

  const localFrame = Math.max(0, frame - delayFrames);
  const progress = (reducedMotion ? 1 : spring({
    frame: localFrame,
    fps,
    config: {damping: 18, stiffness: 130},
  }));

  const x1 = toSvgX(from[0]);
  const y1 = toSvgY(from[1]);
  const targetX = toSvgX(to[0]);
  const targetY = toSvgY(to[1]);
  const x2 = x1 + (targetX - x1) * progress;
  const y2 = y1 + (targetY - y1) * progress;

  if (progress <= 0.02) {
    return null;
  }

  return (
    <VectorArrowSvg
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      targetX={targetX}
      targetY={targetY}
      color={resolvedColor}
      strokeWidth={strokeWidth}
      headSize={headSize}
      dashed={dashed}
      label={label}
      labelOffset={labelOffset}
      halo={halo}
      opacity={progress}
    />
  );
};
