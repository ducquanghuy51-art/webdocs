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
export type MaskedRiseDirection = 'up' | 'down' | 'left' | 'right';\r
\r
export interface MaskedRiseProps extends MotionTimingProps {\r
  children: React.ReactNode;\r
  /** Direction the content rises into its mask window (default \`'up'\`). */\r
  direction?: MaskedRiseDirection;\r
  /** Initial displacement percentage outside the mask boundary (default \`108\`). */\r
  distancePct?: number;\r
  /** Subtle editorial starting rotation in degrees that settles to 0 (default \`0\`, try \`1.5\`–\`2.5\` for display titles). */\r
  tiltDeg?: number;\r
  /** Safe padding inside the \`overflow: hidden\` mask to prevent clipping Vietnamese diacritics or descenders (default \`'0.16em'\`). */\r
  overflowPadding?: string | number;\r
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
const formatPaddingCss = (value: string | number | undefined): string => {\r
  if (value === undefined) return '0.16em';\r
  if (typeof value === 'number') return \`\${value}px\`;\r
  return value;\r
};\r
\r
export const MaskedRise: React.FC<MaskedRiseProps> = ({\r
  children,\r
  direction = 'up',\r
  distancePct = 108,\r
  tiltDeg = 0,\r
  overflowPadding = '0.16em',\r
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
  const capabilities = useRenderCapabilities();\r
  const hasExplicitDuration =\r
    typeof durationFrames === 'number' || typeof durationSec === 'number';\r
\r
  const {progress, inProgress, outProgress, phase} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: hasExplicitDuration ? durationFrames : 20,\r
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
  const padCss = formatPaddingCss(overflowPadding);\r
  const hasPad = padCss !== '0' && padCss !== '0px' && padCss !== '0em';\r
  const outerMaskStyle: React.CSSProperties = {\r
    overflow: 'hidden',\r
    ...(hasPad\r
      ? {\r
          padding: padCss,\r
          margin: \`calc((\${padCss}) * -1)\`,\r
        }\r
      : null),\r
    ...style,\r
  };\r
\r
  if (capabilities.reducedMotion) {\r
    return (\r
      <div style={outerMaskStyle}>\r
        <div\r
          style={{\r
            opacity: clamp01(progress),\r
            transform: 'translate3d(0.00px, 0.00px, 0)',\r
          }}\r
        >\r
          {children}\r
        </div>\r
      </div>\r
    );\r
  }\r
\r
  const isExiting = phase === 'exiting' || phase === 'exited';\r
  const signedTravelPct = isExiting\r
    ? outProgress * distancePct\r
    : (1 - inProgress) * distancePct;\r
\r
  let txPct = 0;\r
  let tyPct = 0;\r
  if (direction === 'up') {\r
    tyPct = signedTravelPct;\r
  } else if (direction === 'down') {\r
    tyPct = -signedTravelPct;\r
  } else if (direction === 'left') {\r
    txPct = signedTravelPct;\r
  } else {\r
    txPct = -signedTravelPct;\r
  }\r
\r
  const activeTilt = isExiting\r
    ? -tiltDeg * outProgress\r
    : tiltDeg * (1 - inProgress);\r
  const transform =\r
    Math.abs(activeTilt) > 0.005\r
      ? \`translate3d(\${txPct.toFixed(2)}%, \${tyPct.toFixed(2)}%, 0) rotate(\${activeTilt.toFixed(2)}deg)\`\r
      : \`translate3d(\${txPct.toFixed(2)}%, \${tyPct.toFixed(2)}%, 0)\`;\r
\r
  return (\r
    <div style={outerMaskStyle}>\r
      <div\r
        style={{\r
          transform,\r
          transformOrigin: 'left bottom',\r
          opacity: phase === 'before' || phase === 'exited' ? 0 : 1,\r
        }}\r
      >\r
        {children}\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};