var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {computePolylineLength, MotionTimingProps, Point2D, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {GeoPointInput, GeoTriangleInput, normalizeGeoPoint, useGeometryCanvas} from './GeometryContext';\r
\r
export interface GeoPolygonProps extends MotionTimingProps {\r
  points?: ReadonlyArray<GeoPointInput>;\r
  triangle?: GeoTriangleInput;\r
  fill?: string;\r
  showFill?: boolean;\r
  stroke?: string;\r
  strokeWidth?: number;\r
}\r
\r
export const GeoPolygon: React.FC<GeoPolygonProps> = ({\r
  points,\r
  triangle,\r
  fill,\r
  showFill = true,\r
  stroke,\r
  strokeWidth = 3.2,\r
  delayFrames = 0,\r
  durationFrames = 32,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedStroke = stroke ?? theme.colors.textPrimary;\r
  const resolvedFill = fill ?? theme.colors.accentSoft;\r
  const frame = useSafeFrame();\r
  const {toSvgX, toSvgY} = useGeometryCanvas();\r
\r
  const resolvedPoints = points ?? triangle?.vertices ?? [];\r
\r
  const {pathData, perimeter} = useMemo(() => {\r
    if (resolvedPoints.length < 2) {\r
      return {pathData: '', perimeter: 0};\r
    }\r
    const svgPts: Point2D[] = resolvedPoints.map((pt) => {\r
      const [x, y] = normalizeGeoPoint(pt);\r
      return {x: toSvgX(x), y: toSvgY(y)};\r
    });\r
    const closedPts = [...svgPts, svgPts[0]];\r
    const d =\r
      svgPts\r
        .map((pt, idx) => \`\${idx === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`)\r
        .join(' ') + ' Z';\r
    return {\r
      pathData: d,\r
      perimeter: computePolylineLength(closedPts),\r
    };\r
  }, [resolvedPoints, toSvgX, toSvgY]);\r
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
  if (!pathData || progress <= 0.01) {\r
    return null;\r
  }\r
\r
  const fillOpacity = showFill\r
    ? interpolate(progress, [0.55, 1], [0, 1], {\r
        extrapolateLeft: 'clamp',\r
        extrapolateRight: 'clamp',\r
      })\r
    : 0;\r
\r
  return (\r
    <g>\r
      {showFill && (\r
        <path d={pathData} fill={resolvedFill} stroke="none" opacity={fillOpacity} />\r
      )}\r
      <path\r
        d={pathData}\r
        fill="none"\r
        stroke={resolvedStroke}\r
        strokeWidth={strokeWidth}\r
        strokeLinejoin="round"\r
        strokeLinecap="round"\r
        strokeDasharray={perimeter}\r
        strokeDashoffset={perimeter * (1 - progress)}\r
      />\r
    </g>\r
  );\r
};\r
`;export{e as default};