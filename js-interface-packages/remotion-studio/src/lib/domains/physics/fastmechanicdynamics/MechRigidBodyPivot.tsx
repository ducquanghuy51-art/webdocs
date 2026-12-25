import React, {useContext} from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface RigidBodyForce {
  id?: string;
  /** Signed coordinate r along the rod from pivot O (meters/units) */
  r: number;
  /** Force direction in degrees (0 = +x right, 90 = up, -90 = down) */
  angleDeg: number;
  magnitude?: number;
  label?: string;
  color?: string;
}

export interface MechRigidBodyPivotProps {
  beamLength?: number;
  forces: RigidBodyForce[];
  animateRotation?: boolean;
  showLeverArms?: boolean;
  showTorqueReadout?: boolean;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  pixelsPerUnit?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const MechRigidBodyPivot: React.FC<MechRigidBodyPivotProps> = ({
  beamLength = 6.2,
  forces,
  animateRotation = false,
  showLeverArms = true,
  showTorqueReadout = true,
  halo = true,
  delayFrames = 0,
  width = 1000,
  height = 640,
  pixelsPerUnit = 95,
  ariaLabel = 'Rigid body torque and lever arm diagram',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;

  const ox = width * 0.5;
  const oy = height * 0.48;
  const halfBeamPx = (beamLength / 2) * pixelsPerUnit;

  // Net torque sum(r * F * sin(alpha - beamAngle))
  const netTorque = forces.reduce((acc, f) => {
    const mag = f.magnitude ?? 2;
    const rad = (f.angleDeg * Math.PI) / 180;
    return acc + f.r * mag * Math.sin(rad);
  }, 0);

  const beamAngleDeg = animateRotation ? Math.max(-24, Math.min(24, -netTorque * 3.5 * Math.sin(Math.min(1.57, t * 1.4)))) : 0;
  const beamRad = (-beamAngleDeg * Math.PI) / 180; // SVG rotation CCW positive -> negative

  const palette = [
    theme.colors.accent,
    theme.colors.tones.warning.ink,
    theme.colors.tones.success.ink,
    theme.colors.series[1] ?? theme.colors.tones.danger.ink,
  ];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.fonts.body, ...style}}
    >
      {/* Pivot stand base */}
      <polygon
        points={`${ox},${oy} ${ox - 24},${oy + 54} ${ox + 24},${oy + 54}`}
        fill={theme.colors.surfaceElevated}
        stroke={theme.colors.textSecondary}
        strokeWidth={2.6}
      />

      {/* Rigid rod / beam */}
      <line
        x1={ox - halfBeamPx * Math.cos(beamRad)}
        y1={oy - halfBeamPx * Math.sin(beamRad)}
        x2={ox + halfBeamPx * Math.cos(beamRad)}
        y2={oy + halfBeamPx * Math.sin(beamRad)}
        stroke={theme.colors.textSecondary}
        strokeWidth={14}
        strokeLinecap="round"
      />

