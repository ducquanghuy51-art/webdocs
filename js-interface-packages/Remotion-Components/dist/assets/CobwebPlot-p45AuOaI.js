var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {Point2D, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {useCoordinateSystem} from './CoordinateContext';\r
import {normalizeScalarFn, ScalarFnInput} from './fastcalcTypes';\r
\r
export interface CobwebPlotProps {\r
  fn: ScalarFnInput;\r
  u0: number;\r
  steps?: number;\r
  showDiagonal?: boolean;\r
  showStepLabels?: boolean;\r
  maxStepLabels?: number;\r
  color?: string;\r
  diagonalColor?: string;\r
  delayFrames?: number;\r
  framesPerStep?: number;\r
}\r
\r
export const CobwebPlot: React.FC<CobwebPlotProps> = ({\r
  fn,\r
  u0,\r
  steps = 6,\r
  showDiagonal = true,\r
  showStepLabels = true,\r
  maxStepLabels = 4,\r
  color,\r
  diagonalColor,\r
  delayFrames = 0,\r
  framesPerStep = 14,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.warning;\r
  const resolvedDiag = diagonalColor ?? theme.colors.textMuted;\r
  const frame = useSafeFrame();\r
  const {xDomain, yDomain, toSvgX, toSvgY} = useCoordinateSystem();\r
\r
  const resolvedFn = useMemo(() => normalizeScalarFn(fn), [fn]);\r
\r
  const {segments, termPoints} = useMemo(() => {\r
    const segs: Array<{from: Point2D; to: Point2D; stepIdx: number}> = [];\r
    const terms: Array<{val: number; idx: number}> = [{val: u0, idx: 0}];\r
    let u = u0;\r
\r
    for (let i = 0; i < steps; i++) {\r
      const nextU = resolvedFn(u);\r
      if (!Number.isFinite(nextU)) {\r
        break;\r
      }\r
      // Vertical segment from (u, u) [or (u0, 0) on step 0] up/down to (u, nextU)\r
      const startY = i === 0 ? 0 : u;\r
      segs.push({\r
        from: {x: toSvgX(u), y: toSvgY(startY)},\r
        to: {x: toSvgX(u), y: toSvgY(nextU)},\r
        stepIdx: i * 2,\r
      });\r
      // Horizontal segment from (u, nextU) to diagonal (nextU, nextU)\r
      segs.push({\r
        from: {x: toSvgX(u), y: toSvgY(nextU)},\r
        to: {x: toSvgX(nextU), y: toSvgY(nextU)},\r
        stepIdx: i * 2 + 1,\r
      });\r
      terms.push({val: nextU, idx: i + 1});\r
      u = nextU;\r
    }\r
\r
    return {segments: segs, termPoints: terms};\r
  }, [resolvedFn, u0, steps, toSvgX, toSvgY]);\r
\r
  const diagMin = Math.max(xDomain[0], yDomain[0]);\r
  const diagMax = Math.min(xDomain[1], yDomain[1]);\r
\r
  const localFrame = frame - delayFrames;\r
  const diagProgress = interpolate(localFrame, [0, 14], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
  const halfStepFrames = Math.max(4, framesPerStep / 2);\r
\r
  return (\r
    <g>\r
      {showDiagonal && diagMax > diagMin && diagProgress > 0.01 && (\r
        <line\r
          x1={toSvgX(diagMin)}\r
          y1={toSvgY(diagMin)}\r
          x2={toSvgX(diagMin + (diagMax - diagMin) * diagProgress)}\r
          y2={toSvgY(diagMin + (diagMax - diagMin) * diagProgress)}\r
          stroke={resolvedDiag}\r
          strokeWidth={2.2}\r
          strokeDasharray="8 6"\r
        />\r
      )}\r
\r
      {segments.map((seg, idx) => {\r
        const segDelay = 10 + seg.stepIdx * halfStepFrames;\r
        const p = interpolate(localFrame - segDelay, [0, halfStepFrames], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        });\r
        if (p <= 0.01) {\r
          return null;\r
        }\r
        const cx = seg.from.x + (seg.to.x - seg.from.x) * p;\r
        const cy = seg.from.y + (seg.to.y - seg.from.y) * p;\r
        return (\r
          <g key={idx}>\r
            <line\r
              x1={seg.from.x}\r
              y1={seg.from.y}\r
              x2={cx}\r
              y2={cy}\r
              stroke={resolvedColor}\r
              strokeWidth={2.8}\r
              strokeLinecap="round"\r
            />\r
            {p > 0.95 && seg.stepIdx % 2 === 0 && (\r
              <circle cx={seg.to.x} cy={seg.to.y} r={4.5} fill={resolvedColor} />\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {showStepLabels &&\r
        termPoints.slice(0, maxStepLabels).map((tp) => {\r
          const tpDelay = 10 + tp.idx * framesPerStep;\r
          const op = interpolate(localFrame - tpDelay, [0, 10], [0, 1], {\r
            extrapolateLeft: 'clamp',\r
            extrapolateRight: 'clamp',\r
          });\r
          if (op <= 0.01) {\r
            return null;\r
          }\r
          const sx = toSvgX(tp.val);\r
          const syZero = toSvgY(0);\r
          return (\r
            <g key={\`ut-\${tp.idx}\`} opacity={op}>\r
              <circle cx={sx} cy={syZero} r={4} fill={resolvedColor} />\r
              <SvgLatex\r
                latex={\`u_\${tp.idx}\`}\r
                x={sx}\r
                y={syZero + 24}\r
                fontSize={19}\r
                color={resolvedColor}\r
                halo\r
              />\r
            </g>\r
          );\r
        })}\r
    </g>\r
  );\r
};\r
`;export{e as default};