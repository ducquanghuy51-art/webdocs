var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {GeoPointInput, normalizeGeoPoint, useGeometryCanvas} from './GeometryContext';\r
\r
export interface GeoAngleProps extends MotionTimingProps {\r
  vertex: GeoPointInput;\r
  rayA: GeoPointInput;\r
  rayB: GeoPointInput;\r
  isRightAngle?: boolean;\r
  arcs?: 1 | 2 | 3;\r
  radiusPx?: number;\r
  fill?: string;\r
  color?: string;\r
  label?: string;\r
  reflex?: boolean;\r
}\r
\r
export const GeoAngle: React.FC<GeoAngleProps> = ({\r
  vertex,\r
  rayA,\r
  rayB,\r
  isRightAngle = false,\r
  arcs = 1,\r
  radiusPx = 30,\r
  fill,\r
  color,\r
  label,\r
  reflex = false,\r
  delayFrames = 0,\r
  durationFrames = 18,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.warning;\r
  const resolvedFill = fill ?? theme.colors.accentSoft;\r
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
  if (progress <= 0.01) {\r
    return null;\r
  }\r
\r
  const [vCoordX, vCoordY] = normalizeGeoPoint(vertex);\r
  const [aCoordX, aCoordY] = normalizeGeoPoint(rayA);\r
  const [bCoordX, bCoordY] = normalizeGeoPoint(rayB);\r
  const vx = toSvgX(vCoordX);\r
  const vy = toSvgY(vCoordY);\r
  const ax = toSvgX(aCoordX);\r
  const ay = toSvgY(aCoordY);\r
  const bx = toSvgX(bCoordX);\r
  const by = toSvgY(bCoordY);\r
\r
  const dAx = ax - vx;\r
  const dAy = ay - vy;\r
  const dBx = bx - vx;\r
  const dBy = by - vy;\r
  const lenA = Math.hypot(dAx, dAy) || 1;\r
  const lenB = Math.hypot(dBx, dBy) || 1;\r
  const uAx = dAx / lenA;\r
  const uAy = dAy / lenA;\r
  const uBx = dBx / lenB;\r
  const uBy = dBy / lenB;\r
\r
  if (isRightAngle) {\r
    const s = radiusPx * 0.68;\r
    const p1x = vx + uAx * s;\r
    const p1y = vy + uAy * s;\r
    const p2x = vx + uBx * s;\r
    const p2y = vy + uBy * s;\r
    const pcx = vx + (uAx + uBx) * s;\r
    const pcy = vy + (uAy + uBy) * s;\r
\r
    return (\r
      <g opacity={progress}>\r
        <polygon\r
          points={\`\${vx},\${vy} \${p1x},\${p1y} \${pcx},\${pcy} \${p2x},\${p2y}\`}\r
          fill={resolvedFill}\r
          opacity={0.55}\r
        />\r
        <polyline\r
          points={\`\${p1x},\${p1y} \${pcx},\${pcy} \${p2x},\${p2y}\`}\r
          fill="none"\r
          stroke={resolvedColor}\r
          strokeWidth={2.5}\r
          strokeLinejoin="round"\r
        />\r
      </g>\r
    );\r
  }\r
\r
  const angA = Math.atan2(uAy, uAx);\r
  const angB = Math.atan2(uBy, uBx);\r
  let delta = angB - angA;\r
  while (delta <= -Math.PI) delta += 2 * Math.PI;\r
  while (delta > Math.PI) delta -= 2 * Math.PI;\r
  if (reflex && Math.abs(delta) < Math.PI) {\r
    delta = delta >= 0 ? delta - 2 * Math.PI : delta + 2 * Math.PI;\r
  }\r
\r
  const buildArcPath = (r: number, sweepDelta: number, closedWedge: boolean): string => {\r
    const steps = 32;\r
    const pts: string[] = [];\r
    for (let i = 0; i <= steps; i++) {\r
      const a = angA + (sweepDelta * i) / steps;\r
      const px = vx + r * Math.cos(a);\r
      const py = vy + r * Math.sin(a);\r
      pts.push(\`\${i === 0 ? (closedWedge ? 'L' : 'M') : 'L'} \${px.toFixed(2)} \${py.toFixed(2)}\`);\r
    }\r
    if (closedWedge) {\r
      return \`M \${vx.toFixed(2)} \${vy.toFixed(2)} \${pts.join(' ')} Z\`;\r
    }\r
    return pts.join(' ');\r
  };\r
\r
  const curDelta = delta * progress;\r
  const bisector = angA + delta / 2;\r
  const labelDist = radiusPx + (arcs - 1) * 6 + 20;\r
\r
  return (\r
    <g opacity={Math.min(1, progress * 1.4)}>\r
      <path d={buildArcPath(radiusPx, curDelta, true)} fill={resolvedFill} opacity={0.45} />\r
      {Array.from({length: arcs}).map((_, idx) => {\r
        const r = radiusPx + idx * 6;\r
        return (\r
          <path\r
            key={idx}\r
            d={buildArcPath(r, curDelta, false)}\r
            fill="none"\r
            stroke={resolvedColor}\r
            strokeWidth={2.4}\r
            strokeLinecap="round"\r
          />\r
        );\r
      })}\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={vx + labelDist * Math.cos(bisector)}\r
          y={vy + labelDist * Math.sin(bisector)}\r
          fontSize={21}\r
          color={resolvedColor}\r
          opacity={progress}\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};