      {/* Applied forces, extended dashed lines of action, and exact perpendicular lever arms d_i */}
      {forces.map((f, idx) => {
        const fColor = f.color ?? palette[idx % palette.length];
        const mag = f.magnitude ?? 2.2;
        const fSvgRad = (-f.angleDeg * Math.PI) / 180;

        // Point of application P on beam in SVG coordinates relative to pivot O
        const rxPx = f.r * pixelsPerUnit * Math.cos(beamRad);
        const ryPx = f.r * pixelsPerUnit * Math.sin(beamRad);
        const px = ox + rxPx;
        const py = oy + ryPx;

        const ux = Math.cos(fSvgRad);
        const uy = Math.sin(fSvgRad);
        const vecLen = Math.max(54, Math.min(145, mag * 46));
        const tx = px + ux * vecLen;
        const ty = py + uy * vecLen;
        const head = 12;

        // Foot H of perpendicular from O to line P + s * u
        const proj = rxPx * ux + ryPx * uy;
        const hx = ox + (rxPx - proj * ux);
        const hy = oy + (ryPx - proj * uy);
        const leverLen = Math.hypot(hx - ox, hy - oy);

        // Unit along OH for right angle square at H
        const dUx = leverLen > 4 ? (hx - ox) / leverLen : 0;
        const dUy = leverLen > 4 ? (hy - oy) / leverLen : 0;
        const sq = 11;

        return (
          <g key={`rb-${f.id ?? idx}`}>
            {showLeverArms && leverLen > 8 && (
              <g>
                {/* Dashed line of action extending both ways through P and H */}
                <line
                  x1={hx - ux * 64}
                  y1={hy - uy * 64}
                  x2={px + ux * (vecLen + 26)}
                  y2={py + uy * (vecLen + 26)}
                  stroke={fColor}
                  strokeOpacity={0.48}
                  strokeWidth={1.8}
                  strokeDasharray="6 5"
                />
                {/* Perpendicular lever arm d_i from O to H */}
                <line
                  x1={ox}
                  y1={oy}
                  x2={hx}
                  y2={hy}
                  stroke={theme.colors.tones.danger.ink}
                  strokeWidth={2.5}
                />
                {/* Right-angle marker at H */}
                <polyline
                  points={`${hx - dUx * sq},${hy - dUy * sq} ${hx - dUx * sq + Math.sign(proj || 1) * ux * sq},${hy - dUy * sq + Math.sign(proj || 1) * uy * sq} ${hx + Math.sign(proj || 1) * ux * sq},${hy + Math.sign(proj || 1) * uy * sq}`}
                  fill="none"
                  stroke={theme.colors.tones.danger.ink}
                  strokeWidth={1.8}
                />
                <SvgLatex
                  latex={`d_${idx + 1}`}
                  x={(ox + hx) / 2 - dUy * 16}
                  y={(oy + hy) / 2 + dUx * 16}
                  fontSize={19}
                  color={theme.colors.tones.danger.ink}
                  halo={halo}
                />
              </g>
            )}

            {/* Force vector F_i */}
            <line
              x1={px}
              y1={py}
              x2={tx}
              y2={ty}
              stroke={fColor}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <polygon
              points={`${tx},${ty} ${tx - head * Math.cos(fSvgRad - Math.PI / 6)},${ty - head * Math.sin(fSvgRad - Math.PI / 6)} ${tx - head * Math.cos(fSvgRad + Math.PI / 6)},${ty - head * Math.sin(fSvgRad + Math.PI / 6)}`}
              fill={fColor}
            />
            <circle cx={px} cy={py} r={4.5} fill={fColor} />
            {f.label && (
              <SvgLatex
                latex={f.label}
                x={tx + ux * 22}
                y={ty + uy * 22}
                fontSize={22}
                color={fColor}
                halo={halo}
              />
            )}
          </g>
        );
      })}

      {/* Pivot axle O */}
      <circle cx={ox} cy={oy} r={9} fill={theme.colors.background} stroke={theme.colors.textPrimary} strokeWidth={3.2} />
      <SvgLatex latex="O" x={ox - 20} y={oy - 20} fontSize={21} color={theme.colors.textPrimary} halo={halo} />

      {showTorqueReadout && (
        <g transform={`translate(${width / 2 - 190}, 28)`}>
          <rect
            x={0}
            y={0}
            width={380}
            height={52}
            rx={10}
            fill={theme.colors.surfaceOverlay}
            stroke={theme.colors.border}
            strokeWidth={1.6}
          />
          <SvgLatex
            latex={`\\sum M_O = ${netTorque.toFixed(2)}\\,\\text{N}\\cdot\\text{m}`}
            x={190}
            y={26}
            fontSize={21}
            color={Math.abs(netTorque) < 0.05 ? theme.colors.tones.success.ink : theme.colors.textPrimary}
          />
        </g>
      )}
    </svg>
  );
};
