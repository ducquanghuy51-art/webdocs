var e=`import React, {useMemo} from 'react';\r
import {\r
  type Point2D,\r
  sampleArcLengthQuadraticBezier,\r
} from '../../kernel/geometry';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {\r
  EasingPreset,\r
  NonSpringEasingPreset,\r
  SpringPresetName,\r
  StaticBehavior,\r
  useMotionProgress,\r
} from '../../timeline/useMotionProgress';\r
import type {MotionTimingProps} from '../../kernel/tokens';\r
\r
export interface ArcMotionProps extends MotionTimingProps {\r
  children: React.ReactNode;\r
  /** Starting stage coordinate \`{x, y}\` in pixels. */\r
  from: Point2D;\r
  /** Target stage coordinate \`{x, y}\` in pixels. */\r
  to: Point2D;\r
  /** Relative perpendicular curvature vs chord AB in \`[-1, 1]\` (positive arcs upward/left, negative downward; default \`0.28\`). */\r
  curvature?: number;\r
  /** Explicit quadratic Bezier control point overriding \`curvature\`. */\r
  controlPoint?: Point2D;\r
  /** Automatically rotates the element to follow the instantaneous arc tangent (default \`false\`). */\r
  autoOrient?: boolean;\r
  /** Additional rotation offset in degrees added to the tangent angle when \`autoOrient\` is true (default \`0\`). */\r
  orientOffsetDeg?: number;\r
  /** Draws a subtle dashed SVG guide along the quadratic Bezier curve (default \`false\`). */\r
  showGhostPath?: boolean;\r
  /** Optional stroke color override for \`showGhostPath\`. */\r
  ghostPathColor?: string;\r
  /** Stroke width in px for \`showGhostPath\` (default \`2\`). */\r
  ghostStrokeWidth?: number;\r
  /** Optional starting opacity faded to 1 on entrance (default \`1\`). */\r
  fromOpacity?: number;\r
  /** Entrance easing preset (default \`'editorialOut'\`). */\r
  easing?: EasingPreset;\r
  /** Exit easing preset (default \`'emphasizedAccelerate'\`). */\r
  exitEasing?: NonSpringEasingPreset;\r
  springPreset?: SpringPresetName;\r
  bounce?: number;\r
  outFrames?: number;\r
  outSec?: number;\r
  totalFrames?: number;\r
  totalSec?: number;\r
  exit?: 'auto' | 'none';\r
  staticBehavior?: StaticBehavior;\r
  disabled?: boolean;\r
  style?: React.CSSProperties;\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
export const ArcMotion: React.FC<ArcMotionProps> = ({\r
  children,\r
  from,\r
  to,\r
  curvature = 0.28,\r
  controlPoint,\r
  autoOrient = false,\r
  orientOffsetDeg = 0,\r
  showGhostPath = false,\r
  ghostPathColor,\r
  ghostStrokeWidth = 2,\r
  fromOpacity = 1,\r
  delayFrames,\r
  delaySec,\r
  durationFrames,\r
  durationSec,\r
  easing = 'editorialOut',\r
  exitEasing = 'emphasizedAccelerate',\r
  springPreset,\r
  bounce,\r
  outFrames,\r
  outSec,\r
  totalFrames,\r
  totalSec,\r
  exit = 'none',\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const hasExplicitDuration =\r
    typeof durationFrames === 'number' || typeof durationSec === 'number';\r
\r
  const {progress, inProgress, outProgress, phase} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: hasExplicitDuration ? durationFrames : 28,\r
    durationSec,\r
    easing,\r
    springPreset,\r
    bounce,\r
    outFrames,\r
    outSec,\r
    totalFrames,\r
    totalSec,\r
    exit,\r
    exitEasing,\r
    staticBehavior,\r
    disabled,\r
  });\r
\r
  const resolvedControl = useMemo<Point2D>(() => {\r
    if (controlPoint) {\r
      return controlPoint;\r
    }\r
    const dx = to.x - from.x;\r
    const dy = to.y - from.y;\r
    const dist = Math.hypot(dx, dy);\r
    const mx = (from.x + to.x) * 0.5;\r
    const my = (from.y + to.y) * 0.5;\r
    if (dist < 1e-6) {\r
      return {x: mx, y: my};\r
    }\r
    const nx = dy / dist;\r
    const ny = -dx / dist;\r
    return {\r
      x: mx + nx * curvature * dist,\r
      y: my + ny * curvature * dist,\r
    };\r
  }, [controlPoint, curvature, from.x, from.y, to.x, to.y]);\r
\r
  const sampler = useMemo(\r
    () => sampleArcLengthQuadraticBezier(from, resolvedControl, to, 48),\r
    [from, resolvedControl, to]\r
  );\r
\r
  if (disabled) {\r
    return (\r
      <div\r
        style={{\r
          position: 'absolute',\r
          left: 0,\r
          top: 0,\r
          ...style,\r
          transform: \`translate3d(\${to.x.toFixed(2)}px, \${to.y.toFixed(2)}px, 0) translate(-50%, -50%)\`,\r
        }}\r
      >\r
        {children}\r
      </div>\r
    );\r
  }\r
\r
  const exitOpacity = phase === 'exiting' || phase === 'exited' ? 1 - outProgress : 1;\r
  const computedOpacity =\r
    (fromOpacity + (1 - fromOpacity) * clamp01(inProgress)) * clamp01(exitOpacity);\r
\r
  if (capabilities.reducedMotion) {\r
    return (\r
      <div\r
        style={{\r
          position: 'absolute',\r
          left: 0,\r
          top: 0,\r
          ...style,\r
          opacity: clamp01(progress),\r
          transform: \`translate3d(\${to.x.toFixed(2)}px, \${to.y.toFixed(2)}px, 0) translate(-50%, -50%)\`,\r
        }}\r
      >\r
        {children}\r
      </div>\r
    );\r
  }\r
\r
  const sample = sampler.sampleAt(clamp01(inProgress));\r
  const angleDeg = autoOrient ? sample.tangentAngleDeg + orientOffsetDeg : 0;\r
  const rotateSuffix = autoOrient ? \` rotate(\${angleDeg.toFixed(2)}deg)\` : '';\r
\r
  const ghostOverlay = showGhostPath ? (\r
    <svg\r
      aria-hidden="true"\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        width: '100%',\r
        height: '100%',\r
        overflow: 'visible',\r
        pointerEvents: 'none',\r
      }}\r
    >\r
      <path\r
        d={\`M \${from.x.toFixed(2)} \${from.y.toFixed(2)} Q \${resolvedControl.x.toFixed(2)} \${resolvedControl.y.toFixed(2)} \${to.x.toFixed(2)} \${to.y.toFixed(2)}\`}\r
        fill="none"\r
        stroke={ghostPathColor ?? theme.colors.border}\r
        strokeWidth={ghostStrokeWidth}\r
        strokeDasharray="8 8"\r
        strokeOpacity={0.75}\r
      />\r
    </svg>\r
  ) : null;\r
\r
  return (\r
    <>\r
      {ghostOverlay}\r
      <div\r
        style={{\r
          position: 'absolute',\r
          left: 0,\r
          top: 0,\r
          ...style,\r
          opacity: computedOpacity,\r
          transform: \`translate3d(\${sample.x.toFixed(2)}px, \${sample.y.toFixed(2)}px, 0) translate(-50%, -50%)\${rotateSuffix}\`,\r
        }}\r
      >\r
        {children}\r
      </div>\r
    </>\r
  );\r
};\r
`;export{e as default};