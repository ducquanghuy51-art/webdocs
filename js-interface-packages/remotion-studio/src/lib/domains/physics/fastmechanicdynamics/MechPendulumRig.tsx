import React from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {usePhysicsStage} from '../contexts/PhysicsContext';

export interface MechPendulumRigProps {
  pivot: [number, number];
  length: number;
  maxAngleRad: number;
  omega: number;
  phase?: number;
  /** Optional peg placed vertically below pivot (m) — models Con lắc vướng đinh */
  pegDistanceBelowPivot?: number;
  showForces?: boolean;
  bobRadius?: number;
  color?: string;
  angleLabel?: string;
  lengthLabel?: string;
  delayFrames?: number;
}

export const MechPendulumRig: React.FC<MechPendulumRigProps> = ({
  pivot,
  length,
  maxAngleRad,
  omega,
  phase = 0,
  pegDistanceBelowPivot,
  showForces = false,
  bobRadius = 22,
  color,
  angleLabel = '\\theta(t)',
  lengthLabel = 'L',
  delayFrames = 0,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const {timeScale, pixelsPerMeter, toSvgX, toSvgY} = usePhysicsStage();

  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;
  const px = toSvgX(pivot[0]);
  const py = toSvgY(pivot[1]);
  const lenPx = length * pixelsPerMeter;

  const hasPeg =
    pegDistanceBelowPivot !== undefined &&
    pegDistanceBelowPivot > 0 &&
    pegDistanceBelowPivot < length - 0.15;

  let theta = maxAngleRad * Math.cos(omega * t + phase);
  let activePivotX = px;
  let activePivotY = py;
  let activeLenPx = lenPx;
  let isPegged = false;

  if (hasPeg && pegDistanceBelowPivot !== undefined) {
    const l1 = length;
    const l2 = Math.max(0.15, length - pegDistanceBelowPivot);
    const omega2 = omega * Math.sqrt(l1 / l2);
    const T1 = (2 * Math.PI) / omega;
    const T2 = (2 * Math.PI) / omega2;
    const Ttot = (T1 + T2) / 2;

    // Energy conservation: 1 - cos(theta2) = (L1 / L2) * (1 - cos(theta1))
    const cosTheta2 = Math.max(-0.98, 1 - (l1 / l2) * (1 - Math.cos(maxAngleRad)));
    const theta2Max = Math.acos(cosTheta2);

    const tShift = ((t + phase / omega) % Ttot + Ttot) % Ttot;
    if (tShift < T1 / 4) {
      theta = maxAngleRad * Math.cos(omega * tShift);
    } else if (tShift < T1 / 4 + T2 / 2) {
      isPegged = true;
      theta = -theta2Max * Math.sin(omega2 * (tShift - T1 / 4));
      activePivotY = py + pegDistanceBelowPivot * pixelsPerMeter;
      activeLenPx = l2 * pixelsPerMeter;
    } else {
      theta = maxAngleRad * Math.sin(omega * (tShift - T1 / 4 - T2 / 2));
    }
  }

  const bobX = activePivotX + activeLenPx * Math.sin(theta);
  const bobY = activePivotY + activeLenPx * Math.cos(theta);

  // Arc from vertical reference to current rod angle
  const arcRadius = Math.min(84, activeLenPx * 0.35);
  const arcEndX = activePivotX + arcRadius * Math.sin(theta);
  const arcEndY = activePivotY + arcRadius * Math.cos(theta);
  const sweepFlag = theta >= 0 ? 0 : 1;

  // Dynamic forces P (gravity) and T (tension)
  const gPx = 68;
  const tensionMagPx = gPx * Math.max(0.3, 3 * Math.cos(theta) - 2 * Math.cos(maxAngleRad));
  const uxUp = (activePivotX - bobX) / Math.max(1, activeLenPx);
  const uyUp = (activePivotY - bobY) / Math.max(1, activeLenPx);
  const tx = bobX + uxUp * tensionMagPx;
  const ty = bobY + uyUp * tensionMagPx;
  const tAngle = Math.atan2(ty - bobY, tx - bobX);

  return (
    <g>
      {/* Ceiling mount */}
      <line x1={px - 48} y1={py} x2={px + 48} y2={py} stroke={theme.colors.textSecondary} strokeWidth={5} />

      {/* Vertical equilibrium reference */}
      <line
        x1={px}
        y1={py}
        x2={px}
        y2={py + lenPx + bobRadius + 14}
        stroke={theme.colors.textSecondary}
        strokeWidth={2}
        strokeDasharray="6 6"
      />

      {/* Angle arc */}
      {Math.abs(theta) > 0.02 && (
        <path
          d={`M ${activePivotX} ${activePivotY + arcRadius} A ${arcRadius} ${arcRadius} 0 0 ${sweepFlag} ${arcEndX.toFixed(2)} ${arcEndY.toFixed(2)}`}
          fill="none"
          stroke={theme.colors.tones.warning.ink}
          strokeWidth={2.5}
        />
      )}

      {/* Rod / String (bent at peg when isPegged) */}
      {isPegged ? (
        <polyline
          points={`${px},${py} ${activePivotX},${activePivotY} ${bobX},${bobY}`}
          fill="none"
          stroke={theme.colors.textPrimary}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
      ) : (
        <line x1={px} y1={py} x2={bobX} y2={bobY} stroke={theme.colors.textPrimary} strokeWidth={3.5} />
      )}

      {/* Peg marker */}
      {hasPeg && pegDistanceBelowPivot !== undefined && (
        <g>
          <circle
            cx={px}
            cy={py + pegDistanceBelowPivot * pixelsPerMeter}
            r={6.5}
            fill={theme.colors.tones.warning.ink}
            stroke={theme.colors.background}
            strokeWidth={2}
          />
          <SvgLatex
            latex="O'"
            x={px + 18}
            y={py + pegDistanceBelowPivot * pixelsPerMeter}
            fontSize={19}
            color={theme.colors.tones.warning.ink}
            halo
          />
        </g>
      )}

      {/* Pivot & Bob */}
      <circle cx={px} cy={py} r={6} fill={theme.colors.textPrimary} />
      <circle cx={bobX} cy={bobY} r={bobRadius} fill={resolvedColor} />

      {/* Force vectors P and T */}
      {showForces && (
        <g>
          {/* Gravity P downward */}
          <line x1={bobX} y1={bobY} x2={bobX} y2={bobY + gPx} stroke={theme.colors.tones.danger.ink} strokeWidth={3.2} strokeLinecap="round" />
          <polygon
            points={`${bobX},${bobY + gPx} ${bobX - 6},${bobY + gPx - 11} ${bobX + 6},${bobY + gPx - 11}`}
            fill={theme.colors.tones.danger.ink}
          />
          <SvgLatex latex="\vec{P}" x={bobX + 20} y={bobY + gPx - 6} fontSize={22} color={theme.colors.tones.danger.ink} halo />

          {/* Tension T along rod */}
          <line x1={bobX} y1={bobY} x2={tx} y2={ty} stroke={theme.colors.tones.success.ink} strokeWidth={3.2} strokeLinecap="round" />
          <polygon
            points={`${tx},${ty} ${tx - 11 * Math.cos(tAngle - Math.PI / 6)},${ty - 11 * Math.sin(tAngle - Math.PI / 6)} ${tx - 11 * Math.cos(tAngle + Math.PI / 6)},${ty - 11 * Math.sin(tAngle + Math.PI / 6)}`}
            fill={theme.colors.tones.success.ink}
          />
          <SvgLatex latex="\vec{T}" x={tx - 22} y={ty} fontSize={22} color={theme.colors.tones.success.ink} halo />
        </g>
      )}

      {angleLabel && (
        <SvgLatex
          latex={angleLabel}
          x={activePivotX + (theta >= 0 ? 34 : -34)}
          y={activePivotY + arcRadius + 24}
          fontSize={22}
          color={theme.colors.tones.warning.ink}
          anchor="center"
          halo
        />
      )}
      {lengthLabel && (
        <SvgLatex
          latex={lengthLabel}
          x={(activePivotX + bobX) / 2 + (theta >= 0 ? 22 : -22)}
          y={(activePivotY + bobY) / 2}
          fontSize={22}
          color={theme.colors.textSecondary}
          anchor="center"
          halo
        />
      )}
    </g>
  );
};
