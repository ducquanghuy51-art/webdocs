var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {useCoordinateSystem} from './CoordinateContext';\r
import {normalizeScalarFn, ScalarFnInput} from './fastcalcTypes';\r
\r
export interface TangentLineProps extends MotionTimingProps {\r
  fn: ScalarFnInput;\r
  derivativeFn?: ScalarFnInput;\r
  x0: number | ((progress: number) => number);\r
  span?: number;\r
  color?: string;\r
  strokeWidth?: number;\r
  showPoint?: boolean;\r
  showSlopeTriangle?: boolean;\r
  slopeTriangleDx?: number;\r
  label?: string;\r
}\r
\r
const numericalDerivative = (fn: (x: number) => number, x: number): number => {\r
  const h = 1e-4;\r
  return (fn(x + h) - fn(x - h)) / (2 * h);\r
};\r
\r
export const TangentLine: React.FC<TangentLineProps> = ({\r
  fn,\r
  derivativeFn,\r
  x0,\r
  span = 1.8,\r
  color,\r
  strokeWidth = 3.5,\r
  showPoint = true,\r
  showSlopeTriangle = false,\r
  slopeTriangleDx = 0.75,\r
  label,\r
  delayFrames = 0,\r
  durationFrames = 42,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.warning;\r
  const frame = useSafeFrame();\r
  const {toSvgX, toSvgY} = useCoordinateSystem();\r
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
  const isDynamicX0 = typeof x0 === 'function';\r
  const currentX0 = isDynamicX0 ? x0(progress) : x0;\r
  const resolvedFn = normalizeScalarFn(fn);\r
  const y0 = resolvedFn(currentX0);\r
  if (!Number.isFinite(y0)) {\r
    return null;\r
  }\r
\r
  const slope = derivativeFn\r
    ? normalizeScalarFn(derivativeFn)(currentX0)\r
    : numericalDerivative(resolvedFn, currentX0);\r
  if (!Number.isFinite(slope)) {\r
    return null;\r
  }\r
\r
  const halfDx = span / Math.hypot(1, slope);\r
  const drawScale = isDynamicX0 ? 1 : progress;\r
  const effDx = halfDx * drawScale;\r
\r
  const xA = currentX0 - effDx;\r
  const yA = y0 - slope * effDx;\r
  const xB = currentX0 + effDx;\r
  const yB = y0 + slope * effDx;\r
\r
  const sx0 = toSvgX(currentX0);\r
  const sy0 = toSvgY(y0);\r
  const sxA = toSvgX(xA);\r
  const syA = toSvgY(yA);\r
  const sxB = toSvgX(xB);\r
  const syB = toSvgY(yB);\r
\r
  const triCornerX = toSvgX(currentX0 + slopeTriangleDx);\r
  const triCornerY = toSvgY(y0);\r
  const triTopY = toSvgY(y0 + slope * slopeTriangleDx);\r
\r
  return (\r
    <g>\r
      {showSlopeTriangle && (\r
        <g opacity={0.85}>\r
          <line\r
            x1={sx0}\r
            y1={sy0}\r
            x2={triCornerX}\r
            y2={triCornerY}\r
            stroke={resolvedColor}\r
            strokeWidth={2}\r
            strokeDasharray="6 5"\r
          />\r
          <line\r
            x1={triCornerX}\r
            y1={triCornerY}\r
            x2={triCornerX}\r
            y2={triTopY}\r
            stroke={resolvedColor}\r
            strokeWidth={2}\r
            strokeDasharray="6 5"\r
          />\r
        </g>\r
      )}\r
\r
      <line\r
        x1={sxA}\r
        y1={syA}\r
        x2={sxB}\r
        y2={syB}\r
        stroke={resolvedColor}\r
        strokeWidth={strokeWidth}\r
        strokeLinecap="round"\r
      />\r
\r
      {showPoint && (\r
        <circle\r
          cx={sx0}\r
          cy={sy0}\r
          r={6.5}\r
          fill={resolvedColor}\r
          stroke={theme.colors.background}\r
          strokeWidth={2}\r
        />\r
      )}\r
\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={sxB + 10}\r
          y={syB - 14}\r
          fontSize={22}\r
          color={resolvedColor}\r
          anchor="start"\r
          opacity={progress}\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};