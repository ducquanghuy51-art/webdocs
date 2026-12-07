var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {clipLineToBox, MotionTimingProps, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {GeoLineInput, GeoPointInput, normalizeGeoPoint, useGeometryCanvas} from './GeometryContext';\r
\r
export interface GeoLineProps extends MotionTimingProps {\r
  through?: readonly [GeoPointInput, GeoPointInput];\r
  line?: GeoLineInput;\r
  mode?: 'line' | 'ray';\r
  dashed?: boolean;\r
  strokeDasharray?: string;\r
  color?: string;\r
  strokeWidth?: number;\r
  label?: string;\r
}\r
\r
export const GeoLine: React.FC<GeoLineProps> = ({\r
  through,\r
  line,\r
  mode = 'line',\r
  dashed = false,\r
  strokeDasharray = '9 7',\r
  color,\r
  strokeWidth = 2.5,\r
  label,\r
  delayFrames = 0,\r
  durationFrames = 24,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {plotBounds, toSvgX, toSvgY} = useGeometryCanvas();\r
\r
  const localFrame = frame - delayFrames;\r
  const progress =\r
    durationFrames > 0\r
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : localFrame >= 0\r
        ? 1\r
        : 0;\r
\r
  const ptA = through?.[0] ?? line?.p1;\r
  const ptB = through?.[1] ?? line?.p2;\r
  if (progress <= 0.01 || !ptA || !ptB) {\r
    return null;\r
  }\r
\r
  const [ax, ay] = normalizeGeoPoint(ptA);\r
  const [bx, by] = normalizeGeoPoint(ptB);\r
  const p1 = {x: toSvgX(ax), y: toSvgY(ay)};\r
  const p2 = {x: toSvgX(bx), y: toSvgY(by)};\r
  const clipped = line?.segment ? ([p1, p2] as const) : clipLineToBox(p1, p2, plotBounds, mode === 'ray');\r
  if (!clipped) {\r
    return null;\r
  }\r
\r
  const [start, end] = clipped;\r
  const curX = start.x + (end.x - start.x) * progress;\r
  const curY = start.y + (end.y - start.y) * progress;\r
\r
  return (\r
    <g>\r
      <line\r
        x1={start.x}\r
        y1={start.y}\r
        x2={curX}\r
        y2={curY}\r
        stroke={resolvedColor}\r
        strokeWidth={strokeWidth}\r
        strokeDasharray={dashed ? strokeDasharray : undefined}\r
        strokeLinecap="round"\r
      />\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={start.x + (end.x - start.x) * 0.85}\r
          y={start.y + (end.y - start.y) * 0.85 - 18}\r
          fontSize={22}\r
          color={resolvedColor}\r
          opacity={progress}\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};