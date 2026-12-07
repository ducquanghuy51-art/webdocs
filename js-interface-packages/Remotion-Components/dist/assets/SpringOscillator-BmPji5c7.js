var e=`import React from 'react';\r
import {\r
  buildSpringCoilPath,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {usePhysicsStage} from './PhysicsContext';\r
\r
export interface SpringOscillatorProps {\r
  anchor: [number, number];\r
  restLength: number;\r
  amplitude: number;\r
  omega: number;\r
  phase?: number;\r
  coils?: number;\r
  coilRadius?: number;\r
  direction?: 'horizontal' | 'vertical';\r
  /** Custom orientation angle in degrees (0 = +x right, -90 = downward vertical, 30 = incline up) */\r
  angleDeg?: number;\r
  /** Natural static elongation Δl_0 (meters) so l_0 mark can be shown separately from equilibrium */\r
  equilibriumOffset?: number;\r
  showVectors?: boolean;\r
  massSize?: number;\r
  massLabel?: string;\r
  color?: string;\r
  delayFrames?: number;\r
}\r
\r
export const SpringOscillator: React.FC<SpringOscillatorProps> = ({\r
  anchor,\r
  restLength,\r
  amplitude,\r
  omega,\r
  phase = 0,\r
  coils = 10,\r
  coilRadius = 18,\r
  direction = 'horizontal',\r
  angleDeg,\r
  equilibriumOffset = 0,\r
  showVectors = false,\r
  massSize = 56,\r
  massLabel = 'm',\r
  color,\r
  delayFrames = 0,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const {timeScale, pixelsPerMeter, toSvgX, toSvgY} = usePhysicsStage();\r
\r
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;\r
  const thetaPhase = omega * t + phase;\r
  const displacement = amplitude * Math.cos(thetaPhase);\r
  const velScalar = -amplitude * omega * Math.sin(thetaPhase);\r
  const currentLength = Math.max(0.25, restLength + displacement);\r
\r
  // Direction unit vector in SVG pixel space\r
  const resolvedAngleDeg = angleDeg ?? (direction === 'vertical' ? -90 : 0);\r
  const angleRad = (resolvedAngleDeg * Math.PI) / 180;\r
  const ux = Math.cos(angleRad);\r
  const uy = -Math.sin(angleRad);\r
  const nx = -uy;\r
  const ny = ux;\r
\r
  const ax = toSvgX(anchor[0]);\r
  const ay = toSvgY(anchor[1]);\r
  const lengthPx = currentLength * pixelsPerMeter;\r
  const eqPx = restLength * pixelsPerMeter;\r
  const naturalPx = Math.max(12, (restLength - equilibriumOffset) * pixelsPerMeter);\r
\r
  const springEnd = {\r
    x: ax + ux * lengthPx,\r
    y: ay + uy * lengthPx,\r
  };\r
  const springPath = buildSpringCoilPath({x: ax, y: ay}, springEnd, coils, coilRadius, 18);\r
\r
  const massCenterX = springEnd.x + ux * (massSize / 2);\r
  const massCenterY = springEnd.y + uy * (massSize / 2);\r
\r
  const eqCenterX = ax + ux * (eqPx + massSize / 2);\r
  const eqCenterY = ay + uy * (eqPx + massSize / 2);\r
\r
  const naturalCenterX = ax + ux * (naturalPx + massSize / 2);\r
  const naturalCenterY = ay + uy * (naturalPx + massSize / 2);\r
\r
  const renderDirArrow = (cx: number, cy: number, signedMagPx: number, vecColor: string, latex: string, perpOffset: number) => {\r
    if (Math.abs(signedMagPx) < 8) return null;\r
    const ox = cx + nx * perpOffset;\r
    const oy = cy + ny * perpOffset;\r
    const ex = ox + ux * signedMagPx;\r
    const ey = oy + uy * signedMagPx;\r
    const dirAngle = Math.atan2(ey - oy, ex - ox);\r
    const head = 11;\r
    return (\r
      <g>\r
        <line x1={ox} y1={oy} x2={ex} y2={ey} stroke={vecColor} strokeWidth={3} strokeLinecap="round" />\r
        <polygon\r
          points={\`\${ex},\${ey} \${ex - head * Math.cos(dirAngle - Math.PI / 6)},\${ey - head * Math.sin(dirAngle - Math.PI / 6)} \${ex - head * Math.cos(dirAngle + Math.PI / 6)},\${ey - head * Math.sin(dirAngle + Math.PI / 6)}\`}\r
          fill={vecColor}\r
        />\r
        <SvgLatex\r
          latex={latex}\r
          x={ex + nx * (perpOffset >= 0 ? 16 : -16)}\r
          y={ey + ny * (perpOffset >= 0 ? 16 : -16)}\r
          fontSize={20}\r
          color={vecColor}\r
          halo\r
        />\r
      </g>\r
    );\r
  };\r
\r
  return (\r
    <g>\r
      {/* Natural unstretched length l_0 marker when Δl_0 != 0 */}\r
      {Math.abs(equilibriumOffset) > 1e-3 && (\r
        <g opacity={0.8}>\r
          <line\r
            x1={naturalCenterX - nx * massSize * 0.75}\r
            y1={naturalCenterY - ny * massSize * 0.75}\r
            x2={naturalCenterX + nx * massSize * 0.75}\r
            y2={naturalCenterY + ny * massSize * 0.75}\r
            stroke={theme.colors.warning}\r
            strokeWidth={2}\r
            strokeDasharray="4 4"\r
          />\r
          <SvgLatex\r
            latex="\\ell_0"\r
            x={naturalCenterX + nx * (massSize * 0.92)}\r
            y={naturalCenterY + ny * (massSize * 0.92)}\r
            fontSize={19}\r
            color={theme.colors.warning}\r
            halo\r
          />\r
        </g>\r
      )}\r
\r
      {/* Equilibrium marker */}\r
      <line\r
        x1={eqCenterX - nx * massSize}\r
        y1={eqCenterY - ny * massSize}\r
        x2={eqCenterX + nx * massSize}\r
        y2={eqCenterY + ny * massSize}\r
        stroke={theme.colors.textMuted}\r
        strokeWidth={2}\r
        strokeDasharray="6 6"\r
      />\r
      <SvgLatex\r
        latex="O"\r
        x={eqCenterX + nx * (massSize + 18)}\r
        y={eqCenterY + ny * (massSize + 18)}\r
        fontSize={20}\r
        color={theme.colors.textMuted}\r
        halo\r
      />\r
\r
      {/* Anchor wall perpendicular to spring axis */}\r
      <line\r
        x1={ax - nx * 42}\r
        y1={ay - ny * 42}\r
        x2={ax + nx * 42}\r
        y2={ay + ny * 42}\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={5}\r
      />\r
\r
      {/* Spring coils */}\r
      <path\r
        d={springPath}\r
        fill="none"\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={3.5}\r
        strokeLinejoin="round"\r
      />\r
\r
      {/* Oscillating mass rotated cleanly with axis */}\r
      <g transform={\`rotate(\${-resolvedAngleDeg} \${massCenterX} \${massCenterY})\`}>\r
        <rect\r
          x={massCenterX - massSize / 2}\r
          y={massCenterY - massSize / 2}\r
          width={massSize}\r
          height={massSize}\r
          rx={8}\r
          fill={resolvedColor}\r
        />\r
      </g>\r
      {massLabel && (\r
        <SvgLatex\r
          latex={massLabel}\r
          x={massCenterX}\r
          y={massCenterY}\r
          fontSize={24}\r
          color={theme.colors.textOnAccent}\r
          anchor="center"\r
          boxWidth={massSize}\r
          boxHeight={massSize}\r
        />\r
      )}\r
\r
      {showVectors && (\r
        <g>\r
          {renderDirArrow(\r
            massCenterX,\r
            massCenterY,\r
            -displacement * pixelsPerMeter * 0.9,\r
            theme.colors.danger,\r
            '\\\\vec{F}_{kv}',\r
            -massSize * 0.72\r
          )}\r
          {renderDirArrow(\r
            massCenterX,\r
            massCenterY,\r
            (velScalar / Math.max(0.1, omega)) * pixelsPerMeter * 0.75,\r
            theme.colors.success,\r
            '\\\\vec{v}',\r
            massSize * 0.72\r
          )}\r
        </g>\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};