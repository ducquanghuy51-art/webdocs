var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {\r
  EasingPreset,\r
  EffectQuality,\r
  NonSpringEasingPreset,\r
  SpringPresetName,\r
  StaticBehavior,\r
  useMotionProgress,\r
} from '../../timeline/useMotionProgress';\r
import type {MotionTimingProps} from '../../kernel/tokens';\r
\r
export interface BlurFocusRevealProps extends MotionTimingProps {\r
  children: React.ReactNode;\r
  /** Starting optical blur radius in px (default \`12\`; automatically bypassed when \`quality='fast'\` or \`reducedMotion\`). */\r
  fromBlurPx?: number;\r
  /** Initial subtle scale factor (default \`0.96\`; try \`1.04\` for focus-in from foreground). */\r
  fromScale?: number;\r
  /** Initial vertical offset in px (default \`8\`). */\r
  fromY?: number;\r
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
  quality?: EffectQuality;\r
  staticBehavior?: StaticBehavior;\r
  disabled?: boolean;\r
  style?: React.CSSProperties;\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
export const BlurFocusReveal: React.FC<BlurFocusRevealProps> = ({\r
  children,\r
  fromBlurPx = 12,\r
  fromScale = 0.96,\r
  fromY = 8,\r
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
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const capabilities = useRenderCapabilities();\r
  const hasExplicitDuration =\r
    typeof durationFrames === 'number' || typeof durationSec === 'number';\r
\r
  const {progress, inProgress, outProgress, phase} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: hasExplicitDuration ? durationFrames : 22,\r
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
  if (disabled) {\r
    return <div style={style}>{children}</div>;\r
  }\r
\r
  const resolvedQuality = quality ?? capabilities.quality;\r
  const clamped = clamp01(progress);\r
\r
  if (capabilities.reducedMotion) {\r
    return (\r
      <div\r
        style={{\r
          ...style,\r
          opacity: clamped,\r
          transform: 'translate3d(0.00px, 0.00px, 0)',\r
        }}\r
      >\r
        {children}\r
      </div>\r
    );\r
  }\r
\r
  const isExiting = phase === 'exiting' || phase === 'exited';\r
  const currentScale = fromScale + (1 - fromScale) * progress;\r
  const currentY = isExiting ? -fromY * 0.65 * outProgress : fromY * (1 - inProgress);\r
  const useBlur = resolvedQuality !== 'fast' && fromBlurPx > 0;\r
  const blurPx = useBlur ? Math.max(0, fromBlurPx * (1 - clamped)) : 0;\r
\r
  return (\r
    <div\r
      style={{\r
        ...style,\r
        opacity: clamped,\r
        transform: \`translate3d(0.00px, \${currentY.toFixed(2)}px, 0) scale(\${currentScale.toFixed(4)})\`,\r
        filter: blurPx > 0.05 ? \`blur(\${blurPx.toFixed(2)}px)\` : style?.filter,\r
      }}\r
    >\r
      {children}\r
    </div>\r
  );\r
};\r
`;export{e as default};