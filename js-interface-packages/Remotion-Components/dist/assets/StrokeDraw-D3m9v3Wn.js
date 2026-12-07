var e=`import React from 'react';\r
import {\r
  EasingPreset,\r
  NonSpringEasingPreset,\r
  SpringPresetName,\r
  StaticBehavior,\r
  useMotionProgress,\r
} from '../../timeline/useMotionProgress';\r
import type {MotionTimingProps} from '../../kernel/tokens';\r
\r
export type StrokeDrawDirection = 'forward' | 'reverse' | 'center-out';\r
\r
export interface StrokeDrawRenderProps {\r
  pathLength: number;\r
  strokeDasharray: string;\r
  strokeDashoffset: number;\r
  strokeOpacity: number;\r
  fillOpacity: number;\r
  progress: number;\r
}\r
\r
export interface StrokeDrawProps extends MotionTimingProps {\r
  /** Single SVG shape element (\`<path>\`, \`<circle>\`, \`<rect>\`, \`<polygon>\`, ...) or a render-prop receiving computed stroke props. */\r
  children:\r
    | React.ReactElement<React.SVGProps<SVGElement>>\r
    | ((strokeProps: StrokeDrawRenderProps) => React.ReactNode);\r
  /** Drawing direction along the path (default \`'forward'\`). */\r
  direction?: StrokeDrawDirection;\r
  /** Fraction \`[0, 0.85]\` at the end of the reveal reserved for fading in the fill after outline draw (Manim \`DrawBorderThenFill\`; default \`0\`). */\r
  fillFadeRatio?: number;\r
  /** Settled fill opacity when animating fill (defaults to element \`fillOpacity\` or \`1\`). */\r
  targetFillOpacity?: number;\r
  /** Settled stroke opacity (defaults to element \`strokeOpacity\` or \`1\`). */\r
  targetStrokeOpacity?: number;\r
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
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
export const StrokeDraw: React.FC<StrokeDrawProps> = ({\r
  children,\r
  direction = 'forward',\r
  fillFadeRatio = 0,\r
  targetFillOpacity,\r
  targetStrokeOpacity,\r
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
  const childProps =\r
    typeof children === 'function' ? undefined : children.props;\r
\r
  const baseStrokeOpacity =\r
    targetStrokeOpacity ??\r
    (typeof childProps?.strokeOpacity === 'number'\r
      ? childProps.strokeOpacity\r
      : 1);\r
  const baseFillOpacity =\r
    targetFillOpacity ??\r
    (typeof childProps?.fillOpacity === 'number'\r
      ? childProps.fillOpacity\r
      : 1);\r
\r
  if (disabled) {\r
    if (typeof children === 'function') {\r
      return (\r
        <>\r
          {children({\r
            pathLength: 1,\r
            strokeDasharray: '1 1',\r
            strokeDashoffset: 0,\r
            strokeOpacity: baseStrokeOpacity,\r
            fillOpacity: baseFillOpacity,\r
            progress: 1,\r
          })}\r
        </>\r
      );\r
    }\r
    return children;\r
  }\r
\r
  const p = clamp01(progress);\r
  let strokeDrawP = p;\r
  let fillP = p <= 0.002 ? 0 : 1;\r
\r
  if (fillFadeRatio > 0) {\r
    const ratio = Math.max(0.05, Math.min(0.85, fillFadeRatio));\r
    const strokeEnd = 1 - ratio;\r
    strokeDrawP = clamp01(p / strokeEnd);\r
    fillP = clamp01((p - strokeEnd) / ratio);\r
  }\r
\r
  // Hide stroke completely at progress <= 0.002 to avoid strokeLinecap="round" dot artifacts\r
  const strokeOpacity = strokeDrawP <= 0.002 ? 0 : baseStrokeOpacity;\r
  const fillOpacity =\r
    fillFadeRatio > 0 || targetFillOpacity !== undefined\r
      ? baseFillOpacity * fillP\r
      : p <= 0.002\r
        ? 0\r
        : baseFillOpacity;\r
\r
  let strokeDasharray = '1 1';\r
  let strokeDashoffset = 1 - strokeDrawP;\r
\r
  if (direction === 'reverse') {\r
    strokeDasharray = '1 1';\r
    strokeDashoffset = -(1 - strokeDrawP);\r
  } else if (direction === 'center-out') {\r
    strokeDasharray = \`\${strokeDrawP.toFixed(4)} 2\`;\r
    strokeDashoffset = strokeDrawP * 0.5 - 0.5;\r
  }\r
\r
  const strokeProps: StrokeDrawRenderProps = {\r
    pathLength: 1,\r
    strokeDasharray,\r
    strokeDashoffset: Number(strokeDashoffset.toFixed(4)),\r
    strokeOpacity: Number(strokeOpacity.toFixed(4)),\r
    fillOpacity: Number(fillOpacity.toFixed(4)),\r
    progress: p,\r
  };\r
\r
  if (typeof children === 'function') {\r
    return <>{children(strokeProps)}</>;\r
  }\r
\r
  return React.cloneElement(children, {\r
    pathLength: strokeProps.pathLength,\r
    strokeDasharray: strokeProps.strokeDasharray,\r
    strokeDashoffset: strokeProps.strokeDashoffset,\r
    strokeOpacity: strokeProps.strokeOpacity,\r
    ...(fillFadeRatio > 0 || targetFillOpacity !== undefined || p <= 0.002\r
      ? {fillOpacity: strokeProps.fillOpacity}\r
      : null),\r
  });\r
};\r
`;export{e as default};