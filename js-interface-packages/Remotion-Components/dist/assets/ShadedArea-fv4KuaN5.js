var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, useSafeFrame, useSvgId, useVideoTheme} from '@lib/core';\r
import {useCoordinateSystem} from './CoordinateContext';\r
import {normalizeScalarFn, ScalarFnInput} from './fastcalcTypes';\r
\r
export interface ShadedAreaProps extends MotionTimingProps {\r
  fn: ScalarFnInput;\r
  lowerFn?: ScalarFnInput;\r
  fromX: number;\r
  toX: number;\r
  samples?: number;\r
  fill?: string;\r
  boundaryColor?: string;\r
  showBoundary?: boolean;\r
  pattern?: 'solid' | 'hatch' | 'crosshatch';\r
  hatchAngle?: number;\r
  hatchSpacing?: number;\r
}\r
\r
export const ShadedArea: React.FC<ShadedAreaProps> = ({\r
  fn,\r
  lowerFn,\r
  fromX,\r
  toX,\r
  samples = 60,\r
  fill,\r
  boundaryColor,\r
  showBoundary = true,\r
  pattern = 'solid',\r
  hatchAngle = 45,\r
  hatchSpacing = 12,\r
  delayFrames = 0,\r
  durationFrames = 36,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedFill = fill ?? theme.colors.accentSoft;\r
  const resolvedBoundary = boundaryColor ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const clipId = useSvgId('shaded-area');\r
  const patternId = useSvgId('shaded-pattern');\r
  const {viewBoxHeight, toSvgX, toSvgY} = useCoordinateSystem();\r
\r
  const minX = Math.min(fromX, toX);\r
  const maxX = Math.max(fromX, toX);\r
\r
  const resolvedFn = useMemo(() => normalizeScalarFn(fn), [fn]);\r
  const resolvedLowerFn = useMemo(\r
    () => (lowerFn ? normalizeScalarFn(lowerFn) : () => 0),\r
    [lowerFn]\r
  );\r
\r
  const areaPath = useMemo(() => {\r
    const safeSamples = Math.max(2, samples);\r
    const upperPts: string[] = [];\r
    const lowerPts: string[] = [];\r
\r
    for (let i = 0; i <= safeSamples; i++) {\r
      const x = minX + ((maxX - minX) * i) / safeSamples;\r
      const sx = toSvgX(x).toFixed(2);\r
      const yUpper = resolvedFn(x);\r
      const syUpper = toSvgY(Number.isFinite(yUpper) ? yUpper : 0).toFixed(2);\r
      upperPts.push(\`\${i === 0 ? 'M' : 'L'} \${sx} \${syUpper}\`);\r
    }\r
\r
    for (let i = safeSamples; i >= 0; i--) {\r
      const x = minX + ((maxX - minX) * i) / safeSamples;\r
      const sx = toSvgX(x).toFixed(2);\r
      const yLower = resolvedLowerFn(x);\r
      const syLower = toSvgY(Number.isFinite(yLower) ? yLower : 0).toFixed(2);\r
      lowerPts.push(\`L \${sx} \${syLower}\`);\r
    }\r
\r
    return [...upperPts, ...lowerPts, 'Z'].join(' ');\r
  }, [resolvedFn, resolvedLowerFn, minX, maxX, samples, toSvgX, toSvgY]);\r
\r
  const localFrame = frame - delayFrames;\r
  const wipeProgress =\r
    durationFrames > 0\r
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : localFrame >= 0\r
        ? 1\r
        : 0;\r
\r
  const startSvgX = Math.min(toSvgX(minX), toSvgX(maxX));\r
  const fullSpan = Math.abs(toSvgX(maxX) - toSvgX(minX));\r
  const wipeWidth = wipeProgress * fullSpan;\r
\r
  const boundaryTopY = toSvgY(resolvedFn(toX));\r
  const boundaryBottomY = toSvgY(resolvedLowerFn(toX));\r
\r
  const pathFill = pattern === 'solid' ? resolvedFill : \`url(#\${patternId})\`;\r
\r
  return (\r
    <g>\r
      <defs>\r
        <clipPath id={clipId}>\r
          <rect x={startSvgX} y={0} width={wipeWidth} height={viewBoxHeight} />\r
        </clipPath>\r
        {pattern !== 'solid' && (\r
          <pattern\r
            id={patternId}\r
            width={hatchSpacing}\r
            height={hatchSpacing}\r
            patternUnits="userSpaceOnUse"\r
            patternTransform={\`rotate(\${hatchAngle})\`}\r
          >\r
            <line\r
              x1={0}\r
              y1={0}\r
              x2={0}\r
              y2={hatchSpacing}\r
              stroke={resolvedBoundary}\r
              strokeWidth={2}\r
              strokeOpacity={0.55}\r
            />\r
            {pattern === 'crosshatch' && (\r
              <line\r
                x1={0}\r
                y1={0}\r
                x2={hatchSpacing}\r
                y2={0}\r
                stroke={resolvedBoundary}\r
                strokeWidth={2}\r
                strokeOpacity={0.55}\r
              />\r
            )}\r
          </pattern>\r
        )}\r
      </defs>\r
\r
      <path d={areaPath} fill={pathFill} clipPath={\`url(#\${clipId})\`} />\r
\r
      {showBoundary && wipeProgress > 0 && (\r
        <line\r
          x1={toSvgX(toX)}\r
          y1={boundaryTopY}\r
          x2={toSvgX(toX)}\r
          y2={boundaryBottomY}\r
          stroke={resolvedBoundary}\r
          strokeWidth={2}\r
          strokeDasharray="8 6"\r
          opacity={wipeProgress}\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};