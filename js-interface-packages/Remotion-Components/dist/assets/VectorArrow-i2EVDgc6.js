var e=`import React from 'react';\r
import {spring} from 'remotion';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {useCoordinateSystem} from './CoordinateContext';\r
\r
export interface VectorArrowProps {\r
  from: [number, number];\r
  to: [number, number];\r
  color?: string;\r
  strokeWidth?: number;\r
  headSize?: number;\r
  dashed?: boolean;\r
  label?: string;\r
  labelOffset?: number;\r
  halo?: boolean;\r
  delayFrames?: number;\r
}\r
\r
export const VectorArrow: React.FC<VectorArrowProps> = ({\r
  from,\r
  to,\r
  color,\r
  strokeWidth = 4,\r
  headSize = 14,\r
  dashed = false,\r
  label,\r
  labelOffset = 28,\r
  halo = true,\r
  delayFrames = 0,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.warning;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const {toSvgX, toSvgY} = useCoordinateSystem();\r
\r
  const localFrame = Math.max(0, frame - delayFrames);\r
  const progress = spring({\r
    frame: localFrame,\r
    fps,\r
    config: {damping: 18, stiffness: 130},\r
  });\r
\r
  const x1 = toSvgX(from[0]);\r
  const y1 = toSvgY(from[1]);\r
  const targetX = toSvgX(to[0]);\r
  const targetY = toSvgY(to[1]);\r
\r
  const x2 = x1 + (targetX - x1) * progress;\r
  const y2 = y1 + (targetY - y1) * progress;\r
\r
  const angle = Math.atan2(targetY - y1, targetX - x1);\r
  const tipLeftX = x2 - headSize * Math.cos(angle - Math.PI / 6);\r
  const tipLeftY = y2 - headSize * Math.sin(angle - Math.PI / 6);\r
  const tipRightX = x2 - headSize * Math.cos(angle + Math.PI / 6);\r
  const tipRightY = y2 - headSize * Math.sin(angle + Math.PI / 6);\r
\r
  // Offset label along perpendicular normal\r
  const nx = -Math.sin(angle);\r
  const ny = Math.cos(angle);\r
  const midX = (x1 + x2) / 2 + nx * labelOffset;\r
  const midY = (y1 + y2) / 2 + ny * labelOffset;\r
\r
  return (\r
    <g opacity={progress > 0.02 ? 1 : 0}>\r
      <line\r
        x1={x1}\r
        y1={y1}\r
        x2={x2}\r
        y2={y2}\r
        stroke={resolvedColor}\r
        strokeWidth={strokeWidth}\r
        strokeLinecap="round"\r
        strokeDasharray={dashed ? '9 7' : undefined}\r
      />\r
      <polygon\r
        points={\`\${x2},\${y2} \${tipLeftX},\${tipLeftY} \${tipRightX},\${tipRightY}\`}\r
        fill={resolvedColor}\r
      />\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={midX}\r
          y={midY}\r
          fontSize={24}\r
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