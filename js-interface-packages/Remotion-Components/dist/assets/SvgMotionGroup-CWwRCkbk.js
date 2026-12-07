var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {\r
  EasingPreset,\r
  NonSpringEasingPreset,\r
  SpringPresetName,\r
  StaticBehavior,\r
  useMotionProgress,\r
} from '../../timeline/useMotionProgress';\r
import type {MotionTimingProps} from '../../kernel/tokens';\r
\r
export interface SvgMotionGroupProps extends MotionTimingProps {\r
  children: React.ReactNode;\r
  /** Transform anchor \`[ox, oy]\` in SVG user-space coordinates (eliminates CSS transform-origin browser differences). */\r
  origin?: [number, number];\r
  /** Initial horizontal offset in SVG user-space units (default \`0\`). */\r
  fromX?: number;\r
  /** Initial vertical offset in SVG user-space units (default \`0\`). */\r
  fromY?: number;\r
  /** Initial scale multiplier around \`origin\` (default \`1\`). */\r
  fromScale?: number;\r
  /** Target settled scale multiplier (default \`1\`). */\r
  toScale?: number;\r
  /** Initial rotation in degrees around \`origin\` (default \`0\`). */\r
  fromRotateDeg?: number;\r
  /** Initial SVG opacity (default \`0\`). */\r
  fromOpacity?: number;\r
  /** Area-preserving velocity squash & stretch factor in \`[0, 0.25]\` (default \`0\`). */\r
  squashStretch?: number;\r
  easing?: EasingPreset;\r
  exitEasing?: NonSpringEasingPreset;\r
  springPreset?: SpringPresetName;\r
  bounce?: number;\r
  damping?: number;\r
  stiffness?: number;\r
  mass?: number;\r
  overshootClamping?: boolean;\r
  outFrames?: number;\r
  outSec?: number;\r
  totalFrames?: number;\r
  totalSec?: number;\r
  exit?: 'auto' | 'none';\r
  exitX?: number;\r
  exitY?: number;\r
  staticBehavior?: StaticBehavior;\r
  disabled?: boolean;\r
  style?: React.CSSProperties;\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
export const SvgMotionGroup: React.FC<SvgMotionGroupProps> = ({\r
  children,\r
  origin = [0, 0],\r
  fromX = 0,\r
  fromY = 0,\r
  fromScale = 1,\r
  toScale = 1,\r
  fromRotateDeg = 0,\r
  fromOpacity = 0,\r
  squashStretch = 0,\r
  delayFrames,\r
  delaySec,\r
  durationFrames,\r
  durationSec,\r
  easing = 'spring',\r
  exitEasing = 'emphasizedAccelerate',\r
  springPreset,\r
  bounce,\r
  damping,\r
  stiffness,\r
  mass = 1,\r
  overshootClamping = false,\r
  outFrames,\r
  outSec,\r
  totalFrames,\r
  totalSec,\r
  exit = 'none',\r
  exitX,\r
  exitY,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const capabilities = useRenderCapabilities();\r
  const {progress, inProgress, outProgress, velocity, phase} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames,\r
    durationSec,\r
    easing,\r
    springPreset,\r
    bounce,\r
    damping,\r
    stiffness,\r
    mass,\r
    overshootClamping,\r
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
  if (disabled) {\r
    return <g style={style}>{children}</g>;\r
  }\r
\r
  const clampedOpacity =\r
    fromOpacity + (1 - fromOpacity) * clamp01(progress);\r
\r
  if (capabilities.reducedMotion) {\r
    return (\r
      <g opacity={clampedOpacity} style={style}>\r
        {children}\r
      </g>\r
    );\r
  }\r
\r
  const isExiting = phase === 'exiting' || phase === 'exited';\r
  const tx = isExiting\r
    ? (exitX ?? fromX) * outProgress\r
    : fromX * (1 - inProgress);\r
  const ty = isExiting\r
    ? (exitY ?? fromY) * outProgress\r
    : fromY * (1 - inProgress);\r
  const rotDeg = isExiting\r
    ? fromRotateDeg * outProgress\r
    : fromRotateDeg * (1 - inProgress);\r
\r
  const baseScale = Math.max(0.0001, fromScale + (toScale - fromScale) * progress);\r
  let sx = baseScale;\r
  let sy = baseScale;\r
  if (\r
    squashStretch > 0 &&\r
    (phase === 'entering' || phase === 'exiting')\r
  ) {\r
    const velNorm = Math.tanh(velocity * 0.25);\r
    const alpha = Math.min(0.28, Math.max(0, squashStretch));\r
    const stretch = 1 + alpha * Math.abs(velNorm);\r
    sx = baseScale * stretch;\r
    sy = baseScale / stretch;\r
  }\r
\r
  const [ox, oy] = origin;\r
  const hasOrigin = Math.abs(ox) > 1e-4 || Math.abs(oy) > 1e-4;\r
  const scaleCmd =\r
    Math.abs(sx - sy) < 1e-4\r
      ? \`scale(\${sx.toFixed(4)})\`\r
      : \`scale(\${sx.toFixed(4)}, \${sy.toFixed(4)})\`;\r
\r
  const transformParts = [\r
    \`translate(\${(tx + ox).toFixed(3)}, \${(ty + oy).toFixed(3)})\`,\r
  ];\r
  if (Math.abs(rotDeg) > 0.005) {\r
    transformParts.push(\`rotate(\${rotDeg.toFixed(3)})\`);\r
  }\r
  if (Math.abs(sx - 1) > 1e-4 || Math.abs(sy - 1) > 1e-4) {\r
    transformParts.push(scaleCmd);\r
  }\r
  if (hasOrigin) {\r
    transformParts.push(\`translate(\${(-ox).toFixed(3)}, \${(-oy).toFixed(3)})\`);\r
  }\r
\r
  return (\r
    <g\r
      opacity={clampedOpacity}\r
      transform={transformParts.join(' ')}\r
      style={style}\r
    >\r
      {children}\r
    </g>\r
  );\r
};\r
`;export{e as default};