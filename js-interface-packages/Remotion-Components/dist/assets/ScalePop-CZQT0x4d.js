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
export interface ScalePopProps extends MotionTimingProps {\r
  children: React.ReactNode;\r
  fromScale?: number;\r
  toScale?: number;\r
  fromOpacity?: number;\r
  origin?: string;\r
  easing?: EasingPreset;\r
  springPreset?: SpringPresetName;\r
  bounce?: number;\r
  damping?: number;\r
  stiffness?: number;\r
  mass?: number;\r
  overshootClamping?: boolean;\r
  /** Area-preserving squash & stretch factor in [0, 0.25] driven by instantaneous velocity dp/dt. */\r
  squashStretch?: number;\r
  outFrames?: number;\r
  outSec?: number;\r
  totalFrames?: number;\r
  totalSec?: number;\r
  exit?: 'auto' | 'none';\r
  exitEasing?: NonSpringEasingPreset;\r
  staticBehavior?: StaticBehavior;\r
  disabled?: boolean;\r
  style?: React.CSSProperties;\r
}\r
\r
export const ScalePop: React.FC<ScalePopProps> = ({\r
  children,\r
  fromScale = 0.84,\r
  toScale = 1,\r
  fromOpacity = 0,\r
  origin = 'center center',\r
  easing = 'spring',\r
  springPreset,\r
  bounce,\r
  delayFrames,\r
  delaySec,\r
  durationFrames,\r
  durationSec,\r
  damping,\r
  stiffness,\r
  mass = 1,\r
  overshootClamping = false,\r
  squashStretch = 0,\r
  outFrames,\r
  outSec,\r
  totalFrames,\r
  totalSec,\r
  exit = 'none',\r
  exitEasing = 'emphasizedAccelerate',\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const capabilities = useRenderCapabilities();\r
  const {progress, velocity, phase} = useMotionProgress({\r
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
    return <div style={style}>{children}</div>;\r
  }\r
\r
  const clampedOpacityProgress = Math.max(0, Math.min(1, progress));\r
  const currentScale = fromScale + (toScale - fromScale) * progress;\r
  const currentOpacity =\r
    fromOpacity + (1 - fromOpacity) * clampedOpacityProgress;\r
\r
  let transform = \`scale(\${currentScale.toFixed(4)}) translate3d(0, 0, 0)\`;\r
  if (\r
    squashStretch > 0 &&\r
    !capabilities.reducedMotion &&\r
    (phase === 'entering' || phase === 'exiting')\r
  ) {\r
    const velNorm = Math.tanh(velocity * 0.25);\r
    const alpha = Math.min(0.28, Math.max(0, squashStretch));\r
    const stretch = 1 + alpha * Math.abs(velNorm);\r
    const sx = currentScale * stretch;\r
    const sy = currentScale / stretch;\r
    transform = \`scale(\${sx.toFixed(4)}, \${sy.toFixed(4)}) translate3d(0, 0, 0)\`;\r
  }\r
\r
  return (\r
    <div\r
      style={{\r
        ...style,\r
        opacity: currentOpacity,\r
        transform,\r
        transformOrigin: origin,\r
      }}\r
    >\r
      {children}\r
    </div>\r
  );\r
};\r
`;export{e as default};