var e=`import React from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {usePhysicsStage} from './PhysicsContext';\r
\r
export interface PendulumRigProps {\r
  pivot: [number, number];\r
  length: number;\r
  maxAngleRad: number;\r
  omega: number;\r
  phase?: number;\r
  /** Optional peg placed vertically below pivot (m) — models Con lắc vướng đinh */\r
  pegDistanceBelowPivot?: number;\r
  showForces?: boolean;\r
  bobRadius?: number;\r
  color?: string;\r
  angleLabel?: string;\r
  lengthLabel?: string;\r
  delayFrames?: number;\r
}\r
\r
export const PendulumRig: React.FC<PendulumRigProps> = ({\r
  pivot,\r
  length,\r
  maxAngleRad,\r
  omega,\r
  phase = 0,\r
  pegDistanceBelowPivot,\r
  showForces = false,\r
  bobRadius = 22,\r
  color,\r
  angleLabel = '\\\\theta(t)',\r
  lengthLabel = 'L',\r
  delayFrames = 0,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const {timeScale, pixelsPerMeter, toSvgX, toSvgY} = usePhysicsStage();\r
\r
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;\r
  const px = toSvgX(pivot[0]);\r
  const py = toSvgY(pivot[1]);\r
  const lenPx = length * pixelsPerMeter;\r
\r
  const hasPeg =\r
    pegDistanceBelowPivot !== undefined &&\r
    pegDistanceBelowPivot > 0 &&\r
    pegDistanceBelowPivot < length - 0.15;\r
\r
  let theta = maxAngleRad * Math.cos(omega * t + phase);\r
  let activePivotX = px;\r
  let activePivotY = py;\r
  let activeLenPx = lenPx;\r
  let isPegged = false;\r
\r
  if (hasPeg && pegDistanceBelowPivot !== undefined) {\r
    const l1 = length;\r
    const l2 = Math.max(0.15, length - pegDistanceBelowPivot);\r
    const omega2 = omega * Math.sqrt(l1 / l2);\r
    const T1 = (2 * Math.PI) / omega;\r
    const T2 = (2 * Math.PI) / omega2;\r
    const Ttot = (T1 + T2) / 2;\r
\r
    // Energy conservation: 1 - cos(theta2) = (L1 / L2) * (1 - cos(theta1))\r
    const cosTheta2 = Math.max(-0.98, 1 - (l1 / l2) * (1 - Math.cos(maxAngleRad)));\r
    const theta2Max = Math.acos(cosTheta2);\r
\r
    const tShift = ((t + phase / omega) % Ttot + Ttot) % Ttot;\r
    if (tShift < T1 / 4) {\r
      theta = maxAngleRad * Math.cos(omega * tShift);\r
    } else if (tShift < T1 / 4 + T2 / 2) {\r
      isPegged = true;\r
      theta = -theta2Max * Math.sin(omega2 * (tShift - T1 / 4));\r
      activePivotY = py + pegDistanceBelowPivot * pixelsPerMeter;\r
      activeLenPx = l2 * pixelsPerMeter;\r
    } else {\r
      theta = maxAngleRad * Math.sin(omega * (tShift - T1 / 4 - T2 / 2));\r
    }\r
  }\r
\r
  const bobX = activePivotX + activeLenPx * Math.sin(theta);\r
  const bobY = activePivotY + activeLenPx * Math.cos(theta);\r
\r
  // Arc from vertical reference to current rod angle\r
  const arcRadius = Math.min(84, activeLenPx * 0.35);\r
  const arcEndX = activePivotX + arcRadius * Math.sin(theta);\r
  const arcEndY = activePivotY + arcRadius * Math.cos(theta);\r
  const sweepFlag = theta >= 0 ? 0 : 1;\r
\r
  // Dynamic forces P (gravity) and T (tension)\r
  const gPx = 68;\r
  const tensionMagPx = gPx * Math.max(0.3, 3 * Math.cos(theta) - 2 * Math.cos(maxAngleRad));\r
  const uxUp = (activePivotX - bobX) / Math.max(1, activeLenPx);\r
  const uyUp = (activePivotY - bobY) / Math.max(1, activeLenPx);\r
  const tx = bobX + uxUp * tensionMagPx;\r
  const ty = bobY + uyUp * tensionMagPx;\r
  const tAngle = Math.atan2(ty - bobY, tx - bobX);\r
\r
  return (\r
    <g>\r
      {/* Ceiling mount */}\r
      <line x1={px - 48} y1={py} x2={px + 48} y2={py} stroke={theme.colors.textSecondary} strokeWidth={5} />\r
\r
      {/* Vertical equilibrium reference */}\r
      <line\r
        x1={px}\r
        y1={py}\r
        x2={px}\r
        y2={py + lenPx + bobRadius + 14}\r
        stroke={theme.colors.textMuted}\r
        strokeWidth={2}\r
        strokeDasharray="6 6"\r
      />\r
\r
      {/* Angle arc */}\r
      {Math.abs(theta) > 0.02 && (\r
        <path\r
          d={\`M \${activePivotX} \${activePivotY + arcRadius} A \${arcRadius} \${arcRadius} 0 0 \${sweepFlag} \${arcEndX.toFixed(2)} \${arcEndY.toFixed(2)}\`}\r
          fill="none"\r
          stroke={theme.colors.warning}\r
          strokeWidth={2.5}\r
        />\r
      )}\r
\r
      {/* Rod / String (bent at peg when isPegged) */}\r
      {isPegged ? (\r
        <polyline\r
          points={\`\${px},\${py} \${activePivotX},\${activePivotY} \${bobX},\${bobY}\`}\r
          fill="none"\r
          stroke={theme.colors.textPrimary}\r
          strokeWidth={3.5}\r
          strokeLinejoin="round"\r
        />\r
      ) : (\r
        <line x1={px} y1={py} x2={bobX} y2={bobY} stroke={theme.colors.textPrimary} strokeWidth={3.5} />\r
      )}\r
\r
      {/* Peg marker */}\r
      {hasPeg && pegDistanceBelowPivot !== undefined && (\r
        <g>\r
          <circle\r
            cx={px}\r
            cy={py + pegDistanceBelowPivot * pixelsPerMeter}\r
            r={6.5}\r
            fill={theme.colors.warning}\r
            stroke={theme.colors.background}\r
            strokeWidth={2}\r
          />\r
          <SvgLatex\r
            latex="O'"\r
            x={px + 18}\r
            y={py + pegDistanceBelowPivot * pixelsPerMeter}\r
            fontSize={19}\r
            color={theme.colors.warning}\r
            halo\r
          />\r
        </g>\r
      )}\r
\r
      {/* Pivot & Bob */}\r
      <circle cx={px} cy={py} r={6} fill={theme.colors.textPrimary} />\r
      <circle cx={bobX} cy={bobY} r={bobRadius} fill={resolvedColor} />\r
\r
      {/* Force vectors P and T */}\r
      {showForces && (\r
        <g>\r
          {/* Gravity P downward */}\r
          <line x1={bobX} y1={bobY} x2={bobX} y2={bobY + gPx} stroke={theme.colors.danger} strokeWidth={3.2} strokeLinecap="round" />\r
          <polygon\r
            points={\`\${bobX},\${bobY + gPx} \${bobX - 6},\${bobY + gPx - 11} \${bobX + 6},\${bobY + gPx - 11}\`}\r
            fill={theme.colors.danger}\r
          />\r
          <SvgLatex latex="\\vec{P}" x={bobX + 20} y={bobY + gPx - 6} fontSize={22} color={theme.colors.danger} halo />\r
\r
          {/* Tension T along rod */}\r
          <line x1={bobX} y1={bobY} x2={tx} y2={ty} stroke={theme.colors.success} strokeWidth={3.2} strokeLinecap="round" />\r
          <polygon\r
            points={\`\${tx},\${ty} \${tx - 11 * Math.cos(tAngle - Math.PI / 6)},\${ty - 11 * Math.sin(tAngle - Math.PI / 6)} \${tx - 11 * Math.cos(tAngle + Math.PI / 6)},\${ty - 11 * Math.sin(tAngle + Math.PI / 6)}\`}\r
            fill={theme.colors.success}\r
          />\r
          <SvgLatex latex="\\vec{T}" x={tx - 22} y={ty} fontSize={22} color={theme.colors.success} halo />\r
        </g>\r
      )}\r
\r
      {angleLabel && (\r
        <SvgLatex\r
          latex={angleLabel}\r
          x={activePivotX + (theta >= 0 ? 34 : -34)}\r
          y={activePivotY + arcRadius + 24}\r
          fontSize={22}\r
          color={theme.colors.warning}\r
          anchor="center"\r
          halo\r
        />\r
      )}\r
      {lengthLabel && (\r
        <SvgLatex\r
          latex={lengthLabel}\r
          x={(activePivotX + bobX) / 2 + (theta >= 0 ? 22 : -22)}\r
          y={(activePivotY + bobY) / 2}\r
          fontSize={22}\r
          color={theme.colors.textSecondary}\r
          anchor="center"\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};