var e=`import React from 'react';\r
import {spring} from 'remotion';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {GeoPointInput, normalizeGeoPoint, useGeometryCanvas} from './GeometryContext';\r
\r
export interface GeoPointProps {\r
  at: GeoPointInput;\r
  label?: string;\r
  labelAngleDeg?: number;\r
  labelDistance?: number;\r
  color?: string;\r
  radius?: number;\r
  filled?: boolean;\r
  delayFrames?: number;\r
}\r
\r
export const GeoPoint: React.FC<GeoPointProps> = ({\r
  at,\r
  label,\r
  labelAngleDeg = 45,\r
  labelDistance = 26,\r
  color,\r
  radius = 6,\r
  filled = true,\r
  delayFrames = 0,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.textPrimary;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const {toSvgX, toSvgY} = useGeometryCanvas();\r
\r
  const localFrame = Math.max(0, frame - delayFrames);\r
  const pop = spring({\r
    frame: localFrame,\r
    fps,\r
    config: {damping: 16, stiffness: 160},\r
  });\r
\r
  if (frame < delayFrames) {\r
    return null;\r
  }\r
\r
  const [px, py] = normalizeGeoPoint(at);\r
  const sx = toSvgX(px);\r
  const sy = toSvgY(py);\r
  const rad = (labelAngleDeg * Math.PI) / 180;\r
  const lx = sx + Math.cos(rad) * labelDistance;\r
  const ly = sy - Math.sin(rad) * labelDistance;\r
\r
  return (\r
    <g>\r
      <circle\r
        cx={sx}\r
        cy={sy}\r
        r={radius * pop}\r
        fill={filled ? resolvedColor : theme.colors.background}\r
        stroke={resolvedColor}\r
        strokeWidth={2.5}\r
      />\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={lx}\r
          y={ly}\r
          fontSize={24}\r
          color={resolvedColor}\r
          anchor="center"\r
          opacity={pop}\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};