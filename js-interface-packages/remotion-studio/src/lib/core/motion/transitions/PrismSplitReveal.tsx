import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {SpringPresetName} from '../../timeline/motionMath';
import {
  BaseEffectProps,
  EasingPreset,
  useMotionProgress,
} from '../../timeline/useMotionProgress';

export interface PrismSplitRevealProps extends BaseEffectProps {
  children: React.ReactNode;
  /** Initial chromatic channel separation distance in px at progress=0 (default 22). */
  spreadPx?: number;
  /** Vertical split ratio relative to spreadPx (default 0.3). */
  verticalRatio?: number;
  /** Custom two-channel optical dispersion tints (defaults to the theme accent and highlight). */
  prismColors?: [string, string];
  /** Convergence easing or spring curve (default 'spring'). */
  easing?: EasingPreset;
  /** Perceptual spring preset used when easing='spring' (default 'snappy'). */
  springPreset?: SpringPresetName;
  /** Peak opacity of the chromatic ghost channels during flight (default 0.72). */
  ghostOpacity?: number;
}

export const PrismSplitReveal: React.FC<PrismSplitRevealProps> = ({
  children,
  spreadPx = 22,
  verticalRatio = 0.3,
  prismColors,
  easing = 'spring',
  springPreset = 'snappy',
  ghostOpacity = 0.72,
  delayFrames,
  delaySec,
  durationFrames = 22,
  durationSec,
  intensity = 1,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;

  const {progress} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== undefined ? undefined : durationFrames,
    durationSec,
    easing,
    springPreset,
    staticBehavior: resolvedStaticBehavior,
    disabled,
  });

  if (disabled) {
    return <div style={{position: 'relative', ...style}}>{children}</div>;
  }

  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const [colorA, colorB] = prismColors ?? [theme.colors.accent, theme.colors.highlight];
  const blendMode: React.CSSProperties['mixBlendMode'] =
    theme.mode === 'dark' ? 'screen' : 'multiply';

  if (capabilities.reducedMotion) {
    return (
      <div
        data-prism-split="reduced"
        style={{
          position: 'relative',
          opacity: clampedProgress,
          ...style,
        }}
      >
        {children}
      </div>
    );
  }

  const remaining = Math.max(0, 1 - clampedProgress);
  const offsetX = spreadPx * clampedIntensity * remaining;
  const offsetY = offsetX * verticalRatio;
  const channelFade =
    clampedProgress > 0.002 && remaining > 0.005
      ? Math.max(0, Math.min(1, ghostOpacity * Math.sin(clampedProgress * Math.PI) * clampedIntensity))
      : 0;
  const showChannels = channelFade > 0.005 && Math.abs(offsetX) > 0.25;
  const mainOpacity = Math.max(0, Math.min(1, clampedProgress * 1.12));

  return (
    <div
      data-prism-split={showChannels ? 'active' : 'settled'}
      style={{
        position: 'relative',
        ...style,
      }}
    >
      {showChannels && (
        <>
          <div
            aria-hidden="true"
            data-prism-channel="0"
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              color: colorA,
              textShadow: `0 0 1px ${colorA}`,
              opacity: channelFade,
              mixBlendMode: blendMode,
              transform: `translate3d(${(-offsetX).toFixed(2)}px, ${(-offsetY).toFixed(2)}px, 0)`,
              willChange: 'transform, opacity',
            }}
          >
            {children}
          </div>
          <div
            aria-hidden="true"
            data-prism-channel="1"
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              color: colorB,
              textShadow: `0 0 1px ${colorB}`,
              opacity: channelFade,
              mixBlendMode: blendMode,
              transform: `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0)`,
              willChange: 'transform, opacity',
            }}
          >
            {children}
          </div>
        </>
      )}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          opacity: mainOpacity,
        }}
      >
        {children}
      </div>
    </div>
  );
};
