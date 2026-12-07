var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {GeoLineInput, GeoPointInput, normalizeGeoPoint, useGeometryCanvas} from './GeometryContext';\r
\r
export interface GeoSegmentProps extends MotionTimingProps {\r
  from?: GeoPointInput;\r
  to?: GeoPointInput;\r
  line?: GeoLineInput;\r
  dashed?: boolean;\r
  strokeDasharray?: string;\r
  equalMarks?: 1 | 2 | 3;\r
  color?: string;\r
  strokeWidth?: number;\r
  label?: string;\r
  labelOffset?: number;\r
}\r
\r
export const GeoSegment: React.FC<GeoSegmentProps> = ({\r
  from,\r
  to,\r
  line,\r
  dashed = false,\r
  strokeDasharray = '9 7',\r
  equalMarks,\r
  color,\r
  strokeWidth = 3.2,\r
  label,\r
  labelOffset = 22,\r
  delayFrames = 0,\r
  durationFrames = 24,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.textPrimary;\r
  const frame = useSafeFrame();\r
  const {toSvgX, toSvgY} = useGeometryCanvas();\r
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
  const resolvedFrom = from ?? line?.p1;\r
  const resolvedTo = to ?? line?.p2;\r
  if (progress <= 0.01 || !resolvedFrom || !resolvedTo) {\r
    return null;\r
  }\r
\r
  const [fx, fy] = normalizeGeoPoint(resolvedFrom);\r
  const [txRaw, tyRaw] = normalizeGeoPoint(resolvedTo);\r
  const x1 = toSvgX(fx);\r
  const y1 = toSvgY(fy);\r
  const x2 = toSvgX(txRaw);\r
  const y2 = toSvgY(tyRaw);\r
\r
  const cx = x1 + (x2 - x1) * progress;\r
  const cy = y1 + (y2 - y1) * progress;\r
\r
  const dx = x2 - x1;\r
  const dy = y2 - y1;\r
  const len = Math.hypot(dx, dy) || 1;\r
  const tx = dx / len;\r
  const ty = dy / len;\r
  const nx = -ty;\r
  const ny = tx;\r
\r
  const midX = (x1 + x2) / 2;\r
  const midY = (y1 + y2) / 2;\r
\r
  const renderEqualTicks = () => {\r
    if (!equalMarks || progress < 0.75) {\r
      return null;\r
    }\r
    const tickOp = interpolate(progress, [0.75, 1], [0, 1], {\r
      extrapolateLeft: 'clamp',\r
      extrapolateRight: 'clamp',\r
    });\r
    const halfTick = 7;\r
    const spacing = 7;\r
    const offsets: number[] = [];\r
    for (let i = 0; i < equalMarks; i++) {\r
      offsets.push((i - (equalMarks - 1) / 2) * spacing);\r
    }\r
\r
    return (\r
      <g opacity={tickOp}>\r
        {offsets.map((off, idx) => {\r
          const px = midX + tx * off;\r
          const py = midY + ty * off;\r
          return (\r
            <line\r
              key={idx}\r
              x1={px - nx * halfTick}\r
              y1={py - ny * halfTick}\r
              x2={px + nx * halfTick}\r
              y2={py + ny * halfTick}\r
              stroke={resolvedColor}\r
              strokeWidth={2.5}\r
              strokeLinecap="round"\r
            />\r
          );\r
        })}\r
      </g>\r
    );\r
  };\r
\r
  return (\r
    <g>\r
      <line\r
        x1={x1}\r
        y1={y1}\r
        x2={cx}\r
        y2={cy}\r
        stroke={resolvedColor}\r
        strokeWidth={strokeWidth}\r
        strokeLinecap="round"\r
        strokeDasharray={dashed ? strokeDasharray : undefined}\r
      />\r
      {renderEqualTicks()}\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={midX + nx * labelOffset}\r
          y={midY + ny * labelOffset}\r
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