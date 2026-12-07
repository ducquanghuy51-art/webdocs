import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {
  resolveTimingFrames,
  StaticFrameProvider,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../timeline/TimelineContext';
import {BaseEffectProps} from '../../timeline/useMotionProgress';

export type MotionBlurTintMode = 'neutral' | 'chromatic' | 'accent';

export interface MotionBlurTrailProps extends BaseEffectProps {
  children: React.ReactNode;
  ghostCount?: number;
  stepFrames?: number;
  /** Time step between trailing historical frames in seconds (used when stepFrames is omitted). */
  stepSec?: number;
  maxOpacity?: number;
  decay?: number;
  blurPx?: number;
  /** Earliest frame where trailing ghosts are emitted (prevents idle DOM duplication). */
  activeStartFrame?: number;
  activeStartSec?: number;
  /** Latest inclusive frame where trailing ghosts are emitted (0 ghosts after motion settles). */
  activeEndFrame?: number;
  activeEndSec?: number;
  /** Visual tint applied to historical echo layers ('neutral' | 'chromatic' | 'accent'). */
  tintMode?: MotionBlurTintMode;
}

export const MotionBlurTrail: React.FC<MotionBlurTrailProps> = ({
  children,
  ghostCount = 4,
  stepFrames,
  stepSec,
  maxOpacity = 0.36,
  decay = 0.65,
  blurPx = 0,
  activeStartFrame,
  activeStartSec,
  activeEndFrame,
  activeEndSec,
  tintMode = 'neutral',
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const currentFrame = useSafeFrame();
  const videoConfig = useSafeVideoConfig();
  const capabilities = useRenderCapabilities();

  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;

  if (disabled || capabilities.reducedMotion) {
    return (
      <div data-trail-ghosts="0" style={{position: 'relative', ...style}}>
        {children}
      </div>
    );
  }

  const resolvedStart =
    activeStartFrame !== undefined || activeStartSec !== undefined
      ? resolveTimingFrames({
          frames: activeStartFrame,
          seconds: activeStartSec,
          fps: videoConfig.fps,
          fallbackFrames: 0,
        })
      : -Infinity;

  const resolvedEnd =
    activeEndFrame !== undefined || activeEndSec !== undefined
      ? resolveTimingFrames({
          frames: activeEndFrame,
          seconds: activeEndSec,
          fps: videoConfig.fps,
          fallbackFrames: Infinity,
        })
      : Infinity;

  const isOutsideActiveWindow =
    currentFrame < resolvedStart || currentFrame > resolvedEnd;

  const qualityMaxGhosts =
    resolvedQuality === 'fast' ? 2 : resolvedQuality === 'balanced' ? 4 : 8;

  const effectiveGhosts =
    isOutsideActiveWindow ||
    (videoConfig.isStatic &&
      !videoConfig.hasExplicitFrame &&
      resolvedStaticBehavior !== 'final')
      ? 0
      : Math.max(0, Math.min(qualityMaxGhosts, Math.round(ghostCount)));

  if (effectiveGhosts === 0) {
    return (
      <div
        data-trail-ghosts="0"
        data-trail-tint={tintMode}
        style={{position: 'relative', ...style}}
      >
        <div style={{position: 'relative', zIndex: 1}}>{children}</div>
      </div>
    );
  }

  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const safeStep = Math.max(
    1,
    resolveTimingFrames({
      frames: stepFrames,
      seconds: stepSec,
      fps: videoConfig.fps,
      fallbackFrames: 2,
    })
  );
  const ghostOffsets = Array.from(
    {length: effectiveGhosts},
    (_, idx) => effectiveGhosts - idx
  );

  const chromaticColors = theme.effects.prismColors;

  return (
    <div
      data-trail-ghosts={effectiveGhosts}
      data-trail-tint={tintMode}
      style={{position: 'relative', ...style}}
    >
      {ghostOffsets.map((k) => {
        const ghostFrame = Math.max(0, currentFrame - k * safeStep);
        const ghostOpacity =
          maxOpacity *
          Math.pow(Math.max(0.1, Math.min(0.95, decay)), k - 1) *
          clampedIntensity;
        const ghostBlur =
          resolvedQuality === 'high' && blurPx > 0
            ? `blur(${(blurPx * k * 0.5).toFixed(1)}px)`
            : undefined;

        const ghostTintColor =
          tintMode === 'chromatic'
            ? chromaticColors[k % chromaticColors.length]
            : tintMode === 'accent'
              ? theme.colors.accent
              : undefined;
        const ghostBlendMode: React.CSSProperties['mixBlendMode'] | undefined =
          ghostTintColor
            ? theme.mode === 'dark'
              ? 'screen'
              : 'multiply'
            : undefined;

        return (
          <StaticFrameProvider
            key={`trail-ghost-${k}`}
            frame={ghostFrame}
            fps={videoConfig.fps}
            width={videoConfig.width}
            height={videoConfig.height}
            durationInFrames={videoConfig.durationInFrames}
          >
            <div
              aria-hidden="true"
              data-trail-ghost={k}
              style={{
                position: 'absolute',
                inset: 0,
                opacity: ghostOpacity,
                pointerEvents: 'none',
                filter: ghostBlur,
                color: ghostTintColor,
                mixBlendMode: ghostBlendMode,
              }}
            >
              {children}
            </div>
          </StaticFrameProvider>
        );
      })}
      <div style={{position: 'relative', zIndex: 1}}>{children}</div>
    </div>
  );
};
