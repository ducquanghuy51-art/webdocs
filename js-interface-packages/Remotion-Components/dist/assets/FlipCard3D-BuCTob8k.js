var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import {\r
  applyEasing,\r
  EasingPreset,\r
  SpringPresetName,\r
  StaticBehavior,\r
  useMotionProgress,\r
} from '../../timeline/useMotionProgress';\r
import type {MotionTimingProps} from '../../kernel/tokens';\r
\r
export interface FlipCard3DProps extends MotionTimingProps {\r
  /** Front face (or sole card content when \`back\` is omitted in \`'unfold'\` mode). */\r
  front: React.ReactNode;\r
  /** Optional back face; when provided, the card flips 0° → 180° from \`front\` to \`back\`. */\r
  back?: React.ReactNode;\r
  /** Rotation axis in 3D space (default \`'y'\`). */\r
  axis?: 'y' | 'x';\r
  /** Flip rotation direction: \`1\` (positive) or \`-1\` (negative; default \`1\`). */\r
  direction?: 1 | -1;\r
  /** Starting tilt angle in degrees when \`back\` is omitted (unfold mode; default \`-78\`). */\r
  fromAngleDeg?: number;\r
  /** CSS perspective depth in px (default \`1200\`). */\r
  perspectivePx?: number;\r
  /** Darkens the card gently around 90° edge-on orientation to simulate 3D shading (default \`true\`). */\r
  dynamicShading?: boolean;\r
  springPreset?: SpringPresetName;\r
  bounce?: number;\r
  /** Entrance / flip easing preset (default \`'editorialOut'\`). */\r
  easing?: EasingPreset;\r
  staticBehavior?: StaticBehavior;\r
  disabled?: boolean;\r
  style?: React.CSSProperties;\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
export const FlipCard3D: React.FC<FlipCard3DProps> = ({\r
  front,\r
  back,\r
  axis = 'y',\r
  direction = 1,\r
  fromAngleDeg = -78,\r
  perspectivePx = 1200,\r
  dynamicShading = true,\r
  delayFrames,\r
  delaySec,\r
  durationFrames,\r
  durationSec,\r
  springPreset,\r
  bounce,\r
  easing = 'editorialOut',\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const capabilities = useRenderCapabilities();\r
  const frame = useSafeFrame();\r
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();\r
  const hasExplicitDuration =\r
    typeof durationFrames === 'number' || typeof durationSec === 'number';\r
\r
  const {progress} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: hasExplicitDuration ? durationFrames : 24,\r
    durationSec,\r
    easing,\r
    springPreset,\r
    bounce,\r
    staticBehavior,\r
    disabled,\r
  });\r
\r
  if (disabled) {\r
    return <div style={style}>{front}</div>;\r
  }\r
\r
  const hasBackFace = back !== undefined;\r
\r
  // Semantic accessibility mapping for reducedMotion:\r
  // replace 3D rotation with a brief <= 0.2s in-place opacity cross-fade at delayFrames.\r
  if (capabilities.reducedMotion) {\r
    const resolvedDelay = resolveTimingFrames({\r
      frames: delayFrames,\r
      seconds: delaySec,\r
      fps,\r
      fallbackFrames: 0,\r
    });\r
    const maxFadeFrames = Math.max(1, Math.round(0.2 * fps));\r
    const resolvedDuration = resolveTimingFrames({\r
      frames: durationFrames,\r
      seconds: durationSec,\r
      fps,\r
      fallbackFrames: maxFadeFrames,\r
    });\r
    const fadeWindow = Math.max(1, Math.min(maxFadeFrames, resolvedDuration));\r
\r
    let crossP = 1;\r
    if (isStatic && !hasExplicitFrame) {\r
      const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;\r
      crossP = resolvedStatic === 'final' ? 1 : 0;\r
    } else if (frame < resolvedDelay) {\r
      crossP = 0;\r
    } else {\r
      crossP = applyEasing(clamp01((frame - resolvedDelay) / fadeWindow), 'linear');\r
    }\r
\r
    if (!hasBackFace) {\r
      return (\r
        <div style={{...style, opacity: crossP}}>\r
          {front}\r
        </div>\r
      );\r
    }\r
\r
    return (\r
      <div style={{position: 'relative', ...style}}>\r
        <div style={{opacity: 1 - crossP}}>{front}</div>\r
        <div\r
          style={{\r
            position: 'absolute',\r
            inset: 0,\r
            opacity: crossP,\r
          }}\r
        >\r
          {back}\r
        </div>\r
      </div>\r
    );\r
  }\r
\r
  const rotateFn = axis === 'x' ? 'rotateX' : 'rotateY';\r
\r
  if (!hasBackFace) {\r
    const angle = (1 - progress) * fromAngleDeg * direction;\r
    const rad = (angle * Math.PI) / 180;\r
    const brightness = dynamicShading\r
      ? Math.max(0.75, 1 - 0.16 * Math.abs(Math.sin(rad)))\r
      : 1;\r
\r
    return (\r
      <div\r
        style={{\r
          perspective: \`\${perspectivePx}px\`,\r
          ...style,\r
        }}\r
      >\r
        <div\r
          style={{\r
            width: '100%',\r
            height: '100%',\r
            opacity: clamp01(progress),\r
            transformStyle: 'preserve-3d',\r
            transform: \`\${rotateFn}(\${angle.toFixed(2)}deg)\`,\r
            filter: dynamicShading\r
              ? \`brightness(\${brightness.toFixed(3)})\`\r
              : undefined,\r
          }}\r
        >\r
          {front}\r
        </div>\r
      </div>\r
    );\r
  }\r
\r
  const angle = progress * 180 * direction;\r
  const rad = (angle * Math.PI) / 180;\r
  const brightness = dynamicShading\r
    ? Math.max(0.75, 1 - 0.16 * Math.abs(Math.sin(rad)))\r
    : 1;\r
\r
  return (\r
    <div\r
      style={{\r
        perspective: \`\${perspectivePx}px\`,\r
        ...style,\r
      }}\r
    >\r
      <div\r
        style={{\r
          position: 'relative',\r
          width: '100%',\r
          height: '100%',\r
          transformStyle: 'preserve-3d',\r
          transform: \`\${rotateFn}(\${angle.toFixed(2)}deg)\`,\r
          filter: dynamicShading\r
            ? \`brightness(\${brightness.toFixed(3)})\`\r
            : undefined,\r
        }}\r
      >\r
        <div\r
          style={{\r
            width: '100%',\r
            height: '100%',\r
            backfaceVisibility: 'hidden',\r
            WebkitBackfaceVisibility: 'hidden',\r
          }}\r
        >\r
          {front}\r
        </div>\r
        <div\r
          style={{\r
            position: 'absolute',\r
            inset: 0,\r
            width: '100%',\r
            height: '100%',\r
            backfaceVisibility: 'hidden',\r
            WebkitBackfaceVisibility: 'hidden',\r
            transform: \`\${rotateFn}(180deg)\`,\r
          }}\r
        >\r
          {back}\r
        </div>\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};