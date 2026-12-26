import React from 'react';
import {useRenderCapabilities} from '@lib/core';
import {STAGE_Z_LAYERS} from '@lib/video';
import {useVideoTheme} from '@lib/core';
import {getRelativeLuminance, toRgba} from '@lib/core';
import {BaseEffectProps} from '@lib/core';
import {VideoAtmosphericVignette} from '../atmosphere/VideoAtmosphericVignette';
import {VideoAuroraMeshBackdrop} from './VideoAuroraMeshBackdrop';
import {VideoBlueprintGridBackdrop} from './VideoBlueprintGridBackdrop';
import {VideoConstellationBackdrop} from './VideoConstellationBackdrop';
import {VideoContourWaveBackdrop} from './VideoContourWaveBackdrop';
import {VideoDotGridBackdrop} from './VideoDotGridBackdrop';
import {VideoFilmGrainOverlay} from '../atmosphere/VideoFilmGrainOverlay';
import {VideoParticleField} from './VideoParticleField';

export type BackdropStagePreset =
  | 'studio-aurora'
  | 'engineering-blueprint'
  | 'academic-notebook'
  | 'quantum-mesh'
  | 'topographic-zen'
  | 'cyber-constellation'
  | 'horizon-stage';

export type BackdropQuietLevel = 'none' | 'subtle' | 'strong';

export interface VideoCompositeBackdropProps extends BaseEffectProps {
  /** Curated STEM multi-layer backdrop composition calibrated for all 4 video themes. */
  preset?: BackdropStagePreset;
  /** Central figure-ground contrast protection ('none' | 'subtle' | 'strong', default 'subtle'). */
  quietCenter?: BackdropQuietLevel;
  /** Adds subtle VideoAtmosphericVignette edge framing (default true). */
  withVignette?: boolean;
  /** Adds micro-texture VideoFilmGrainOverlay matching theme polarity (default true). */
  withGrain?: boolean;
  /** Focal center [x%, y%] passed to vignette and quiet-zone attenuation (default [50, 50]). */
  focusCenter?: [number, number];
  /** Optional accent color override across composed backdrop layers. */
  accentColor?: string;
  zIndex?: number;
  children?: React.ReactNode;
}

const QUIET_STRENGTH_MAP: Record<BackdropQuietLevel, number> = {
  none: 0,
  subtle: 0.44,
  strong: 0.76,
};

