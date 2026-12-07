var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  StaticFrameProvider,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import {BaseEffectProps} from '../../timeline/useMotionProgress';\r
\r
export type MotionBlurTintMode = 'neutral' | 'chromatic' | 'accent';\r
\r
export interface MotionBlurTrailProps extends BaseEffectProps {\r
  children: React.ReactNode;\r
  ghostCount?: number;\r
  stepFrames?: number;\r
  /** Time step between trailing historical frames in seconds (used when stepFrames is omitted). */\r
  stepSec?: number;\r
  maxOpacity?: number;\r
  decay?: number;\r
  blurPx?: number;\r
  /** Earliest frame where trailing ghosts are emitted (prevents idle DOM duplication). */\r
  activeStartFrame?: number;\r
  activeStartSec?: number;\r
  /** Latest inclusive frame where trailing ghosts are emitted (0 ghosts after motion settles). */\r
  activeEndFrame?: number;\r
  activeEndSec?: number;\r
  /** Visual tint applied to historical echo layers ('neutral' | 'chromatic' | 'accent'). */\r
  tintMode?: MotionBlurTintMode;\r
}\r
\r
export const MotionBlurTrail: React.FC<MotionBlurTrailProps> = ({\r
  children,\r
  ghostCount = 4,\r
  stepFrames,\r
  stepSec,\r
  maxOpacity = 0.36,\r
  decay = 0.65,\r
  blurPx = 0,\r
  activeStartFrame,\r
  activeStartSec,\r
  activeEndFrame,\r
  activeEndSec,\r
  tintMode = 'neutral',\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const currentFrame = useSafeFrame();\r
  const videoConfig = useSafeVideoConfig();\r
  const capabilities = useRenderCapabilities();\r
\r
  const resolvedQuality = quality ?? capabilities.quality;\r
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;\r
\r
  if (disabled || capabilities.reducedMotion) {\r
    return (\r
      <div data-trail-ghosts="0" style={{position: 'relative', ...style}}>\r
        {children}\r
      </div>\r
    );\r
  }\r
\r
  const resolvedStart =\r
    activeStartFrame !== undefined || activeStartSec !== undefined\r
      ? resolveTimingFrames({\r
          frames: activeStartFrame,\r
          seconds: activeStartSec,\r
          fps: videoConfig.fps,\r
          fallbackFrames: 0,\r
        })\r
      : -Infinity;\r
\r
  const resolvedEnd =\r
    activeEndFrame !== undefined || activeEndSec !== undefined\r
      ? resolveTimingFrames({\r
          frames: activeEndFrame,\r
          seconds: activeEndSec,\r
          fps: videoConfig.fps,\r
          fallbackFrames: Infinity,\r
        })\r
      : Infinity;\r
\r
  const isOutsideActiveWindow =\r
    currentFrame < resolvedStart || currentFrame > resolvedEnd;\r
\r
  const qualityMaxGhosts =\r
    resolvedQuality === 'fast' ? 2 : resolvedQuality === 'balanced' ? 4 : 8;\r
\r
  const effectiveGhosts =\r
    isOutsideActiveWindow ||\r
    (videoConfig.isStatic &&\r
      !videoConfig.hasExplicitFrame &&\r
      resolvedStaticBehavior !== 'final')\r
      ? 0\r
      : Math.max(0, Math.min(qualityMaxGhosts, Math.round(ghostCount)));\r
\r
  if (effectiveGhosts === 0) {\r
    return (\r
      <div\r
        data-trail-ghosts="0"\r
        data-trail-tint={tintMode}\r
        style={{position: 'relative', ...style}}\r
      >\r
        <div style={{position: 'relative', zIndex: 1}}>{children}</div>\r
      </div>\r
    );\r
  }\r
\r
  const clampedIntensity = Math.max(0, Math.min(1, intensity));\r
  const safeStep = Math.max(\r
    1,\r
    resolveTimingFrames({\r
      frames: stepFrames,\r
      seconds: stepSec,\r
      fps: videoConfig.fps,\r
      fallbackFrames: 2,\r
    })\r
  );\r
  const ghostOffsets = Array.from(\r
    {length: effectiveGhosts},\r
    (_, idx) => effectiveGhosts - idx\r
  );\r
\r
  const chromaticColors = theme.effects.prismColors;\r
\r
  return (\r
    <div\r
      data-trail-ghosts={effectiveGhosts}\r
      data-trail-tint={tintMode}\r
      style={{position: 'relative', ...style}}\r
    >\r
      {ghostOffsets.map((k) => {\r
        const ghostFrame = Math.max(0, currentFrame - k * safeStep);\r
        const ghostOpacity =\r
          maxOpacity *\r
          Math.pow(Math.max(0.1, Math.min(0.95, decay)), k - 1) *\r
          clampedIntensity;\r
        const ghostBlur =\r
          resolvedQuality === 'high' && blurPx > 0\r
            ? \`blur(\${(blurPx * k * 0.5).toFixed(1)}px)\`\r
            : undefined;\r
\r
        const ghostTintColor =\r
          tintMode === 'chromatic'\r
            ? chromaticColors[k % chromaticColors.length]\r
            : tintMode === 'accent'\r
              ? theme.colors.accent\r
              : undefined;\r
        const ghostBlendMode: React.CSSProperties['mixBlendMode'] | undefined =\r
          ghostTintColor\r
            ? theme.mode === 'dark'\r
              ? 'screen'\r
              : 'multiply'\r
            : undefined;\r
\r
        return (\r
          <StaticFrameProvider\r
            key={\`trail-ghost-\${k}\`}\r
            frame={ghostFrame}\r
            fps={videoConfig.fps}\r
            width={videoConfig.width}\r
            height={videoConfig.height}\r
            durationInFrames={videoConfig.durationInFrames}\r
          >\r
            <div\r
              aria-hidden="true"\r
              data-trail-ghost={k}\r
              style={{\r
                position: 'absolute',\r
                inset: 0,\r
                opacity: ghostOpacity,\r
                pointerEvents: 'none',\r
                filter: ghostBlur,\r
                color: ghostTintColor,\r
                mixBlendMode: ghostBlendMode,\r
              }}\r
            >\r
              {children}\r
            </div>\r
          </StaticFrameProvider>\r
        );\r
      })}\r
      <div style={{position: 'relative', zIndex: 1}}>{children}</div>\r
    </div>\r
  );\r
};\r
`;export{e as default};