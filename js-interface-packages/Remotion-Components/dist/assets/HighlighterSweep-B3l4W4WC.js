var e=`import React from 'react';\r
import {random} from 'remotion';\r
import {useDeterministicSeed} from '../../runtime/SeedContext';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {\r
  BaseEffectProps,\r
  EasingPreset,\r
  NonSpringEasingPreset,\r
  RateFunctionName,\r
  useMotionProgress,\r
} from '../../timeline/useMotionProgress';\r
\r
export type HighlightVariant =\r
  | 'marker'\r
  | 'underline'\r
  | 'double-underline'\r
  | 'circle'\r
  | 'bracket'\r
  | 'strikethrough'\r
  | 'cross'\r
  | 'box'\r
  | 'underline-wave';\r
\r
export interface HighlighterSweepProps extends BaseEffectProps {\r
  children: React.ReactNode;\r
  variant?: HighlightVariant;\r
  color?: string;\r
  strokeWidth?: number;\r
  organicRoughness?: number;\r
  padding?: number;\r
  easing?: EasingPreset | ((t: number) => number);\r
  rateFunction?: RateFunctionName | ((t: number) => number);\r
  outFrames?: number;\r
  outSec?: number;\r
  totalFrames?: number;\r
  totalSec?: number;\r
  exit?: 'auto' | 'none';\r
  exitEasing?: NonSpringEasingPreset | ((t: number) => number);\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
const buildWavePath = (yBase: number, amplitude: number, cycles: number): string => {\r
  const segments = Math.max(4, Math.round(cycles * 2));\r
  const step = 96 / segments;\r
  let d = \`M 2 \${yBase.toFixed(2)}\`;\r
  for (let i = 0; i < segments; i++) {\r
    const xStart = 2 + i * step;\r
    const xMid = xStart + step * 0.5;\r
    const xEnd = xStart + step;\r
    const yCtrl = i % 2 === 0 ? yBase - amplitude : yBase + amplitude;\r
    d += \` Q \${xMid.toFixed(2)} \${yCtrl.toFixed(2)} \${xEnd.toFixed(2)} \${yBase.toFixed(2)}\`;\r
  }\r
  return d;\r
};\r
\r
export const HighlighterSweep: React.FC<HighlighterSweepProps> = ({\r
  children,\r
  variant = 'underline',\r
  color,\r
  strokeWidth,\r
  organicRoughness = 0.35,\r
  padding = 6,\r
  delayFrames,\r
  delaySec,\r
  durationFrames = 20,\r
  durationSec,\r
  easing = 'editorialOut',\r
  rateFunction,\r
  outFrames,\r
  outSec,\r
  totalFrames,\r
  totalSec,\r
  exit,\r
  exitEasing,\r
  intensity = 1,\r
  staticBehavior,\r
  disabled = false,\r
  seed,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedSeed = useDeterministicSeed(seed, 'highlighter');\r
  const {progress} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: durationSec !== undefined ? undefined : durationFrames,\r
    durationSec,\r
    easing,\r
    rateFunction,\r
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
    return (\r
      <span style={{display: 'inline-flex', alignItems: 'center', ...style}}>\r
        {children}\r
      </span>\r
    );\r
  }\r
\r
  const clampedProgress = clamp01(progress);\r
  const clampedIntensity = clamp01(intensity);\r
  const roughness = clamp01(organicRoughness);\r
\r
  // Deterministic organic jitter offsets in SVG normalized [0..100] coordinates\r
  const j1 = (random(\`\${resolvedSeed}-1\`) - 0.5) * 8 * roughness;\r
  const j2 = (random(\`\${resolvedSeed}-2\`) - 0.5) * 8 * roughness;\r
  const j3 = (random(\`\${resolvedSeed}-3\`) - 0.5) * 6 * roughness;\r
  const j4 = (random(\`\${resolvedSeed}-4\`) - 0.5) * 6 * roughness;\r
\r
  if (variant === 'marker') {\r
    const markerBg =\r
      color ?? theme.effects?.highlightMarker ?? 'rgba(251, 191, 36, 0.34)';\r
    const hiddenRightPct = ((1 - clampedProgress) * 100).toFixed(2);\r
    const tiltDeg = (-1.1 + j3 * 0.15).toFixed(2);\r
\r
    return (\r
      <span\r
        style={{\r
          position: 'relative',\r
          display: 'inline-flex',\r
          alignItems: 'center',\r
          paddingInline: Math.max(4, padding * 0.8),\r
          ...style,\r
        }}\r
      >\r
        <span\r
          aria-hidden="true"\r
          style={{\r
            position: 'absolute',\r
            inset: \`\${Math.round(-padding * 0.25)}px 0px\`,\r
            backgroundColor: markerBg,\r
            borderRadius: theme.layout.radiusSm,\r
            transform: \`rotate(\${tiltDeg}deg)\`,\r
            clipPath: \`inset(0% \${hiddenRightPct}% 0% 0%)\`,\r
            opacity: clampedProgress > 0.002 ? clampedIntensity : 0,\r
            mixBlendMode: theme.mode === 'light' ? 'multiply' : 'normal',\r
            pointerEvents: 'none',\r
            zIndex: 0,\r
          }}\r
        />\r
        <span style={{position: 'relative', zIndex: 1}}>{children}</span>\r
      </span>\r
    );\r
  }\r
\r
  const defaultColor =\r
    variant === 'cross' || variant === 'strikethrough'\r
      ? theme.colors.danger\r
      : theme.effects?.highlightStroke ?? theme.colors.warning;\r
  const strokeColor = color ?? defaultColor;\r
  const resolvedStrokeWidth = strokeWidth ?? theme.layout.strokeBold;\r
\r
  const underlinePath = \`M 2 \${(94 + j1 * 0.4).toFixed(2)} Q 50 \${(88 + j2).toFixed(2)} 98 \${(93 + j3 * 0.4).toFixed(2)}\`;\r
  const doubleLine1 = \`M 2 \${(89 + j1 * 0.3).toFixed(2)} Q 50 \${(85 + j2 * 0.5).toFixed(2)} 98 \${(88 + j3 * 0.3).toFixed(2)}\`;\r
  const doubleLine2 = \`M 4 \${(98 + j4 * 0.3).toFixed(2)} Q 52 \${(94 + j1 * 0.4).toFixed(2)} 96 \${(97 + j2 * 0.3).toFixed(2)}\`;\r
  const circlePath = \`M \${(18 + j1 * 0.35).toFixed(2)} \${(17 + j2 * 0.35).toFixed(2)} C 52 \${(4 + j3 * 0.5).toFixed(2)}, 98 \${(17 + j4 * 0.5).toFixed(2)}, 96 \${(51 + j1 * 0.35).toFixed(2)} C 94 \${(86 + j2 * 0.5).toFixed(2)}, 45 \${(97 + j3 * 0.5).toFixed(2)}, 6 \${(82 + j4 * 0.5).toFixed(2)} C 0 \${(50 + j1 * 0.5).toFixed(2)}, 9 \${(15 + j2 * 0.5).toFixed(2)}, \${(31 + j3 * 0.4).toFixed(2)} \${(13 + j4 * 0.3).toFixed(2)}\`;\r
  const bracketLeft = \`M 14 6 L 3 6 L 3 94 L 14 94\`;\r
  const bracketRight = \`M 86 6 L 97 6 L 97 94 L 86 94\`;\r
  const strikePath = \`M 2 \${(53 + j1 * 0.4).toFixed(2)} Q 50 \${(47 + j2 * 0.5).toFixed(2)} 98 \${(50 + j3 * 0.4).toFixed(2)}\`;\r
  const crossLine1 = \`M \${(6 + j1 * 0.3).toFixed(2)} \${(10 + j2 * 0.3).toFixed(2)} Q 50 \${(49 + j3 * 0.4).toFixed(2)} \${(94 + j4 * 0.3).toFixed(2)} \${(90 + j1 * 0.3).toFixed(2)}\`;\r
  const crossLine2 = \`M \${(94 + j2 * 0.3).toFixed(2)} \${(10 + j3 * 0.3).toFixed(2)} Q 50 \${(51 + j4 * 0.4).toFixed(2)} \${(6 + j1 * 0.3).toFixed(2)} \${(90 + j2 * 0.3).toFixed(2)}\`;\r
  const boxPath = \`M \${(4 + j1 * 0.25).toFixed(2)} \${(7 + j2 * 0.25).toFixed(2)} L \${(96 + j3 * 0.25).toFixed(2)} \${(6 + j4 * 0.25).toFixed(2)} L \${(97 + j1 * 0.25).toFixed(2)} \${(94 + j2 * 0.25).toFixed(2)} L \${(3 + j3 * 0.25).toFixed(2)} \${(93 + j4 * 0.25).toFixed(2)} Z\`;\r
  const wavePath = buildWavePath(91 + j1 * 0.2, 5.5, 4);\r
\r
  const isDualStroke =\r
    variant === 'double-underline' ||\r
    variant === 'bracket' ||\r
    variant === 'cross';\r
\r
  const p1 = isDualStroke\r
    ? clamp01(clampedProgress / (variant === 'cross' ? 0.55 : 0.65))\r
    : clampedProgress;\r
  const p2 = isDualStroke\r
    ? clamp01(\r
        (clampedProgress - (variant === 'cross' ? 0.42 : 0.35)) /\r
          (variant === 'cross' ? 0.58 : 0.65)\r
      )\r
    : clampedProgress;\r
\r
  return (\r
    <span\r
      style={{\r
        position: 'relative',\r
        display: 'inline-flex',\r
        alignItems: 'center',\r
        ...style,\r
      }}\r
    >\r
      <span style={{position: 'relative', zIndex: 1}}>{children}</span>\r
      <svg\r
        viewBox="0 0 100 100"\r
        preserveAspectRatio="none"\r
        aria-hidden="true"\r
        style={{\r
          position: 'absolute',\r
          left: -padding,\r
          top: -padding,\r
          width: \`calc(100% + \${padding * 2}px)\`,\r
          height: \`calc(100% + \${padding * 2}px)\`,\r
          overflow: 'visible',\r
          pointerEvents: 'none',\r
          zIndex: 2,\r
        }}\r
      >\r
        {variant === 'underline' && (\r
          <path\r
            d={underlinePath}\r
            fill="none"\r
            stroke={strokeColor}\r
            strokeWidth={resolvedStrokeWidth}\r
            strokeLinecap="round"\r
            strokeLinejoin="round"\r
            vectorEffect="non-scaling-stroke"\r
            pathLength={1}\r
            strokeDasharray={1}\r
            strokeDashoffset={1 - p1}\r
            strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}\r
          />\r
        )}\r
\r
        {variant === 'double-underline' && (\r
          <>\r
            <path\r
              d={doubleLine1}\r
              fill="none"\r
              stroke={strokeColor}\r
              strokeWidth={Math.max(2, resolvedStrokeWidth * 0.8)}\r
              strokeLinecap="round"\r
              vectorEffect="non-scaling-stroke"\r
              pathLength={1}\r
              strokeDasharray={1}\r
              strokeDashoffset={1 - p1}\r
              strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}\r
            />\r
            <path\r
              d={doubleLine2}\r
              fill="none"\r
              stroke={strokeColor}\r
              strokeWidth={Math.max(2, resolvedStrokeWidth * 0.8)}\r
              strokeLinecap="round"\r
              vectorEffect="non-scaling-stroke"\r
              pathLength={1}\r
              strokeDasharray={1}\r
              strokeDashoffset={1 - p2}\r
              strokeOpacity={p2 > 0.002 ? clampedIntensity : 0}\r
            />\r
          </>\r
        )}\r
\r
        {variant === 'circle' && (\r
          <path\r
            d={circlePath}\r
            fill="none"\r
            stroke={strokeColor}\r
            strokeWidth={resolvedStrokeWidth}\r
            strokeLinecap="round"\r
            strokeLinejoin="round"\r
            vectorEffect="non-scaling-stroke"\r
            pathLength={1}\r
            strokeDasharray={1}\r
            strokeDashoffset={1 - p1}\r
            strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}\r
          />\r
        )}\r
\r
        {variant === 'bracket' && (\r
          <>\r
            <path\r
              d={bracketLeft}\r
              fill="none"\r
              stroke={strokeColor}\r
              strokeWidth={resolvedStrokeWidth}\r
              strokeLinecap="round"\r
              strokeLinejoin="round"\r
              vectorEffect="non-scaling-stroke"\r
              pathLength={1}\r
              strokeDasharray={1}\r
              strokeDashoffset={1 - p1}\r
              strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}\r
            />\r
            <path\r
              d={bracketRight}\r
              fill="none"\r
              stroke={strokeColor}\r
              strokeWidth={resolvedStrokeWidth}\r
              strokeLinecap="round"\r
              strokeLinejoin="round"\r
              vectorEffect="non-scaling-stroke"\r
              pathLength={1}\r
              strokeDasharray={1}\r
              strokeDashoffset={1 - p2}\r
              strokeOpacity={p2 > 0.002 ? clampedIntensity : 0}\r
            />\r
          </>\r
        )}\r
\r
        {variant === 'strikethrough' && (\r
          <path\r
            d={strikePath}\r
            fill="none"\r
            stroke={strokeColor}\r
            strokeWidth={resolvedStrokeWidth}\r
            strokeLinecap="round"\r
            vectorEffect="non-scaling-stroke"\r
            pathLength={1}\r
            strokeDasharray={1}\r
            strokeDashoffset={1 - p1}\r
            strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}\r
          />\r
        )}\r
\r
        {variant === 'cross' && (\r
          <>\r
            <path\r
              d={crossLine1}\r
              fill="none"\r
              stroke={strokeColor}\r
              strokeWidth={resolvedStrokeWidth}\r
              strokeLinecap="round"\r
              vectorEffect="non-scaling-stroke"\r
              pathLength={1}\r
              strokeDasharray={1}\r
              strokeDashoffset={1 - p1}\r
              strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}\r
            />\r
            <path\r
              d={crossLine2}\r
              fill="none"\r
              stroke={strokeColor}\r
              strokeWidth={resolvedStrokeWidth}\r
              strokeLinecap="round"\r
              vectorEffect="non-scaling-stroke"\r
              pathLength={1}\r
              strokeDasharray={1}\r
              strokeDashoffset={1 - p2}\r
              strokeOpacity={p2 > 0.002 ? clampedIntensity : 0}\r
            />\r
          </>\r
        )}\r
\r
        {variant === 'box' && (\r
          <path\r
            d={boxPath}\r
            fill="none"\r
            stroke={strokeColor}\r
            strokeWidth={resolvedStrokeWidth}\r
            strokeLinecap="round"\r
            strokeLinejoin="round"\r
            vectorEffect="non-scaling-stroke"\r
            pathLength={1}\r
            strokeDasharray={1}\r
            strokeDashoffset={1 - p1}\r
            strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}\r
          />\r
        )}\r
\r
        {variant === 'underline-wave' && (\r
          <path\r
            d={wavePath}\r
            fill="none"\r
            stroke={strokeColor}\r
            strokeWidth={Math.max(2, resolvedStrokeWidth * 0.85)}\r
            strokeLinecap="round"\r
            strokeLinejoin="round"\r
            vectorEffect="non-scaling-stroke"\r
            pathLength={1}\r
            strokeDasharray={1}\r
            strokeDashoffset={1 - p1}\r
            strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}\r
          />\r
        )}\r
      </svg>\r
    </span>\r
  );\r
};\r
`;export{e as default};