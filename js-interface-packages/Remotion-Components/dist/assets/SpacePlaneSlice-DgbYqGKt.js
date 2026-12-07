var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, Point3D, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {normalizePoint3D, useSpace3D} from './Space3DContext';\r
\r
export interface SpacePlaneSliceProps extends MotionTimingProps {\r
  points: Array<Point3D | [number, number, number]>;\r
  fill?: string;\r
  stroke?: string;\r
  dashedBorder?: boolean;\r
  label?: string;\r
}\r
\r
export const SpacePlaneSlice: React.FC<SpacePlaneSliceProps> = ({\r
  points,\r
  fill,\r
  stroke,\r
  dashedBorder = false,\r
  label,\r
  delayFrames = 0,\r
  durationFrames = 26,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedStroke = stroke ?? theme.colors.success;\r
  const resolvedFill = fill ?? theme.colors.success;\r
  const frame = useSafeFrame();\r
  const {project} = useSpace3D();\r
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
  if (points.length < 3 || progress <= 0.01) {\r
    return null;\r
  }\r
\r
  const pts = points.map((pt) => project(normalizePoint3D(pt)));\r
  const d =\r
    pts.map((p, idx) => \`\${idx === 0 ? 'M' : 'L'} \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`).join(' ') +\r
    ' Z';\r
  const cx = pts.reduce((acc, p) => acc + p.x, 0) / pts.length;\r
  const cy = pts.reduce((acc, p) => acc + p.y, 0) / pts.length;\r
\r
  return (\r
    <g opacity={progress}>\r
      <path d={d} fill={resolvedFill} fillOpacity={0.22} stroke="none" />\r
      <path\r
        d={d}\r
        fill="none"\r
        stroke={resolvedStroke}\r
        strokeWidth={2.5}\r
        strokeDasharray={dashedBorder ? '8 6' : undefined}\r
        strokeLinejoin="round"\r
      />\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={cx}\r
          y={cy}\r
          fontSize={22}\r
          color={resolvedStroke}\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};