var e=`import React from 'react';\r
import {toRgba} from '../kernel/colorUtils';\r
import {useRenderCapabilities} from '../runtime/RenderCapabilitiesContext';\r
import {useVideoTheme} from '../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../timeline/TimelineContext';\r
import {RATE_FUNCTIONS} from '../timeline/motionMath';\r
import type {StaticBehavior} from '../timeline/useMotionProgress';\r
\r
export type EmphasisType =\r
  | 'pop'\r
  | 'shake-x'\r
  | 'nod-y'\r
  | 'wiggle'\r
  | 'jello-squash'\r
  | 'heartbeat'\r
  | 'float-ambient';\r
\r
export interface EmphasisImpulseProps {\r
  children: React.ReactNode;\r
  /** Micro-choreography emphasis pattern (default \`'pop'\`). */\r
  type?: EmphasisType;\r
  /** Frame index when the impulse begins (default \`0\`). */\r
  atFrame?: number;\r
  /** Trigger time in seconds (converted via active \`fps\` when \`atFrame\` is omitted). */\r
  atSec?: number;\r
  /** Impulse duration in frames (default \`24\`, or \`60\` for \`'float-ambient'\`). */\r
  durationFrames?: number;\r
  /** Impulse duration in seconds. */\r
  durationSec?: number;\r
  /** Normalized amplitude multiplier in \`[0, 2]\` (default \`1\`). */\r
  intensity?: number;\r
  /** Optional periodic repeat interval in frames (\`> 0\`). */\r
  repeatEveryFrames?: number;\r
  /** Optional periodic repeat interval in seconds (\`> 0\`). */\r
  repeatEverySec?: number;\r
  /** CSS transform origin (default \`'center center'\`). */\r
  origin?: string;\r
  staticBehavior?: StaticBehavior;\r
  disabled?: boolean;\r
  style?: React.CSSProperties;\r
}\r
\r
const clamp = (v: number, min: number, max: number): number =>\r
  Math.max(min, Math.min(max, v));\r
\r
export const EmphasisImpulse: React.FC<EmphasisImpulseProps> = ({\r
  children,\r
  type = 'pop',\r
  atFrame,\r
  atSec,\r
  durationFrames,\r
  durationSec,\r
  intensity = 1,\r
  repeatEveryFrames,\r
  repeatEverySec,\r
  origin = 'center center',\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const frame = useSafeFrame();\r
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();\r
\r
  if (disabled) {\r
    return <div style={style}>{children}</div>;\r
  }\r
\r
  const resolvedAt = resolveTimingFrames({\r
    frames: atFrame,\r
    seconds: atSec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
  const resolvedDuration = Math.max(\r
    1,\r
    resolveTimingFrames({\r
      frames: durationFrames,\r
      seconds: durationSec,\r
      fps,\r
      fallbackFrames: type === 'float-ambient' ? 60 : 24,\r
    })\r
  );\r
  const hasRepeat =\r
    typeof repeatEveryFrames === 'number' || typeof repeatEverySec === 'number';\r
  const resolvedRepeat = hasRepeat\r
    ? resolveTimingFrames({\r
        frames: repeatEveryFrames,\r
        seconds: repeatEverySec,\r
        fps,\r
        fallbackFrames: 0,\r
      })\r
    : 0;\r
\r
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;\r
  const amp = clamp(Number.isFinite(intensity) ? intensity : 1, 0, 2);\r
\r
  let u = 0;\r
  let isActive = false;\r
\r
  if (isStatic && !hasExplicitFrame) {\r
    // At static rest/final without pinned frame, keep clean resting geometry\r
    isActive = resolvedStatic === 'final' && type === 'float-ambient';\r
    u = 0;\r
  } else if (frame >= resolvedAt) {\r
    const elapsed = frame - resolvedAt;\r
    if (type === 'float-ambient') {\r
      u = (elapsed / resolvedDuration) % 1;\r
      isActive = true;\r
    } else if (resolvedRepeat > 0) {\r
      const cycleElapsed = elapsed % resolvedRepeat;\r
      if (cycleElapsed > 0 && cycleElapsed < resolvedDuration) {\r
        u = cycleElapsed / resolvedDuration;\r
        isActive = true;\r
      }\r
    } else if (elapsed > 0 && elapsed < resolvedDuration) {\r
      u = elapsed / resolvedDuration;\r
      isActive = true;\r
    }\r
  }\r
\r
  if (capabilities.reducedMotion) {\r
    const highlightStrength = isActive\r
      ? type === 'float-ambient'\r
        ? 0.35 * amp\r
        : RATE_FUNCTIONS.thereAndBack(u) * amp\r
      : 0;\r
\r
    return (\r
      <div\r
        style={{\r
          ...style,\r
          transform: 'translate3d(0.00px, 0.00px, 0)',\r
          filter:\r
            highlightStrength > 0.02\r
              ? \`brightness(\${(1 + 0.14 * highlightStrength).toFixed(3)})\`\r
              : style?.filter,\r
          boxShadow:\r
            highlightStrength > 0.02\r
              ? \`0 0 0 \${(2.5 * highlightStrength).toFixed(2)}px \${toRgba(theme.colors.accent, 0.45 * Math.min(1, highlightStrength))}\`\r
              : style?.boxShadow,\r
        }}\r
      >\r
        {children}\r
      </div>\r
    );\r
  }\r
\r
  let tx = 0;\r
  let ty = 0;\r
  let rotDeg = 0;\r
  let sx = 1;\r
  let sy = 1;\r
\r
  if (isActive && amp > 0) {\r
    if (type === 'pop') {\r
      const s = 1 + 0.12 * amp * RATE_FUNCTIONS.thereAndBack(u);\r
      sx = s;\r
      sy = s;\r
    } else if (type === 'shake-x') {\r
      const env = Math.sin(Math.PI * u);\r
      tx = 12 * amp * Math.sin(2 * Math.PI * 3.5 * u) * env;\r
    } else if (type === 'nod-y') {\r
      const env = Math.sin(Math.PI * u);\r
      ty = 10 * amp * Math.sin(2 * Math.PI * 2 * u) * env;\r
    } else if (type === 'wiggle') {\r
      rotDeg = 5.5 * amp * RATE_FUNCTIONS.wiggle(u);\r
      const s = 1 + 0.04 * amp * Math.sin(Math.PI * u);\r
      sx = s;\r
      sy = s;\r
    } else if (type === 'jello-squash') {\r
      const deform =\r
        0.14 * amp * Math.sin(2 * Math.PI * 2.5 * u) * Math.sin(Math.PI * u);\r
      sx = Math.max(0.72, 1 + deform);\r
      sy = 1 / sx;\r
    } else if (type === 'heartbeat') {\r
      const beat1 = Math.exp(-Math.pow((u - 0.24) / 0.11, 2));\r
      const beat2 = 0.72 * Math.exp(-Math.pow((u - 0.54) / 0.11, 2));\r
      const s = 1 + 0.14 * amp * (beat1 + beat2) * Math.sin(Math.PI * u);\r
      sx = s;\r
      sy = s;\r
    } else if (type === 'float-ambient') {\r
      ty = -6 * amp * Math.sin(2 * Math.PI * u);\r
      rotDeg = 0.8 * amp * Math.cos(2 * Math.PI * u);\r
    }\r
  }\r
\r
  const transformParts = [\r
    \`translate3d(\${tx.toFixed(2)}px, \${ty.toFixed(2)}px, 0)\`,\r
  ];\r
  if (Math.abs(rotDeg) > 0.005) {\r
    transformParts.push(\`rotate(\${rotDeg.toFixed(2)}deg)\`);\r
  }\r
  if (Math.abs(sx - 1) > 0.0005 || Math.abs(sy - 1) > 0.0005) {\r
    transformParts.push(\r
      Math.abs(sx - sy) < 0.0005\r
        ? \`scale(\${sx.toFixed(4)})\`\r
        : \`scale(\${sx.toFixed(4)}, \${sy.toFixed(4)})\`\r
    );\r
  }\r
\r
  return (\r
    <div\r
      style={{\r
        ...style,\r
        transformOrigin: origin,\r
        transform: transformParts.join(' '),\r
      }}\r
    >\r
      {children}\r
    </div>\r
  );\r
};\r
`;export{e as default};