var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {pickReadableTextColor} from '../../kernel/colorUtils';\r
import {Latex} from '../../typography/Latex';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import {\r
  applyEasing,\r
  applyRateFunction,\r
  BaseEffectProps,\r
  NonSpringEasingPreset,\r
  RateFunctionName,\r
} from '../../timeline/useMotionProgress';\r
import {useSvgId} from '../../kernel/useSvgId';\r
\r
export type SpotlightShape = 'rect' | 'circle' | 'pill';\r
\r
export type SpotlightBlurMode = 'auto' | 'gradient' | 'filter';\r
\r
export interface SpotlightTargetLabel {\r
  text?: string;\r
  latex?: string;\r
  placement?: 'top' | 'bottom';\r
  color?: string;\r
  backgroundColor?: string;\r
  fontSize?: number;\r
}\r
\r
export interface SpotlightTarget {\r
  /** Keyframe frame offset (relative to component delay). */\r
  atFrame?: number;\r
  /** Keyframe time offset in seconds (converted via fps when \`atFrame\` is omitted). */\r
  atSec?: number;\r
  /** Targets sharing the same \`group\` (or identical timestamp) illuminate simultaneously for side-by-side comparison. */\r
  group?: string;\r
  x: number;\r
  y: number;\r
  width: number;\r
  height: number;\r
  shape?: SpotlightShape;\r
  borderRadius?: number;\r
  /** Optional annotation badge anchored cleanly to this spotlight cutout. */\r
  label?: SpotlightTargetLabel;\r
}\r
\r
export interface SpotlightMaskProps extends BaseEffectProps {\r
  targets: SpotlightTarget[];\r
  unit?: 'px' | 'percent';\r
  anchor?: 'center' | 'top-left';\r
  dimColor?: string;\r
  dimOpacity?: number;\r
  featherPx?: number;\r
  /** Controls mask feathering engine: 'auto' uses zero-blur radial gradients for circles & caps filter cost. */\r
  blurMode?: SpotlightBlurMode;\r
  ringColor?: string;\r
  ringWidth?: number;\r
  showRing?: boolean;\r
  transitionFrames?: number;\r
  transitionSec?: number;\r
  /** Easing curve for gliding between spotlight steps (default 'editorialOut'). */\r
  transitionEasing?: NonSpringEasingPreset | ((t: number) => number);\r
  /** Easing curve for mask fade-in / fade-out envelope. */\r
  easing?: NonSpringEasingPreset | ((t: number) => number);\r
  /** Optional Manim-style rate function modulating the transition progression. */\r
  rateFunction?: RateFunctionName | ((t: number) => number);\r
  inFrames?: number;\r
  inSec?: number;\r
  outFrames?: number;\r
  outSec?: number;\r
  totalFrames?: number;\r
  totalSec?: number;\r
  zIndex?: number;\r
}\r
\r
interface ResolvedBox {\r
  cx: number;\r
  cy: number;\r
  width: number;\r
  height: number;\r
  borderRadius: number;\r
  shape: SpotlightShape;\r
  label?: SpotlightTargetLabel;\r
}\r
\r
interface ResolvedTargetStep {\r
  key: string;\r
  atFrame: number;\r
  boxes: ResolvedBox[];\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
const resolveTargetBox = (\r
  target: SpotlightTarget,\r
  unit: 'px' | 'percent',\r
  anchor: 'center' | 'top-left',\r
  canvasWidth: number,\r
  canvasHeight: number,\r
  defaultRectRadius: number\r
): ResolvedBox => {\r
  const w =\r
    unit === 'percent' ? (target.width / 100) * canvasWidth : target.width;\r
  const h =\r
    unit === 'percent' ? (target.height / 100) * canvasHeight : target.height;\r
  const rawX = unit === 'percent' ? (target.x / 100) * canvasWidth : target.x;\r
  const rawY = unit === 'percent' ? (target.y / 100) * canvasHeight : target.y;\r
\r
  const cx = anchor === 'center' ? rawX : rawX + w / 2;\r
  const cy = anchor === 'center' ? rawY : rawY + h / 2;\r
  const shape = target.shape ?? 'rect';\r
  const defaultRadius =\r
    shape === 'pill'\r
      ? Math.min(w, h) / 2\r
      : shape === 'circle'\r
        ? Math.max(w, h) / 2\r
        : defaultRectRadius;\r
\r
  return {\r
    cx,\r
    cy,\r
    width: Math.max(1, w),\r
    height: Math.max(1, h),\r
    borderRadius: target.borderRadius ?? defaultRadius,\r
    shape,\r
    label: target.label,\r
  };\r
};\r
\r
const interpolateBoxes = (\r
  a: ResolvedBox,\r
  b: ResolvedBox,\r
  t: number\r
): ResolvedBox => ({\r
  cx: a.cx + (b.cx - a.cx) * t,\r
  cy: a.cy + (b.cy - a.cy) * t,\r
  width: a.width + (b.width - a.width) * t,\r
  height: a.height + (b.height - a.height) * t,\r
  borderRadius: a.borderRadius + (b.borderRadius - a.borderRadius) * t,\r
  shape: t >= 0.5 ? b.shape : a.shape,\r
  label: t >= 0.5 ? b.label : a.label,\r
});\r
\r
const interpolateBoxArrays = (\r
  boxesA: ResolvedBox[],\r
  boxesB: ResolvedBox[],\r
  t: number\r
): ResolvedBox[] => {\r
  if (t <= 0) {\r
    return boxesA;\r
  }\r
  if (t >= 1) {\r
    return boxesB;\r
  }\r
  const count = Math.max(boxesA.length, boxesB.length);\r
  return Array.from({length: count}, (_, i) =>\r
    interpolateBoxes(\r
      boxesA[i % boxesA.length],\r
      boxesB[i % boxesB.length],\r
      t\r
    )\r
  );\r
};\r
\r
export const SpotlightMask: React.FC<SpotlightMaskProps> = ({\r
  targets,\r
  unit = 'px',\r
  anchor = 'center',\r
  dimColor,\r
  dimOpacity = 1,\r
  featherPx = 12,\r
  blurMode = 'auto',\r
  ringColor,\r
  ringWidth,\r
  showRing = true,\r
  transitionFrames,\r
  transitionSec,\r
  transitionEasing = 'editorialOut',\r
  easing = 'editorialOut',\r
  rateFunction,\r
  inFrames,\r
  inSec,\r
  outFrames,\r
  outSec,\r
  totalFrames,\r
  totalSec,\r
  delayFrames,\r
  delaySec,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  zIndex = STAGE_Z_LAYERS.spotlight,\r
  style,\r
}) => {\r
  const maskId = useSvgId('spotlight-mask');\r
  const blurId = useSvgId('spotlight-blur');\r
  const gradBaseId = useSvgId('spotlight-grad');\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const frame = useSafeFrame();\r
  const {\r
    width: canvasWidth,\r
    height: canvasHeight,\r
    fps,\r
    isStatic,\r
    hasExplicitFrame,\r
  } = useSafeVideoConfig();\r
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
  const resolvedTransition = resolveTimingFrames({\r
    frames: transitionFrames,\r
    seconds: transitionSec,\r
    fps,\r
    fallbackFrames: 20,\r
  });\r
  const resolvedIn = resolveTimingFrames({\r
    frames: inFrames,\r
    seconds: inSec,\r
    fps,\r
    fallbackFrames: 12,\r
  });\r
  const resolvedOut = resolveTimingFrames({\r
    frames: outFrames,\r
    seconds: outSec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
  const hasTotal =\r
    typeof totalFrames === 'number' || typeof totalSec === 'number';\r
  const resolvedTotal = hasTotal\r
    ? resolveTimingFrames({\r
        frames: totalFrames,\r
        seconds: totalSec,\r
        fps,\r
        fallbackFrames: 0,\r
      })\r
    : undefined;\r
\r
  if (disabled || targets.length === 0) {\r
    return null;\r
  }\r
\r
  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior !== 'final') {\r
    return null;\r
  }\r
\r
  const defaultRectRadius = theme.layout.radiusLg;\r
\r
  // Group multi-target simultaneous cuts by explicit \`group\` or matching resolved timestamp\r
  const stepMap = new Map<string, ResolvedTargetStep>();\r
  targets.forEach((t, idx) => {\r
    const resolvedAt = resolveTimingFrames({\r
      frames: t.atFrame,\r
      seconds: t.atSec,\r
      fps,\r
      fallbackFrames: 0,\r
    });\r
    const key = t.group ? \`group:\${t.group}\` : \`frame:\${resolvedAt}\`;\r
    const box = resolveTargetBox(\r
      t,\r
      unit,\r
      anchor,\r
      canvasWidth,\r
      canvasHeight,\r
      defaultRectRadius\r
    );\r
    const existing = stepMap.get(key);\r
    if (existing) {\r
      existing.atFrame = Math.min(existing.atFrame, resolvedAt);\r
      existing.boxes.push(box);\r
    } else {\r
      stepMap.set(key || \`idx:\${idx}\`, {\r
        key: key || \`idx:\${idx}\`,\r
        atFrame: resolvedAt,\r
        boxes: [box],\r
      });\r
    }\r
  });\r
\r
  const sortedSteps = Array.from(stepMap.values()).sort(\r
    (a, b) => a.atFrame - b.atFrame\r
  );\r
  const localFrame = frame - resolvedDelay;\r
\r
  let activeBoxes: ResolvedBox[];\r
  let fadeOpacity = 1;\r
\r
  if (isStatic && !hasExplicitFrame) {\r
    activeBoxes = sortedSteps[sortedSteps.length - 1].boxes;\r
  } else {\r
    if (localFrame < 0) {\r
      return null;\r
    }\r
\r
    const rawFadeIn =\r
      capabilities.reducedMotion || resolvedIn <= 0\r
        ? 1\r
        : interpolate(localFrame, [0, resolvedIn], [0, 1], {\r
            extrapolateLeft: 'clamp',\r
            extrapolateRight: 'clamp',\r
          });\r
    const fadeIn = capabilities.reducedMotion\r
      ? rawFadeIn\r
      : applyEasing(rawFadeIn, easing);\r
\r
    let fadeOut = 1;\r
    if (resolvedOut > 0 && typeof resolvedTotal === 'number') {\r
      if (capabilities.reducedMotion) {\r
        fadeOut = frame >= resolvedTotal ? 0 : 1;\r
      } else {\r
        const outStart = Math.max(0, resolvedTotal - resolvedOut);\r
        const rawOut = interpolate(frame, [outStart, resolvedTotal], [1, 0], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        });\r
        fadeOut = applyEasing(rawOut, 'emphasizedDecelerate');\r
      }\r
    }\r
    fadeOpacity = clamp01(fadeIn * fadeOut);\r
\r
    if (fadeOpacity <= 0.001) {\r
      return null;\r
    }\r
\r
    activeBoxes = sortedSteps[0].boxes;\r
\r
    for (let i = 0; i < sortedSteps.length - 1; i++) {\r
      const curr = sortedSteps[i];\r
      const next = sortedSteps[i + 1];\r
\r
      if (localFrame >= next.atFrame) {\r
        activeBoxes = next.boxes;\r
      } else if (!capabilities.reducedMotion) {\r
        const transitionStart = Math.max(\r
          curr.atFrame,\r
          next.atFrame - Math.max(1, resolvedTransition)\r
        );\r
        if (localFrame > transitionStart) {\r
          const rawT =\r
            next.atFrame > transitionStart\r
              ? (localFrame - transitionStart) /\r
                (next.atFrame - transitionStart)\r
              : 1;\r
          const curveT = rateFunction\r
            ? applyRateFunction(rawT, rateFunction)\r
            : applyEasing(rawT, transitionEasing);\r
          activeBoxes = interpolateBoxArrays(curr.boxes, next.boxes, curveT);\r
          break;\r
        } else {\r
          break;\r
        }\r
      } else {\r
        break;\r
      }\r
    }\r
  }\r
\r
  const allTargetsAreCircles = targets.every((t) => t.shape === 'circle');\r
  const allBoxesAreCircles = activeBoxes.every((b) => b.shape === 'circle');\r
  const wantsFeather = featherPx > 0 && resolvedQuality !== 'fast';\r
  const useGradientFeather =\r
    wantsFeather &&\r
    ((blurMode === 'gradient' && allBoxesAreCircles) ||\r
      (blurMode === 'auto' && allTargetsAreCircles && resolvedQuality !== 'high'));\r
  const useFilterBlur = wantsFeather && !useGradientFeather;\r
  const effectiveBlurStdDev =\r
    resolvedQuality === 'balanced'\r
      ? Math.min(4, featherPx / 2)\r
      : featherPx / 2;\r
\r
  const resolvedDimColor =\r
    dimColor ?? theme.effects?.spotlightBackdrop ?? 'rgba(2, 6, 23, 0.76)';\r
  const resolvedRingColor =\r
    ringColor ?? theme.effects?.spotlightRing ?? theme.colors.accent;\r
  const resolvedRingWidth = ringWidth ?? theme.layout.strokeBase;\r
  const clampedIntensity = clamp01(intensity);\r
  const labeledBoxes = activeBoxes.filter((b) => Boolean(b.label));\r
\r
  return (\r
    <div\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        pointerEvents: 'none',\r
        zIndex,\r
        opacity: fadeOpacity,\r
        ...style,\r
      }}\r
    >\r
      <svg\r
        width="100%"\r
        height="100%"\r
        viewBox={\`0 0 \${canvasWidth} \${canvasHeight}\`}\r
        preserveAspectRatio="none"\r
        aria-hidden="true"\r
        style={{\r
          position: 'absolute',\r
          inset: 0,\r
          pointerEvents: 'none',\r
        }}\r
      >\r
        <defs>\r
          {useFilterBlur && (\r
            <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">\r
              <feGaussianBlur stdDeviation={effectiveBlurStdDev} />\r
            </filter>\r
          )}\r
          {useGradientFeather &&\r
            activeBoxes.map((box, idx) => {\r
              const r = Math.max(box.width, box.height) / 2;\r
              const outerR = Math.max(1, r + featherPx * 0.65);\r
              const innerR = Math.max(0, r - featherPx * 0.5);\r
              const innerPct = \`\${((innerR / outerR) * 100).toFixed(2)}%\`;\r
              return (\r
                <radialGradient\r
                  key={\`grad-\${idx}\`}\r
                  id={\`\${gradBaseId}-\${idx}\`}\r
                  cx="50%"\r
                  cy="50%"\r
                  r="50%"\r
                >\r
                  <stop offset="0%" stopColor="black" stopOpacity={1} />\r
                  <stop offset={innerPct} stopColor="black" stopOpacity={1} />\r
                  <stop offset="100%" stopColor="black" stopOpacity={0} />\r
                </radialGradient>\r
              );\r
            })}\r
          <mask id={maskId}>\r
            <rect\r
              x={0}\r
              y={0}\r
              width={canvasWidth}\r
              height={canvasHeight}\r
              fill="white"\r
            />\r
            {activeBoxes.map((box, idx) => {\r
              const xPos = box.cx - box.width / 2;\r
              const yPos = box.cy - box.height / 2;\r
              const circleRadius = Math.max(box.width, box.height) / 2;\r
              const rectRadius =\r
                box.shape === 'pill'\r
                  ? Math.min(box.width, box.height) / 2\r
                  : Math.min(\r
                      box.borderRadius,\r
                      box.width / 2,\r
                      box.height / 2\r
                    );\r
\r
              if (box.shape === 'circle') {\r
                const gradRadius = useGradientFeather\r
                  ? circleRadius + featherPx * 0.65\r
                  : circleRadius;\r
                return (\r
                  <circle\r
                    key={\`cutout-\${idx}\`}\r
                    cx={box.cx}\r
                    cy={box.cy}\r
                    r={gradRadius}\r
                    fill={\r
                      useGradientFeather\r
                        ? \`url(#\${gradBaseId}-\${idx})\`\r
                        : 'black'\r
                    }\r
                    filter={useFilterBlur ? \`url(#\${blurId})\` : undefined}\r
                  />\r
                );\r
              }\r
\r
              return (\r
                <rect\r
                  key={\`cutout-\${idx}\`}\r
                  x={xPos}\r
                  y={yPos}\r
                  width={box.width}\r
                  height={box.height}\r
                  rx={rectRadius}\r
                  ry={rectRadius}\r
                  fill="black"\r
                  filter={useFilterBlur ? \`url(#\${blurId})\` : undefined}\r
                />\r
              );\r
            })}\r
          </mask>\r
        </defs>\r
\r
        <rect\r
          x={0}\r
          y={0}\r
          width={canvasWidth}\r
          height={canvasHeight}\r
          fill={resolvedDimColor}\r
          fillOpacity={dimOpacity * clampedIntensity}\r
          mask={\`url(#\${maskId})\`}\r
        />\r
\r
        {showRing &&\r
          activeBoxes.map((box, idx) => {\r
            const xPos = box.cx - box.width / 2;\r
            const yPos = box.cy - box.height / 2;\r
            const circleRadius = Math.max(box.width, box.height) / 2;\r
            const rectRadius =\r
              box.shape === 'pill'\r
                ? Math.min(box.width, box.height) / 2\r
                : Math.min(box.borderRadius, box.width / 2, box.height / 2);\r
\r
            return box.shape === 'circle' ? (\r
              <circle\r
                key={\`ring-\${idx}\`}\r
                cx={box.cx}\r
                cy={box.cy}\r
                r={circleRadius}\r
                fill="none"\r
                stroke={resolvedRingColor}\r
                strokeWidth={resolvedRingWidth}\r
                strokeOpacity={0.9 * clampedIntensity}\r
              />\r
            ) : (\r
              <rect\r
                key={\`ring-\${idx}\`}\r
                x={xPos}\r
                y={yPos}\r
                width={box.width}\r
                height={box.height}\r
                rx={rectRadius}\r
                ry={rectRadius}\r
                fill="none"\r
                stroke={resolvedRingColor}\r
                strokeWidth={resolvedRingWidth}\r
                strokeOpacity={0.9 * clampedIntensity}\r
              />\r
            );\r
          })}\r
      </svg>\r
\r
      {labeledBoxes.map((box, idx) => {\r
        const label = box.label!;\r
        const placement = label.placement ?? 'top';\r
        const leftPct = (box.cx / Math.max(1, canvasWidth)) * 100;\r
        const edgeY =\r
          placement === 'bottom'\r
            ? box.cy + box.height / 2 + 14\r
            : box.cy - box.height / 2 - 14;\r
        const topPct = (edgeY / Math.max(1, canvasHeight)) * 100;\r
        const badgeBg = label.backgroundColor ?? resolvedRingColor;\r
        const badgeText =\r
          label.color ?? pickReadableTextColor(badgeBg);\r
\r
        return (\r
          <div\r
            key={\`spotlight-label-\${idx}\`}\r
            style={{\r
              position: 'absolute',\r
              left: \`\${leftPct.toFixed(3)}%\`,\r
              top: \`\${topPct.toFixed(3)}%\`,\r
              transform:\r
                placement === 'bottom'\r
                  ? 'translate(-50%, 0%)'\r
                  : 'translate(-50%, -100%)',\r
              backgroundColor: badgeBg,\r
              color: badgeText,\r
              borderRadius: theme.layout.radiusMd,\r
              padding: '8px 16px',\r
              fontSize: label.fontSize ?? theme.typography.labelSize,\r
              fontWeight: 600,\r
              fontFamily: theme.typography.fontFamily,\r
              boxShadow: theme.effects?.elevationShadows?.sm,\r
              whiteSpace: 'nowrap',\r
              display: 'inline-flex',\r
              alignItems: 'center',\r
              gap: 8,\r
            }}\r
          >\r
            {label.text && <span>{label.text}</span>}\r
            {label.latex && (\r
              <Latex\r
                latex={label.latex}\r
                color={badgeText}\r
                fontSize={label.fontSize ?? theme.typography.labelSize}\r
              />\r
            )}\r
          </div>\r
        );\r
      })}\r
    </div>\r
  );\r
};\r
`;export{e as default};