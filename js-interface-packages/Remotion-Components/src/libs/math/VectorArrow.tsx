import React from 'react';
import {spring} from 'remotion';
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {useCoordinateSystem} from './CoordinateContext';

export interface VectorArrowProps {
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

export const VectorArrow: React.FC<VectorArrowProps> = ({
  from,
  to,
  color,
  strokeWidth = 4,
  headSize = 14,
  dashed = false,
  label,
  labelOffset = 28,
  halo = true,
  delayFrames = 0,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.warning;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const {toSvgX, toSvgY} = useCoordinateSystem();

  const localFrame = Math.max(0, frame - delayFrames);
  const progress = spring({
    frame: localFrame,
    fps,
    config: {damping: 18, stiffness: 130},
  });

  const x1 = toSvgX(from[0]);
  const y1 = toSvgY(from[1]);
  const targetX = toSvgX(to[0]);
  const targetY = toSvgY(to[1]);

  const x2 = x1 + (targetX - x1) * progress;
  const y2 = y1 + (targetY - y1) * progress;

  const angle = Math.atan2(targetY - y1, targetX - x1);
  const tipLeftX = x2 - headSize * Math.cos(angle - Math.PI / 6);
  const tipLeftY = y2 - headSize * Math.sin(angle - Math.PI / 6);
  const tipRightX = x2 - headSize * Math.cos(angle + Math.PI / 6);
  const tipRightY = y2 - headSize * Math.sin(angle + Math.PI / 6);

  // Offset label along perpendicular normal
  const nx = -Math.sin(angle);
  const ny = Math.cos(angle);
  const midX = (x1 + x2) / 2 + nx * labelOffset;
  const midY = (y1 + y2) / 2 + ny * labelOffset;

  return (
    <g opacity={progress > 0.02 ? 1 : 0}>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={resolvedColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? '9 7' : undefined}
      />
      <polygon
        points={`${x2},${y2} ${tipLeftX},${tipLeftY} ${tipRightX},${tipRightY}`}
        fill={resolvedColor}
      />
      {label && (
        <SvgLatex
          latex={label}
          x={midX}
          y={midY}
          fontSize={24}
          color={resolvedColor}
          anchor="center"
          opacity={progress}
          halo={halo}
        />
      )}
    </g>
  );
};
