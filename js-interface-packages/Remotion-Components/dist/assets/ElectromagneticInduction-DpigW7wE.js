var e=`import React, {useContext, useMemo} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface ElectromagneticInductionProps {\r
  /** Magnetic field direction into plane ('cross') or out of plane ('dot') */\r
  magneticDirection?: 'cross' | 'dot';\r
  magneticStrengthB?: number; // Tesla\r
  railSeparationL?: number;   // meters (vertical height between rails)\r
  resistanceR?: number;       // Ohms\r
  /** Rod speed v(t) along +x rail direction (m/s); static or oscillating e.g. 2*cos(omega*t) */\r
  rodVelocity?: number | ((t: number) => number);\r
  rodLabel?: string;\r
  showReadoutCard?: boolean;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const drawIndArrow = (\r
  x1: number,\r
  y1: number,\r
  x2: number,\r
  y2: number,\r
  color: string,\r
  strokeWidth = 3.5,\r
  headSize = 11\r
) => {\r
  const len = Math.hypot(x2 - x1, y2 - y1);\r
  if (len < 3) return null;\r
  const ang = Math.atan2(y2 - y1, x2 - x1);\r
  const head = Math.min(headSize, len * 0.45);\r
  return (\r
    <>\r
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />\r
      <polygon\r
        points={\`\${x2},\${y2} \${x2 - head * Math.cos(ang - Math.PI / 6)},\${y2 - head * Math.sin(ang - Math.PI / 6)} \${x2 - head * Math.cos(ang + Math.PI / 6)},\${y2 - head * Math.sin(ang + Math.PI / 6)}\`}\r
        fill={color}\r
      />\r
    </>\r
  );\r
};\r
\r
export const ElectromagneticInduction: React.FC<ElectromagneticInductionProps> = ({\r
  magneticDirection = 'cross',\r
  magneticStrengthB = 0.8,\r
  railSeparationL = 0.5,\r
  resistanceR = 2.0,\r
  rodVelocity = 1.6,\r
  rodLabel = 'MN',\r
  showReadoutCard = true,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1040,\r
  height = 620,\r
  ariaLabel = 'Electromagnetic induction sliding conductor rail simulation',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const stageCtx = useContext(PhysicsContext);\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const timeScale = stageCtx ? stageCtx.timeScale : 1;\r
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;\r
\r
  const leftX = 160;\r
  const railLengthPx = 680;\r
  const rightX = leftX + railLengthPx;\r
  const midY = height * 0.44;\r
  const railHalfSepPx = 128;\r
  const topY = midY - railHalfSepPx;\r
  const botY = midY + railHalfSepPx;\r
\r
  // Deterministic velocity and integrated displacement along rails\r
  let v = 0;\r
  let dispMeters = 0.45;\r
  if (typeof rodVelocity === 'number') {\r
    v = rodVelocity;\r
    dispMeters = 0.45 + v * t;\r
  } else {\r
    v = rodVelocity(t);\r
    const steps = 24;\r
    const dt = t / steps;\r
    for (let i = 0; i < steps; i++) {\r
      dispMeters += rodVelocity((i + 0.5) * dt) * dt;\r
    }\r
  }\r
\r
  // Smooth ping-pong or wrap inside usable rail track [0.22..0.88] of rail length\r
  const usableTrack = 1.6;\r
  const wrappedFrac = (((dispMeters / usableTrack) % 1) + 1) % 1;\r
  const rodFrac = 0.24 + wrappedFrac * 0.64;\r
  const rodX = leftX + rodFrac * railLengthPx;\r
\r
  const emf = magneticStrengthB * railSeparationL * v;\r
  const currentIc = emf / Math.max(0.1, resistanceR);\r
  const loopArea = railSeparationL * (rodFrac * usableTrack);\r
  const flux = magneticStrengthB * loopArea;\r
\r
  // Sign convention for Lenz's law:\r
  // B_z = -B for 'cross' (into page), +B for 'dot' (out of page)\r
  // Upward along rod MN (N bottom -> M top): direction sign = -sign(v * Bz) = (cross ? +sign(v) : -sign(v))\r
  const isCross = magneticDirection === 'cross';\r
  const currentDirUpInRod = isCross ? (v >= 0 ? 1 : -1) : (v >= 0 ? -1 : 1);\r
  const hasCurrent = Math.abs(v) > 0.05;\r
\r
  // Uniform B-field background symbols\r
  const bSymbols = useMemo(() => {\r
    const out: Array<{x: number; y: number}> = [];\r
    const cols = 8;\r
    const rows = 4;\r
    for (let r = 0; r < rows; r++) {\r
      for (let c = 0; c < cols; c++) {\r
        out.push({\r
          x: leftX + 44 + (c / (cols - 1)) * (railLengthPx - 88),\r
          y: topY - 26 + (r / (rows - 1)) * (railHalfSepPx * 2 + 52),\r
        });\r
      }\r
    }\r
    return out;\r
  }, [leftX, railLengthPx, topY, railHalfSepPx]);\r
\r
  const vArrowPx = Math.max(-95, Math.min(95, v * 46));\r
  const brakingPx = -Math.sign(v || 1) * Math.min(72, Math.abs(v) * 32);\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label={ariaLabel}\r
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      {/* Magnetic field background zone */}\r
      <rect\r
        x={leftX - 24}\r
        y={topY - 56}\r
        width={railLengthPx + 64}\r
        height={railHalfSepPx * 2 + 112}\r
        rx={14}\r
        fill={theme.colors.surface}\r
        fillOpacity={0.38}\r
        stroke={theme.colors.border}\r
        strokeWidth={1.8}\r
      />\r
\r
      {bSymbols.map((pt, idx) => (\r
        <g key={\`bf-\${idx}\`} opacity={0.4}>\r
          <circle cx={pt.x} cy={pt.y} r={10} fill="none" stroke={theme.colors.textMuted} strokeWidth={1.6} />\r
          {isCross ? (\r
            <>\r
              <line x1={pt.x - 5.5} y1={pt.y - 5.5} x2={pt.x + 5.5} y2={pt.y + 5.5} stroke={theme.colors.textMuted} strokeWidth={1.6} />\r
              <line x1={pt.x + 5.5} y1={pt.y - 5.5} x2={pt.x - 5.5} y2={pt.y + 5.5} stroke={theme.colors.textMuted} strokeWidth={1.6} />\r
            </>\r
          ) : (\r
            <circle cx={pt.x} cy={pt.y} r={3.2} fill={theme.colors.textMuted} />\r
          )}\r
        </g>\r
      ))}\r
      <SvgLatex\r
        latex="\\vec{B}"\r
        x={rightX - 10}\r
        y={topY - 32}\r
        fontSize={24}\r
        color={theme.colors.textPrimary}\r
        halo={halo}\r
      />\r
\r
      {/* Shaded active flux loop area */}\r
      <rect\r
        x={leftX}\r
        y={topY}\r
        width={Math.max(4, rodX - leftX)}\r
        height={railHalfSepPx * 2}\r
        fill={theme.colors.accent}\r
        fillOpacity={0.11}\r
      />\r
\r
      {/* Conducting rails and left resistor R */}\r
      <line x1={leftX} y1={topY} x2={rightX} y2={topY} stroke={theme.colors.textPrimary} strokeWidth={4} strokeLinecap="round" />\r
      <line x1={leftX} y1={botY} x2={rightX} y2={botY} stroke={theme.colors.textPrimary} strokeWidth={4} strokeLinecap="round" />\r
      <line x1={leftX} y1={topY} x2={leftX} y2={midY - 26} stroke={theme.colors.textPrimary} strokeWidth={3.5} />\r
      <line x1={leftX} y1={midY + 26} x2={leftX} y2={botY} stroke={theme.colors.textPrimary} strokeWidth={3.5} />\r
      <rect\r
        x={leftX - 12}\r
        y={midY - 26}\r
        width={24}\r
        height={52}\r
        rx={2}\r
        fill={theme.colors.background}\r
        stroke={theme.colors.textPrimary}\r
        strokeWidth={3}\r
      />\r
      <SvgLatex latex="R" x={leftX - 34} y={midY} fontSize={22} color={theme.colors.textPrimary} halo={halo} />\r
\r
      {/* Sliding conducting rod MN */}\r
      <line\r
        x1={rodX}\r
        y1={topY - 12}\r
        x2={rodX}\r
        y2={botY + 12}\r
        stroke={theme.colors.warning}\r
        strokeWidth={7}\r
        strokeLinecap="round"\r
      />\r
      <SvgLatex latex="M" x={rodX} y={topY - 28} fontSize={21} color={theme.colors.warning} halo={halo} />\r
      <SvgLatex latex="N" x={rodX} y={botY + 30} fontSize={21} color={theme.colors.warning} halo={halo} />\r
      {rodLabel && rodLabel !== 'MN' && (\r
        <SvgLatex latex={rodLabel} x={rodX + 26} y={midY} fontSize={20} color={theme.colors.warning} halo={halo} />\r
      )}\r
\r
      {/* Induced current arrows obeying Lenz's law */}\r
      {hasCurrent && (\r
        <g>\r
          {/* Current on rod MN */}\r
          {drawIndArrow(\r
            rodX - 16,\r
            midY + currentDirUpInRod * 34,\r
            rodX - 16,\r
            midY - currentDirUpInRod * 34,\r
            theme.colors.accent,\r
            3.5,\r
            11\r
          )}\r
          <SvgLatex\r
            latex="I_c"\r
            x={rodX - 34}\r
            y={midY}\r
            fontSize={20}\r
            color={theme.colors.accent}\r
            halo={halo}\r
          />\r
          {/* Top rail current */}\r
          {drawIndArrow(\r
            (leftX + rodX) / 2 + currentDirUpInRod * 32,\r
            topY - 14,\r
            (leftX + rodX) / 2 - currentDirUpInRod * 32,\r
            topY - 14,\r
            theme.colors.accent,\r
            3,\r
            10\r
          )}\r
          {/* Bottom rail current */}\r
          {drawIndArrow(\r
            (leftX + rodX) / 2 - currentDirUpInRod * 32,\r
            botY + 14,\r
            (leftX + rodX) / 2 + currentDirUpInRod * 32,\r
            botY + 14,\r
            theme.colors.accent,\r
            3,\r
            10\r
          )}\r
        </g>\r
      )}\r
\r
      {/* Rod velocity v */}\r
      {Math.abs(vArrowPx) > 8 && (\r
        <g>\r
          {drawIndArrow(rodX + 6, midY - 24, rodX + 6 + vArrowPx, midY - 24, theme.colors.success, 4, 12)}\r
          <SvgLatex\r
            latex="\\vec{v}"\r
            x={rodX + 6 + vArrowPx + Math.sign(vArrowPx) * 16}\r
            y={midY - 24}\r
            fontSize={22}\r
            color={theme.colors.success}\r
            halo={halo}\r
          />\r
        </g>\r
      )}\r
\r
      {/* Opposing magnetic braking force F_t */}\r
      {hasCurrent && (\r
        <g>\r
          {drawIndArrow(rodX - 6, midY + 26, rodX - 6 + brakingPx, midY + 26, theme.colors.danger, 4, 12)}\r
          <SvgLatex\r
            latex="\\vec{F}_t"\r
            x={rodX - 6 + brakingPx + Math.sign(brakingPx) * 20}\r
            y={midY + 26}\r
            fontSize={22}\r
            color={theme.colors.danger}\r
            halo={halo}\r
          />\r
        </g>\r
      )}\r
\r
      {/* Live readout card */}\r
      {showReadoutCard && (\r
        <g transform={\`translate(\${leftX - 24}, \${botY + 72})\`}>\r
          <rect\r
            x={0}\r
            y={0}\r
            width={railLengthPx + 64}\r
            height={58}\r
            rx={10}\r
            fill={theme.colors.surfaceOverlay}\r
            stroke={theme.colors.border}\r
            strokeWidth={1.6}\r
          />\r
          <SvgLatex\r
            latex={\`\\\\Phi = \${flux.toFixed(2)}\\\\,\\\\text{Wb}\\\\qquad |e_c| = B\\\\ell v = \${Math.abs(emf).toFixed(2)}\\\\,\\\\text{V}\\\\qquad I_c = \${Math.abs(currentIc).toFixed(2)}\\\\,\\\\text{A}\`}\r
            x={(railLengthPx + 64) / 2}\r
            y={29}\r
            fontSize={21}\r
            color={theme.colors.textPrimary}\r
            boxWidth={railLengthPx + 40}\r
          />\r
        </g>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};