var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {\r
  computePolylineLength,\r
  MotionTimingProps,\r
  Point2D,\r
  sampleCurveSegments,\r
  SvgLatex,\r
  useSafeFrame,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {useCoordinateSystem} from './CoordinateContext';\r
import {\r
  AsymptotesInput,\r
  getParametricRange,\r
  getScalarFnDomain,\r
  normalizeParametricFn,\r
  normalizeScalarFn,\r
  normalizeVerticalAsymptotes,\r
  ParametricFnInput,\r
  ScalarFnInput,\r
} from './fastcalcTypes';\r
\r
export interface AnimatedCurveProps extends MotionTimingProps {\r
  fn?: ScalarFnInput;\r
  parametric?: ParametricFnInput;\r
  fromX?: number;\r
  toX?: number;\r
  tDomain?: [number, number];\r
  samples?: number;\r
  asymptotes?: number[] | AsymptotesInput;\r
  discontinuityThreshold?: number;\r
  stroke?: string;\r
  strokeWidth?: number;\r
  dashed?: boolean;\r
  strokeDasharray?: string;\r
  label?: string;\r
  labelOffset?: Point2D;\r
}\r
\r
interface CurveSegmentInfo {\r
  points: Point2D[];\r
  pathData: string;\r
  length: number;\r
  startLength: number;\r
}\r
\r
const buildTrimmedPath = (points: readonly Point2D[], visibleLength: number): string => {\r
  if (points.length < 2 || visibleLength <= 0) {\r
    return '';\r
  }\r
  const out: string[] = [\`M \${points[0].x.toFixed(2)} \${points[0].y.toFixed(2)}\`];\r
  let acc = 0;\r
  for (let i = 1; i < points.length; i++) {\r
    const prev = points[i - 1];\r
    const curr = points[i];\r
    const segLen = Math.hypot(curr.x - prev.x, curr.y - prev.y);\r
    if (acc + segLen <= visibleLength) {\r
      out.push(\`L \${curr.x.toFixed(2)} \${curr.y.toFixed(2)}\`);\r
      acc += segLen;\r
    } else {\r
      const remain = Math.max(0, visibleLength - acc);\r
      const ratio = segLen > 0 ? remain / segLen : 0;\r
      const ix = prev.x + (curr.x - prev.x) * ratio;\r
      const iy = prev.y + (curr.y - prev.y) * ratio;\r
      out.push(\`L \${ix.toFixed(2)} \${iy.toFixed(2)}\`);\r
      break;\r
    }\r
  }\r
  return out.join(' ');\r
};\r
\r
export const AnimatedCurve: React.FC<AnimatedCurveProps> = ({\r
  fn,\r
  parametric,\r
  fromX,\r
  toX,\r
  tDomain = [0, 1],\r
  samples = 120,\r
  asymptotes,\r
  discontinuityThreshold,\r
  stroke,\r
  strokeWidth = 5,\r
  dashed = false,\r
  strokeDasharray,\r
  delayFrames = 0,\r
  durationFrames = 32,\r
  label,\r
  labelOffset = {x: 14, y: -18},\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedStroke = stroke ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {xDomain, yDomain, plotBounds, toSvgX, toSvgY} = useCoordinateSystem();\r
\r
  const fnDomain = getScalarFnDomain(fn);\r
  const paramRange = getParametricRange(parametric);\r
  const resolvedTDomain = tDomain ?? (paramRange ? [paramRange[0], paramRange[1]] : [0, 1]);\r
  const startX = fromX ?? fnDomain?.[0] ?? xDomain[0];\r
  const endX = toX ?? fnDomain?.[1] ?? xDomain[1];\r
  const resolvedFn = useMemo(() => (fn ? normalizeScalarFn(fn) : undefined), [fn]);\r
  const resolvedParametric = useMemo(\r
    () => (parametric ? normalizeParametricFn(parametric) : undefined),\r
    [parametric]\r
  );\r
  const resolvedAsymptotes = useMemo(\r
    () => normalizeVerticalAsymptotes(asymptotes),\r
    [asymptotes]\r
  );\r
\r
  const {segments, totalLength, labelAnchor} = useMemo(() => {\r
    let rawSegments: Point2D[][] = [];\r
    const safeSamples = Math.max(2, samples);\r
\r
    if (resolvedParametric) {\r
      const [t0, t1] = resolvedTDomain;\r
      const pts: Point2D[] = [];\r
      for (let i = 0; i <= safeSamples; i++) {\r
        const t = t0 + ((t1 - t0) * i) / safeSamples;\r
        const [x, y] = resolvedParametric(t);\r
        if (Number.isFinite(x) && Number.isFinite(y)) {\r
          pts.push({x: toSvgX(x), y: toSvgY(y)});\r
        }\r
      }\r
      if (pts.length >= 2) {\r
        rawSegments = [pts];\r
      }\r
    } else if (resolvedFn) {\r
      rawSegments = sampleCurveSegments(\r
        resolvedFn,\r
        startX,\r
        endX,\r
        safeSamples,\r
        yDomain,\r
        toSvgX,\r
        toSvgY,\r
        {\r
          asymptotes: resolvedAsymptotes,\r
          jumpThreshold: discontinuityThreshold,\r
        }\r
      );\r
    }\r
\r
    let runningLength = 0;\r
    const builtSegments: CurveSegmentInfo[] = rawSegments.map((pts) => {\r
      const segLen = computePolylineLength(pts);\r
      const pathData = pts\r
        .map((pt, idx) => \`\${idx === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`)\r
        .join(' ');\r
      const info: CurveSegmentInfo = {\r
        points: pts,\r
        pathData,\r
        length: segLen,\r
        startLength: runningLength,\r
      };\r
      runningLength += segLen;\r
      return info;\r
    });\r
