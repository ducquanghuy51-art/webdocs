var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {useSpace3D} from './Space3DContext';\r
\r
export interface OxyzAxesProps extends MotionTimingProps {\r
  axisLength?: number;\r
  showUnitVectors?: boolean;\r
  showNegativeAxes?: boolean;\r
  color?: string;\r
}\r
\r
const renderArrowHead = (\r
  x1: number,\r
  y1: number,\r
  x2: number,\r
  y2: number,\r
  color: string,\r
  size = 11\r
) => {\r
  const angle = Math.atan2(y2 - y1, x2 - x1);\r
  const lx = x2 - size * Math.cos(angle - Math.PI / 6);\r
  const ly = y2 - size * Math.sin(angle - Math.PI / 6);\r
  const rx = x2 - size * Math.cos(angle + Math.PI / 6);\r
  const ry = y2 - size * Math.sin(angle + Math.PI / 6);\r
  return <polygon points={\`\${x2},\${y2} \${lx},\${ly} \${rx},\${ry}\`} fill={color} />;\r
};\r
\r
export const OxyzAxes: React.FC<OxyzAxesProps> = ({\r
  axisLength = 3.2,\r
  showUnitVectors = false,\r
  showNegativeAxes = false,\r
  color,\r
  delayFrames = 0,\r
  durationFrames = 26,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.axis;\r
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
  const O = project({x: 0, y: 0, z: 0});\r
  const X = project({x: axisLength * progress, y: 0, z: 0});\r
  const Y = project({x: 0, y: axisLength * progress, z: 0});\r
  const Z = project({x: 0, y: 0, z: axisLength * progress});\r
\r
  const negX = project({x: -axisLength * 0.55 * progress, y: 0, z: 0});\r
  const negY = project({x: 0, y: -axisLength * 0.55 * progress, z: 0});\r
  const negZ = project({x: 0, y: 0, z: -axisLength * 0.55 * progress});\r
\r
  const ui = project({x: 1, y: 0, z: 0});\r
  const uj = project({x: 0, y: 1, z: 0});\r
  const uk = project({x: 0, y: 0, z: 1});\r
\r
  return (\r
    <g>\r
      {showNegativeAxes && (\r
        <g opacity={0.45}>\r
          <line x1={O.x} y1={O.y} x2={negX.x} y2={negX.y} stroke={resolvedColor} strokeWidth={1.8} strokeDasharray="6 5" />\r
          <line x1={O.x} y1={O.y} x2={negY.x} y2={negY.y} stroke={resolvedColor} strokeWidth={1.8} strokeDasharray="6 5" />\r
          <line x1={O.x} y1={O.y} x2={negZ.x} y2={negZ.y} stroke={resolvedColor} strokeWidth={1.8} strokeDasharray="6 5" />\r
        </g>\r
      )}\r
\r
      {/* Ox, Oy, Oz axes */}\r
      <line x1={O.x} y1={O.y} x2={X.x} y2={X.y} stroke={resolvedColor} strokeWidth={2.6} />\r
      <line x1={O.x} y1={O.y} x2={Y.x} y2={Y.y} stroke={resolvedColor} strokeWidth={2.6} />\r
      <line x1={O.x} y1={O.y} x2={Z.x} y2={Z.y} stroke={resolvedColor} strokeWidth={2.6} />\r
\r
      {renderArrowHead(O.x, O.y, X.x, X.y, resolvedColor)}\r
      {renderArrowHead(O.x, O.y, Y.x, Y.y, resolvedColor)}\r
      {renderArrowHead(O.x, O.y, Z.x, Z.y, resolvedColor)}\r
\r
      <SvgLatex latex="O" x={O.x - 16} y={O.y + 18} fontSize={22} color={resolvedColor} halo />\r
      <SvgLatex latex="x" x={X.x - 12} y={X.y + 18} fontSize={24} color={theme.colors.textMuted} opacity={progress} halo />\r
      <SvgLatex latex="y" x={Y.x + 16} y={Y.y + 4} fontSize={24} color={theme.colors.textMuted} opacity={progress} halo />\r
      <SvgLatex latex="z" x={Z.x} y={Z.y - 22} fontSize={24} color={theme.colors.textMuted} opacity={progress} halo />\r
\r
      {showUnitVectors && progress > 0.45 && (\r
        <g opacity={interpolate(progress, [0.45, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}>\r
          <line x1={O.x} y1={O.y} x2={ui.x} y2={ui.y} stroke={theme.colors.danger} strokeWidth={4} />\r
          {renderArrowHead(O.x, O.y, ui.x, ui.y, theme.colors.danger, 10)}\r
          <SvgLatex latex="\\vec{i}" x={ui.x - 14} y={ui.y - 12} fontSize={20} color={theme.colors.danger} halo />\r
\r
          <line x1={O.x} y1={O.y} x2={uj.x} y2={uj.y} stroke={theme.colors.success} strokeWidth={4} />\r
          {renderArrowHead(O.x, O.y, uj.x, uj.y, theme.colors.success, 10)}\r
          <SvgLatex latex="\\vec{j}" x={uj.x} y={uj.y + 20} fontSize={20} color={theme.colors.success} halo />\r
\r
          <line x1={O.x} y1={O.y} x2={uk.x} y2={uk.y} stroke={theme.colors.accent} strokeWidth={4} />\r
          {renderArrowHead(O.x, O.y, uk.x, uk.y, theme.colors.accent, 10)}\r
          <SvgLatex latex="\\vec{k}" x={uk.x + 18} y={uk.y} fontSize={20} color={theme.colors.accent} halo />\r
        </g>\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};