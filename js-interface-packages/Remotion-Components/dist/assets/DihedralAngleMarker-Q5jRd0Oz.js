var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, Point3D, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {normalizePoint3D, useSpace3D} from './Space3DContext';\r
\r
export interface DihedralAngleMarkerProps extends MotionTimingProps {\r
  apex: Point3D | [number, number, number];\r
  ray1: Point3D | [number, number, number];\r
  ray2: Point3D | [number, number, number];\r
  radius?: number;\r
  showRays?: boolean;\r
  color?: string;\r
  label?: string;\r
}\r
\r
export const DihedralAngleMarker: React.FC<DihedralAngleMarkerProps> = ({\r
  apex,\r
  ray1,\r
  ray2,\r
  radius = 0.72,\r
  showRays = true,\r
  color,\r
  label = '\\\\varphi',\r
  delayFrames = 0,\r
  durationFrames = 24,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.warning;\r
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
  if (progress <= 0.01) {\r
    return null;\r
  }\r
\r
  const A = normalizePoint3D(apex);\r
  const R1 = normalizePoint3D(ray1);\r
  const R2 = normalizePoint3D(ray2);\r
\r
  const v1 = {x: R1.x - A.x, y: R1.y - A.y, z: R1.z - A.z};\r
  const v2 = {x: R2.x - A.x, y: R2.y - A.y, z: R2.z - A.z};\r
  const l1 = Math.hypot(v1.x, v1.y, v1.z) || 1;\r
  const l2 = Math.hypot(v2.x, v2.y, v2.z) || 1;\r
  const u1 = {x: v1.x / l1, y: v1.y / l1, z: v1.z / l1};\r
  const u2 = {x: v2.x / l2, y: v2.y / l2, z: v2.z / l2};\r
\r
  const dot = Math.max(-1, Math.min(1, u1.x * u2.x + u1.y * u2.y + u1.z * u2.z));\r
  const omega = Math.acos(dot);\r
  const sinOmega = Math.sin(omega);\r
\r
  const steps = 24;\r
  const arcPts2D = [];\r
  for (let i = 0; i <= steps; i++) {\r
    const t = (i / steps) * progress;\r
    let dir: Point3D;\r
    if (sinOmega < 1e-4) {\r
      dir = u1;\r
    } else {\r
      const k1 = Math.sin((1 - t) * omega) / sinOmega;\r
      const k2 = Math.sin(t * omega) / sinOmega;\r
      dir = {\r
        x: k1 * u1.x + k2 * u2.x,\r
        y: k1 * u1.y + k2 * u2.y,\r
        z: k1 * u1.z + k2 * u2.z,\r
      };\r
    }\r
    arcPts2D.push(\r
      project({\r
        x: A.x + dir.x * radius,\r
        y: A.y + dir.y * radius,\r
        z: A.z + dir.z * radius,\r
      })\r
    );\r
  }\r
\r
  const pApex = project(A);\r
  const pRay1 = project(R1);\r
  const pRay2 = project(R2);\r
\r
  const wedgePath =\r
    \`M \${pApex.x.toFixed(2)} \${pApex.y.toFixed(2)} \` +\r
    arcPts2D.map((p) => \`L \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`).join(' ') +\r
    ' Z';\r
  const arcPath = arcPts2D\r
    .map((p, idx) => \`\${idx === 0 ? 'M' : 'L'} \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`)\r
    .join(' ');\r
\r
  const midDir = {\r
    x: u1.x + u2.x,\r
    y: u1.y + u2.y,\r
    z: u1.z + u2.z,\r
  };\r
  const midLen = Math.hypot(midDir.x, midDir.y, midDir.z) || 1;\r
  const labelPt = project({\r
    x: A.x + (midDir.x / midLen) * (radius * 1.45),\r
    y: A.y + (midDir.y / midLen) * (radius * 1.45),\r
    z: A.z + (midDir.z / midLen) * (radius * 1.45),\r
  });\r
\r
  return (\r
    <g opacity={progress}>\r
      {showRays && (\r
        <>\r
          <line\r
            x1={pApex.x}\r
            y1={pApex.y}\r
            x2={pRay1.x}\r
            y2={pRay1.y}\r
            stroke={resolvedColor}\r
            strokeWidth={2.5}\r
          />\r
          <line\r
            x1={pApex.x}\r
            y1={pApex.y}\r
            x2={pRay2.x}\r
            y2={pRay2.y}\r
            stroke={resolvedColor}\r
            strokeWidth={2.5}\r
          />\r
        </>\r
      )}\r
      <path d={wedgePath} fill={resolvedColor} fillOpacity={0.25} stroke="none" />\r
      <path d={arcPath} fill="none" stroke={resolvedColor} strokeWidth={2.8} strokeLinecap="round" />\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={labelPt.x}\r
          y={labelPt.y}\r
          fontSize={22}\r
          color={resolvedColor}\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};