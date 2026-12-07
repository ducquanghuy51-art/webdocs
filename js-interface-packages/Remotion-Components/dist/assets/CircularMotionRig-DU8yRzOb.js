var e=`import React, {useContext} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface CircularMotionRigProps {\r
  radiusPx?: number;\r
  omega0?: number;\r
  /** Optional angular acceleration alpha (rad/s^2) adding tangential acceleration a_t */\r
  angularAccel?: number;\r
  initialAngleRad?: number;\r
  showSweptArc?: boolean;\r
  showVectors?: boolean;\r
  massLabel?: string;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const renderCircArrow = (\r
  x1: number,\r
  y1: number,\r
  x2: number,\r
  y2: number,\r
  color: string,\r
  strokeWidth = 3.6\r
) => {\r
  const len = Math.hypot(x2 - x1, y2 - y1);\r
  if (len < 4) return null;\r
  const ang = Math.atan2(y2 - y1, x2 - x1);\r
  const head = 11;\r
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
export const CircularMotionRig: React.FC<CircularMotionRigProps> = ({\r
  radiusPx = 195,\r
  omega0 = 1.6,\r
  angularAccel = 0,\r
  initialAngleRad = 0,\r
  showSweptArc = true,\r
  showVectors = true,\r
  massLabel = 'm',\r
  halo = true,\r
  delayFrames = 0,\r
  width = 760,\r
  height = 600,\r
  ariaLabel = 'Circular motion and centripetal acceleration simulation',\r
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
  const cx = stageCtx ? stageCtx.origin[0] : width * 0.5;\r
  const cy = stageCtx ? stageCtx.origin[1] : height * 0.5;\r
\r
  const theta = initialAngleRad + omega0 * t + 0.5 * angularAccel * t * t;\r
  const omega = omega0 + angularAccel * t;\r
\r
  const mx = cx + radiusPx * Math.cos(theta);\r
  const my = cy - radiusPx * Math.sin(theta);\r
\r
  // Tangent velocity direction (CCW for omega > 0): math (-sin theta, cos theta) -> SVG (-sin theta, -cos theta)\r
  const dirSign = omega >= 0 ? 1 : -1;\r
  const tx = -Math.sin(theta) * dirSign;\r
  const ty = -Math.cos(theta) * dirSign;\r
\r
  // Centripetal inward unit vector\r
  const rx = (cx - mx) / Math.max(1, radiusPx);\r
  const ry = (cy - my) / Math.max(1, radiusPx);\r
\r
  const vLen = Math.min(130, 52 + Math.abs(omega) * 24);\r
  const acLen = Math.min(120, 48 + Math.pow(Math.abs(omega), 1.4) * 18);\r
  const atLen = Math.abs(angularAccel) > 0.05 ? Math.min(95, Math.abs(angularAccel) * 48) : 0;\r
  const atSign = Math.sign(angularAccel) * dirSign;\r
\r
  // Swept sector modulo 2*pi from initialAngleRad\r
  const sweptDelta = ((theta - initialAngleRad) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);\r
  const sx1 = cx + radiusPx * Math.cos(initialAngleRad);\r
  const sy1 = cy - radiusPx * Math.sin(initialAngleRad);\r
  const largeArc = sweptDelta > Math.PI ? 1 : 0;\r
\r
  const innerContent = (\r
    <g style={stageCtx ? style : undefined}>\r
      {/* Swept sector */}\r
      {showSweptArc && sweptDelta > 0.04 && sweptDelta < 2 * Math.PI - 0.04 && (\r
        <path\r
          d={\`M \${cx} \${cy} L \${sx1.toFixed(2)} \${sy1.toFixed(2)} A \${radiusPx} \${radiusPx} 0 \${largeArc} 0 \${mx.toFixed(2)} \${my.toFixed(2)} Z\`}\r
          fill={theme.colors.accent}\r
          fillOpacity={0.14}\r
        />\r
      )}\r
\r
      {/* Circular track */}\r
      <circle\r
        cx={cx}\r
        cy={cy}\r
        r={radiusPx}\r
        fill="none"\r
        stroke={theme.colors.border}\r
        strokeWidth={3}\r
        strokeDasharray="8 6"\r
      />\r
\r
      {/* Initial ray & live radius arm */}\r
      <line\r
        x1={cx}\r
        y1={cy}\r
        x2={sx1}\r
        y2={sy1}\r
        stroke={theme.colors.textMuted}\r
        strokeOpacity={0.5}\r
        strokeWidth={1.8}\r
        strokeDasharray="4 4"\r
      />\r
      <line\r
        x1={cx}\r
        y1={cy}\r
        x2={mx}\r
        y2={my}\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={2.4}\r
      />\r
      <SvgLatex\r
        latex="R"\r
        x={(cx + mx) / 2 - ry * 18}\r
        y={(cy + my) / 2 + rx * 18}\r
        fontSize={21}\r
        color={theme.colors.textSecondary}\r
        halo={halo}\r
      />\r
\r
      {/* Kinematic vectors */}\r
      {showVectors && (\r
        <g>\r
          {/* Centripetal acceleration a_ht */}\r
          {renderCircArrow(mx, my, mx + rx * acLen, my + ry * acLen, theme.colors.danger)}\r
          <SvgLatex\r
            latex="\\vec{a}_{ht}"\r
            x={mx + rx * (acLen + 24)}\r
            y={my + ry * (acLen + 24)}\r
            fontSize={21}\r
            color={theme.colors.danger}\r
            halo={halo}\r
          />\r
\r
          {/* Tangential velocity v */}\r
          {renderCircArrow(mx, my, mx + tx * vLen, my + ty * vLen, theme.colors.success)}\r
          <SvgLatex\r
            latex="\\vec{v}"\r
            x={mx + tx * (vLen + 20)}\r
            y={my + ty * (vLen + 20)}\r
            fontSize={22}\r
            color={theme.colors.success}\r
            halo={halo}\r
          />\r
\r
          {/* Optional tangential acceleration a_t */}\r
          {atLen > 8 && (\r
            <>\r
              {renderCircArrow(mx, my, mx + tx * atSign * atLen, my + ty * atSign * atLen, theme.colors.warning)}\r
              <SvgLatex\r
                latex="\\vec{a}_t"\r
                x={mx + tx * atSign * (atLen + 22) - rx * 18}\r
                y={my + ty * atSign * (atLen + 22) - ry * 18}\r
                fontSize={20}\r
                color={theme.colors.warning}\r
                halo={halo}\r
              />\r
            </>\r
          )}\r
        </g>\r
      )}\r
\r
      {/* Center O and moving body */}\r
      <circle cx={cx} cy={cy} r={5.5} fill={theme.colors.textPrimary} />\r
      <SvgLatex latex="O" x={cx - 18} y={cy + 20} fontSize={20} color={theme.colors.textMuted} halo={halo} />\r
\r
      <circle\r
        cx={mx}\r
        cy={my}\r
        r={15}\r
        fill={theme.colors.accent}\r
        stroke={theme.colors.background}\r
        strokeWidth={2.5}\r
      />\r
      {massLabel && (\r
        <SvgLatex\r
          latex={massLabel}\r
          x={mx}\r
          y={my}\r
          fontSize={18}\r
          color={theme.colors.textOnAccent}\r
        />\r
      )}\r
    </g>\r
  );\r
\r
  if (stageCtx) {\r
    return innerContent;\r
  }\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label={ariaLabel}\r
      style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.typography.fontFamily, ...style}}\r
    >\r
      {innerContent}\r
    </svg>\r
  );\r
};\r
`;export{e as default};