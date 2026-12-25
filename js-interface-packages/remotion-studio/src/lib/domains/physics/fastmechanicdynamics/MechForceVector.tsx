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
import {usePhysicsStage} from '../contexts/PhysicsContext';

export interface MechForceVectorProps {
  origin: [number, number];
  fx: number;
  fy: number;
  originAt?: (t: number) => [number, number];
  vectorAt?: (t: number) => [number, number];
  anchorMode?: 'tail' | 'tip';
  scale?: number;
  label?: string;
  fxLabel?: string;
  fyLabel?: string;
  showAngleArc?: boolean;
  angleRefDeg?: number;
  angleLabel?: string;
  halo?: boolean;
  color?: string;
  strokeWidth?: number;
  showComponents?: boolean;
  delayFrames?: number;
}

export const MechForceVector: React.FC<MechForceVectorProps> = ({
  origin,
  fx,
  fy,
  originAt,
  vectorAt,
  anchorMode = 'tail',
  scale = 1,
  label = '\\vec{F}',
  fxLabel = 'F_x',
  fyLabel = 'F_y',
  showAngleArc = false,
  angleRefDeg = 0,
  angleLabel = '\\alpha',
  halo = true,
  color,
  strokeWidth = 4.5,
  showComponents = false,
  delayFrames = 0,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const {timeScale, toSvgX, toSvgY} = usePhysicsStage();

  const localFrame = Math.max(0, frame - delayFrames);
  const t = (localFrame / fps) * timeScale;
  const progress = (reducedMotion ? 1 : spring({
    frame: localFrame,
    fps,
    config: {damping: 18, stiffness: 130},
  }));

  const [ox, oy] = originAt ? originAt(t) : origin;
  const [vx, vy] = vectorAt ? vectorAt(t) : [fx, fy];

  const anchorX = toSvgX(ox);
  const anchorY = toSvgY(oy);
  const vecEndX = toSvgX(ox + vx * scale);
  const vecEndY = toSvgY(oy + vy * scale);

  const dxFull = vecEndX - anchorX;
  const dyFull = vecEndY - anchorY;

  const x1 = anchorMode === 'tip' ? anchorX - dxFull : anchorX;
  const y1 = anchorMode === 'tip' ? anchorY - dyFull : anchorY;
  const targetX = anchorMode === 'tip' ? anchorX : vecEndX;
  const targetY = anchorMode === 'tip' ? anchorY : vecEndY;

  const x2 = x1 + (targetX - x1) * progress;
  const y2 = y1 + (targetY - y1) * progress;

  const angle = Math.atan2(targetY - y1, targetX - x1);
  const headSize = 14;
  const tipLeftX = x2 - headSize * Math.cos(angle - Math.PI / 6);
  const tipLeftY = y2 - headSize * Math.sin(angle - Math.PI / 6);
  const tipRightX = x2 - headSize * Math.cos(angle + Math.PI / 6);
  const tipRightY = y2 - headSize * Math.sin(angle + Math.PI / 6);

  const nx = -Math.sin(angle);
  const ny = Math.cos(angle);
  const labelX = (x1 + x2) / 2 + nx * 30;
  const labelY = (y1 + y2) / 2 + ny * 30;

  // Angle arc relative to SVG angleRefDeg (CCW in math coordinates -> negative in SVG)
  const renderAngleArc = () => {
    if (!showAngleArc || progress < 0.3) {
      return null;
    }
    const lenPx = Math.hypot(x2 - x1, y2 - y1);
    const r = Math.min(48, lenPx * 0.45);
    if (r < 12) return null;

    const refSvgRad = (-angleRefDeg * Math.PI) / 180;
    let delta = angle - refSvgRad;
    while (delta > Math.PI) delta -= 2 * Math.PI;
    while (delta < -Math.PI) delta += 2 * Math.PI;
    if (Math.abs(delta) < 0.04) return null;

    const pStart = {x: x1 + r * Math.cos(refSvgRad), y: y1 + r * Math.sin(refSvgRad)};
    const pEnd = {x: x1 + r * Math.cos(angle), y: y1 + r * Math.sin(angle)};
    const sweepFlag = delta >= 0 ? 1 : 0;
    const midAngle = refSvgRad + delta / 2;

    return (
      <g opacity={progress}>
        <line
          x1={x1}
          y1={y1}
          x2={x1 + (r + 18) * Math.cos(refSvgRad)}
          y2={y1 + (r + 18) * Math.sin(refSvgRad)}
          stroke={theme.colors.textSecondary}
          strokeWidth={1.6}
          strokeDasharray="5 4"
        />
        <path
          d={`M ${pStart.x.toFixed(2)} ${pStart.y.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 ${sweepFlag} ${pEnd.x.toFixed(2)} ${pEnd.y.toFixed(2)}`}
          fill="none"
          stroke={resolvedColor}
          strokeWidth={2}
        />
        {angleLabel && (
          <SvgLatex
            latex={angleLabel}
            x={x1 + (r + 22) * Math.cos(midAngle)}
            y={y1 + (r + 22) * Math.sin(midAngle)}
            fontSize={20}
            color={resolvedColor}
            halo={halo}
          />
        )}
      </g>
    );
  };

  return (
    <g opacity={progress > 0.02 ? 1 : 0}>
      {showComponents && (
        <g opacity={progress}>
          {/* Horizontal component Fx */}
          <line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y1}
            stroke={theme.colors.textSecondary}
            strokeWidth={2.5}
            strokeDasharray="7 5"
          />
          {/* Vertical component Fy */}
          <line
            x1={x2}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={theme.colors.textSecondary}
            strokeWidth={2.5}
            strokeDasharray="7 5"
          />
          <SvgLatex
            latex={fxLabel}
            x={(x1 + x2) / 2}
            y={y1 + (vy >= 0 ? 24 : -24)}
            fontSize={22}
            color={theme.colors.textSecondary}
            anchor="center"
            opacity={progress}
            halo={halo}
          />
          <SvgLatex
            latex={fyLabel}
            x={x2 + (vx >= 0 ? 26 : -26)}
            y={(y1 + y2) / 2}
            fontSize={22}
            color={theme.colors.textSecondary}
            anchor={vx >= 0 ? 'start' : 'end'}
            opacity={progress}
            halo={halo}
          />
        </g>
      )}

      {renderAngleArc()}

      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={resolvedColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <polygon
        points={`${x2},${y2} ${tipLeftX},${tipLeftY} ${tipRightX},${tipRightY}`}
        fill={resolvedColor}
      />
      {label && (
        <SvgLatex
          latex={label}
          x={labelX}
          y={labelY}
          fontSize={26}
          color={resolvedColor}
          anchor="center"
          opacity={progress}
          halo={halo}
        />
      )}
    </g>
  );
};
