var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {\r
  EasingPreset,\r
  NonSpringEasingPreset,\r
  StaticBehavior,\r
  useMotionProgress,\r
} from '../../timeline/useMotionProgress';\r
\r
export interface FadeProps {\r
  children: React.ReactNode;\r
  inFrames?: number;\r
  inSec?: number;\r
  outFrames?: number;\r
  outSec?: number;\r
  totalFrames?: number;\r
  totalSec?: number;\r
  delayFrames?: number;\r
  delaySec?: number;\r
  /** Starting / resting opacity (default 0). Useful for partial dimming (e.g. 0.25 → 1). */\r
  fromOpacity?: number;\r
  /** Target settled opacity (default 1). */\r
  toOpacity?: number;\r
  /** Entrance easing preset (default \`'emphasizedDecelerate'\`). */\r
  easing?: EasingPreset;\r
  /** Exit easing preset (default \`'emphasizedAccelerate'\`). */\r
  exitEasing?: NonSpringEasingPreset;\r
  /** Optional optical blur in pixels fading out as opacity enters (disabled when quality='fast' or reducedMotion). */\r
  blurPx?: number;\r
  /** Set \`'auto'\` alongside \`totalFrames\`/\`totalSec\` to derive exit duration via \`theme.motion.exitSpeedMultiplier\`. */\r
  exit?: 'auto' | 'none';\r
  staticBehavior?: StaticBehavior;\r
  style?: React.CSSProperties;\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
export const Fade: React.FC<FadeProps> = ({\r
  children,\r
  inFrames,\r
  inSec,\r
  outFrames,\r
  outSec,\r
  totalFrames,\r
  totalSec,\r
  delayFrames,\r
  delaySec,\r
  fromOpacity = 0,\r
  toOpacity = 1,\r
  easing = 'emphasizedDecelerate',\r
  exitEasing = 'emphasizedAccelerate',\r
  blurPx = 0,\r
  exit = 'none',\r
  staticBehavior,\r
  style,\r
}) => {\r
  const capabilities = useRenderCapabilities();\r
  const hasExplicitIn =\r
    typeof inFrames === 'number' || typeof inSec === 'number';\r
\r
  const {progress} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: hasExplicitIn ? inFrames : 15,\r
    durationSec: inSec,\r
    easing,\r
    outFrames,\r
    outSec,\r
    totalFrames,\r
    totalSec,\r
    exit,\r
    exitEasing,\r
    staticBehavior,\r
  });\r
\r
  const clamped = clamp01(progress);\r
  const opacity = fromOpacity + (toOpacity - fromOpacity) * clamped;\r
  const shouldBlur =\r
    blurPx > 0 && !capabilities.reducedMotion && capabilities.quality !== 'fast';\r
  const currentBlur = shouldBlur ? Math.max(0, blurPx * (1 - clamped)) : 0;\r
\r
  return (\r
    <div\r
      style={{\r
        ...style,\r
        opacity,\r
        filter:\r
          currentBlur > 0.05 ? \`blur(\${currentBlur.toFixed(2)}px)\` : style?.filter,\r
      }}\r
    >\r
      {children}\r
    </div>\r
  );\r
};\r
`;export{e as default};