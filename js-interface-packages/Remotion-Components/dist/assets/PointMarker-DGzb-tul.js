var e=`import React from 'react';\r
import {interpolate, spring} from 'remotion';\r
import {MotionTimingProps, SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {useCoordinateSystem} from './CoordinateContext';\r
import {normalizePoint2D, Point2DInput} from './fastcalcTypes';\r
\r
export type PointLabelPosition =\r
  | 'top'\r
  | 'bottom'\r
  | 'left'\r
  | 'right'\r
  | 'top-right'\r
  | 'top-left'\r
  | 'bottom-right'\r
  | 'bottom-left';\r
\r
export interface PointMarkerProps extends MotionTimingProps {\r
  x?: number;\r
  y?: number;\r
  at?: Point2DInput;\r
  label?: string;\r
  labelPosition?: PointLabelPosition;\r
  labelOffset?: number;\r
  color?: string;\r
  radius?: number;\r
  filled?: boolean;\r
  projectToAxes?: boolean;\r
  xTickLabel?: string;\r
  yTickLabel?: string;\r
}\r
\r
const getLabelOffset = (\r
  pos: PointLabelPosition,\r
  dist: number\r
): {dx: number; dy: number; anchor: 'start' | 'center' | 'end'} => {\r
  switch (pos) {\r
    case 'top':\r
      return {dx: 0, dy: -dist, anchor: 'center'};\r
    case 'bottom':\r
      return {dx: 0, dy: dist + 4, anchor: 'center'};\r
    case 'left':\r
      return {dx: -dist, dy: 0, anchor: 'end'};\r
    case 'right':\r
      return {dx: dist, dy: 0, anchor: 'start'};\r
    case 'top-left':\r
      return {dx: -dist * 0.85, dy: -dist * 0.85, anchor: 'end'};\r
    case 'bottom-left':\r
      return {dx: -dist * 0.85, dy: dist * 0.85, anchor: 'end'};\r
    case 'bottom-right':\r
      return {dx: dist * 0.85, dy: dist * 0.85, anchor: 'start'};\r
    case 'top-right':\r
    default:\r
      return {dx: dist * 0.85, dy: -dist * 0.85, anchor: 'start'};\r
  }\r
};\r
\r
export const PointMarker: React.FC<PointMarkerProps> = ({\r
  x,\r
  y,\r
  at,\r
  label,\r
  labelPosition = 'top-right',\r
  labelOffset = 22,\r
  color,\r
  radius = 7,\r
  filled = true,\r
  projectToAxes = false,\r
  xTickLabel,\r
  yTickLabel,\r
  delayFrames = 0,\r
  durationFrames = 24,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.warning;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const {plotBounds, toSvgX, toSvgY} = useCoordinateSystem();\r
\r
  const localFrame = Math.max(0, frame - delayFrames);\r
  const pop = spring({\r
    frame: localFrame,\r
    fps,\r
    config: {damping: 16, stiffness: 160},\r
  });\r
\r
  const projProgress =\r
    durationFrames > 0\r
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : frame >= delayFrames\r
        ? 1\r
        : 0;\r
\r
  const [resolvedX, resolvedY] = at !== undefined ? normalizePoint2D(at) : [x ?? 0, y ?? 0];\r
  const sx = toSvgX(resolvedX);\r
  const sy = toSvgY(resolvedY);\r
  const originSvgX = Math.min(plotBounds.right, Math.max(plotBounds.left, toSvgX(0)));\r
  const originSvgY = Math.min(plotBounds.bottom, Math.max(plotBounds.top, toSvgY(0)));\r
\r
  const {dx, dy, anchor} = getLabelOffset(labelPosition, labelOffset);\r
\r
  const projToXEndY = sy + (originSvgY - sy) * projProgress;\r
  const projToYEndX = sx + (originSvgX - sx) * projProgress;\r
\r
  return (\r
    <g opacity={frame >= delayFrames ? 1 : 0}>\r
      {projectToAxes && projProgress > 0.01 && (\r
        <>\r
          <line\r
            x1={sx}\r
            y1={sy}\r
            x2={sx}\r
            y2={projToXEndY}\r
            stroke={resolvedColor}\r
            strokeWidth={2}\r
            strokeDasharray="7 6"\r
            opacity={0.8}\r
          />\r
          <line\r
            x1={sx}\r
            y1={sy}\r
            x2={projToYEndX}\r
            y2={sy}\r
            stroke={resolvedColor}\r
            strokeWidth={2}\r
            strokeDasharray="7 6"\r
            opacity={0.8}\r
          />\r
          {xTickLabel && (\r
            <SvgLatex\r
              latex={xTickLabel}\r
              x={sx}\r
              y={originSvgY + (sy <= originSvgY ? 22 : -22)}\r
              fontSize={20}\r
              color={resolvedColor}\r
              anchor="center"\r
              opacity={projProgress}\r
              halo\r
            />\r
          )}\r
          {yTickLabel && (\r
            <SvgLatex\r
              latex={yTickLabel}\r
              x={originSvgX + (sx >= originSvgX ? -14 : 14)}\r
              y={sy}\r
              fontSize={20}\r
              color={resolvedColor}\r
              anchor={sx >= originSvgX ? 'end' : 'start'}\r
              opacity={projProgress}\r
              halo\r
            />\r
          )}\r
        </>\r
      )}\r
\r
      <circle\r
        cx={sx}\r
        cy={sy}\r
        r={radius * pop}\r
        fill={filled ? resolvedColor : theme.colors.background}\r
        stroke={resolvedColor}\r
        strokeWidth={filled ? 2.5 : 3.5}\r
      />\r
\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={sx + dx}\r
          y={sy + dy}\r
          fontSize={23}\r
          color={resolvedColor}\r
          anchor={anchor}\r
          opacity={pop}\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};