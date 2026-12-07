var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {useCoordinateSystem} from './CoordinateContext';\r
import {normalizeScalarFn, ScalarFnInput} from './fastcalcTypes';\r
\r
export type RiemannMethod = 'left' | 'right' | 'midpoint' | 'trapezoid';\r
\r
export interface RiemannSumProps extends MotionTimingProps {\r
  fn: ScalarFnInput;\r
  fromX: number;\r
  toX: number;\r
  subdivisions?: number | number[];\r
  method?: RiemannMethod;\r
  fill?: string;\r
  stroke?: string;\r
  showSumLabel?: boolean;\r
}\r
\r
export const RiemannSum: React.FC<RiemannSumProps> = ({\r
  fn,\r
  fromX,\r
  toX,\r
  subdivisions = 8,\r
  method = 'left',\r
  fill,\r
  stroke,\r
  showSumLabel = true,\r
  delayFrames = 0,\r
  durationFrames = 56,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedFill = fill ?? theme.colors.accentSoft;\r
  const resolvedStroke = stroke ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {plotBounds, toSvgX, toSvgY} = useCoordinateSystem();\r
  const resolvedFn = normalizeScalarFn(fn);\r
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
  const isMultiStage = Array.isArray(subdivisions);\r
  const stages = isMultiStage ? subdivisions : [subdivisions];\r
  const stageIdx = isMultiStage\r
    ? Math.min(stages.length - 1, Math.floor(progress * stages.length))\r
    : 0;\r
  const n = Math.max(1, Math.round(stages[stageIdx] ?? 8));\r
\r
  const minX = Math.min(fromX, toX);\r
  const maxX = Math.max(fromX, toX);\r
  const dx = (maxX - minX) / n;\r
  const yZeroSvg = toSvgY(0);\r
\r
  let approxSum = 0;\r
\r
  const shapes = Array.from({length: n}).map((_, i) => {\r
    const xL = minX + i * dx;\r
    const xR = xL + dx;\r
    const sxL = toSvgX(xL);\r
    const sxR = toSvgX(xR);\r
\r
    const itemProgress = isMultiStage\r
      ? 1\r
      : interpolate(progress * n - i * 0.5, [0, 1], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        });\r
\r
    if (method === 'trapezoid') {\r
      const yL = resolvedFn(xL);\r
      const yR = resolvedFn(xR);\r
      if (!Number.isFinite(yL) || !Number.isFinite(yR)) {\r
        return null;\r
      }\r
      approxSum += 0.5 * (yL + yR) * dx;\r
      const syL = yZeroSvg + (toSvgY(yL) - yZeroSvg) * itemProgress;\r
      const syR = yZeroSvg + (toSvgY(yR) - yZeroSvg) * itemProgress;\r
      const d = \`M \${sxL.toFixed(2)} \${yZeroSvg.toFixed(2)} L \${sxL.toFixed(2)} \${syL.toFixed(2)} L \${sxR.toFixed(2)} \${syR.toFixed(2)} L \${sxR.toFixed(2)} \${yZeroSvg.toFixed(2)} Z\`;\r
      return (\r
        <path\r
          key={i}\r
          d={d}\r
          fill={resolvedFill}\r
          stroke={resolvedStroke}\r
          strokeWidth={1.8}\r
        />\r
      );\r
    }\r
\r
    const sampleX =\r
      method === 'right' ? xR : method === 'midpoint' ? (xL + xR) / 2 : xL;\r
    const yVal = resolvedFn(sampleX);\r
    if (!Number.isFinite(yVal)) {\r
      return null;\r
    }\r
    approxSum += yVal * dx;\r
\r
    const syTarget = toSvgY(yVal);\r
    const syCur = yZeroSvg + (syTarget - yZeroSvg) * itemProgress;\r
    const rectY = Math.min(yZeroSvg, syCur);\r
    const rectH = Math.abs(syCur - yZeroSvg);\r
\r
    return (\r
      <rect\r
        key={i}\r
        x={sxL}\r
        y={rectY}\r
        width={Math.max(0.5, sxR - sxL)}\r
        height={rectH}\r
        fill={resolvedFill}\r
        stroke={resolvedStroke}\r
        strokeWidth={1.8}\r
      />\r
    );\r
  });\r
\r
  return (\r
    <g>\r
      {shapes}\r
      {showSumLabel && (\r
        <SvgLatex\r
          latex={\`n = \${n}, \\\\quad S_n \\\\approx \${approxSum.toFixed(3)}\`}\r
          x={plotBounds.left + 16}\r
          y={plotBounds.top + 24}\r
          fontSize={22}\r
          color={resolvedStroke}\r
          anchor="start"\r
          boxWidth={320}\r
          boxHeight={40}\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};