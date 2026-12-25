import React from 'react';
import {
  buildSpringCoilPath,
  useSafeFrame,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {usePhysicsStage} from '../contexts/PhysicsContext';

export interface MechSpringOscillatorProps {
  anchor: [number, number];
  restLength: number;
  amplitude: number;
  omega: number;
  phase?: number;
  coils?: number;
  coilRadius?: number;
  direction?: 'horizontal' | 'vertical';
  /** Custom orientation angle in degrees (0 = +x right, -90 = downward vertical, 30 = incline up) */
  angleDeg?: number;
  /** Natural static elongation Δl_0 (meters) so l_0 mark can be shown separately from equilibrium */
  equilibriumOffset?: number;
  showVectors?: boolean;
  massSize?: number;
  massLabel?: string;
  color?: string;
  delayFrames?: number;
}

export const MechSpringOscillator: React.FC<MechSpringOscillatorProps> = ({
  anchor,
  restLength,
  amplitude,
  omega,
  phase = 0,
  coils = 10,
  coilRadius = 18,
  direction = 'horizontal',
  angleDeg,
  equilibriumOffset = 0,
  showVectors = false,
  massSize = 56,
  massLabel = 'm',
  color,
  delayFrames = 0,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const {timeScale, pixelsPerMeter, toSvgX, toSvgY} = usePhysicsStage();

  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;
  const thetaPhase = omega * t + phase;
  const displacement = amplitude * Math.cos(thetaPhase);
  const velScalar = -amplitude * omega * Math.sin(thetaPhase);
  const currentLength = Math.max(0.25, restLength + displacement);

  // Direction unit vector in SVG pixel space
  const resolvedAngleDeg = angleDeg ?? (direction === 'vertical' ? -90 : 0);
  const angleRad = (resolvedAngleDeg * Math.PI) / 180;
  const ux = Math.cos(angleRad);
  const uy = -Math.sin(angleRad);
  const nx = -uy;
  const ny = ux;

  const ax = toSvgX(anchor[0]);
  const ay = toSvgY(anchor[1]);
  const lengthPx = currentLength * pixelsPerMeter;
  const eqPx = restLength * pixelsPerMeter;
  const naturalPx = Math.max(12, (restLength - equilibriumOffset) * pixelsPerMeter);

  const springEnd = {
    x: ax + ux * lengthPx,
    y: ay + uy * lengthPx,
  };
  const springPath = buildSpringCoilPath({x: ax, y: ay}, springEnd, coils, coilRadius, 18);

  const massCenterX = springEnd.x + ux * (massSize / 2);
  const massCenterY = springEnd.y + uy * (massSize / 2);

  const eqCenterX = ax + ux * (eqPx + massSize / 2);
  const eqCenterY = ay + uy * (eqPx + massSize / 2);

  const naturalCenterX = ax + ux * (naturalPx + massSize / 2);
  const naturalCenterY = ay + uy * (naturalPx + massSize / 2);

  const renderDirArrow = (cx: number, cy: number, signedMagPx: number, vecColor: string, latex: string, perpOffset: number) => {
    if (Math.abs(signedMagPx) < 8) return null;
    const ox = cx + nx * perpOffset;
    const oy = cy + ny * perpOffset;
    const ex = ox + ux * signedMagPx;
    const ey = oy + uy * signedMagPx;
    const dirAngle = Math.atan2(ey - oy, ex - ox);
    const head = 11;
    return (
      <g>
        <line x1={ox} y1={oy} x2={ex} y2={ey} stroke={vecColor} strokeWidth={3} strokeLinecap="round" />
        <polygon
          points={`${ex},${ey} ${ex - head * Math.cos(dirAngle - Math.PI / 6)},${ey - head * Math.sin(dirAngle - Math.PI / 6)} ${ex - head * Math.cos(dirAngle + Math.PI / 6)},${ey - head * Math.sin(dirAngle + Math.PI / 6)}`}
          fill={vecColor}
        />
        <SvgLatex
          latex={latex}
          x={ex + nx * (perpOffset >= 0 ? 16 : -16)}
          y={ey + ny * (perpOffset >= 0 ? 16 : -16)}
          fontSize={20}
          color={vecColor}
          halo
        />
      </g>
    );
  };

  return (
    <g>
      {/* Natural unstretched length l_0 marker when Δl_0 != 0 */}
      {Math.abs(equilibriumOffset) > 1e-3 && (
        <g opacity={0.8}>
          <line
            x1={naturalCenterX - nx * massSize * 0.75}
            y1={naturalCenterY - ny * massSize * 0.75}
            x2={naturalCenterX + nx * massSize * 0.75}
            y2={naturalCenterY + ny * massSize * 0.75}
            stroke={theme.colors.tones.warning.ink}
            strokeWidth={2}
            strokeDasharray="4 4"
          />
          <SvgLatex
            latex="\ell_0"
            x={naturalCenterX + nx * (massSize * 0.92)}
            y={naturalCenterY + ny * (massSize * 0.92)}
            fontSize={19}
            color={theme.colors.tones.warning.ink}
            halo
          />
        </g>
      )}

      {/* Equilibrium marker */}
      <line
        x1={eqCenterX - nx * massSize}
        y1={eqCenterY - ny * massSize}
        x2={eqCenterX + nx * massSize}
        y2={eqCenterY + ny * massSize}
        stroke={theme.colors.textSecondary}
        strokeWidth={2}
        strokeDasharray="6 6"
      />
      <SvgLatex
        latex="O"
        x={eqCenterX + nx * (massSize + 18)}
        y={eqCenterY + ny * (massSize + 18)}
        fontSize={20}
        color={theme.colors.textSecondary}
        halo
      />

      {/* Anchor wall perpendicular to spring axis */}
      <line
        x1={ax - nx * 42}
        y1={ay - ny * 42}
        x2={ax + nx * 42}
        y2={ay + ny * 42}
        stroke={theme.colors.textSecondary}
        strokeWidth={5}
      />

      {/* Spring coils */}
      <path
        d={springPath}
        fill="none"
        stroke={theme.colors.textSecondary}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />

      {/* Oscillating mass rotated cleanly with axis */}
      <g transform={`rotate(${-resolvedAngleDeg} ${massCenterX} ${massCenterY})`}>
        <rect
          x={massCenterX - massSize / 2}
          y={massCenterY - massSize / 2}
          width={massSize}
          height={massSize}
          rx={8}
          fill={resolvedColor}
        />
      </g>
      {massLabel && (
        <SvgLatex
          latex={massLabel}
          x={massCenterX}
          y={massCenterY}
          fontSize={24}
          color={theme.colors.textOnAccent}
          anchor="center"
          boxWidth={massSize}
          boxHeight={massSize}
        />
      )}

      {showVectors && (
        <g>
          {renderDirArrow(
            massCenterX,
            massCenterY,
            -displacement * pixelsPerMeter * 0.9,
            theme.colors.tones.danger.ink,
            '\\vec{F}_{kv}',
            -massSize * 0.72
          )}
          {renderDirArrow(
            massCenterX,
            massCenterY,
            (velScalar / Math.max(0.1, omega)) * pixelsPerMeter * 0.75,
            theme.colors.tones.success.ink,
            '\\vec{v}',
            massSize * 0.72
          )}
        </g>
      )}
    </g>
  );
};
