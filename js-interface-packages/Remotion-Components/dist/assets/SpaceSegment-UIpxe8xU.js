var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {normalizePoint3D, SpacePointInput, useSpace3D} from './Space3DContext';\r
\r
export interface SpaceSegmentProps extends MotionTimingProps {\r
  from: SpacePointInput;\r
  to: SpacePointInput;\r
  kind?: 'solid' | 'dashed' | 'altitude';\r
  dashed?: boolean;\r
  showRightAngle?: boolean;\r
  rightAngleRef?: SpacePointInput;\r
  rightAngleSize?: number;\r
  color?: string;\r
  strokeWidth?: number;\r
  label?: string;\r
}\r
\r
export const SpaceSegment: React.FC<SpaceSegmentProps> = ({\r
  from,\r
  to,\r
  kind = 'solid',\r
  dashed,\r
  showRightAngle = false,\r
  rightAngleRef,\r
  rightAngleSize = 0.32,\r
  color,\r
  strokeWidth = 3,\r
  label,\r
  delayFrames = 0,\r
  durationFrames = 26,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor =\r
    color ?? (kind === 'altitude' ? theme.colors.warning : theme.colors.accent);\r
  const isDashed = dashed ?? (kind === 'dashed' || kind === 'altitude');\r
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
  const p1_3d = normalizePoint3D(from);\r
  const p2_3d = normalizePoint3D(to);\r
  const p1 = project(p1_3d);\r
  const p2 = project(p2_3d);\r
\r
  const cx = p1.x + (p2.x - p1.x) * progress;\r
  const cy = p1.y + (p2.y - p1.y) * progress;\r
\r
  // Projected 3D parallelogram right-angle symbol at \`to\` (the foot of perpendicular)\r
  const renderRightAngle = () => {\r
    if (!showRightAngle || !rightAngleRef) {\r
      return null;\r
    }\r
    const ref3d = normalizePoint3D(rightAngleRef);\r
    const vUp = {x: p1_3d.x - p2_3d.x, y: p1_3d.y - p2_3d.y, z: p1_3d.z - p2_3d.z};\r
    const vRef = {x: ref3d.x - p2_3d.x, y: ref3d.y - p2_3d.y, z: ref3d.z - p2_3d.z};\r
    const lenUp = Math.hypot(vUp.x, vUp.y, vUp.z) || 1;\r
    const lenRef = Math.hypot(vRef.x, vRef.y, vRef.z) || 1;\r
\r
    const u1 = {\r
      x: (vUp.x / lenUp) * rightAngleSize,\r
      y: (vUp.y / lenUp) * rightAngleSize,\r
      z: (vUp.z / lenUp) * rightAngleSize,\r
    };\r
    const u2 = {\r
      x: (vRef.x / lenRef) * rightAngleSize,\r
      y: (vRef.y / lenRef) * rightAngleSize,\r
      z: (vRef.z / lenRef) * rightAngleSize,\r
    };\r
\r
    const q1 = project({x: p2_3d.x + u1.x, y: p2_3d.y + u1.y, z: p2_3d.z + u1.z});\r
    const q2 = project({x: p2_3d.x + u2.x, y: p2_3d.y + u2.y, z: p2_3d.z + u2.z});\r
    const qCorner = project({\r
      x: p2_3d.x + u1.x + u2.x,\r
      y: p2_3d.y + u1.y + u2.y,\r
      z: p2_3d.z + u1.z + u2.z,\r
    });\r
\r
    return (\r
      <polyline\r
        points={\`\${q1.x},\${q1.y} \${qCorner.x},\${qCorner.y} \${q2.x},\${q2.y}\`}\r
        fill="none"\r
        stroke={resolvedColor}\r
        strokeWidth={2}\r
        opacity={progress}\r
      />\r
    );\r
  };\r
\r
  return (\r
    <g>\r
      <line\r
        x1={p1.x}\r
        y1={p1.y}\r
        x2={cx}\r
        y2={cy}\r
        stroke={resolvedColor}\r
        strokeWidth={strokeWidth}\r
        strokeDasharray={isDashed ? '8 6' : undefined}\r
        strokeLinecap="round"\r
      />\r
      {renderRightAngle()}\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={(p1.x + p2.x) / 2 + 16}\r
          y={(p1.y + p2.y) / 2 - 12}\r
          fontSize={22}\r
          color={resolvedColor}\r
          opacity={progress}\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};