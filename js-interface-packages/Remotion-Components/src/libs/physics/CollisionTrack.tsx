import React, {useContext} from 'react';
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {PhysicsContext} from './PhysicsContext';

export interface CollisionTrackProps {
  collisionType?: 'elastic' | 'inelastic';
  m1?: number;
  m2?: number;
  v1?: number;
  v2?: number;
  x1Initial?: number;
  x2Initial?: number;
  massLabels?: [string, string];
  showMomentumBar?: boolean;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  pixelsPerMeter?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const drawVelArrow = (
  x1: number,
  y1: number,
  signedLenPx: number,
  color: string,
  latex: string,
  halo: boolean
) => {
  if (Math.abs(signedLenPx) < 8) return null;
  const x2 = x1 + signedLenPx;
  const dir = Math.sign(signedLenPx);
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y1} stroke={color} strokeWidth={3.6} strokeLinecap="round" />
      <polygon
        points={`${x2},${y1} ${x2 - dir * 11},${y1 - 6} ${x2 - dir * 11},${y1 + 6}`}
        fill={color}
      />
      <SvgLatex
        latex={latex}
        x={(x1 + x2) / 2}
        y={y1 - 24}
        fontSize={21}
        color={color}
        halo={halo}
      />
    </g>
  );
};

export const CollisionTrack: React.FC<CollisionTrackProps> = ({
  collisionType = 'elastic',
  m1 = 2.0,
  m2 = 1.2,
  v1 = 2.4,
  v2 = -1.2,
  x1Initial = -2.6,
  x2Initial = 2.2,
  massLabels = ['m_1', 'm_2'],
  showMomentumBar = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 580,
  pixelsPerMeter = 100,
  ariaLabel = '1D momentum conservation collision track',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;

  const blockW1 = 72;
  const blockW2 = 64;
  const blockH = 60;
  const halfContactMeters = (blockW1 + blockW2) / (2 * pixelsPerMeter);

  const relApproach = v1 - v2;
  const initialGap = x2Initial - x1Initial - halfContactMeters;
  const hasCollision = relApproach > 1e-4 && initialGap > 0;
  const tCol = hasCollision ? initialGap / relApproach : Infinity;

  let v1After = v1;
  let v2After = v2;
  if (collisionType === 'inelastic') {
    const vCommon = (m1 * v1 + m2 * v2) / Math.max(0.05, m1 + m2);
    v1After = vCommon;
    v2After = vCommon;
  } else {
    const sumM = Math.max(0.05, m1 + m2);
    v1After = ((m1 - m2) * v1 + 2 * m2 * v2) / sumM;
    v2After = ((m2 - m1) * v2 + 2 * m1 * v1) / sumM;
  }

  let x1 = x1Initial + v1 * t;
  let x2 = x2Initial + v2 * t;
  let curV1 = v1;
  let curV2 = v2;
  let afterCollision = false;

  if (t >= tCol) {
    afterCollision = true;
    const dt = t - tCol;
    const x1Col = x1Initial + v1 * tCol;
    const x2Col = x2Initial + v2 * tCol;
    x1 = x1Col + v1After * dt;
    x2 = x2Col + v2After * dt;
    curV1 = v1After;
    curV2 = v2After;
  }

  const trackY = height * 0.56;
  const ox = width * 0.5;
  const toX = (mx: number) => ox + mx * pixelsPerMeter;
  const x1Px = toX(x1);
  const x2Px = toX(x2);

  const pTotal = m1 * curV1 + m2 * curV2;
  const flashDt = t - tCol;
  const showFlash = afterCollision && flashDt >= 0 && flashDt < 0.28;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.typography.fontFamily, ...style}}
    >
      {/* Frictionless air track */}
      <line
        x1={48}
        y1={trackY}
        x2={width - 48}
        y2={trackY}
        stroke={theme.colors.textSecondary}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <rect
        x={48}
        y={trackY}
        width={width - 96}
        height={12}
        rx={4}
        fill={theme.colors.surfaceElevated}
      />

      {/* Collision shock ring */}
      {showFlash && (
        <circle
          cx={(x1Px + x2Px) / 2}
          cy={trackY - blockH / 2}
          r={18 + flashDt * 120}
          fill="none"
          stroke={theme.colors.danger}
          strokeOpacity={Math.max(0, 1 - flashDt / 0.28)}
          strokeWidth={3.5}
        />
      )}

      {/* Block 1 */}
      <rect
        x={x1Px - blockW1 / 2}
        y={trackY - blockH}
        width={blockW1}
        height={blockH}
        rx={8}
        fill={theme.colors.accent}
      />
      <SvgLatex
        latex={massLabels[0]}
        x={x1Px}
        y={trackY - blockH / 2}
        fontSize={23}
        color={theme.colors.textOnAccent}
      />
      {drawVelArrow(
        x1Px,
        trackY - blockH - 22,
        curV1 * 48,
        theme.colors.accent,
        afterCollision ? "\\vec{v}_1'" : '\\vec{v}_1',
        halo
      )}

      {/* Block 2 */}
      <rect
        x={x2Px - blockW2 / 2}
        y={trackY - blockH}
        width={blockW2}
        height={blockH}
        rx={8}
        fill={theme.colors.warning}
      />
      <SvgLatex
        latex={massLabels[1]}
        x={x2Px}
        y={trackY - blockH / 2}
        fontSize={23}
        color={theme.colors.textOnAccent}
      />
      {drawVelArrow(
        x2Px,
        trackY - blockH - 52,
        curV2 * 48,
        theme.colors.warning,
        afterCollision ? "\\vec{v}_2'" : '\\vec{v}_2',
        halo
      )}

      {/* Momentum conservation summary card */}
      {showMomentumBar && (
        <g transform={`translate(${width / 2 - 330}, ${height - 132})`}>
          <rect
            x={0}
            y={0}
            width={660}
            height={78}
            rx={12}
            fill={theme.colors.surfaceOverlay}
            stroke={theme.colors.border}
            strokeWidth={1.8}
          />
          <SvgLatex
            latex={`\\vec{p}_1 + \\vec{p}_2 = ${(m1 * curV1).toFixed(2)} + (${(m2 * curV2).toFixed(2)}) = ${pTotal.toFixed(2)}\\,\\text{kg}\\cdot\\text{m/s}`}
            x={330}
            y={39}
            fontSize={21}
            color={afterCollision ? theme.colors.success : theme.colors.textPrimary}
            boxWidth={620}
          />
        </g>
      )}
    </svg>
  );
};
