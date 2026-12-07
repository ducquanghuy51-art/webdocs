var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {\r
  clipLineToBox,\r
  clipPolygonHalfPlane,\r
  MotionTimingProps,\r
  Point2D,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSvgId,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {useCoordinateSystem} from './CoordinateContext';\r
\r
export interface HalfPlaneRegionProps extends MotionTimingProps {\r
  a: number;\r
  b: number;\r
  c: number;\r
  operator: '<=' | '>=' | '<' | '>';\r
  shadeTarget?: 'solution' | 'excluded';\r
  pattern?: 'hatch' | 'solid';\r
  hatchAngle?: number;\r
  hatchSpacing?: number;\r
  color?: string;\r
  showBoundary?: boolean;\r
  label?: string;\r
}\r
\r
export const HalfPlaneRegion: React.FC<HalfPlaneRegionProps> = ({\r
  a,\r
  b,\r
  c,\r
  operator,\r
  shadeTarget = 'excluded',\r
  pattern = 'hatch',\r
  hatchAngle = 45,\r
  hatchSpacing = 14,\r
  color,\r
  showBoundary = true,\r
  label,\r
  delayFrames = 0,\r
  durationFrames = 28,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const hatchId = useSvgId('halfplane-hatch');\r
  const {xDomain, yDomain, plotBounds, toSvgX, toSvgY} = useCoordinateSystem();\r
\r
  const isExcluded = shadeTarget === 'excluded';\r
  const resolvedColor =\r
    color ?? (isExcluded ? theme.colors.danger : theme.colors.accent);\r
  const isStrict = operator === '<' || operator === '>';\r
\r
  const {polygonPath, boundarySegment} = useMemo(() => {\r
    const domainBox: Point2D[] = [\r
      {x: xDomain[0], y: yDomain[0]},\r
      {x: xDomain[1], y: yDomain[0]},\r
      {x: xDomain[1], y: yDomain[1]},\r
      {x: xDomain[0], y: yDomain[1]},\r
    ];\r
\r
    // Solution half-plane in form ka*x + kb*y <= kc\r
    const isLess = operator === '<=' || operator === '<';\r
    let ka = isLess ? a : -a;\r
    let kb = isLess ? b : -b;\r
    let kc = isLess ? c : -c;\r
\r
    // Flip if shading the excluded region (standard Vietnamese Grade 10 convention)\r
    if (isExcluded) {\r
      ka = -ka;\r
      kb = -kb;\r
      kc = -kc;\r
    }\r
\r
    const clippedPoly = clipPolygonHalfPlane(domainBox, ka, kb, kc);\r
    const polyPath =\r
      clippedPoly.length >= 3\r
        ? clippedPoly\r
            .map(\r
              (pt, idx) =>\r
                \`\${idx === 0 ? 'M' : 'L'} \${toSvgX(pt.x).toFixed(2)} \${toSvgY(pt.y).toFixed(2)}\`\r
            )\r
            .join(' ') + ' Z'\r
        : '';\r
\r
    // Boundary line a*x + b*y = c\r
    let seg: [Point2D, Point2D] | null = null;\r
    if (Math.abs(b) > 1e-9) {\r
      const p1 = {x: toSvgX(xDomain[0]), y: toSvgY((c - a * xDomain[0]) / b)};\r
      const p2 = {x: toSvgX(xDomain[1]), y: toSvgY((c - a * xDomain[1]) / b)};\r
      seg = clipLineToBox(p1, p2, plotBounds);\r
    } else if (Math.abs(a) > 1e-9) {\r
      const xVal = c / a;\r
      const p1 = {x: toSvgX(xVal), y: toSvgY(yDomain[0])};\r
      const p2 = {x: toSvgX(xVal), y: toSvgY(yDomain[1])};\r
      seg = clipLineToBox(p1, p2, plotBounds);\r
    }\r
\r
    return {\r
      polygonPath: polyPath,\r
      boundarySegment: seg,\r
    };\r
  }, [a, b, c, operator, isExcluded, xDomain, yDomain, plotBounds, toSvgX, toSvgY]);\r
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
  return (\r
    <g>\r
      <defs>\r
        <pattern\r
          id={hatchId}\r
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
            stroke={resolvedColor}\r
            strokeWidth={2}\r
            strokeOpacity={0.45}\r
          />\r
        </pattern>\r
      </defs>\r
\r
      {polygonPath && (\r
        <path\r
          d={polygonPath}\r
          fill={pattern === 'solid' ? resolvedColor : \`url(#\${hatchId})\`}\r
          fillOpacity={pattern === 'solid' ? 0.22 * progress : progress}\r
        />\r
      )}\r
\r
      {showBoundary && boundarySegment && (\r
        <line\r
          x1={boundarySegment[0].x}\r
          y1={boundarySegment[0].y}\r
          x2={boundarySegment[0].x + (boundarySegment[1].x - boundarySegment[0].x) * progress}\r
          y2={boundarySegment[0].y + (boundarySegment[1].y - boundarySegment[0].y) * progress}\r
          stroke={isExcluded ? theme.colors.axis : resolvedColor}\r
          strokeWidth={3}\r
          strokeDasharray={isStrict ? '9 7' : undefined}\r
          strokeLinecap="round"\r
        />\r
      )}\r
\r
      {label && boundarySegment && (\r
        <SvgLatex\r
          latex={label}\r
          x={(boundarySegment[0].x + boundarySegment[1].x) / 2}\r
          y={(boundarySegment[0].y + boundarySegment[1].y) / 2 - 20}\r
          fontSize={22}\r
          color={theme.colors.textPrimary}\r
          opacity={progress}\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};