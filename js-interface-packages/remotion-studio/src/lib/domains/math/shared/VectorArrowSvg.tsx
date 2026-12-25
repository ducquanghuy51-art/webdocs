import React from 'react';
import {SvgLatex} from '@lib/primitives';

export interface VectorArrowSvgProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  targetX?: number;
  targetY?: number;
  color: string;
  strokeWidth?: number;
  headSize?: number;
  dashed?: boolean;
  strokeDasharray?: string;
  label?: string;
  labelOffset?: number;
  halo?: boolean;
  opacity?: number;
}

/**
 * Shared SVG 2D vector arrow + LaTeX label renderer used by CalcVector and GeoVector.
 */
export const VectorArrowSvg: React.FC<VectorArrowSvgProps> = ({
  x1,
  y1,
  x2,
  y2,
  targetX = x2,
  targetY = y2,
  color,
  strokeWidth = 3,
  headSize = 11,
  dashed = false,
  strokeDasharray = '9 7',
  label,
  labelOffset = 22,
  halo = true,
  opacity = 1,
}) => {
  const angle = Math.atan2(targetY - y1, targetX - x1);
  const tipLeftX = x2 - headSize * Math.cos(angle - Math.PI / 6);
  const tipLeftY = y2 - headSize * Math.sin(angle - Math.PI / 6);
  const tipRightX = x2 - headSize * Math.cos(angle + Math.PI / 6);
  const tipRightY = y2 - headSize * Math.sin(angle + Math.PI / 6);

  const nx = -Math.sin(angle);
  const ny = Math.cos(angle);
  const midX = (x1 + x2) / 2 + nx * labelOffset;
  const midY = (y1 + y2) / 2 + ny * labelOffset;

  return (
    <g opacity={opacity}>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? strokeDasharray : undefined}
      />
      <polygon
        points={`${x2},${y2} ${tipLeftX},${tipLeftY} ${tipRightX},${tipRightY}`}
        fill={color}
      />
      {label ? (
        <SvgLatex
          latex={label}
          x={midX}
          y={midY}
          fontSize={24}
          color={color}
          anchor="center"
          opacity={opacity}
          halo={halo}
        />
      ) : null}
    </g>
  );
};
