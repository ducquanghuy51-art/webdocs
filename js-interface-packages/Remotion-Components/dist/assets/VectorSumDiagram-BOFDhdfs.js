var e=`import React, {useContext} from 'react';\r
import {spring} from 'remotion';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface VectorSumItem {\r
  id?: string;\r
  fx: number;\r
  fy: number;\r
  label?: string;\r
  color?: string;\r
}\r
\r
export interface VectorSumDiagramProps {\r
  origin?: [number, number];\r
  vectors: VectorSumItem[];\r
  resultantLabel?: string;\r
  resultantColor?: string;\r
  mode?: 'parallelogram' | 'polygon';\r
  scale?: number;\r
  showComponents?: boolean;\r
  showResultant?: boolean;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  staggerFrames?: number;\r
  width?: number;\r
  height?: number;\r
  pixelsPerMeter?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const drawArrowSegment = (\r
  x1: number,\r
  y1: number,\r
  x2: number,\r
  y2: number,\r
  color: string,\r
  strokeWidth: number,\r
  headSize = 14\r
) => {\r
  const len = Math.hypot(x2 - x1, y2 - y1);\r
  if (len < 2) {\r
    return null;\r
  }\r
  const angle = Math.atan2(y2 - y1, x2 - x1);\r
  const actualHead = Math.min(headSize, len * 0.45);\r
  const tipLeftX = x2 - actualHead * Math.cos(angle - Math.PI / 6);\r
  const tipLeftY = y2 - actualHead * Math.sin(angle - Math.PI / 6);\r
  const tipRightX = x2 - actualHead * Math.cos(angle + Math.PI / 6);\r
  const tipRightY = y2 - actualHead * Math.sin(angle + Math.PI / 6);\r
\r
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
        points={\`\${x2},\${y2} \${tipLeftX},\${tipLeftY} \${tipRightX},\${tipRightY}\`}\r
        fill={color}\r
      />\r
    </>\r
  );\r
};\r
\r
export const VectorSumDiagram: React.FC<VectorSumDiagramProps> = ({\r
  origin = [0, 0],\r
  vectors,\r
  resultantLabel = '\\\\vec{F}_{hl}',\r
  resultantColor,\r
  mode = 'parallelogram',\r
  scale = 1,\r
  showComponents = false,\r
  showResultant = true,\r
  halo = true,\r
  delayFrames = 0,\r
  staggerFrames = 14,\r
  width = 860,\r
  height = 580,\r
  pixelsPerMeter = 80,\r
  ariaLabel = 'Force vector addition diagram',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const stageCtx = useContext(PhysicsContext);\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const effectivePpm = stageCtx ? stageCtx.pixelsPerMeter : pixelsPerMeter;\r
  const toSvgX = stageCtx\r
    ? stageCtx.toSvgX\r
    : (mx: number) => width * 0.28 + mx * effectivePpm;\r
  const toSvgY = stageCtx\r
    ? stageCtx.toSvgY\r
    : (my: number) => height * 0.66 - my * effectivePpm;\r
\r
  const ox = toSvgX(origin[0]);\r
  const oy = toSvgY(origin[1]);\r
\r
  const defaultPalette = [\r
    theme.colors.accent,\r
    theme.colors.warning,\r
    theme.colors.success,\r
    theme.colors.seriesPalette[1] ?? theme.colors.danger,\r
  ];\r
  const resolvedResultantColor = resultantColor ?? theme.colors.danger;\r
\r
  const totalFx = vectors.reduce((acc, v) => acc + v.fx, 0);\r
  const totalFy = vectors.reduce((acc, v) => acc + v.fy, 0);\r
  const resEndX = toSvgX(origin[0] + totalFx * scale);\r
  const resEndY = toSvgY(origin[1] + totalFy * scale);\r
\r
  const guideDelay = delayFrames + vectors.length * staggerFrames;\r
  const guideProgress = spring({\r
    frame: Math.max(0, frame - guideDelay),\r
    fps,\r
    config: {damping: 20, stiffness: 120},\r
  });\r
  const resultantProgress = spring({\r
    frame: Math.max(0, frame - (guideDelay + 10)),\r
    fps,\r
    config: {damping: 17, stiffness: 130},\r
  });\r
\r
  // Precompute polygon chain points in meters\r
  let accX = origin[0];\r
  let accY = origin[1];\r
  const polygonSteps = vectors.map((vec) => {\r
    const start: [number, number] = [accX, accY];\r
    accX += vec.fx * scale;\r
    accY += vec.fy * scale;\r
    const end: [number, number] = [accX, accY];\r
    return {start, end};\r
  });\r
\r
  const resDx = resEndX - ox;\r
  const resDy = resEndY - oy;\r
  const resCurX = ox + resDx * resultantProgress;\r
  const resCurY = oy + resDy * resultantProgress;\r
  const resAngle = Math.atan2(resDy, resDx);\r
\r
  const innerContent = (\r
    <g style={stageCtx ? style : undefined}>\r
      {/* Optional dashed projections of resultant onto axes */}\r
      {showComponents && resultantProgress > 0.05 && (\r
        <g opacity={resultantProgress * 0.85}>\r
          <line\r
            x1={ox}\r
            y1={oy}\r
            x2={resCurX}\r
            y2={oy}\r
            stroke={theme.colors.textMuted}\r
            strokeWidth={2}\r
            strokeDasharray="6 5"\r
          />\r
          <line\r
            x1={resCurX}\r
            y1={oy}\r
            x2={resCurX}\r
            y2={resCurY}\r
            stroke={theme.colors.textMuted}\r
            strokeWidth={2}\r
            strokeDasharray="6 5"\r
          />\r
        </g>\r
      )}\r
\r
      {/* Parallelogram construction guide lines */}\r
      {mode === 'parallelogram' && vectors.length >= 2 && guideProgress > 0.02 && (\r
        <g opacity={guideProgress * 0.85}>\r
          {vectors.map((vec, idx) => {\r
            const tipX = toSvgX(origin[0] + vec.fx * scale);\r
            const tipY = toSvgY(origin[1] + vec.fy * scale);\r
            const gx2 = tipX + (resEndX - tipX) * guideProgress;\r
            const gy2 = tipY + (resEndY - tipY) * guideProgress;\r
            return (\r
              <line\r
                key={\`guide-\${vec.id ?? idx}\`}\r
                x1={tipX}\r
                y1={tipY}\r
                x2={gx2}\r
                y2={gy2}\r
                stroke={theme.colors.textMuted}\r
                strokeWidth={2.2}\r
                strokeDasharray="7 6"\r
              />\r
            );\r
          })}\r
        </g>\r
      )}\r
\r
      {/* Input vectors */}\r
      {vectors.map((vec, idx) => {\r
        const vecProgress = spring({\r
          frame: Math.max(0, frame - delayFrames - idx * staggerFrames),\r
          fps,\r
          config: {damping: 18, stiffness: 130},\r
        });\r
        const color = vec.color ?? defaultPalette[idx % defaultPalette.length];\r
        const startM = mode === 'polygon' ? polygonSteps[idx].start : origin;\r
        const endM =\r
          mode === 'polygon'\r
            ? polygonSteps[idx].end\r
            : ([origin[0] + vec.fx * scale, origin[1] + vec.fy * scale] as [number, number]);\r
\r
        const sx = toSvgX(startM[0]);\r
        const sy = toSvgY(startM[1]);\r
        const tx = toSvgX(endM[0]);\r
        const ty = toSvgY(endM[1]);\r
        const curX = sx + (tx - sx) * vecProgress;\r
        const curY = sy + (ty - sy) * vecProgress;\r
\r
        const angle = Math.atan2(ty - sy, tx - sx);\r
        const nx = -Math.sin(angle);\r
        const ny = Math.cos(angle);\r
        const sideSign = idx % 2 === 0 ? -1 : 1;\r
\r
        return (\r
          <g key={\`vec-\${vec.id ?? idx}\`} opacity={vecProgress > 0.02 ? 1 : 0}>\r
            {drawArrowSegment(sx, sy, curX, curY, color, 4, 13)}\r
            {vec.label && (\r
              <SvgLatex\r
                latex={vec.label}\r
                x={(sx + curX) / 2 + nx * 26 * sideSign}\r
                y={(sy + curY) / 2 + ny * 26 * sideSign}\r
                fontSize={24}\r
                color={color}\r
                opacity={vecProgress}\r
                halo={halo}\r
              />\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Resultant vector */}\r
      {showResultant && vectors.length > 0 && resultantProgress > 0.02 && (\r
        <g opacity={resultantProgress > 0.02 ? 1 : 0}>\r
          {drawArrowSegment(ox, oy, resCurX, resCurY, resolvedResultantColor, 5.2, 16)}\r
          {resultantLabel && (\r
            <SvgLatex\r
              latex={resultantLabel}\r
              x={resCurX + Math.cos(resAngle) * 28}\r
              y={resCurY + Math.sin(resAngle) * 28}\r
              fontSize={26}\r
              color={resolvedResultantColor}\r
              opacity={resultantProgress}\r
              halo={halo}\r
            />\r
          )}\r
        </g>\r
      )}\r
\r
      {/* Point of application */}\r
      <circle\r
        cx={ox}\r
        cy={oy}\r
        r={5.5}\r
        fill={theme.colors.background}\r
        stroke={theme.colors.textPrimary}\r
        strokeWidth={2.5}\r
      />\r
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