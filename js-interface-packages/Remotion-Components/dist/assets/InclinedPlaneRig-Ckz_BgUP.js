var e=`import React, {useContext} from 'react';\r
import {spring} from 'remotion';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useSvgId, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface InclinedPlaneRigProps {\r
  angleDeg: number;\r
  baseLength?: number;\r
  baseOrigin?: [number, number];\r
  /** Normalized position along the slope from bottom (0) to top (1) */\r
  massPosition?: number | ((t: number) => number);\r
  blockSize?: number;\r
  blockLabel?: string;\r
  showForceDiagram?: boolean;\r
  frictionCoeff?: number;\r
  pulleyAtTop?: boolean;\r
  hangingMassLabel?: string;\r
  tensionLabel?: string;\r
  angleLabel?: string;\r
  color?: string;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  pixelsPerMeter?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const renderVector = (\r
  x1: number,\r
  y1: number,\r
  x2: number,\r
  y2: number,\r
  color: string,\r
  strokeWidth = 3.5,\r
  headSize = 12\r
) => {\r
  const len = Math.hypot(x2 - x1, y2 - y1);\r
  if (len < 3) return null;\r
  const ang = Math.atan2(y2 - y1, x2 - x1);\r
  const head = Math.min(headSize, len * 0.45);\r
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
export const InclinedPlaneRig: React.FC<InclinedPlaneRigProps> = ({\r
  angleDeg,\r
  baseLength = 5.4,\r
  baseOrigin = [0, 0],\r
  massPosition = 0.56,\r
  blockSize = 58,\r
  blockLabel = 'm',\r
  showForceDiagram = true,\r
  frictionCoeff,\r
  pulleyAtTop = false,\r
  hangingMassLabel = 'm_2',\r
  tensionLabel = '\\\\vec{T}',\r
  angleLabel = '\\\\alpha',\r
  color,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1040,\r
  height = 660,\r
  pixelsPerMeter = 105,\r
  ariaLabel = 'Inclined plane mechanics diagram',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const stageCtx = useContext(PhysicsContext);\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const hatchId = useSvgId('incline-hatch');\r
\r
  const effectivePpm = stageCtx ? stageCtx.pixelsPerMeter : pixelsPerMeter;\r
  const timeScale = stageCtx ? stageCtx.timeScale : 1;\r
  const toSvgX = stageCtx\r
    ? stageCtx.toSvgX\r
    : (mx: number) => width * 0.16 + mx * effectivePpm;\r
  const toSvgY = stageCtx\r
    ? stageCtx.toSvgY\r
    : (my: number) => height * 0.8 - my * effectivePpm;\r
\r
  const clampedDeg = Math.max(8, Math.min(72, angleDeg));\r
  const alpha = (clampedDeg * Math.PI) / 180;\r
  const basePx = baseLength * effectivePpm;\r
  const heightPx = basePx * Math.tan(alpha);\r
  const slopePx = basePx / Math.cos(alpha);\r
\r
  const ax = toSvgX(baseOrigin[0]);\r
  const ay = toSvgY(baseOrigin[1]);\r
  const bx = ax + basePx;\r
  const by = ay;\r
  const cx = bx;\r
  const cy = by - heightPx;\r
\r
  // Tangent up the slope (A -> C) and outward normal (up-left)\r
  const tx = Math.cos(alpha);\r
  const ty = -Math.sin(alpha);\r
  const nx = -Math.sin(alpha);\r
  const ny = -Math.cos(alpha);\r
\r
  const localFrame = Math.max(0, frame - delayFrames);\r
  const t = (localFrame / fps) * timeScale;\r
  const forceProgress = spring({\r
    frame: Math.max(0, localFrame - 8),\r
    fps,\r
    config: {damping: 18, stiffness: 130},\r
  });\r
\r
  const sRaw = typeof massPosition === 'function' ? massPosition(t) : massPosition;\r
  const sRatio = Math.max(0.14, Math.min(0.84, sRaw));\r
  const sDist = sRatio * slopePx;\r
\r
  const contactX = ax + tx * sDist;\r
  const contactY = ay + ty * sDist;\r
  const blockCx = contactX + nx * (blockSize / 2);\r
  const blockCy = contactY + ny * (blockSize / 2);\r
\r
  const blockColor = color ?? theme.colors.accent;\r
  const pLen = 120 * forceProgress;\r
  const pxLen = pLen * Math.sin(alpha);\r
  const pyLen = pLen * Math.cos(alpha);\r
\r
  // Vector tips from block center\r
  const pTip = {x: blockCx, y: blockCy + pLen};\r
  const pxTip = {x: blockCx - tx * pxLen, y: blockCy - ty * pxLen};\r
  const pyTip = {x: blockCx - nx * pyLen, y: blockCy - ny * pyLen};\r
  const nTip = {x: blockCx + nx * pyLen, y: blockCy + ny * pyLen};\r
\r
  const mu = frictionCoeff ?? 0;\r
  const fmsLen = mu > 0 ? Math.min(pLen * 0.9, pyLen * mu * 1.45) : 0;\r
  const fmsTip = {x: blockCx + tx * fmsLen, y: blockCy + ty * fmsLen};\r
\r
  // Pulley geometry at vertex C\r
  const pulleyR = 20;\r
  const pulleyCenter = {\r
    x: cx + nx * (pulleyR * 0.72) + tx * 8,\r
    y: cy + ny * (pulleyR * 0.72) + ty * 8,\r
  };\r
  const ropeSlopeAttach = {\r
    x: blockCx + tx * (blockSize / 2),\r
    y: blockCy + ty * (blockSize / 2),\r
  };\r
  const pulleySlopeRim = {\r
    x: pulleyCenter.x + nx * pulleyR,\r
    y: pulleyCenter.y + ny * pulleyR,\r
  };\r
  const pulleyRightRim = {\r
    x: pulleyCenter.x + pulleyR,\r
    y: pulleyCenter.y,\r
  };\r
  const hangDropPx = Math.max(85, heightPx * 0.42 + (0.6 - sRatio) * slopePx * 0.45);\r
  const hangSize = 46;\r
  const hangTopY = pulleyRightRim.y + hangDropPx;\r
\r
  const angleArcR = Math.min(62, slopePx * 0.22);\r
  const arcEndX = ax + angleArcR * Math.cos(alpha);\r
  const arcEndY = ay - angleArcR * Math.sin(alpha);\r
  const midAlpha = alpha / 2;\r
\r
  const innerContent = (\r
    <g style={stageCtx ? style : undefined}>\r
      <defs>\r
        <pattern\r
          id={hatchId}\r
          width={10}\r
          height={10}\r
          patternUnits="userSpaceOnUse"\r
          patternTransform="rotate(45)"\r
        >\r
          <line\r
            x1={0}\r
            y1={0}\r
            x2={0}\r
            y2={10}\r
            stroke={theme.colors.textMuted}\r
            strokeWidth={1.5}\r
            strokeOpacity={0.45}\r
          />\r
        </pattern>\r
      </defs>\r
\r
      {/* Ground hatching */}\r
      <rect x={ax - 32} y={by} width={basePx + 110} height={12} fill={\`url(#\${hatchId})\`} />\r
      <line\r
        x1={ax - 32}\r
        y1={by}\r
        x2={ax + basePx + 78}\r
        y2={by}\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={2.5}\r
      />\r
\r
      {/* Wedge body */}\r
      <polygon\r
        points={\`\${ax},\${ay} \${bx},\${by} \${cx},\${cy}\`}\r
        fill={theme.colors.surfaceElevated}\r
        fillOpacity={0.85}\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={3.2}\r
        strokeLinejoin="round"\r
      />\r
\r
      {/* Right angle mark at B */}\r
      <polyline\r
        points={\`\${bx - 16},\${by} \${bx - 16},\${by - 16} \${bx},\${by - 16}\`}\r
        fill="none"\r
        stroke={theme.colors.textMuted}\r
        strokeWidth={1.8}\r
      />\r
\r
      {/* Incline angle arc at A */}\r
      <path\r
        d={\`M \${ax + angleArcR} \${ay} A \${angleArcR} \${angleArcR} 0 0 0 \${arcEndX.toFixed(2)} \${arcEndY.toFixed(2)}\`}\r
        fill="none"\r
        stroke={theme.colors.accent}\r
        strokeWidth={2.2}\r
      />\r
      {angleLabel && (\r
        <SvgLatex\r
          latex={angleLabel}\r
          x={ax + (angleArcR + 22) * Math.cos(midAlpha)}\r
          y={ay - (angleArcR + 22) * Math.sin(midAlpha)}\r
          fontSize={22}\r
          color={theme.colors.accent}\r
          halo={halo}\r
        />\r
      )}\r
\r
      {/* Optional top pulley + hanging mass */}\r
      {pulleyAtTop && (\r
        <g>\r
          {/* Bracket from C to pulley center */}\r
          <line\r
            x1={cx}\r
            y1={cy}\r
            x2={pulleyCenter.x}\r
            y2={pulleyCenter.y}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={4}\r
            strokeLinecap="round"\r
          />\r
          {/* Rope */}\r
          <line\r
            x1={ropeSlopeAttach.x}\r
            y1={ropeSlopeAttach.y}\r
            x2={pulleySlopeRim.x}\r
            y2={pulleySlopeRim.y}\r
            stroke={theme.colors.textPrimary}\r
            strokeWidth={2.4}\r
          />\r
          <line\r
            x1={pulleyRightRim.x}\r
            y1={pulleyRightRim.y}\r
            x2={pulleyRightRim.x}\r
            y2={hangTopY}\r
            stroke={theme.colors.textPrimary}\r
            strokeWidth={2.4}\r
          />\r
          {/* Pulley wheel */}\r
          <circle\r
            cx={pulleyCenter.x}\r
            cy={pulleyCenter.y}\r
            r={pulleyR}\r
            fill={theme.colors.background}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={3.5}\r
          />\r
          <circle cx={pulleyCenter.x} cy={pulleyCenter.y} r={4} fill={theme.colors.accent} />\r
          {/* Hanging mass */}\r
          <rect\r
            x={pulleyRightRim.x - hangSize / 2}\r
            y={hangTopY}\r
            width={hangSize}\r
            height={hangSize}\r
            rx={6}\r
            fill={theme.colors.warning}\r
          />\r
          {hangingMassLabel && (\r
            <SvgLatex\r
              latex={hangingMassLabel}\r
              x={pulleyRightRim.x}\r
              y={hangTopY + hangSize / 2}\r
              fontSize={21}\r
              color={theme.colors.textOnAccent}\r
              boxWidth={hangSize}\r
              boxHeight={hangSize}\r
            />\r
          )}\r
        </g>\r
      )}\r
\r
      {/* Block on incline */}\r
      <g transform={\`rotate(\${-clampedDeg} \${blockCx} \${blockCy})\`}>\r
        <rect\r
          x={blockCx - blockSize / 2}\r
          y={blockCy - blockSize / 2}\r
          width={blockSize}\r
          height={blockSize}\r
          rx={7}\r
          fill={blockColor}\r
        />\r
      </g>\r
      {blockLabel && (\r
        <SvgLatex\r
          latex={blockLabel}\r
          x={blockCx}\r
          y={blockCy}\r
          fontSize={23}\r
          color={theme.colors.textOnAccent}\r
          boxWidth={blockSize}\r
          boxHeight={blockSize}\r
        />\r
      )}\r
\r
      {/* Force decomposition diagram */}\r
      {showForceDiagram && forceProgress > 0.05 && (\r
        <g opacity={forceProgress}>\r
          {/* Dashed decomposition rectangle from P to Px and Py */}\r
          <line\r
            x1={pTip.x}\r
            y1={pTip.y}\r
            x2={pxTip.x}\r
            y2={pxTip.y}\r
            stroke={theme.colors.textMuted}\r
            strokeWidth={2}\r
            strokeDasharray="6 5"\r
          />\r
          <line\r
            x1={pTip.x}\r
            y1={pTip.y}\r
            x2={pyTip.x}\r
            y2={pyTip.y}\r
            stroke={theme.colors.textMuted}\r
            strokeWidth={2}\r
            strokeDasharray="6 5"\r
          />\r
\r
          {/* Px and Py component arrows */}\r
          {renderVector(blockCx, blockCy, pxTip.x, pxTip.y, theme.colors.warning, 3.2, 11)}\r
          <SvgLatex\r
            latex="\\vec{P}_x"\r
            x={pxTip.x - tx * 22 + nx * 16}\r
            y={pxTip.y - ty * 22 + ny * 16}\r
            fontSize={20}\r
            color={theme.colors.warning}\r
            halo={halo}\r
          />\r
\r
          {renderVector(blockCx, blockCy, pyTip.x, pyTip.y, theme.colors.warning, 3.2, 11)}\r
          <SvgLatex\r
            latex="\\vec{P}_y"\r
            x={pyTip.x - nx * 22 + tx * 20}\r
            y={pyTip.y - ny * 22 + ty * 20}\r
            fontSize={20}\r
            color={theme.colors.warning}\r
            halo={halo}\r
          />\r
\r
          {/* Gravity P */}\r
          {renderVector(blockCx, blockCy, pTip.x, pTip.y, theme.colors.danger, 4.2, 13)}\r
          <SvgLatex\r
            latex="\\vec{P}"\r
            x={pTip.x + 18}\r
            y={pTip.y + 8}\r
            fontSize={24}\r
            color={theme.colors.danger}\r
            halo={halo}\r
          />\r
\r
          {/* Normal force N */}\r
          {renderVector(blockCx, blockCy, nTip.x, nTip.y, theme.colors.success, 4.2, 13)}\r
          <SvgLatex\r
            latex="\\vec{N}"\r
            x={nTip.x + nx * 24 - 14}\r
            y={nTip.y + ny * 24}\r
            fontSize={24}\r
            color={theme.colors.success}\r
            halo={halo}\r
          />\r
\r
          {/* Optional friction force Fms */}\r
          {mu > 0 && fmsLen > 8 && (\r
            <>\r
              {renderVector(blockCx, blockCy, fmsTip.x, fmsTip.y, theme.colors.seriesPalette[1] ?? theme.colors.accent, 3.8, 12)}\r
              <SvgLatex\r
                latex="\\vec{F}_{ms}"\r
                x={fmsTip.x + tx * 20 + nx * 18}\r
                y={fmsTip.y + ty * 20 + ny * 18}\r
                fontSize={21}\r
                color={theme.colors.seriesPalette[1] ?? theme.colors.accent}\r
                halo={halo}\r
              />\r
            </>\r
          )}\r
\r
          {/* Optional tension vector when pulley is enabled */}\r
          {pulleyAtTop && (\r
            <>\r
              {renderVector(\r
                blockCx,\r
                blockCy,\r
                blockCx + tx * (pLen * 0.72),\r
                blockCy + ty * (pLen * 0.72),\r
                theme.colors.accent,\r
                3.8,\r
                12\r
              )}\r
              <SvgLatex\r
                latex={tensionLabel}\r
                x={blockCx + tx * (pLen * 0.72) + nx * 20}\r
                y={blockCy + ty * (pLen * 0.72) + ny * 20}\r
                fontSize={22}\r
                color={theme.colors.accent}\r
                halo={halo}\r
              />\r
            </>\r
          )}\r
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