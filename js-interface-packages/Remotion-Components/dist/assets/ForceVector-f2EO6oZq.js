var e=`import React from 'react';\r
import {spring} from 'remotion';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {usePhysicsStage} from './PhysicsContext';\r
\r
export interface ForceVectorProps {\r
  origin: [number, number];\r
  fx: number;\r
  fy: number;\r
  originAt?: (t: number) => [number, number];\r
  vectorAt?: (t: number) => [number, number];\r
  anchorMode?: 'tail' | 'tip';\r
  scale?: number;\r
  label?: string;\r
  fxLabel?: string;\r
  fyLabel?: string;\r
  showAngleArc?: boolean;\r
  angleRefDeg?: number;\r
  angleLabel?: string;\r
  halo?: boolean;\r
  color?: string;\r
  strokeWidth?: number;\r
  showComponents?: boolean;\r
  delayFrames?: number;\r
}\r
\r
export const ForceVector: React.FC<ForceVectorProps> = ({\r
  origin,\r
  fx,\r
  fy,\r
  originAt,\r
  vectorAt,\r
  anchorMode = 'tail',\r
  scale = 1,\r
  label = '\\\\vec{F}',\r
  fxLabel = 'F_x',\r
  fyLabel = 'F_y',\r
  showAngleArc = false,\r
  angleRefDeg = 0,\r
  angleLabel = '\\\\alpha',\r
  halo = true,\r
  color,\r
  strokeWidth = 4.5,\r
  showComponents = false,\r
  delayFrames = 0,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const {timeScale, toSvgX, toSvgY} = usePhysicsStage();\r
\r
  const localFrame = Math.max(0, frame - delayFrames);\r
  const t = (localFrame / fps) * timeScale;\r
  const progress = spring({\r
    frame: localFrame,\r
    fps,\r
    config: {damping: 18, stiffness: 130},\r
  });\r
\r
  const [ox, oy] = originAt ? originAt(t) : origin;\r
  const [vx, vy] = vectorAt ? vectorAt(t) : [fx, fy];\r
\r
  const anchorX = toSvgX(ox);\r
  const anchorY = toSvgY(oy);\r
  const vecEndX = toSvgX(ox + vx * scale);\r
  const vecEndY = toSvgY(oy + vy * scale);\r
\r
  const dxFull = vecEndX - anchorX;\r
  const dyFull = vecEndY - anchorY;\r
\r
  const x1 = anchorMode === 'tip' ? anchorX - dxFull : anchorX;\r
  const y1 = anchorMode === 'tip' ? anchorY - dyFull : anchorY;\r
  const targetX = anchorMode === 'tip' ? anchorX : vecEndX;\r
  const targetY = anchorMode === 'tip' ? anchorY : vecEndY;\r
\r
  const x2 = x1 + (targetX - x1) * progress;\r
  const y2 = y1 + (targetY - y1) * progress;\r
\r
  const angle = Math.atan2(targetY - y1, targetX - x1);\r
  const headSize = 14;\r
  const tipLeftX = x2 - headSize * Math.cos(angle - Math.PI / 6);\r
  const tipLeftY = y2 - headSize * Math.sin(angle - Math.PI / 6);\r
  const tipRightX = x2 - headSize * Math.cos(angle + Math.PI / 6);\r
  const tipRightY = y2 - headSize * Math.sin(angle + Math.PI / 6);\r
\r
  const nx = -Math.sin(angle);\r
  const ny = Math.cos(angle);\r
  const labelX = (x1 + x2) / 2 + nx * 30;\r
  const labelY = (y1 + y2) / 2 + ny * 30;\r
\r
  // Angle arc relative to SVG angleRefDeg (CCW in math coordinates -> negative in SVG)\r
  const renderAngleArc = () => {\r
    if (!showAngleArc || progress < 0.3) {\r
      return null;\r
    }\r
    const lenPx = Math.hypot(x2 - x1, y2 - y1);\r
    const r = Math.min(48, lenPx * 0.45);\r
    if (r < 12) return null;\r
\r
    const refSvgRad = (-angleRefDeg * Math.PI) / 180;\r
    let delta = angle - refSvgRad;\r
    while (delta > Math.PI) delta -= 2 * Math.PI;\r
    while (delta < -Math.PI) delta += 2 * Math.PI;\r
    if (Math.abs(delta) < 0.04) return null;\r
\r
    const pStart = {x: x1 + r * Math.cos(refSvgRad), y: y1 + r * Math.sin(refSvgRad)};\r
    const pEnd = {x: x1 + r * Math.cos(angle), y: y1 + r * Math.sin(angle)};\r
    const sweepFlag = delta >= 0 ? 1 : 0;\r
    const midAngle = refSvgRad + delta / 2;\r
\r
    return (\r
      <g opacity={progress}>\r
        <line\r
          x1={x1}\r
          y1={y1}\r
          x2={x1 + (r + 18) * Math.cos(refSvgRad)}\r
          y2={y1 + (r + 18) * Math.sin(refSvgRad)}\r
          stroke={theme.colors.textMuted}\r
          strokeWidth={1.6}\r
          strokeDasharray="5 4"\r
        />\r
        <path\r
          d={\`M \${pStart.x.toFixed(2)} \${pStart.y.toFixed(2)} A \${r.toFixed(2)} \${r.toFixed(2)} 0 0 \${sweepFlag} \${pEnd.x.toFixed(2)} \${pEnd.y.toFixed(2)}\`}\r
          fill="none"\r
          stroke={resolvedColor}\r
          strokeWidth={2}\r
        />\r
        {angleLabel && (\r
          <SvgLatex\r
            latex={angleLabel}\r
            x={x1 + (r + 22) * Math.cos(midAngle)}\r
            y={y1 + (r + 22) * Math.sin(midAngle)}\r
            fontSize={20}\r
            color={resolvedColor}\r
            halo={halo}\r
          />\r
        )}\r
      </g>\r
    );\r
  };\r
\r
  return (\r
    <g opacity={progress > 0.02 ? 1 : 0}>\r
      {showComponents && (\r
        <g opacity={progress}>\r
          {/* Horizontal component Fx */}\r
          <line\r
            x1={x1}\r
            y1={y1}\r
            x2={x2}\r
            y2={y1}\r
            stroke={theme.colors.textMuted}\r
            strokeWidth={2.5}\r
            strokeDasharray="7 5"\r
          />\r
          {/* Vertical component Fy */}\r
          <line\r
            x1={x2}\r
            y1={y1}\r
            x2={x2}\r
            y2={y2}\r
            stroke={theme.colors.textMuted}\r
            strokeWidth={2.5}\r
            strokeDasharray="7 5"\r
          />\r
          <SvgLatex\r
            latex={fxLabel}\r
            x={(x1 + x2) / 2}\r
            y={y1 + (vy >= 0 ? 24 : -24)}\r
            fontSize={22}\r
            color={theme.colors.textMuted}\r
            anchor="center"\r
            opacity={progress}\r
            halo={halo}\r
          />\r
          <SvgLatex\r
            latex={fyLabel}\r
            x={x2 + (vx >= 0 ? 26 : -26)}\r
            y={(y1 + y2) / 2}\r
            fontSize={22}\r
            color={theme.colors.textMuted}\r
            anchor={vx >= 0 ? 'start' : 'end'}\r
            opacity={progress}\r
            halo={halo}\r
          />\r
        </g>\r
      )}\r
\r
      {renderAngleArc()}\r
\r
      <line\r
        x1={x1}\r
        y1={y1}\r
        x2={x2}\r
        y2={y2}\r
        stroke={resolvedColor}\r
        strokeWidth={strokeWidth}\r
        strokeLinecap="round"\r
      />\r
      <polygon\r
        points={\`\${x2},\${y2} \${tipLeftX},\${tipLeftY} \${tipRightX},\${tipRightY}\`}\r
        fill={resolvedColor}\r
      />\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={labelX}\r
          y={labelY}\r
          fontSize={26}\r
          color={resolvedColor}\r
          anchor="center"\r
          opacity={progress}\r
          halo={halo}\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};