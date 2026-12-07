var e=`import React, {useContext} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface CollisionTrackProps {\r
  collisionType?: 'elastic' | 'inelastic';\r
  m1?: number;\r
  m2?: number;\r
  v1?: number;\r
  v2?: number;\r
  x1Initial?: number;\r
  x2Initial?: number;\r
  massLabels?: [string, string];\r
  showMomentumBar?: boolean;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  pixelsPerMeter?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const drawVelArrow = (\r
  x1: number,\r
  y1: number,\r
  signedLenPx: number,\r
  color: string,\r
  latex: string,\r
  halo: boolean\r
) => {\r
  if (Math.abs(signedLenPx) < 8) return null;\r
  const x2 = x1 + signedLenPx;\r
  const dir = Math.sign(signedLenPx);\r
  return (\r
    <g>\r
      <line x1={x1} y1={y1} x2={x2} y2={y1} stroke={color} strokeWidth={3.6} strokeLinecap="round" />\r
      <polygon\r
        points={\`\${x2},\${y1} \${x2 - dir * 11},\${y1 - 6} \${x2 - dir * 11},\${y1 + 6}\`}\r
        fill={color}\r
      />\r
      <SvgLatex\r
        latex={latex}\r
        x={(x1 + x2) / 2}\r
        y={y1 - 24}\r
        fontSize={21}\r
        color={color}\r
        halo={halo}\r
      />\r
    </g>\r
  );\r
};\r
\r
export const CollisionTrack: React.FC<CollisionTrackProps> = ({\r
  collisionType = 'elastic',\r
  m1 = 2.0,\r
  m2 = 1.2,\r
  v1 = 2.4,\r
  v2 = -1.2,\r
  x1Initial = -2.6,\r
  x2Initial = 2.2,\r
  massLabels = ['m_1', 'm_2'],\r
  showMomentumBar = true,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1040,\r
  height = 580,\r
  pixelsPerMeter = 100,\r
  ariaLabel = '1D momentum conservation collision track',\r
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
  const blockW1 = 72;\r
  const blockW2 = 64;\r
  const blockH = 60;\r
  const halfContactMeters = (blockW1 + blockW2) / (2 * pixelsPerMeter);\r
\r
  const relApproach = v1 - v2;\r
  const initialGap = x2Initial - x1Initial - halfContactMeters;\r
  const hasCollision = relApproach > 1e-4 && initialGap > 0;\r
  const tCol = hasCollision ? initialGap / relApproach : Infinity;\r
\r
  let v1After = v1;\r
  let v2After = v2;\r
  if (collisionType === 'inelastic') {\r
    const vCommon = (m1 * v1 + m2 * v2) / Math.max(0.05, m1 + m2);\r
    v1After = vCommon;\r
    v2After = vCommon;\r
  } else {\r
    const sumM = Math.max(0.05, m1 + m2);\r
    v1After = ((m1 - m2) * v1 + 2 * m2 * v2) / sumM;\r
    v2After = ((m2 - m1) * v2 + 2 * m1 * v1) / sumM;\r
  }\r
\r
  let x1 = x1Initial + v1 * t;\r
  let x2 = x2Initial + v2 * t;\r
  let curV1 = v1;\r
  let curV2 = v2;\r
  let afterCollision = false;\r
\r
  if (t >= tCol) {\r
    afterCollision = true;\r
    const dt = t - tCol;\r
    const x1Col = x1Initial + v1 * tCol;\r
    const x2Col = x2Initial + v2 * tCol;\r
    x1 = x1Col + v1After * dt;\r
    x2 = x2Col + v2After * dt;\r
    curV1 = v1After;\r
    curV2 = v2After;\r
  }\r
\r
  const trackY = height * 0.56;\r
  const ox = width * 0.5;\r
  const toX = (mx: number) => ox + mx * pixelsPerMeter;\r
  const x1Px = toX(x1);\r
  const x2Px = toX(x2);\r
\r
  const pTotal = m1 * curV1 + m2 * curV2;\r
  const flashDt = t - tCol;\r
  const showFlash = afterCollision && flashDt >= 0 && flashDt < 0.28;\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label={ariaLabel}\r
      style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.typography.fontFamily, ...style}}\r
    >\r
      {/* Frictionless air track */}\r
      <line\r
        x1={48}\r
        y1={trackY}\r
        x2={width - 48}\r
        y2={trackY}\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={4}\r
        strokeLinecap="round"\r
      />\r
      <rect\r
        x={48}\r
        y={trackY}\r
        width={width - 96}\r
        height={12}\r
        rx={4}\r
        fill={theme.colors.surfaceElevated}\r
      />\r
\r
      {/* Collision shock ring */}\r
      {showFlash && (\r
        <circle\r
          cx={(x1Px + x2Px) / 2}\r
          cy={trackY - blockH / 2}\r
          r={18 + flashDt * 120}\r
          fill="none"\r
          stroke={theme.colors.danger}\r
          strokeOpacity={Math.max(0, 1 - flashDt / 0.28)}\r
          strokeWidth={3.5}\r
        />\r
      )}\r
\r
      {/* Block 1 */}\r
      <rect\r
        x={x1Px - blockW1 / 2}\r
        y={trackY - blockH}\r
        width={blockW1}\r
        height={blockH}\r
        rx={8}\r
        fill={theme.colors.accent}\r
      />\r
      <SvgLatex\r
        latex={massLabels[0]}\r
        x={x1Px}\r
        y={trackY - blockH / 2}\r
        fontSize={23}\r
        color={theme.colors.textOnAccent}\r
      />\r
      {drawVelArrow(\r
        x1Px,\r
        trackY - blockH - 22,\r
        curV1 * 48,\r
        theme.colors.accent,\r
        afterCollision ? "\\\\vec{v}_1'" : '\\\\vec{v}_1',\r
        halo\r
      )}\r
\r
      {/* Block 2 */}\r
      <rect\r
        x={x2Px - blockW2 / 2}\r
        y={trackY - blockH}\r
        width={blockW2}\r
        height={blockH}\r
        rx={8}\r
        fill={theme.colors.warning}\r
      />\r
      <SvgLatex\r
        latex={massLabels[1]}\r
        x={x2Px}\r
        y={trackY - blockH / 2}\r
        fontSize={23}\r
        color={theme.colors.textOnAccent}\r
      />\r
      {drawVelArrow(\r
        x2Px,\r
        trackY - blockH - 52,\r
        curV2 * 48,\r
        theme.colors.warning,\r
        afterCollision ? "\\\\vec{v}_2'" : '\\\\vec{v}_2',\r
        halo\r
      )}\r
\r
      {/* Momentum conservation summary card */}\r
      {showMomentumBar && (\r
        <g transform={\`translate(\${width / 2 - 330}, \${height - 132})\`}>\r
          <rect\r
            x={0}\r
            y={0}\r
            width={660}\r
            height={78}\r
            rx={12}\r
            fill={theme.colors.surfaceOverlay}\r
            stroke={theme.colors.border}\r
            strokeWidth={1.8}\r
          />\r
          <SvgLatex\r
            latex={\`\\\\vec{p}_1 + \\\\vec{p}_2 = \${(m1 * curV1).toFixed(2)} + (\${(m2 * curV2).toFixed(2)}) = \${pTotal.toFixed(2)}\\\\,\\\\text{kg}\\\\cdot\\\\text{m/s}\`}\r
            x={330}\r
            y={39}\r
            fontSize={21}\r
            color={afterCollision ? theme.colors.success : theme.colors.textPrimary}\r
            boxWidth={620}\r
          />\r
        </g>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};