\r
    // Pick a label anchor point that stays inside visible plotBounds\r
    let anchorPt: Point2D | null = null;\r
    for (let s = builtSegments.length - 1; s >= 0 && !anchorPt; s--) {\r
      const pts = builtSegments[s].points;\r
      for (let p = pts.length - 1; p >= 0; p--) {\r
        const pt = pts[p];\r
        if (\r
          pt.x >= plotBounds.left &&\r
          pt.x <= plotBounds.right &&\r
          pt.y >= plotBounds.top &&\r
          pt.y <= plotBounds.bottom\r
        ) {\r
          anchorPt = pt;\r
          break;\r
        }\r
      }\r
    }\r
    if (!anchorPt && builtSegments.length > 0) {\r
      const lastSeg = builtSegments[builtSegments.length - 1].points;\r
      anchorPt = lastSeg[lastSeg.length - 1] ?? null;\r
    }\r
\r
    return {\r
      segments: builtSegments,\r
      totalLength: runningLength,\r
      labelAnchor: anchorPt,\r
    };\r
  }, [\r
    fn,\r
    parametric,\r
    startX,\r
    endX,\r
    tDomain,\r
    samples,\r
    asymptotes,\r
    discontinuityThreshold,\r
    yDomain,\r
    plotBounds,\r
    toSvgX,\r
    toSvgY,\r
  ]);\r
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
  const drawnLength = totalLength * progress;\r
\r
  return (\r
    <g>\r
      {segments.map((seg, idx) => {\r
        const segEnd = seg.startLength + seg.length;\r
        const localVisible = Math.max(0, Math.min(seg.length, drawnLength - seg.startLength));\r
        if (localVisible <= 0 && !dashed) {\r
          return (\r
            <path\r
              key={idx}\r
              d={seg.pathData}\r
              fill="none"\r
              stroke={resolvedStroke}\r
              strokeWidth={strokeWidth}\r
              strokeLinecap="round"\r
              strokeDasharray={seg.length}\r
              strokeDashoffset={seg.length}\r
            />\r
          );\r
        }\r
\r
        if (dashed) {\r
          const trimmed =\r
            drawnLength >= segEnd ? seg.pathData : buildTrimmedPath(seg.points, localVisible);\r
          if (!trimmed) {\r
            return null;\r
          }\r
          return (\r
            <path\r
              key={idx}\r
              d={trimmed}\r
              fill="none"\r
              stroke={resolvedStroke}\r
              strokeWidth={strokeWidth}\r
              strokeLinecap="round"\r
              strokeDasharray={strokeDasharray ?? '10 8'}\r
            />\r
          );\r
        }\r
\r
        return (\r
          <path\r
            key={idx}\r
            d={seg.pathData}\r
            fill="none"\r
            stroke={resolvedStroke}\r
            strokeWidth={strokeWidth}\r
            strokeLinecap="round"\r
            strokeDasharray={seg.length}\r
            strokeDashoffset={Math.max(0, seg.length - localVisible)}\r
          />\r
        );\r
      })}\r
      {label && labelAnchor && (\r
        <SvgLatex\r
          latex={label}\r
          x={labelAnchor.x + labelOffset.x}\r
          y={labelAnchor.y + labelOffset.y}\r
          fontSize={25}\r
          color={theme.colors.textPrimary}\r
          anchor="start"\r
          opacity={progress}\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};