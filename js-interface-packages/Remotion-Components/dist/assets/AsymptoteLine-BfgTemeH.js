var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {clipLineToBox, MotionTimingProps, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {useCoordinateSystem} from './CoordinateContext';\r
\r
export interface AsymptoteLineProps extends MotionTimingProps {\r
  type: 'vertical' | 'horizontal' | 'oblique';\r
  value?: number;\r
  slope?: number;\r
  intercept?: number;\r
  label?: string;\r
  labelPosition?: 'start' | 'middle' | 'end';\r
  color?: string;\r
  strokeWidth?: number;\r
  strokeDasharray?: string;\r
}\r
\r
export const AsymptoteLine: React.FC<AsymptoteLineProps> = ({\r
  type,\r
  value = 0,\r
  slope = 1,\r
  intercept = 0,\r
  label,\r
  labelPosition = 'end',\r
  color,\r
  strokeWidth = 2.5,\r
  strokeDasharray = '10 7',\r
  delayFrames = 0,\r
  durationFrames = 26,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.danger;\r
  const frame = useSafeFrame();\r
  const {xDomain, plotBounds, toSvgX, toSvgY} = useCoordinateSystem();\r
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
  if (progress <= 0.01) {\r
    return null;\r
  }\r
\r
  let startPt = {x: plotBounds.left, y: plotBounds.top};\r
  let endPt = {x: plotBounds.right, y: plotBounds.bottom};\r
\r
  if (type === 'vertical') {\r
    const sx = toSvgX(value);\r
    startPt = {x: sx, y: plotBounds.bottom};\r
    endPt = {x: sx, y: plotBounds.top};\r
  } else if (type === 'horizontal') {\r
    const sy = toSvgY(value);\r
    startPt = {x: plotBounds.left, y: sy};\r
    endPt = {x: plotBounds.right, y: sy};\r
  } else {\r
    const p1 = {x: toSvgX(xDomain[0]), y: toSvgY(slope * xDomain[0] + intercept)};\r
    const p2 = {x: toSvgX(xDomain[1]), y: toSvgY(slope * xDomain[1] + intercept)};\r
    const clipped = clipLineToBox(p1, p2, plotBounds);\r
    if (!clipped) {\r
      return null;\r
    }\r
    [startPt, endPt] = clipped;\r
  }\r
\r
  const curX = startPt.x + (endPt.x - startPt.x) * progress;\r
  const curY = startPt.y + (endPt.y - startPt.y) * progress;\r
\r
  const tLabel = labelPosition === 'start' ? 0.14 : labelPosition === 'middle' ? 0.5 : 0.84;\r
  const lx = startPt.x + (endPt.x - startPt.x) * tLabel;\r
  const ly = startPt.y + (endPt.y - startPt.y) * tLabel;\r
\r
  const labelOffsetX = type === 'vertical' ? 14 : 0;\r
  const labelOffsetY = type === 'vertical' ? 0 : -18;\r
  const anchor = type === 'vertical' ? 'start' : 'center';\r
\r
  return (\r
    <g>\r
      <line\r
        x1={startPt.x}\r
        y1={startPt.y}\r
        x2={curX}\r
        y2={curY}\r
        stroke={resolvedColor}\r
        strokeWidth={strokeWidth}\r
        strokeDasharray={strokeDasharray}\r
        strokeLinecap="round"\r
      />\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={lx + labelOffsetX}\r
          y={ly + labelOffsetY}\r
          fontSize={22}\r
          color={resolvedColor}\r
          anchor={anchor}\r
          opacity={progress}\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};