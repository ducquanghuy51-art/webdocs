var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {\r
  EasingPreset,\r
  NonSpringEasingPreset,\r
  SpringPresetName,\r
  StaticBehavior,\r
  useMotionProgress,\r
} from '../../timeline/useMotionProgress';\r
\r
export interface SpringSlideProps {\r
  children: React.ReactNode;\r
  fromX?: number;\r
  fromY?: number;\r
  delayFrames?: number;\r
  delaySec?: number;\r
  durationFrames?: number;\r
  durationSec?: number;\r
  damping?: number;\r
  stiffness?: number;\r
  mass?: number;\r
  overshootClamping?: boolean;\r
  /** Motion easing or \`'spring'\` (default \`'spring'\`). */\r
  easing?: EasingPreset;\r
  /** Semantic spring personality preset from \`theme.motion.springs\`. */\r
  springPreset?: SpringPresetName;\r
  /** Perceptual bounce factor in \`[-0.95, 0.95]\` (0 = critically damped). */\r
  bounce?: number;\r
  /** Optional entrance/exit opacity paired with the slide (avoids nesting \`<Fade>\`). */\r
  fromOpacity?: number;\r
  /** Optional parabolic vertical arc height (px) during motion following Disney Arcs principle (0 at start & end). */\r
  arcHeight?: number;\r
  /** Optional exit animation duration in frames (requires \`totalFrames\`/\`totalSec\`). */\r
  outFrames?: number;\r
  outSec?: number;\r
  totalFrames?: number;\r
  totalSec?: number;\r
  exit?: 'auto' | 'none';\r
  exitX?: number;\r
  exitY?: number;\r
  exitEasing?: NonSpringEasingPreset;\r
  staticBehavior?: StaticBehavior;\r
  style?: React.CSSProperties;\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
export const SpringSlide: React.FC<SpringSlideProps> = ({\r
  children,\r
  fromX = 0,\r
  fromY = 24,\r
  delayFrames,\r
  delaySec,\r
  durationFrames,\r
  durationSec,\r
  damping,\r
  stiffness,\r
  mass = 1,\r
  overshootClamping = false,\r
  easing = 'spring',\r
  springPreset,\r
  bounce,\r
  fromOpacity,\r
  arcHeight = 0,\r
  outFrames,\r
  outSec,\r
  totalFrames,\r
  totalSec,\r
  exit = 'none',\r
  exitX,\r
  exitY,\r
  exitEasing = 'emphasizedAccelerate',\r
  staticBehavior,\r
  style,\r
}) => {\r
  const capabilities = useRenderCapabilities();\r
  const {progress, inProgress, outProgress, phase} = useMotionProgress({\r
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
  });\r
\r
  if (capabilities.reducedMotion) {\r
    return (\r
      <div\r
        style={{\r
          ...style,\r
          opacity:\r
            fromOpacity !== undefined\r
              ? fromOpacity + (1 - fromOpacity) * clamp01(progress)\r
              : style?.opacity,\r
          transform: 'translate3d(0.00px, 0.00px, 0)',\r
        }}\r
      >\r
        {children}\r
      </div>\r
    );\r
  }\r
\r
  let translateX = 0;\r
  let translateY = 0;\r
\r
  if (phase === 'exiting' || phase === 'exited') {\r
    const targetExitX = exitX ?? fromX;\r
    const targetExitY = exitY ?? fromY;\r
    translateX = targetExitX * outProgress;\r
    translateY = targetExitY * outProgress;\r
    if (arcHeight !== 0) {\r
      const arcU = clamp01(outProgress);\r
      translateY += arcHeight * 4 * arcU * (1 - arcU);\r
    }\r
  } else {\r
    translateX = fromX * (1 - inProgress);\r
    translateY = fromY * (1 - inProgress);\r
    if (arcHeight !== 0) {\r
      const arcU = clamp01(inProgress);\r
      translateY += arcHeight * 4 * arcU * (1 - arcU);\r
    }\r
  }\r
\r
  const computedOpacity =\r
    fromOpacity !== undefined\r
      ? fromOpacity + (1 - fromOpacity) * clamp01(progress)\r
      : style?.opacity;\r
\r
  return (\r
    <div\r
      style={{\r
        ...style,\r
        opacity: computedOpacity,\r
        transform: \`translate3d(\${translateX.toFixed(2)}px, \${translateY.toFixed(2)}px, 0)\`,\r
      }}\r
    >\r
      {children}\r
    </div>\r
  );\r
};\r
`;export{e as default};