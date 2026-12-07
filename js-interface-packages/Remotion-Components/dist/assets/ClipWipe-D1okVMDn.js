var e=`import React from 'react';\r
import {\r
  EasingPreset,\r
  NonSpringEasingPreset,\r
  StaticBehavior,\r
  useMotionProgress,\r
} from '../../timeline/useMotionProgress';\r
import type {MotionTimingProps} from '../../kernel/tokens';\r
\r
export type WipeDirection =\r
  | 'ltr'\r
  | 'rtl'\r
  | 'ttb'\r
  | 'btt'\r
  | 'center-x'\r
  | 'center-y'\r
  | 'circle'\r
  | 'diagonal';\r
\r
export interface ClipWipeProps extends MotionTimingProps {\r
  children: React.ReactNode;\r
  direction?: WipeDirection;\r
  /** Reveal easing curve (default \`'editorialOut'\`). */\r
  easing?: EasingPreset;\r
  /** Optional soft feathered gradient edge (in pixels) during linear wipe transitions. */\r
  featherPx?: number;\r
  outFrames?: number;\r
  outSec?: number;\r
  totalFrames?: number;\r
  totalSec?: number;\r
  exit?: 'auto' | 'none';\r
  exitEasing?: NonSpringEasingPreset;\r
  staticBehavior?: StaticBehavior;\r
  style?: React.CSSProperties;\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
export const ClipWipe: React.FC<ClipWipeProps> = ({\r
  children,\r
  direction = 'ltr',\r
  durationFrames,\r
  durationSec,\r
  delayFrames,\r
  delaySec,\r
  easing = 'editorialOut',\r
  featherPx = 0,\r
  outFrames,\r
  outSec,\r
  totalFrames,\r
  totalSec,\r
  exit = 'none',\r
  exitEasing = 'emphasizedAccelerate',\r
  staticBehavior,\r
  style,\r
}) => {\r
  const hasExplicitDuration =\r
    typeof durationFrames === 'number' || typeof durationSec === 'number';\r
\r
  const {progress} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: hasExplicitDuration ? durationFrames : 30,\r
    durationSec,\r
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
  const p = clamp01(progress);\r
  const hiddenPct = ((1 - p) * 100).toFixed(2);\r
  let clipPath = 'inset(0% 0% 0% 0%)';\r
\r
  if (direction === 'ltr') {\r
    clipPath = \`inset(0% \${hiddenPct}% 0% 0%)\`;\r
  } else if (direction === 'rtl') {\r
    clipPath = \`inset(0% 0% 0% \${hiddenPct}%)\`;\r
  } else if (direction === 'ttb') {\r
    clipPath = \`inset(0% 0% \${hiddenPct}% 0%)\`;\r
  } else if (direction === 'btt') {\r
    clipPath = \`inset(\${hiddenPct}% 0% 0% 0%)\`;\r
  } else if (direction === 'center-x') {\r
    const half = ((1 - p) * 50).toFixed(2);\r
    clipPath = \`inset(0% \${half}% 0% \${half}%)\`;\r
  } else if (direction === 'center-y') {\r
    const half = ((1 - p) * 50).toFixed(2);\r
    clipPath = \`inset(\${half}% 0% \${half}% 0%)\`;\r
  } else if (direction === 'circle') {\r
    const radiusPct = (p * 75).toFixed(2);\r
    clipPath = \`circle(\${radiusPct}% at 50% 50%)\`;\r
  } else if (direction === 'diagonal') {\r
    const topEdge = Math.min(100, p * 200).toFixed(2);\r
    const bottomEdge = Math.max(0, p * 200 - 100).toFixed(2);\r
    clipPath = \`polygon(0% 0%, \${topEdge}% 0%, \${bottomEdge}% 100%, 0% 100%)\`;\r
  }\r
\r
  let maskImage: string | undefined;\r
  if (\r
    featherPx > 0 &&\r
    p > 0.005 &&\r
    p < 0.995 &&\r
    (direction === 'ltr' ||\r
      direction === 'rtl' ||\r
      direction === 'ttb' ||\r
      direction === 'btt')\r
  ) {\r
    const pct = (p * 100).toFixed(2);\r
    const dirMap = {\r
      ltr: 'to right',\r
      rtl: 'to left',\r
      ttb: 'to bottom',\r
      btt: 'to top',\r
    } as const;\r
    maskImage = \`linear-gradient(\${dirMap[direction]}, #000 max(0%, calc(\${pct}% - \${featherPx}px)), transparent \${pct}%)\`;\r
  }\r
\r
  return (\r
    <div\r
      style={{\r
        ...style,\r
        clipPath,\r
        WebkitMaskImage: maskImage ?? style?.WebkitMaskImage,\r
        maskImage: maskImage ?? style?.maskImage,\r
      }}\r
    >\r
      {children}\r
    </div>\r
  );\r
};\r
`;export{e as default};