var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import {\r
  applyEasing,\r
  BaseEffectProps,\r
  NonSpringEasingPreset,\r
} from '../../timeline/useMotionProgress';\r
\r
export type PulseWaveMode = 'loop' | 'impulse';\r
export type PulseWaveShape = 'circle' | 'rect' | 'pill' | 'crosshair';\r
\r
export interface SvgPulseWaveProps extends BaseEffectProps {\r
  cx: number;\r
  cy: number;\r
  rings?: number;\r
  minRadius?: number;\r
  maxRadius?: number;\r
  /** Ring geometry shape (circle, rect border ripple, pill border ripple, or crosshair radar lock). */\r
  shape?: PulseWaveShape;\r
  /** Optional base box width for 'rect' / 'pill' shapes (defaults to minRadius * 2). */\r
  boxWidth?: number;\r
  /** Optional base box height for 'rect' / 'pill' shapes (defaults to minRadius * 2). */\r
  boxHeight?: number;\r
  /** Base corner radius for 'rect' shape. */\r
  borderRadius?: number;\r
  color?: string;\r
  strokeWidth?: number;\r
  fillCenterDot?: boolean;\r
  centerDotRadius?: number;\r
  mode?: PulseWaveMode;\r
  easing?: NonSpringEasingPreset | ((t: number) => number);\r
  periodFrames?: number;\r
  periodSec?: number;\r
}\r
\r
export interface PulseWaveProps extends Omit<SvgPulseWaveProps, 'cx' | 'cy'> {\r
  children?: React.ReactNode;\r
  cx?: number | string;\r
  cy?: number | string;\r
  size?: number;\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
export const SvgPulseWave: React.FC<SvgPulseWaveProps> = ({\r
  cx,\r
  cy,\r
  rings = 3,\r
  minRadius = 8,\r
  maxRadius = 64,\r
  shape = 'circle',\r
  boxWidth,\r
  boxHeight,\r
  borderRadius = 14,\r
  color,\r
  strokeWidth = 3,\r
  fillCenterDot = true,\r
  centerDotRadius = 5,\r
  mode = 'loop',\r
  easing = 'easeOutCubic',\r
  delayFrames,\r
  delaySec,\r
  periodFrames,\r
  periodSec,\r
  durationFrames,\r
  durationSec,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const frame = useSafeFrame();\r
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();\r
\r
  const resolvedQuality = quality ?? capabilities.quality;\r
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;\r
\r
  const resolvedDelay = resolveTimingFrames({\r
    frames: delayFrames,\r
    seconds: delaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
  const resolvedPeriod = resolveTimingFrames({\r
    frames: periodFrames,\r
    seconds: periodSec,\r
    fps,\r
    fallbackFrames: 60,\r
  });\r
  const resolvedDuration = resolveTimingFrames({\r
    frames: durationFrames,\r
    seconds: durationSec,\r
    fps,\r
    fallbackFrames: 45,\r
  });\r
\r
  if (disabled) {\r
    return null;\r
  }\r
\r
  const resolvedColor = color ?? theme.colors.accent;\r
  const clampedIntensity = clamp01(intensity);\r
  const maxRings = resolvedQuality === 'fast' ? 2 : 5;\r
  const ringCount = Math.max(1, Math.min(maxRings, Math.round(rings)));\r
  const localFrame = frame - resolvedDelay;\r
\r
  if (isStatic && !hasExplicitFrame) {\r
    if (resolvedStaticBehavior !== 'final') {\r
      return null;\r
    }\r
  } else if (localFrame < 0) {\r
    return null;\r
  }\r
\r
  const ringIndices = Array.from({length: ringCount}, (_, i) => i);\r
  const safePeriod = Math.max(1, resolvedPeriod);\r
  const safeDuration = Math.max(1, resolvedDuration);\r
  const freezeOscillation =\r
    (isStatic && !hasExplicitFrame) || capabilities.reducedMotion;\r
\r
  const baseW = boxWidth ?? minRadius * 2;\r
  const baseH = boxHeight ?? minRadius * 2;\r
  const radialGrow = Math.max(0, maxRadius - minRadius);\r
\r
  return (\r
    <g pointerEvents="none" style={style}>\r
      {ringIndices.map((idx) => {\r
        let u = 0;\r
        if (freezeOscillation) {\r
          u = (0.22 + idx / ringCount) % 1;\r
        } else if (mode === 'loop') {\r
          u = (localFrame / safePeriod + idx / ringCount) % 1;\r
        } else {\r
          const stagger = idx * 0.18;\r
          const totalRatio = localFrame / safeDuration;\r
          u = clamp01((totalRatio - stagger) / Math.max(0.25, 1 - stagger));\r
          if (totalRatio < stagger || u >= 1) {\r
            return null;\r
          }\r
        }\r
\r
        const eased = applyEasing(u, easing);\r
        const radius = minRadius + radialGrow * eased;\r
        const opacity = Math.pow(1 - u, 1.8) * 0.85 * clampedIntensity;\r
        const width = Math.max(0.75, strokeWidth * (1 - 0.7 * u));\r
\r
        if (opacity <= 0.005) {\r
          return null;\r
        }\r
\r
        if (shape === 'rect' || shape === 'pill') {\r
          const w = baseW + radialGrow * 2 * eased;\r
          const h = baseH + radialGrow * 2 * eased;\r
          const rx =\r
            shape === 'pill'\r
              ? Math.min(w, h) / 2\r
              : Math.min(Math.min(w, h) / 2, borderRadius + radialGrow * 0.5 * eased);\r
          return (\r
            <rect\r
              key={\`pulse-ring-\${idx}\`}\r
              x={cx - w / 2}\r
              y={cy - h / 2}\r
              width={w}\r
              height={h}\r
              rx={rx}\r
              ry={rx}\r
              fill="none"\r
              stroke={resolvedColor}\r
              strokeWidth={width}\r
              strokeOpacity={opacity}\r
            />\r
          );\r
        }\r
\r
        return (\r
          <circle\r
            key={\`pulse-ring-\${idx}\`}\r
            cx={cx}\r
            cy={cy}\r
            r={radius}\r
            fill="none"\r
            stroke={resolvedColor}\r
            strokeWidth={width}\r
            strokeOpacity={opacity}\r
          />\r
        );\r
      })}\r
\r
      {shape === 'crosshair' && (\r
        <g\r
          stroke={resolvedColor}\r
          strokeWidth={Math.max(1.5, strokeWidth * 0.75)}\r
          strokeLinecap="round"\r
          strokeOpacity={0.85 * clampedIntensity}\r
        >\r
          <line x1={cx - maxRadius * 0.9} y1={cy} x2={cx - minRadius * 0.9} y2={cy} />\r
          <line x1={cx + minRadius * 0.9} y1={cy} x2={cx + maxRadius * 0.9} y2={cy} />\r
          <line x1={cx} y1={cy - maxRadius * 0.9} x2={cx} y2={cy - minRadius * 0.9} />\r
          <line x1={cx} y1={cy + minRadius * 0.9} x2={cx} y2={cy + maxRadius * 0.9} />\r
        </g>\r
      )}\r
\r
      {fillCenterDot && shape !== 'rect' && shape !== 'pill' && (\r
        <circle\r
          cx={cx}\r
          cy={cy}\r
          r={centerDotRadius}\r
          fill={resolvedColor}\r
          fillOpacity={0.95 * clampedIntensity}\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
\r
export const PulseWave: React.FC<PulseWaveProps> = ({\r
  children,\r
  cx = '50%',\r
  cy = '50%',\r
  size,\r
  maxRadius = 64,\r
  shape = 'circle',\r
  boxWidth,\r
  boxHeight,\r
  style,\r
  ...svgProps\r
}) => {\r
  const boxSizeW =\r
    size ??\r
    (shape === 'rect' || shape === 'pill'\r
      ? Math.max(boxWidth ?? maxRadius * 2, maxRadius * 2) + 24\r
      : maxRadius * 2 + 16);\r
  const boxSizeH =\r
    size ??\r
    (shape === 'rect' || shape === 'pill'\r
      ? Math.max(boxHeight ?? maxRadius * 2, maxRadius * 2) + 24\r
      : maxRadius * 2 + 16);\r
\r
  if (children) {\r
    return (\r
      <div\r
        style={{\r
          position: 'relative',\r
          display: 'inline-flex',\r
          alignItems: 'center',\r
          justifyContent: 'center',\r
          ...style,\r
        }}\r
      >\r
        <svg\r
          width={boxSizeW}\r
          height={boxSizeH}\r
          viewBox={\`0 0 \${boxSizeW} \${boxSizeH}\`}\r
          aria-hidden="true"\r
          style={{\r
            position: 'absolute',\r
            left: cx,\r
            top: cy,\r
            transform: 'translate(-50%, -50%)',\r
            overflow: 'visible',\r
            pointerEvents: 'none',\r
            zIndex: 0,\r
          }}\r
        >\r
          <SvgPulseWave\r
            cx={boxSizeW / 2}\r
            cy={boxSizeH / 2}\r
            maxRadius={maxRadius}\r
            shape={shape}\r
            boxWidth={boxWidth}\r
            boxHeight={boxHeight}\r
            {...svgProps}\r
          />\r
        </svg>\r
        <div style={{position: 'relative', zIndex: 1}}>{children}</div>\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <svg\r
      width={boxSizeW}\r
      height={boxSizeH}\r
      viewBox={\`0 0 \${boxSizeW} \${boxSizeH}\`}\r
      aria-hidden="true"\r
      style={{\r
        overflow: 'visible',\r
        pointerEvents: 'none',\r
        ...style,\r
      }}\r
    >\r
      <SvgPulseWave\r
        cx={boxSizeW / 2}\r
        cy={boxSizeH / 2}\r
        maxRadius={maxRadius}\r
        shape={shape}\r
        boxWidth={boxWidth}\r
        boxHeight={boxHeight}\r
        {...svgProps}\r
      />\r
    </svg>\r
  );\r
};\r
`;export{e as default};