export const VideoCompositeBackdrop: React.FC<VideoCompositeBackdropProps> = ({
  preset = 'studio-aurora',
  quietCenter = 'subtle',
  withVignette = true,
  withGrain = true,
  focusCenter = [50, 50],
  accentColor,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  seed,
  style,
  children,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedQuality = quality ?? capabilities.quality;

  if (disabled) {
    return children ? <>{children}</> : null;
  }

  const quietStrength = QUIET_STRENGTH_MAP[quietCenter] ?? 0.44;
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const bgLuminance = getRelativeLuminance(theme.colors.background);
  const isHighContrastDark = theme.mode === 'dark' && bgLuminance < 0.006;

  const customPalette = accentColor
    ? [accentColor, theme.colors.secondary, theme.colors.highlight]
    : undefined;

  const sharedTiming: BaseEffectProps = {
    delayFrames,
    delaySec,
    intensity: clampedIntensity,
    quality: resolvedQuality,
    staticBehavior,
    seed,
  };

  const renderPresetLayers = (): React.ReactNode => {
    switch (preset) {
      case 'engineering-blueprint':
        return (
          <>
            <VideoBlueprintGridBackdrop
              {...sharedTiming}
              variant="graph-paper"
              majorStepPx={120}
              subdivisions={5}
              showCrosshairs
              radialFade={quietCenter === 'strong' ? 0.85 : 0.65}
              color={accentColor}
              accentColor={accentColor}
              zIndex={1}
            />
            <VideoDotGridBackdrop
              {...sharedTiming}
              variant="pattern"
              shape="cross"
              spacing={120}
              edgeFadePct={18}
              quietCenter={quietStrength}
              intensity={clampedIntensity * 0.4}
              color={accentColor}
              zIndex={2}
            />
          </>
        );
      case 'academic-notebook':
        return (
          <>
            <VideoBlueprintGridBackdrop
              {...sharedTiming}
              variant="graph-paper"
              majorStepPx={96}
              subdivisions={4}
              showCrosshairs={false}
              animated={false}
              radialFade={quietCenter === 'strong' ? 0.62 : 0.42}
              color={accentColor}
              accentColor={accentColor}
              zIndex={1}
            />
            {withGrain && (
              <VideoFilmGrainOverlay
                {...sharedTiming}
                variant="paper-fibers"
                tiled
                tileSizePx={256}
                opacity={
                  isHighContrastDark
                    ? 0.012
                    : theme.mode === 'light'
                      ? 0.032
                      : 0.022
                }
                zIndex={3}
              />
            )}
          </>
        );
      case 'quantum-mesh':
        return (
          <>
            <VideoAuroraMeshBackdrop
              {...sharedTiming}
              variant="orbs"
              palette={customPalette}
              quietCenter={quietStrength}
              intensity={clampedIntensity * 0.78}
              zIndex={1}
            />
            <VideoDotGridBackdrop
              {...sharedTiming}
              variant="ripple"
              shape="dot"
              spacing={56}
              edgeFadePct={16}
              quietCenter={quietStrength}
              accentColor={accentColor}
              intensity={clampedIntensity * 0.85}
              zIndex={2}
            />
            <VideoParticleField
              {...sharedTiming}
              preset="electrons"
              count={24}
              avoidCenterPct={quietStrength}
              colors={customPalette}
              intensity={clampedIntensity * 0.75}
              zIndex={3}
            />
          </>
        );
      case 'topographic-zen':
        return (
          <>
            <VideoAuroraMeshBackdrop
              {...sharedTiming}
              variant="spotlight-wash"
              palette={customPalette}
              quietCenter={quietStrength}
              intensity={clampedIntensity * 0.55}
              zIndex={1}
            />
            <VideoContourWaveBackdrop
              {...sharedTiming}
              variant="topographic"
              levels={7}
              quietCenter={quietStrength}
              colors={customPalette}
              zIndex={2}
            />
          </>
        );
      case 'cyber-constellation':
        return (
          <>
            <VideoAuroraMeshBackdrop
              {...sharedTiming}
              variant="spotlight-wash"
              palette={customPalette}
              quietCenter={quietStrength}
              intensity={clampedIntensity * 0.52}
              zIndex={1}
            />
            <VideoConstellationBackdrop
              {...sharedTiming}
              variant="network"
              quietCenter={quietStrength}
              accentColor={accentColor}
              lineColor={accentColor}
              zIndex={2}
            />
          </>
        );
      case 'horizon-stage':
        return (
          <>
            <VideoAuroraMeshBackdrop
              {...sharedTiming}
              variant="spotlight-wash"
              palette={customPalette}
              quietCenter={quietStrength * 0.65}
              intensity={clampedIntensity * 0.68}
              zIndex={1}
            />
            <VideoBlueprintGridBackdrop
              {...sharedTiming}
              variant="horizon-3d"
              radialDivisions={14}
              radialFade={0.62}
              accentColor={accentColor}
              zIndex={2}
            />
            <VideoParticleField
              {...sharedTiming}
              preset="flow"
              shape="streak"
              count={20}
              depthStrata={2}
              avoidCenterPct={quietStrength}
              colors={customPalette}
              intensity={clampedIntensity * 0.7}
              zIndex={3}
            />
          </>
        );
      case 'studio-aurora':
      default:
        return (
          <>
            <VideoAuroraMeshBackdrop
              {...sharedTiming}
              variant="ribbons"
              palette={customPalette}
              quietCenter={quietStrength}
              zIndex={1}
            />
            <VideoAuroraMeshBackdrop
              {...sharedTiming}
              variant="spotlight-wash"
              palette={customPalette}
              quietCenter={quietStrength}
              intensity={clampedIntensity * 0.45}
              zIndex={2}
            />
          </>
        );
    }
  };

  const [fx, fy] = focusCenter;
  const shouldRenderGlobalGrain = withGrain && preset !== 'academic-notebook';

  const backdropStack = (
    <div
      aria-hidden="true"
      data-backdrop-stage-preset={preset}
      data-backdrop-quiet={quietCenter}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex,
        ...style,
      }}
    >
      {renderPresetLayers()}
      {quietStrength > 0.01 && (
        <div
          aria-hidden="true"
          data-backdrop-quiet-scrim="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 4,
            background: `radial-gradient(ellipse 46% 42% at ${fx}% ${fy}%, ${toRgba(
              theme.colors.background,
              quietStrength * (theme.mode === 'light' ? 0.78 : 0.64)
            )} 0%, ${toRgba(
              theme.colors.background,
              quietStrength * 0.25
            )} 52%, ${toRgba(theme.colors.background, 0)} 84%)`,
          }}
        />
      )}
      {shouldRenderGlobalGrain && (
        <VideoFilmGrainOverlay
          {...sharedTiming}
          variant={theme.mode === 'light' ? 'paper-fibers' : 'silver-halide'}
          tiled
          tileSizePx={256}
          opacity={isHighContrastDark ? 0.012 : undefined}
          zIndex={5}
        />
      )}
      {withVignette && (
        <VideoAtmosphericVignette
          focusCenter={focusCenter}
          cornerGlowColor={accentColor}
          intensity={
            clampedIntensity *
            (isHighContrastDark ? 0.45 : theme.mode === 'light' ? 0.55 : 0.8)
          }
          quality={resolvedQuality}
          staticBehavior={staticBehavior}
          zIndex={6}
        />
      )}
    </div>
  );

  if (!children) {
    return backdropStack;
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      {backdropStack}
      <div
        style={{
          position: 'relative',
          zIndex: STAGE_Z_LAYERS.content,
          width: '100%',
          height: '100%',
        }}
      >
        {children}
      </div>
    </div>
  );
};
