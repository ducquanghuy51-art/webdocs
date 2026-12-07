var e=`import React, {useContext} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface RlcPhasorProps {\r
  ur: number | ((t: number) => number);\r
  ul: number | ((t: number) => number);\r
  uc: number | ((t: number) => number);\r
  mode?: 'origin' | 'polygon';\r
  currentLabel?: string;\r
  urLabel?: string;\r
  ulLabel?: string;\r
  ucLabel?: string;\r
  uTotalLabel?: string;\r
  phaseLabel?: string;\r
  showResonanceBadge?: boolean;\r
  showProjections?: boolean;\r
  scalePxPerUnit?: number;\r
  origin?: [number, number];\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const drawRlcArrow = (\r
  x1: number,\r
  y1: number,\r
  x2: number,\r
  y2: number,\r
  color: string,\r
  strokeWidth = 3.8,\r
  headSize = 13\r
) => {\r
  const len = Math.hypot(x2 - x1, y2 - y1);\r
  if (len < 3) return null;\r
  const ang = Math.atan2(y2 - y1, x2 - x1);\r
  const head = Math.min(headSize, len * 0.42);\r
  return (\r
    <>\r
      <line\r
        x1={x1}\r
        y1={y1}\r
        x2={x2}\r
        y2={y2}\r
        stroke={color}\r
        strokeWidth={strokeWidth}\r
        strokeLinecap="round"\r
      />\r
      <polygon\r
        points={\`\${x2},\${y2} \${x2 - head * Math.cos(ang - Math.PI / 6)},\${y2 - head * Math.sin(ang - Math.PI / 6)} \${x2 - head * Math.cos(ang + Math.PI / 6)},\${y2 - head * Math.sin(ang + Math.PI / 6)}\`}\r
        fill={color}\r
      />\r
    </>\r
  );\r
};\r
\r
export const RlcPhasor: React.FC<RlcPhasorProps> = ({\r
  ur,\r
  ul,\r
  uc,\r
  mode = 'origin',\r
  currentLabel = '\\\\vec{I}',\r
  urLabel = '\\\\vec{U}_R',\r
  ulLabel = '\\\\vec{U}_L',\r
  ucLabel = '\\\\vec{U}_C',\r
  uTotalLabel = '\\\\vec{U}',\r
  phaseLabel = '\\\\varphi',\r
  showResonanceBadge = true,\r
  showProjections = true,\r
  scalePxPerUnit = 2.4,\r
  origin,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 860,\r
  height = 600,\r
  ariaLabel = 'AC RLC phasor diagram',\r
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
  const evalVal = (v: number | ((tau: number) => number)) =>\r
    Math.max(0, typeof v === 'function' ? v(t) : v);\r
\r
  const urVal = evalVal(ur);\r
  const ulVal = evalVal(ul);\r
  const ucVal = evalVal(uc);\r
  const ulcVal = ulVal - ucVal;\r
  const uTotal = Math.hypot(urVal, ulcVal);\r
\r
  const ox = origin ? origin[0] : stageCtx ? stageCtx.origin[0] : width * 0.24;\r
  const oy = origin ? origin[1] : stageCtx ? stageCtx.origin[1] : height * 0.52;\r
\r
  const urPx = urVal * scalePxPerUnit;\r
  const ulPx = ulVal * scalePxPerUnit;\r
  const ucPx = ucVal * scalePxPerUnit;\r
  const ulcPx = ulcVal * scalePxPerUnit; // positive means upward in SVG (-y)\r
\r
  const resEndX = ox + urPx;\r
  const resEndY = oy - ulcPx;\r
  const iAxisEndX = ox + Math.max(urPx + 95, 220);\r
\r
  const isResonance = showResonanceBadge && Math.abs(ulcVal) <= Math.max(2, uTotal * 0.03);\r
  const phiRad = Math.atan2(ulcPx, Math.max(1e-4, urPx)); // positive = inductive (upward)\r
\r
  // Phase angle arc\r
  const arcR = Math.min(72, Math.max(28, urPx * 0.42));\r
  const arcEndX = ox + arcR * Math.cos(phiRad);\r
  const arcEndY = oy - arcR * Math.sin(phiRad);\r
  const sweepFlag = phiRad >= 0 ? 0 : 1;\r
\r
  const innerContent = (\r
    <g style={stageCtx ? style : undefined}>\r
      {/* Horizontal current reference axis I */}\r
      <line\r
        x1={ox - 36}\r
        y1={oy}\r
        x2={iAxisEndX}\r
        y2={oy}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.2}\r
        strokeDasharray="6 5"\r
      />\r
      {drawRlcArrow(ox, oy, ox + Math.max(urPx * 0.52, 84), oy, theme.colors.textSecondary, 3.2, 11)}\r
      <SvgLatex\r
        latex={currentLabel}\r
        x={iAxisEndX + 18}\r
        y={oy}\r
        fontSize={24}\r
        color={theme.colors.textSecondary}\r
        halo={halo}\r
      />\r
\r
      {/* Vertical quadrature axis */}\r
      <line\r
        x1={ox}\r
        y1={oy + Math.max(ucPx + 50, 140)}\r
        x2={ox}\r
        y2={oy - Math.max(ulPx + 50, 140)}\r
        stroke={theme.colors.grid}\r
        strokeWidth={1.8}\r
        strokeDasharray="5 5"\r
      />\r
\r
      {mode === 'origin' ? (\r
        <>\r
          {/* UR along +x */}\r
          {drawRlcArrow(ox, oy, ox + urPx, oy, theme.colors.success, 4.2)}\r
          <SvgLatex\r
            latex={urLabel}\r
            x={ox + urPx * 0.56}\r
            y={oy + 26}\r
            fontSize={22}\r
            color={theme.colors.success}\r
            halo={halo}\r
          />\r
\r
          {/* UL straight up */}\r
          {drawRlcArrow(ox, oy, ox, oy - ulPx, theme.colors.accent, 4)}\r
          <SvgLatex\r
            latex={ulLabel}\r
            x={ox - 32}\r
            y={oy - ulPx * 0.65}\r
            fontSize={22}\r
            color={theme.colors.accent}\r
            halo={halo}\r
          />\r
\r
          {/* UC straight down */}\r
          {drawRlcArrow(ox, oy, ox, oy + ucPx, theme.colors.warning, 4)}\r
          <SvgLatex\r
            latex={ucLabel}\r
            x={ox - 32}\r
            y={oy + ucPx * 0.65}\r
            fontSize={22}\r
            color={theme.colors.warning}\r
            halo={halo}\r
          />\r
\r
          {/* Net U_LC if noticeably non-zero */}\r
          {Math.abs(ulcPx) > 8 && (\r
            <>\r
              {drawRlcArrow(ox, oy, ox, oy - ulcPx, theme.colors.seriesPalette[1] ?? theme.colors.accent, 3.4, 11)}\r
              <SvgLatex\r
                latex="\\vec{U}_{LC}"\r
                x={ox - 40}\r
                y={oy - ulcPx * 0.5}\r
                fontSize={19}\r
                color={theme.colors.seriesPalette[1] ?? theme.colors.accent}\r
                halo={halo}\r
              />\r
            </>\r
          )}\r
\r
          {/* Dashed rectangle projections for resultant U */}\r
          {showProjections && Math.abs(ulcPx) > 4 && (\r
            <>\r
              <line\r
                x1={ox + urPx}\r
                y1={oy}\r
                x2={resEndX}\r
                y2={resEndY}\r
                stroke={theme.colors.textMuted}\r
                strokeWidth={2}\r
                strokeDasharray="6 5"\r
              />\r
              <line\r
                x1={ox}\r
                y1={oy - ulcPx}\r
                x2={resEndX}\r
                y2={resEndY}\r
                stroke={theme.colors.textMuted}\r
                strokeWidth={2}\r
                strokeDasharray="6 5"\r
              />\r
            </>\r
          )}\r
        </>\r
      ) : (\r
        <>\r
          {/* Polygon tip-to-tail mode: UR -> UL -> UC */}\r
          {drawRlcArrow(ox, oy, ox + urPx, oy, theme.colors.success, 4.2)}\r
          <SvgLatex\r
            latex={urLabel}\r
            x={ox + urPx * 0.5}\r
            y={oy + 26}\r
            fontSize={22}\r
            color={theme.colors.success}\r
            halo={halo}\r
          />\r
\r
          {drawRlcArrow(ox + urPx, oy, ox + urPx, oy - ulPx, theme.colors.accent, 4)}\r
          <SvgLatex\r
            latex={ulLabel}\r
            x={ox + urPx - 34}\r
            y={oy - ulPx * 0.55}\r
            fontSize={22}\r
            color={theme.colors.accent}\r
            halo={halo}\r
          />\r
\r
          {/* Slight horizontal offset (+8px) for downward UC so it stays distinct from UL */}\r
          {drawRlcArrow(ox + urPx + 8, oy - ulPx, ox + urPx + 8, resEndY, theme.colors.warning, 4)}\r
          <SvgLatex\r
            latex={ucLabel}\r
            x={ox + urPx + 42}\r
            y={(oy - ulPx + resEndY) / 2}\r
            fontSize={22}\r
            color={theme.colors.warning}\r
            halo={halo}\r
          />\r
        </>\r
      )}\r
\r
      {/* Phase angle arc phi between I and U */}\r
      {Math.abs(phiRad) > 0.04 && (\r
        <g>\r
          <path\r
            d={\`M \${ox + arcR} \${oy} A \${arcR} \${arcR} 0 0 \${sweepFlag} \${arcEndX.toFixed(2)} \${arcEndY.toFixed(2)}\`}\r
            fill="none"\r
            stroke={theme.colors.danger}\r
            strokeWidth={2.2}\r
          />\r
          <SvgLatex\r
            latex={phaseLabel}\r
            x={ox + (arcR + 22) * Math.cos(phiRad / 2)}\r
            y={oy - (arcR + 22) * Math.sin(phiRad / 2)}\r
            fontSize={21}\r
            color={theme.colors.danger}\r
            halo={halo}\r
          />\r
        </g>\r
      )}\r
\r
      {/* Resultant voltage vector U */}\r
      {drawRlcArrow(ox, oy, resEndX, resEndY, theme.colors.danger, 4.8, 15)}\r
      <SvgLatex\r
        latex={uTotalLabel}\r
        x={(ox + resEndX) / 2 - Math.sin(phiRad) * 28}\r
        y={(oy + resEndY) / 2 - Math.cos(phiRad) * 24}\r
        fontSize={25}\r
        color={theme.colors.danger}\r
        halo={halo}\r
      />\r
\r
      {/* Origin dot */}\r
      <circle\r
        cx={ox}\r
        cy={oy}\r
        r={5}\r
        fill={theme.colors.background}\r
        stroke={theme.colors.textPrimary}\r
        strokeWidth={2.5}\r
      />\r
\r
      {/* Resonance highlight badge */}\r
      {isResonance && (\r
        <g transform={\`translate(\${ox + urPx + 30}, \${oy - 44})\`}>\r
          <rect\r
            x={0}\r
            y={0}\r
            width={205}\r
            height={38}\r
            rx={8}\r
            fill={theme.colors.success}\r
            fillOpacity={0.18}\r
            stroke={theme.colors.success}\r
            strokeWidth={1.8}\r
          />\r
          <text\r
            x={102}\r
            y={24}\r
            textAnchor="middle"\r
            fill={theme.colors.success}\r
            fontSize={15}\r
            fontWeight={600}\r
            fontFamily={theme.typography.fontFamily}\r
          >\r
            Cộng hưởng (φ = 0)\r
          </text>\r
        </g>\r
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
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      {innerContent}\r
    </svg>\r
  );\r
};\r
`;export{e as default};