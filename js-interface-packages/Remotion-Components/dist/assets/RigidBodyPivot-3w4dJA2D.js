var e=`import React, {useContext} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface RigidBodyForce {\r
  id?: string;\r
  /** Signed coordinate r along the rod from pivot O (meters/units) */\r
  r: number;\r
  /** Force direction in degrees (0 = +x right, 90 = up, -90 = down) */\r
  angleDeg: number;\r
  magnitude?: number;\r
  label?: string;\r
  color?: string;\r
}\r
\r
export interface RigidBodyPivotProps {\r
  beamLength?: number;\r
  forces: RigidBodyForce[];\r
  animateRotation?: boolean;\r
  showLeverArms?: boolean;\r
  showTorqueReadout?: boolean;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  pixelsPerUnit?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const RigidBodyPivot: React.FC<RigidBodyPivotProps> = ({\r
  beamLength = 6.2,\r
  forces,\r
  animateRotation = false,\r
  showLeverArms = true,\r
  showTorqueReadout = true,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1000,\r
  height = 640,\r
  pixelsPerUnit = 95,\r
  ariaLabel = 'Rigid body torque and lever arm diagram',\r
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
  const ox = width * 0.5;\r
  const oy = height * 0.48;\r
  const halfBeamPx = (beamLength / 2) * pixelsPerUnit;\r
\r
  // Net torque sum(r * F * sin(alpha - beamAngle))\r
  const netTorque = forces.reduce((acc, f) => {\r
    const mag = f.magnitude ?? 2;\r
    const rad = (f.angleDeg * Math.PI) / 180;\r
    return acc + f.r * mag * Math.sin(rad);\r
  }, 0);\r
\r
  const beamAngleDeg = animateRotation ? Math.max(-24, Math.min(24, -netTorque * 3.5 * Math.sin(Math.min(1.57, t * 1.4)))) : 0;\r
  const beamRad = (-beamAngleDeg * Math.PI) / 180; // SVG rotation CCW positive -> negative\r
\r
  const palette = [\r
    theme.colors.accent,\r
    theme.colors.warning,\r
    theme.colors.success,\r
    theme.colors.seriesPalette[1] ?? theme.colors.danger,\r
  ];\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label={ariaLabel}\r
      style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.typography.fontFamily, ...style}}\r
    >\r
      {/* Pivot stand base */}\r
      <polygon\r
        points={\`\${ox},\${oy} \${ox - 24},\${oy + 54} \${ox + 24},\${oy + 54}\`}\r
        fill={theme.colors.surfaceElevated}\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={2.6}\r
      />\r
\r
      {/* Rigid rod / beam */}\r
      <line\r
        x1={ox - halfBeamPx * Math.cos(beamRad)}\r
        y1={oy - halfBeamPx * Math.sin(beamRad)}\r
        x2={ox + halfBeamPx * Math.cos(beamRad)}\r
        y2={oy + halfBeamPx * Math.sin(beamRad)}\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={14}\r
        strokeLinecap="round"\r
      />\r
\r
      {/* Applied forces, extended dashed lines of action, and exact perpendicular lever arms d_i */}\r
      {forces.map((f, idx) => {\r
        const fColor = f.color ?? palette[idx % palette.length];\r
        const mag = f.magnitude ?? 2.2;\r
        const fSvgRad = (-f.angleDeg * Math.PI) / 180;\r
\r
        // Point of application P on beam in SVG coordinates relative to pivot O\r
        const rxPx = f.r * pixelsPerUnit * Math.cos(beamRad);\r
        const ryPx = f.r * pixelsPerUnit * Math.sin(beamRad);\r
        const px = ox + rxPx;\r
        const py = oy + ryPx;\r
\r
        const ux = Math.cos(fSvgRad);\r
        const uy = Math.sin(fSvgRad);\r
        const vecLen = Math.max(54, Math.min(145, mag * 46));\r
        const tx = px + ux * vecLen;\r
        const ty = py + uy * vecLen;\r
        const head = 12;\r
\r
        // Foot H of perpendicular from O to line P + s * u\r
        const proj = rxPx * ux + ryPx * uy;\r
        const hx = ox + (rxPx - proj * ux);\r
        const hy = oy + (ryPx - proj * uy);\r
        const leverLen = Math.hypot(hx - ox, hy - oy);\r
\r
        // Unit along OH for right angle square at H\r
        const dUx = leverLen > 4 ? (hx - ox) / leverLen : 0;\r
        const dUy = leverLen > 4 ? (hy - oy) / leverLen : 0;\r
        const sq = 11;\r
\r
        return (\r
          <g key={\`rb-\${f.id ?? idx}\`}>\r
            {showLeverArms && leverLen > 8 && (\r
              <g>\r
                {/* Dashed line of action extending both ways through P and H */}\r
                <line\r
                  x1={hx - ux * 64}\r
                  y1={hy - uy * 64}\r
                  x2={px + ux * (vecLen + 26)}\r
                  y2={py + uy * (vecLen + 26)}\r
                  stroke={fColor}\r
                  strokeOpacity={0.48}\r
                  strokeWidth={1.8}\r
                  strokeDasharray="6 5"\r
                />\r
                {/* Perpendicular lever arm d_i from O to H */}\r
                <line\r
                  x1={ox}\r
                  y1={oy}\r
                  x2={hx}\r
                  y2={hy}\r
                  stroke={theme.colors.danger}\r
                  strokeWidth={2.5}\r
                />\r
                {/* Right-angle marker at H */}\r
                <polyline\r
                  points={\`\${hx - dUx * sq},\${hy - dUy * sq} \${hx - dUx * sq + Math.sign(proj || 1) * ux * sq},\${hy - dUy * sq + Math.sign(proj || 1) * uy * sq} \${hx + Math.sign(proj || 1) * ux * sq},\${hy + Math.sign(proj || 1) * uy * sq}\`}\r
                  fill="none"\r
                  stroke={theme.colors.danger}\r
                  strokeWidth={1.8}\r
                />\r
                <SvgLatex\r
                  latex={\`d_\${idx + 1}\`}\r
                  x={(ox + hx) / 2 - dUy * 16}\r
                  y={(oy + hy) / 2 + dUx * 16}\r
                  fontSize={19}\r
                  color={theme.colors.danger}\r
                  halo={halo}\r
                />\r
              </g>\r
            )}\r
\r
            {/* Force vector F_i */}\r
            <line\r
              x1={px}\r
              y1={py}\r
              x2={tx}\r
              y2={ty}\r
              stroke={fColor}\r
              strokeWidth={4}\r
              strokeLinecap="round"\r
            />\r
            <polygon\r
              points={\`\${tx},\${ty} \${tx - head * Math.cos(fSvgRad - Math.PI / 6)},\${ty - head * Math.sin(fSvgRad - Math.PI / 6)} \${tx - head * Math.cos(fSvgRad + Math.PI / 6)},\${ty - head * Math.sin(fSvgRad + Math.PI / 6)}\`}\r
              fill={fColor}\r
            />\r
            <circle cx={px} cy={py} r={4.5} fill={fColor} />\r
            {f.label && (\r
              <SvgLatex\r
                latex={f.label}\r
                x={tx + ux * 22}\r
                y={ty + uy * 22}\r
                fontSize={22}\r
                color={fColor}\r
                halo={halo}\r
              />\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Pivot axle O */}\r
      <circle cx={ox} cy={oy} r={9} fill={theme.colors.background} stroke={theme.colors.textPrimary} strokeWidth={3.2} />\r
      <SvgLatex latex="O" x={ox - 20} y={oy - 20} fontSize={21} color={theme.colors.textPrimary} halo={halo} />\r
\r
      {showTorqueReadout && (\r
        <g transform={\`translate(\${width / 2 - 190}, 28)\`}>\r
          <rect\r
            x={0}\r
            y={0}\r
            width={380}\r
            height={52}\r
            rx={10}\r
            fill={theme.colors.surfaceOverlay}\r
            stroke={theme.colors.border}\r
            strokeWidth={1.6}\r
          />\r
          <SvgLatex\r
            latex={\`\\\\sum M_O = \${netTorque.toFixed(2)}\\\\,\\\\text{N}\\\\cdot\\\\text{m}\`}\r
            x={190}\r
            y={26}\r
            fontSize={21}\r
            color={Math.abs(netTorque) < 0.05 ? theme.colors.success : theme.colors.textPrimary}\r
          />\r
        </g>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};