var e=`import React, {useContext} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useSvgId, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface PulleySystemProps {\r
  variant?: 'atwood' | 'movable' | 'table-edge';\r
  m1?: number;\r
  m2?: number;\r
  frictionCoeff?: number;\r
  massLabels?: [string, string];\r
  showForces?: boolean;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const renderPulleyWheel = (\r
  cx: number,\r
  cy: number,\r
  r: number,\r
  rotDeg: number,\r
  strokeColor: string,\r
  fillColor: string,\r
  axleColor: string\r
) => (\r
  <g transform={\`translate(\${cx}, \${cy})\`}>\r
    <circle cx={0} cy={0} r={r} fill={fillColor} stroke={strokeColor} strokeWidth={3.5} />\r
    <g transform={\`rotate(\${rotDeg.toFixed(1)})\`}>\r
      <line x1={-r + 5} y1={0} x2={r - 5} y2={0} stroke={strokeColor} strokeWidth={1.8} strokeOpacity={0.65} />\r
      <line x1={0} y1={-r + 5} x2={0} y2={r - 5} stroke={strokeColor} strokeWidth={1.8} strokeOpacity={0.65} />\r
    </g>\r
    <circle cx={0} cy={0} r={5} fill={axleColor} />\r
  </g>\r
);\r
\r
const drawForceArrow = (\r
  x1: number,\r
  y1: number,\r
  x2: number,\r
  y2: number,\r
  color: string,\r
  strokeWidth = 3.2\r
) => {\r
  const len = Math.hypot(x2 - x1, y2 - y1);\r
  if (len < 4) return null;\r
  const ang = Math.atan2(y2 - y1, x2 - x1);\r
  const head = 10;\r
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
export const PulleySystem: React.FC<PulleySystemProps> = ({\r
  variant = 'atwood',\r
  m1 = 2.0,\r
  m2 = 3.2,\r
  frictionCoeff = 0.15,\r
  massLabels = ['m_1', 'm_2'],\r
  showForces = true,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 960,\r
  height = 660,\r
  ariaLabel = 'Pulley system mechanics simulation',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const stageCtx = useContext(PhysicsContext);\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const hatchId = useSvgId('pulley-hatch');\r
\r
  const timeScale = stageCtx ? stageCtx.timeScale : 1;\r
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;\r
\r
  const blockW = 64;\r
  const blockH = 56;\r
  const pulleyR = 32;\r
\r
  // Deterministic physical acceleration bounded within frame visual limits\r
  const g = 9.81;\r
\r
  if (variant === 'atwood') {\r
    const aPhys = ((m2 - m1) / Math.max(0.1, m1 + m2)) * g; // positive -> m2 drops, m1 rises\r
    const maxShift = 105;\r
    const rawShift = 0.5 * aPhys * t * t * 28;\r
    const shift = Math.max(-maxShift, Math.min(maxShift, rawShift));\r
    const rotDeg = (shift / pulleyR) * (180 / Math.PI);\r
\r
    const px = width / 2;\r
    const py = 135;\r
    const baseHang = 210;\r
    const m1Y = py + baseHang - shift;\r
    const m2Y = py + baseHang + shift;\r
    const leftX = px - pulleyR;\r
    const rightX = px + pulleyR;\r
\r
    return (\r
      <svg\r
        width={width}\r
        height={height}\r
        viewBox={\`0 0 \${width} \${height}\`}\r
        aria-label={ariaLabel}\r
        style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.typography.fontFamily, ...style}}\r
      >\r
        <defs>\r
          <pattern id={hatchId} width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">\r
            <line x1={0} y1={0} x2={0} y2={10} stroke={theme.colors.textMuted} strokeWidth={1.6} strokeOpacity={0.45} />\r
          </pattern>\r
        </defs>\r
\r
        {/* Ceiling support & bracket */}\r
        <rect x={px - 140} y={40} width={280} height={14} fill={\`url(#\${hatchId})\`} />\r
        <line x1={px - 140} y1={54} x2={px + 140} y2={54} stroke={theme.colors.textSecondary} strokeWidth={3} />\r
        <line x1={px} y1={54} x2={px} y2={py} stroke={theme.colors.textSecondary} strokeWidth={5} />\r
\r
        {/* Rope */}\r
        <line x1={leftX} y1={py} x2={leftX} y2={m1Y} stroke={theme.colors.textPrimary} strokeWidth={2.8} />\r
        <line x1={rightX} y1={py} x2={rightX} y2={m2Y} stroke={theme.colors.textPrimary} strokeWidth={2.8} />\r
        <path\r
          d={\`M \${leftX} \${py} A \${pulleyR} \${pulleyR} 0 0 1 \${rightX} \${py}\`}\r
          fill="none"\r
          stroke={theme.colors.textPrimary}\r
          strokeWidth={2.8}\r
        />\r
\r
        {renderPulleyWheel(px, py, pulleyR, rotDeg, theme.colors.textSecondary, theme.colors.background, theme.colors.accent)}\r
\r
        {/* Mass m1 */}\r
        <rect x={leftX - blockW / 2} y={m1Y} width={blockW} height={blockH} rx={8} fill={theme.colors.accent} />\r
        <SvgLatex latex={massLabels[0]} x={leftX} y={m1Y + blockH / 2} fontSize={23} color={theme.colors.textOnAccent} />\r
\r
        {/* Mass m2 */}\r
        <rect x={rightX - blockW / 2} y={m2Y} width={blockW} height={blockH} rx={8} fill={theme.colors.warning} />\r
        <SvgLatex latex={massLabels[1]} x={rightX} y={m2Y + blockH / 2} fontSize={23} color={theme.colors.textOnAccent} />\r
\r
        {/* Tension T and Gravity P1, P2 vectors */}\r
        {showForces && (\r
          <g>\r
            {drawForceArrow(leftX, m1Y, leftX, m1Y - 64, theme.colors.success)}\r
            <SvgLatex latex="\\vec{T}" x={leftX - 24} y={m1Y - 46} fontSize={20} color={theme.colors.success} halo={halo} />\r
            {drawForceArrow(leftX, m1Y + blockH, leftX, m1Y + blockH + 58, theme.colors.danger)}\r
            <SvgLatex latex="\\vec{P}_1" x={leftX - 24} y={m1Y + blockH + 42} fontSize={20} color={theme.colors.danger} halo={halo} />\r
\r
            {drawForceArrow(rightX, m2Y, rightX, m2Y - 64, theme.colors.success)}\r
            <SvgLatex latex="\\vec{T}" x={rightX + 24} y={m2Y - 46} fontSize={20} color={theme.colors.success} halo={halo} />\r
            {drawForceArrow(rightX, m2Y + blockH, rightX, m2Y + blockH + 74, theme.colors.danger)}\r
            <SvgLatex latex="\\vec{P}_2" x={rightX + 24} y={m2Y + blockH + 52} fontSize={20} color={theme.colors.danger} halo={halo} />\r
          </g>\r
        )}\r
      </svg>\r
    );\r
  }\r
\r
  if (variant === 'movable') {\r
    // Movable pulley holding m1 on left, pulled via fixed pulley holding m2 on right:\r
    // Acceleration of m1 upward: a1 = (2*m2 - m1)*g / (m1 + 4*m2), and m2 drops by 2*s1\r
    const a1 = ((2 * m2 - m1) / Math.max(0.1, m1 + 4 * m2)) * g;\r
    const s1 = Math.max(-54, Math.min(54, 0.5 * a1 * t * t * 22));\r
    const s2 = 2 * s1;\r
\r
    const anchorX = width * 0.34;\r
    const ceilY = 66;\r
    const movX = anchorX + pulleyR;\r
    const movY = 310 - s1;\r
    const fixX = movX + pulleyR * 2.2;\r
    const fixY = 148;\r
    const m1TopY = movY + pulleyR + 28;\r
    const m2TopY = fixY + 170 + s2;\r
    const m2X = fixX + pulleyR;\r
\r
    return (\r
      <svg\r
        width={width}\r
        height={height}\r
        viewBox={\`0 0 \${width} \${height}\`}\r
        aria-label={ariaLabel}\r
        style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.typography.fontFamily, ...style}}\r
      >\r
        <defs>\r
          <pattern id={hatchId} width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">\r
            <line x1={0} y1={0} x2={0} y2={10} stroke={theme.colors.textMuted} strokeWidth={1.6} strokeOpacity={0.45} />\r
          </pattern>\r
        </defs>\r
\r
        <rect x={anchorX - 90} y={ceilY - 14} width={440} height={14} fill={\`url(#\${hatchId})\`} />\r
        <line x1={anchorX - 90} y1={ceilY} x2={anchorX + 350} y2={ceilY} stroke={theme.colors.textSecondary} strokeWidth={3} />\r
\r
        {/* Fixed ceiling bracket to fixed pulley */}\r
        <line x1={fixX} y1={ceilY} x2={fixX} y2={fixY} stroke={theme.colors.textSecondary} strokeWidth={5} />\r
\r
        {/* Continuous rope: ceiling anchor -> under movable pulley -> over fixed pulley -> m2 */}\r
        <line x1={anchorX} y1={ceilY} x2={anchorX} y2={movY} stroke={theme.colors.textPrimary} strokeWidth={2.8} />\r
        <path\r
          d={\`M \${anchorX} \${movY} A \${pulleyR} \${pulleyR} 0 0 0 \${movX + pulleyR} \${movY}\`}\r
          fill="none"\r
          stroke={theme.colors.textPrimary}\r
          strokeWidth={2.8}\r
        />\r
        <line x1={movX + pulleyR} y1={movY} x2={fixX - pulleyR} y2={fixY} stroke={theme.colors.textPrimary} strokeWidth={2.8} />\r
        <path\r
          d={\`M \${fixX - pulleyR} \${fixY} A \${pulleyR} \${pulleyR} 0 0 1 \${m2X} \${fixY}\`}\r
          fill="none"\r
          stroke={theme.colors.textPrimary}\r
          strokeWidth={2.8}\r
        />\r
        <line x1={m2X} y1={fixY} x2={m2X} y2={m2TopY} stroke={theme.colors.textPrimary} strokeWidth={2.8} />\r
\r
        {/* Hook from movable pulley to load m1 */}\r
        <line x1={movX} y1={movY} x2={movX} y2={m1TopY} stroke={theme.colors.textSecondary} strokeWidth={3.5} />\r
\r
        {renderPulleyWheel(movX, movY, pulleyR, (-s1 / pulleyR) * (180 / Math.PI), theme.colors.textSecondary, theme.colors.background, theme.colors.accent)}\r
        {renderPulleyWheel(fixX, fixY, pulleyR, (s2 / pulleyR) * (180 / Math.PI), theme.colors.textSecondary, theme.colors.background, theme.colors.accent)}\r
\r
        <rect x={movX - blockW / 2} y={m1TopY} width={blockW} height={blockH} rx={8} fill={theme.colors.accent} />\r
        <SvgLatex latex={massLabels[0]} x={movX} y={m1TopY + blockH / 2} fontSize={23} color={theme.colors.textOnAccent} />\r
\r
        <rect x={m2X - blockW / 2} y={m2TopY} width={blockW} height={blockH} rx={8} fill={theme.colors.warning} />\r
        <SvgLatex latex={massLabels[1]} x={m2X} y={m2TopY + blockH / 2} fontSize={23} color={theme.colors.textOnAccent} />\r
\r
        {showForces && (\r
          <g>\r
            {drawForceArrow(anchorX, movY - 26, anchorX, movY - 82, theme.colors.success)}\r
            <SvgLatex latex="\\vec{T}_1" x={anchorX - 24} y={movY - 62} fontSize={19} color={theme.colors.success} halo={halo} />\r
            {drawForceArrow(m2X, m2TopY, m2X, m2TopY - 60, theme.colors.success)}\r
            <SvgLatex latex="\\vec{T}_2" x={m2X + 24} y={m2TopY - 42} fontSize={19} color={theme.colors.success} halo={halo} />\r
          </g>\r
        )}\r
      </svg>\r
    );\r
  }\r
\r
  // 'table-edge': block m1 sliding on horizontal table pulling m2 over corner pulley\r
  const aTable = Math.max(0, ((m2 - frictionCoeff * m1) / Math.max(0.1, m1 + m2)) * g);\r
  const shiftT = Math.min(130, 0.5 * aTable * t * t * 28);\r
  const tableTopY = 260;\r
  const tableRightX = 630;\r
  const edgePulley = {x: tableRightX + 18, y: tableTopY - 18, r: 22};\r
  const m1CenterX = 270 + shiftT;\r
  const m1TopY = tableTopY - blockH;\r
  const ropeY = m1TopY + blockH / 2;\r
  const m2CenterX = edgePulley.x + edgePulley.r;\r
  const m2TopY = tableTopY + 75 + shiftT;\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label={ariaLabel}\r
      style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.typography.fontFamily, ...style}}\r
    >\r
      <defs>\r
        <pattern id={hatchId} width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">\r
          <line x1={0} y1={0} x2={0} y2={10} stroke={theme.colors.textMuted} strokeWidth={1.6} strokeOpacity={0.45} />\r
        </pattern>\r
      </defs>\r
\r
      {/* Table body */}\r
      <rect x={110} y={tableTopY} width={tableRightX - 110} height={height - tableTopY - 60} fill={theme.colors.surfaceElevated} fillOpacity={0.75} stroke={theme.colors.textSecondary} strokeWidth={2.5} />\r
      <rect x={110} y={tableTopY} width={tableRightX - 110} height={12} fill={\`url(#\${hatchId})\`} />\r
\r
      {/* Bracket & rope */}\r
      <line x1={tableRightX} y1={tableTopY} x2={edgePulley.x} y2={edgePulley.y} stroke={theme.colors.textSecondary} strokeWidth={5} />\r
      <line x1={m1CenterX + blockW / 2} y1={ropeY} x2={edgePulley.x} y2={edgePulley.y - edgePulley.r} stroke={theme.colors.textPrimary} strokeWidth={2.6} />\r
      <line x1={m2CenterX} y1={edgePulley.y} x2={m2CenterX} y2={m2TopY} stroke={theme.colors.textPrimary} strokeWidth={2.6} />\r
\r
      {renderPulleyWheel(edgePulley.x, edgePulley.y, edgePulley.r, (shiftT / edgePulley.r) * (180 / Math.PI), theme.colors.textSecondary, theme.colors.background, theme.colors.accent)}\r
\r
      {/* Block m1 */}\r
      <rect x={m1CenterX - blockW / 2} y={m1TopY} width={blockW} height={blockH} rx={8} fill={theme.colors.accent} />\r
      <SvgLatex latex={massLabels[0]} x={m1CenterX} y={m1TopY + blockH / 2} fontSize={23} color={theme.colors.textOnAccent} />\r
\r
      {/* Block m2 */}\r
      <rect x={m2CenterX - blockW / 2} y={m2TopY} width={blockW} height={blockH} rx={8} fill={theme.colors.warning} />\r
      <SvgLatex latex={massLabels[1]} x={m2CenterX} y={m2TopY + blockH / 2} fontSize={23} color={theme.colors.textOnAccent} />\r
\r
      {showForces && (\r
        <g>\r
          {drawForceArrow(m1CenterX + blockW / 2, ropeY, m1CenterX + blockW / 2 + 64, ropeY, theme.colors.success)}\r
          <SvgLatex latex="\\vec{T}" x={m1CenterX + blockW / 2 + 42} y={ropeY - 22} fontSize={20} color={theme.colors.success} halo={halo} />\r
          {frictionCoeff > 0 && (\r
            <>\r
              {drawForceArrow(m1CenterX, tableTopY - 8, m1CenterX - 52, tableTopY - 8, theme.colors.seriesPalette[1] ?? theme.colors.accent)}\r
              <SvgLatex latex="\\vec{F}_{ms}" x={m1CenterX - 36} y={tableTopY + 24} fontSize={19} color={theme.colors.seriesPalette[1] ?? theme.colors.accent} halo={halo} />\r
            </>\r
          )}\r
          {drawForceArrow(m2CenterX, m2TopY, m2CenterX, m2TopY - 62, theme.colors.success)}\r
          <SvgLatex latex="\\vec{T}" x={m2CenterX + 24} y={m2TopY - 40} fontSize={20} color={theme.colors.success} halo={halo} />\r
          {drawForceArrow(m2CenterX, m2TopY + blockH, m2CenterX, m2TopY + blockH + 68, theme.colors.danger)}\r
          <SvgLatex latex="\\vec{P}_2" x={m2CenterX + 24} y={m2TopY + blockH + 46} fontSize={20} color={theme.colors.danger} halo={halo} />\r
        </g>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};