import React, {useContext, useMemo} from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface EmInductionProps {
  /** Magnetic field direction into plane ('cross') or out of plane ('dot') */
  magneticDirection?: 'cross' | 'dot';
  magneticStrengthB?: number; // Tesla
  railSeparationL?: number;   // meters (vertical height between rails)
  resistanceR?: number;       // Ohms
  /** Rod speed v(t) along +x rail direction (m/s); static or oscillating e.g. 2*cos(omega*t) */
  rodVelocity?: number | ((t: number) => number);
  rodLabel?: string;
  showReadoutCard?: boolean;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const drawIndArrow = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  strokeWidth = 3.5,
  headSize = 11
) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 3) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = Math.min(headSize, len * 0.45);
  return (
    <>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <polygon
        points={`${x2},${y2} ${x2 - head * Math.cos(ang - Math.PI / 6)},${y2 - head * Math.sin(ang - Math.PI / 6)} ${x2 - head * Math.cos(ang + Math.PI / 6)},${y2 - head * Math.sin(ang + Math.PI / 6)}`}
        fill={color}
      />
    </>
  );
};

export const EmInduction: React.FC<EmInductionProps> = ({
  magneticDirection = 'cross',
  magneticStrengthB = 0.8,
  railSeparationL = 0.5,
  resistanceR = 2.0,
  rodVelocity = 1.6,
  rodLabel = 'MN',
  showReadoutCard = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 620,
  ariaLabel = 'Electromagnetic induction sliding conductor rail simulation',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;

  const leftX = 160;
  const railLengthPx = 680;
  const rightX = leftX + railLengthPx;
  const midY = height * 0.44;
  const railHalfSepPx = 128;
  const topY = midY - railHalfSepPx;
  const botY = midY + railHalfSepPx;

  // Deterministic velocity and integrated displacement along rails
  let v = 0;
  let dispMeters = 0.45;
  if (typeof rodVelocity === 'number') {
    v = rodVelocity;
    dispMeters = 0.45 + v * t;
  } else {
    v = rodVelocity(t);
    const steps = 24;
    const dt = t / steps;
    for (let i = 0; i < steps; i++) {
      dispMeters += rodVelocity((i + 0.5) * dt) * dt;
    }
  }

  // Smooth ping-pong or wrap inside usable rail track [0.22..0.88] of rail length
  const usableTrack = 1.6;
  const wrappedFrac = (((dispMeters / usableTrack) % 1) + 1) % 1;
  const rodFrac = 0.24 + wrappedFrac * 0.64;
  const rodX = leftX + rodFrac * railLengthPx;

  const emf = magneticStrengthB * railSeparationL * v;
  const currentIc = emf / Math.max(0.1, resistanceR);
  const loopArea = railSeparationL * (rodFrac * usableTrack);
  const flux = magneticStrengthB * loopArea;

  // Sign convention for Lenz's law:
  // B_z = -B for 'cross' (into page), +B for 'dot' (out of page)
  // Upward along rod MN (N bottom -> M top): direction sign = -sign(v * Bz) = (cross ? +sign(v) : -sign(v))
  const isCross = magneticDirection === 'cross';
  const currentDirUpInRod = isCross ? (v >= 0 ? 1 : -1) : (v >= 0 ? -1 : 1);
  const hasCurrent = Math.abs(v) > 0.05;

  // Uniform B-field background symbols
  const bSymbols = useMemo(() => {
    const out: Array<{x: number; y: number}> = [];
    const cols = 8;
    const rows = 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        out.push({
          x: leftX + 44 + (c / (cols - 1)) * (railLengthPx - 88),
          y: topY - 26 + (r / (rows - 1)) * (railHalfSepPx * 2 + 52),
        });
      }
    }
    return out;
  }, [leftX, railLengthPx, topY, railHalfSepPx]);

  const vArrowPx = Math.max(-95, Math.min(95, v * 46));
  const brakingPx = -Math.sign(v || 1) * Math.min(72, Math.abs(v) * 32);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      {/* Magnetic field background zone */}
      <rect
        x={leftX - 24}
        y={topY - 56}
        width={railLengthPx + 64}
        height={railHalfSepPx * 2 + 112}
        rx={14}
        fill={theme.colors.surface}
        fillOpacity={0.38}
        stroke={theme.colors.border}
        strokeWidth={1.8}
      />

      {bSymbols.map((pt, idx) => (
        <g key={`bf-${idx}`} opacity={0.4}>
          <circle cx={pt.x} cy={pt.y} r={10} fill="none" stroke={theme.colors.textSecondary} strokeWidth={1.6} />
          {isCross ? (
            <>
              <line x1={pt.x - 5.5} y1={pt.y - 5.5} x2={pt.x + 5.5} y2={pt.y + 5.5} stroke={theme.colors.textSecondary} strokeWidth={1.6} />
              <line x1={pt.x + 5.5} y1={pt.y - 5.5} x2={pt.x - 5.5} y2={pt.y + 5.5} stroke={theme.colors.textSecondary} strokeWidth={1.6} />
            </>
          ) : (
            <circle cx={pt.x} cy={pt.y} r={3.2} fill={theme.colors.textSecondary} />
          )}
        </g>
      ))}
      <SvgLatex
        latex="\vec{B}"
        x={rightX - 10}
        y={topY - 32}
        fontSize={24}
        color={theme.colors.textPrimary}
        halo={halo}
      />

      {/* Shaded active flux loop area */}
      <rect
        x={leftX}
        y={topY}
        width={Math.max(4, rodX - leftX)}
        height={railHalfSepPx * 2}
        fill={theme.colors.accent}
        fillOpacity={0.11}
      />

      {/* Conducting rails and left resistor R */}
      <line x1={leftX} y1={topY} x2={rightX} y2={topY} stroke={theme.colors.textPrimary} strokeWidth={4} strokeLinecap="round" />
      <line x1={leftX} y1={botY} x2={rightX} y2={botY} stroke={theme.colors.textPrimary} strokeWidth={4} strokeLinecap="round" />
      <line x1={leftX} y1={topY} x2={leftX} y2={midY - 26} stroke={theme.colors.textPrimary} strokeWidth={3.5} />
      <line x1={leftX} y1={midY + 26} x2={leftX} y2={botY} stroke={theme.colors.textPrimary} strokeWidth={3.5} />
      <rect
        x={leftX - 12}
        y={midY - 26}
        width={24}
        height={52}
        rx={2}
        fill={theme.colors.background}
        stroke={theme.colors.textPrimary}
        strokeWidth={3}
      />
      <SvgLatex latex="R" x={leftX - 34} y={midY} fontSize={22} color={theme.colors.textPrimary} halo={halo} />

      {/* Sliding conducting rod MN */}
      <line
        x1={rodX}
        y1={topY - 12}
        x2={rodX}
        y2={botY + 12}
        stroke={theme.colors.tones.warning.ink}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <SvgLatex latex="M" x={rodX} y={topY - 28} fontSize={21} color={theme.colors.tones.warning.ink} halo={halo} />
      <SvgLatex latex="N" x={rodX} y={botY + 30} fontSize={21} color={theme.colors.tones.warning.ink} halo={halo} />
      {rodLabel && rodLabel !== 'MN' && (
        <SvgLatex latex={rodLabel} x={rodX + 26} y={midY} fontSize={20} color={theme.colors.tones.warning.ink} halo={halo} />
      )}

      {/* Induced current arrows obeying Lenz's law */}
      {hasCurrent && (
        <g>
          {/* Current on rod MN */}
          {drawIndArrow(
            rodX - 16,
            midY + currentDirUpInRod * 34,
            rodX - 16,
            midY - currentDirUpInRod * 34,
            theme.colors.accent,
            3.5,
            11
          )}
          <SvgLatex
            latex="I_c"
            x={rodX - 34}
            y={midY}
            fontSize={20}
            color={theme.colors.accent}
            halo={halo}
          />
          {/* Top rail current */}
          {drawIndArrow(
            (leftX + rodX) / 2 + currentDirUpInRod * 32,
            topY - 14,
            (leftX + rodX) / 2 - currentDirUpInRod * 32,
            topY - 14,
            theme.colors.accent,
            3,
            10
          )}
          {/* Bottom rail current */}
          {drawIndArrow(
            (leftX + rodX) / 2 - currentDirUpInRod * 32,
            botY + 14,
            (leftX + rodX) / 2 + currentDirUpInRod * 32,
            botY + 14,
            theme.colors.accent,
            3,
            10
          )}
        </g>
      )}

      {/* Rod velocity v */}
      {Math.abs(vArrowPx) > 8 && (
        <g>
          {drawIndArrow(rodX + 6, midY - 24, rodX + 6 + vArrowPx, midY - 24, theme.colors.tones.success.ink, 4, 12)}
          <SvgLatex
            latex="\vec{v}"
            x={rodX + 6 + vArrowPx + Math.sign(vArrowPx) * 16}
            y={midY - 24}
            fontSize={22}
            color={theme.colors.tones.success.ink}
            halo={halo}
          />
        </g>
      )}

      {/* Opposing magnetic braking force F_t */}
      {hasCurrent && (
        <g>
          {drawIndArrow(rodX - 6, midY + 26, rodX - 6 + brakingPx, midY + 26, theme.colors.tones.danger.ink, 4, 12)}
          <SvgLatex
            latex="\vec{F}_t"
            x={rodX - 6 + brakingPx + Math.sign(brakingPx) * 20}
            y={midY + 26}
            fontSize={22}
            color={theme.colors.tones.danger.ink}
            halo={halo}
          />
        </g>
      )}

      {/* Live readout card */}
      {showReadoutCard && (
        <g transform={`translate(${leftX - 24}, ${botY + 72})`}>
          <rect
            x={0}
            y={0}
            width={railLengthPx + 64}
            height={58}
            rx={10}
            fill={theme.colors.surfaceOverlay}
            stroke={theme.colors.border}
            strokeWidth={1.6}
          />
          <SvgLatex
            latex={`\\Phi = ${flux.toFixed(2)}\\,\\text{Wb}\\qquad |e_c| = B\\ell v = ${Math.abs(emf).toFixed(2)}\\,\\text{V}\\qquad I_c = ${Math.abs(currentIc).toFixed(2)}\\,\\text{A}`}
            x={(railLengthPx + 64) / 2}
            y={29}
            fontSize={21}
            color={theme.colors.textPrimary}
            boxWidth={railLengthPx + 40}
          />
        </g>
      )}
    </svg>
  );
};
