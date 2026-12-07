var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {computePolylineLength, MotionTimingProps, Point2D, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {GeoCircleInput, GeoPointInput, normalizeGeoPoint, useGeometryCanvas} from './GeometryContext';\r
\r
export interface GeoCircleProps extends MotionTimingProps {\r
  center?: GeoPointInput;\r
  radius?: number;\r
  circle?: GeoCircleInput;\r
  startAngleDeg?: number;\r
  endAngleDeg?: number;\r
  startAngleRad?: number;\r
  endAngleRad?: number;\r
  anticlockwise?: boolean;\r
  dashed?: boolean;\r
  strokeDasharray?: string;\r
  showCenter?: boolean;\r
  stroke?: string;\r
  fill?: string;\r
  strokeWidth?: number;\r
  label?: string;\r
}\r
\r
export const GeoCircle: React.FC<GeoCircleProps> = ({\r
  center,\r
  radius,\r
  circle,\r
  startAngleDeg = 0,\r
  endAngleDeg = 360,\r
  startAngleRad,\r
  endAngleRad,\r
  anticlockwise,\r
  dashed = false,\r
  strokeDasharray = '9 7',\r
  showCenter = false,\r
  stroke,\r
  fill = 'none',\r
  strokeWidth = 3,\r
  label,\r
  delayFrames = 0,\r
  durationFrames = 36,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedStroke = stroke ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {pxPerUnit, toSvgX, toSvgY} = useGeometryCanvas();\r
\r
  const resolvedCenter = center ?? circle?.center ?? [0, 0];\r
  const resolvedRadius = radius ?? circle?.radius ?? 1;\r
  const [centerX, centerY] = normalizeGeoPoint(resolvedCenter);\r
  const cx = toSvgX(centerX);\r
  const cy = toSvgY(centerY);\r
  const rPx = Math.max(1, resolvedRadius * pxPerUnit);\r
\r
  const effStartRad = startAngleRad ?? circle?.startAngle;\r
  const effEndRad = endAngleRad ?? circle?.endAngle;\r
  const effAnti = anticlockwise ?? circle?.anticlockwise;\r
  let resolvedStartDeg = effStartRad !== undefined ? (effStartRad * 180) / Math.PI : startAngleDeg;\r
  let resolvedEndDeg = effEndRad !== undefined ? (effEndRad * 180) / Math.PI : endAngleDeg;\r
  if (effStartRad !== undefined && effEndRad !== undefined && effAnti === false && resolvedEndDeg > resolvedStartDeg) {\r
    resolvedEndDeg -= 360;\r
  } else if (effStartRad !== undefined && effEndRad !== undefined && effAnti === true && resolvedEndDeg < resolvedStartDeg) {\r
    resolvedEndDeg += 360;\r
  }\r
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
  const {points, fullPath, arcLength} = useMemo(() => {\r
    const steps = 96;\r
    const pts: Point2D[] = [];\r
    for (let i = 0; i <= steps; i++) {\r
      const deg = resolvedStartDeg + ((resolvedEndDeg - resolvedStartDeg) * i) / steps;\r
      const rad = (deg * Math.PI) / 180;\r
      pts.push({\r
        x: cx + rPx * Math.cos(rad),\r
        y: cy - rPx * Math.sin(rad),\r
      });\r
    }\r
    const d = pts\r
      .map((p, idx) => \`\${idx === 0 ? 'M' : 'L'} \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`)\r
      .join(' ');\r
    return {\r
      points: pts,\r
      fullPath: d,\r
      arcLength: computePolylineLength(pts),\r
    };\r
  }, [cx, cy, rPx, resolvedStartDeg, resolvedEndDeg]);\r
\r
  if (progress <= 0.01) {\r
    return null;\r
  }\r
\r
  const visibleCount = Math.max(2, Math.floor(points.length * progress));\r
  const dashedPartialPath = dashed\r
    ? points\r
        .slice(0, visibleCount)\r
        .map((p, idx) => \`\${idx === 0 ? 'M' : 'L'} \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`)\r
        .join(' ')\r
    : fullPath;\r
\r
  const midDeg = (resolvedStartDeg + resolvedEndDeg) / 2;\r
  const midRad = (midDeg * Math.PI) / 180;\r
  const lx = cx + (rPx + 24) * Math.cos(midRad);\r
  const ly = cy - (rPx + 24) * Math.sin(midRad);\r
\r
  return (\r
    <g>\r
      {fill !== 'none' && (\r
        <circle\r
          cx={cx}\r
          cy={cy}\r
          r={rPx}\r
          fill={fill}\r
          opacity={progress}\r
        />\r
      )}\r
\r
      {dashed ? (\r
        <path\r
          d={dashedPartialPath}\r
          fill="none"\r
          stroke={resolvedStroke}\r
          strokeWidth={strokeWidth}\r
          strokeDasharray={strokeDasharray}\r
          strokeLinecap="round"\r
        />\r
      ) : (\r
        <path\r
          d={fullPath}\r
          fill="none"\r
          stroke={resolvedStroke}\r
          strokeWidth={strokeWidth}\r
          strokeLinecap="round"\r
          strokeDasharray={arcLength}\r
          strokeDashoffset={arcLength * (1 - progress)}\r
        />\r
      )}\r
\r
      {showCenter && (\r
        <circle cx={cx} cy={cy} r={4.5} fill={resolvedStroke} opacity={progress} />\r
      )}\r
\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={lx}\r
          y={ly}\r
          fontSize={22}\r
          color={resolvedStroke}\r
          opacity={progress}\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};