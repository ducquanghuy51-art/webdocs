import React, {useContext} from 'react';
import {
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface MechPulleySystemProps {
  variant?: 'atwood' | 'movable' | 'table-edge';
  m1?: number;
  m2?: number;
  frictionCoeff?: number;
  massLabels?: [string, string];
  showForces?: boolean;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const renderPulleyWheel = (
  cx: number,
  cy: number,
  r: number,
  rotDeg: number,
  strokeColor: string,
  fillColor: string,
  axleColor: string
) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <circle cx={0} cy={0} r={r} fill={fillColor} stroke={strokeColor} strokeWidth={3.5} />
    <g transform={`rotate(${rotDeg.toFixed(1)})`}>
      <line x1={-r + 5} y1={0} x2={r - 5} y2={0} stroke={strokeColor} strokeWidth={1.8} strokeOpacity={0.65} />
      <line x1={0} y1={-r + 5} x2={0} y2={r - 5} stroke={strokeColor} strokeWidth={1.8} strokeOpacity={0.65} />
    </g>
    <circle cx={0} cy={0} r={5} fill={axleColor} />
  </g>
);

const drawForceArrow = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  strokeWidth = 3.2
) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 4) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = 10;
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

export const MechPulleySystem: React.FC<MechPulleySystemProps> = ({
  variant = 'atwood',
  m1 = 2.0,
  m2 = 3.2,
  frictionCoeff = 0.15,
  massLabels = ['m_1', 'm_2'],
  showForces = true,
  halo = true,
  delayFrames = 0,
  width = 960,
  height = 660,
  ariaLabel = 'Pulley system mechanics simulation',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const hatchId = useSvgId('pulley-hatch');

  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;

  const blockW = 64;
  const blockH = 56;
  const pulleyR = 32;

  // Deterministic physical acceleration bounded within frame visual limits
  const g = 9.81;

  if (variant === 'atwood') {
    const aPhys = ((m2 - m1) / Math.max(0.1, m1 + m2)) * g; // positive -> m2 drops, m1 rises
    const maxShift = 105;
    const rawShift = 0.5 * aPhys * t * t * 28;
    const shift = Math.max(-maxShift, Math.min(maxShift, rawShift));
    const rotDeg = (shift / pulleyR) * (180 / Math.PI);

    const px = width / 2;
    const py = 135;
    const baseHang = 210;
    const m1Y = py + baseHang - shift;
    const m2Y = py + baseHang + shift;
    const leftX = px - pulleyR;
    const rightX = px + pulleyR;

    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        aria-label={ariaLabel}
        style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.fonts.body, ...style}}
      >
        <defs>
          <pattern id={hatchId} width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1={0} y1={0} x2={0} y2={10} stroke={theme.colors.textSecondary} strokeWidth={1.6} strokeOpacity={0.45} />
          </pattern>
        </defs>

        {/* Ceiling support & bracket */}
        <rect x={px - 140} y={40} width={280} height={14} fill={`url(#${hatchId})`} />
        <line x1={px - 140} y1={54} x2={px + 140} y2={54} stroke={theme.colors.textSecondary} strokeWidth={3} />
        <line x1={px} y1={54} x2={px} y2={py} stroke={theme.colors.textSecondary} strokeWidth={5} />

        {/* Rope */}
        <line x1={leftX} y1={py} x2={leftX} y2={m1Y} stroke={theme.colors.textPrimary} strokeWidth={2.8} />
        <line x1={rightX} y1={py} x2={rightX} y2={m2Y} stroke={theme.colors.textPrimary} strokeWidth={2.8} />
        <path
          d={`M ${leftX} ${py} A ${pulleyR} ${pulleyR} 0 0 1 ${rightX} ${py}`}
          fill="none"
          stroke={theme.colors.textPrimary}
          strokeWidth={2.8}
        />

        {renderPulleyWheel(px, py, pulleyR, rotDeg, theme.colors.textSecondary, theme.colors.background, theme.colors.accent)}

        {/* Mass m1 */}
        <rect x={leftX - blockW / 2} y={m1Y} width={blockW} height={blockH} rx={8} fill={theme.colors.accent} />
        <SvgLatex latex={massLabels[0]} x={leftX} y={m1Y + blockH / 2} fontSize={23} color={theme.colors.textOnAccent} />

        {/* Mass m2 */}
        <rect x={rightX - blockW / 2} y={m2Y} width={blockW} height={blockH} rx={8} fill={theme.colors.tones.warning.ink} />
        <SvgLatex latex={massLabels[1]} x={rightX} y={m2Y + blockH / 2} fontSize={23} color={theme.colors.textOnAccent} />

        {/* Tension T and Gravity P1, P2 vectors */}
        {showForces && (
          <g>
            {drawForceArrow(leftX, m1Y, leftX, m1Y - 64, theme.colors.tones.success.ink)}
            <SvgLatex latex="\vec{T}" x={leftX - 24} y={m1Y - 46} fontSize={20} color={theme.colors.tones.success.ink} halo={halo} />
            {drawForceArrow(leftX, m1Y + blockH, leftX, m1Y + blockH + 58, theme.colors.tones.danger.ink)}
            <SvgLatex latex="\vec{P}_1" x={leftX - 24} y={m1Y + blockH + 42} fontSize={20} color={theme.colors.tones.danger.ink} halo={halo} />

            {drawForceArrow(rightX, m2Y, rightX, m2Y - 64, theme.colors.tones.success.ink)}
            <SvgLatex latex="\vec{T}" x={rightX + 24} y={m2Y - 46} fontSize={20} color={theme.colors.tones.success.ink} halo={halo} />
            {drawForceArrow(rightX, m2Y + blockH, rightX, m2Y + blockH + 74, theme.colors.tones.danger.ink)}
            <SvgLatex latex="\vec{P}_2" x={rightX + 24} y={m2Y + blockH + 52} fontSize={20} color={theme.colors.tones.danger.ink} halo={halo} />
          </g>
        )}
      </svg>
    );
  }

  if (variant === 'movable') {
    // Movable pulley holding m1 on left, pulled via fixed pulley holding m2 on right:
    // Acceleration of m1 upward: a1 = (2*m2 - m1)*g / (m1 + 4*m2), and m2 drops by 2*s1
    const a1 = ((2 * m2 - m1) / Math.max(0.1, m1 + 4 * m2)) * g;
    const s1 = Math.max(-54, Math.min(54, 0.5 * a1 * t * t * 22));
    const s2 = 2 * s1;

    const anchorX = width * 0.34;
    const ceilY = 66;
    const movX = anchorX + pulleyR;
    const movY = 310 - s1;
    const fixX = movX + pulleyR * 2.2;
    const fixY = 148;
    const m1TopY = movY + pulleyR + 28;
    const m2TopY = fixY + 170 + s2;
    const m2X = fixX + pulleyR;

    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        aria-label={ariaLabel}
        style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.fonts.body, ...style}}
      >
        <defs>
          <pattern id={hatchId} width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1={0} y1={0} x2={0} y2={10} stroke={theme.colors.textSecondary} strokeWidth={1.6} strokeOpacity={0.45} />
          </pattern>
        </defs>

        <rect x={anchorX - 90} y={ceilY - 14} width={440} height={14} fill={`url(#${hatchId})`} />
        <line x1={anchorX - 90} y1={ceilY} x2={anchorX + 350} y2={ceilY} stroke={theme.colors.textSecondary} strokeWidth={3} />

        {/* Fixed ceiling bracket to fixed pulley */}
        <line x1={fixX} y1={ceilY} x2={fixX} y2={fixY} stroke={theme.colors.textSecondary} strokeWidth={5} />

        {/* Continuous rope: ceiling anchor -> under movable pulley -> over fixed pulley -> m2 */}
        <line x1={anchorX} y1={ceilY} x2={anchorX} y2={movY} stroke={theme.colors.textPrimary} strokeWidth={2.8} />
        <path
          d={`M ${anchorX} ${movY} A ${pulleyR} ${pulleyR} 0 0 0 ${movX + pulleyR} ${movY}`}
          fill="none"
          stroke={theme.colors.textPrimary}
          strokeWidth={2.8}
        />
        <line x1={movX + pulleyR} y1={movY} x2={fixX - pulleyR} y2={fixY} stroke={theme.colors.textPrimary} strokeWidth={2.8} />
        <path
          d={`M ${fixX - pulleyR} ${fixY} A ${pulleyR} ${pulleyR} 0 0 1 ${m2X} ${fixY}`}
          fill="none"
          stroke={theme.colors.textPrimary}
          strokeWidth={2.8}
        />
        <line x1={m2X} y1={fixY} x2={m2X} y2={m2TopY} stroke={theme.colors.textPrimary} strokeWidth={2.8} />

        {/* Hook from movable pulley to load m1 */}
        <line x1={movX} y1={movY} x2={movX} y2={m1TopY} stroke={theme.colors.textSecondary} strokeWidth={3.5} />

        {renderPulleyWheel(movX, movY, pulleyR, (-s1 / pulleyR) * (180 / Math.PI), theme.colors.textSecondary, theme.colors.background, theme.colors.accent)}
        {renderPulleyWheel(fixX, fixY, pulleyR, (s2 / pulleyR) * (180 / Math.PI), theme.colors.textSecondary, theme.colors.background, theme.colors.accent)}

        <rect x={movX - blockW / 2} y={m1TopY} width={blockW} height={blockH} rx={8} fill={theme.colors.accent} />
        <SvgLatex latex={massLabels[0]} x={movX} y={m1TopY + blockH / 2} fontSize={23} color={theme.colors.textOnAccent} />

        <rect x={m2X - blockW / 2} y={m2TopY} width={blockW} height={blockH} rx={8} fill={theme.colors.tones.warning.ink} />
        <SvgLatex latex={massLabels[1]} x={m2X} y={m2TopY + blockH / 2} fontSize={23} color={theme.colors.textOnAccent} />

        {showForces && (
          <g>
            {drawForceArrow(anchorX, movY - 26, anchorX, movY - 82, theme.colors.tones.success.ink)}
            <SvgLatex latex="\vec{T}_1" x={anchorX - 24} y={movY - 62} fontSize={19} color={theme.colors.tones.success.ink} halo={halo} />
            {drawForceArrow(m2X, m2TopY, m2X, m2TopY - 60, theme.colors.tones.success.ink)}
            <SvgLatex latex="\vec{T}_2" x={m2X + 24} y={m2TopY - 42} fontSize={19} color={theme.colors.tones.success.ink} halo={halo} />
          </g>
        )}
      </svg>
    );
  }

  // 'table-edge': block m1 sliding on horizontal table pulling m2 over corner pulley
  const aTable = Math.max(0, ((m2 - frictionCoeff * m1) / Math.max(0.1, m1 + m2)) * g);
  const shiftT = Math.min(130, 0.5 * aTable * t * t * 28);
  const tableTopY = 260;
  const tableRightX = 630;
  const edgePulley = {x: tableRightX + 18, y: tableTopY - 18, r: 22};
  const m1CenterX = 270 + shiftT;
  const m1TopY = tableTopY - blockH;
  const ropeY = m1TopY + blockH / 2;
  const m2CenterX = edgePulley.x + edgePulley.r;
  const m2TopY = tableTopY + 75 + shiftT;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.fonts.body, ...style}}
    >
      <defs>
        <pattern id={hatchId} width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={10} stroke={theme.colors.textSecondary} strokeWidth={1.6} strokeOpacity={0.45} />
        </pattern>
      </defs>

      {/* Table body */}
      <rect x={110} y={tableTopY} width={tableRightX - 110} height={height - tableTopY - 60} fill={theme.colors.surfaceElevated} fillOpacity={0.75} stroke={theme.colors.textSecondary} strokeWidth={2.5} />
      <rect x={110} y={tableTopY} width={tableRightX - 110} height={12} fill={`url(#${hatchId})`} />

      {/* Bracket & rope */}
      <line x1={tableRightX} y1={tableTopY} x2={edgePulley.x} y2={edgePulley.y} stroke={theme.colors.textSecondary} strokeWidth={5} />
      <line x1={m1CenterX + blockW / 2} y1={ropeY} x2={edgePulley.x} y2={edgePulley.y - edgePulley.r} stroke={theme.colors.textPrimary} strokeWidth={2.6} />
      <line x1={m2CenterX} y1={edgePulley.y} x2={m2CenterX} y2={m2TopY} stroke={theme.colors.textPrimary} strokeWidth={2.6} />

      {renderPulleyWheel(edgePulley.x, edgePulley.y, edgePulley.r, (shiftT / edgePulley.r) * (180 / Math.PI), theme.colors.textSecondary, theme.colors.background, theme.colors.accent)}

      {/* Block m1 */}
      <rect x={m1CenterX - blockW / 2} y={m1TopY} width={blockW} height={blockH} rx={8} fill={theme.colors.accent} />
      <SvgLatex latex={massLabels[0]} x={m1CenterX} y={m1TopY + blockH / 2} fontSize={23} color={theme.colors.textOnAccent} />

      {/* Block m2 */}
      <rect x={m2CenterX - blockW / 2} y={m2TopY} width={blockW} height={blockH} rx={8} fill={theme.colors.tones.warning.ink} />
      <SvgLatex latex={massLabels[1]} x={m2CenterX} y={m2TopY + blockH / 2} fontSize={23} color={theme.colors.textOnAccent} />

      {showForces && (
        <g>
          {drawForceArrow(m1CenterX + blockW / 2, ropeY, m1CenterX + blockW / 2 + 64, ropeY, theme.colors.tones.success.ink)}
          <SvgLatex latex="\vec{T}" x={m1CenterX + blockW / 2 + 42} y={ropeY - 22} fontSize={20} color={theme.colors.tones.success.ink} halo={halo} />
          {frictionCoeff > 0 && (
            <>
              {drawForceArrow(m1CenterX, tableTopY - 8, m1CenterX - 52, tableTopY - 8, theme.colors.series[1] ?? theme.colors.accent)}
              <SvgLatex latex="\vec{F}_{ms}" x={m1CenterX - 36} y={tableTopY + 24} fontSize={19} color={theme.colors.series[1] ?? theme.colors.accent} halo={halo} />
            </>
          )}
          {drawForceArrow(m2CenterX, m2TopY, m2CenterX, m2TopY - 62, theme.colors.tones.success.ink)}
          <SvgLatex latex="\vec{T}" x={m2CenterX + 24} y={m2TopY - 40} fontSize={20} color={theme.colors.tones.success.ink} halo={halo} />
          {drawForceArrow(m2CenterX, m2TopY + blockH, m2CenterX, m2TopY + blockH + 68, theme.colors.tones.danger.ink)}
          <SvgLatex latex="\vec{P}_2" x={m2CenterX + 24} y={m2TopY + blockH + 46} fontSize={20} color={theme.colors.tones.danger.ink} halo={halo} />
        </g>
      )}
    </svg>
  );
};
