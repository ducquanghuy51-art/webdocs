import React, {createContext, useContext, useMemo} from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../timeline/TimelineContext';
import {EffectQuality} from '../../timeline/useMotionProgress';
import {BaseEffectProps} from '../../timeline/useMotionProgress';
import {
  computeDofBlurPx,
  computeParallaxLayerTransform,
} from '../opticsMath';
import {useCameraContext} from './CameraContext';

export interface DepthParallaxContextValue {
  perspectivePx: number;
  cameraOffsetX: number;
  cameraOffsetY: number;
  focusZ: number;
  dofBlurMaxPx: number;
  dofScale: number;
  quality: EffectQuality;
  reducedMotion: boolean;
}

const DEFAULT_PARALLAX_CONTEXT: DepthParallaxContextValue = {
  perspectivePx: 1200,
  cameraOffsetX: 0,
  cameraOffsetY: 0,
  focusZ: 0,
  dofBlurMaxPx: 0,
  dofScale: 450,
  quality: 'balanced',
  reducedMotion: false,
};

const DepthParallaxContext =
  createContext<DepthParallaxContextValue>(DEFAULT_PARALLAX_CONTEXT);

export const useDepthParallaxContext = (): DepthParallaxContextValue =>
  useContext(DepthParallaxContext);

export interface DepthParallaxStackProps extends BaseEffectProps {
  children: React.ReactNode;
  /** Focal perspective distance in px (default 1200). */
  perspectivePx?: number;
  /** Manual horizontal camera pan offset in px. */
  cameraOffsetX?: number;
  /** Manual vertical camera pan offset in px. */
  cameraOffsetY?: number;
  /** Optional smooth deterministic ambient drift amplitude along X/Y. */
  driftPx?: {x: number; y: number};
  /** Ambient drift period in frames. */
  driftPeriodFrames?: number;
  /** Ambient drift period in seconds (default 6s). */
  driftPeriodSec?: number;
  /** Focal plane Z depth in px where blur is 0 (default 0). */
  focusZ?: number;
  /** Maximum optical depth-of-field blur in px (capped to 3px in 'balanced', 0 in 'fast'). */
  dofBlurMaxPx?: number;
  /** Distance scaling constant in px before reaching max DoF blur (default 450). */
  dofScale?: number;
  /** Couples automatically to parent CameraRig pan offset when true (default true). */
  linkCamera?: boolean;
  /** Clips child parallax overflow to stage frame (default true). */
  overflowHidden?: boolean;
  width?: number | string;
  height?: number | string;
}

export const DepthParallaxStack: React.FC<DepthParallaxStackProps> = ({
  children,
  perspectivePx = 1200,
  cameraOffsetX = 0,
  cameraOffsetY = 0,
  driftPx,
  driftPeriodFrames,
  driftPeriodSec,
  focusZ = 0,
  dofBlurMaxPx = 0,
  dofScale = 450,
  linkCamera = true,
  overflowHidden = true,
  width = '100%',
  height = '100%',
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const capabilities = useRenderCapabilities();
  const camera = useCameraContext();
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();

  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const clampedIntensity = Math.max(0, Math.min(1, intensity));

  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedDriftPeriod = Math.max(
    1,
    resolveTimingFrames({
      frames: driftPeriodFrames,
      seconds: driftPeriodSec,
      fps,
      fallbackFrames: Math.round(fps * 6),
    })
  );

  let driftX = 0;
  let driftY = 0;
  if (
    driftPx &&
    !disabled &&
    !capabilities.reducedMotion &&
    !(isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled')
  ) {
    const effectiveFrame =
      isStatic && !hasExplicitFrame
        ? resolvedDriftPeriod * 0.25
        : Math.max(0, frame - resolvedDelay);
    const theta = (effectiveFrame / resolvedDriftPeriod) * Math.PI * 2;
    driftX = Math.sin(theta) * driftPx.x;
    driftY = Math.cos(theta * 0.5) * driftPx.y;
  }

  const linkedX = linkCamera && camera.isActive ? -camera.panOffsetX : 0;
  const linkedY = linkCamera && camera.isActive ? -camera.panOffsetY : 0;

  const effectiveOffsetX =
    disabled || capabilities.reducedMotion
      ? 0
      : (cameraOffsetX + driftX + linkedX) * clampedIntensity;
  const effectiveOffsetY =
    disabled || capabilities.reducedMotion
      ? 0
      : (cameraOffsetY + driftY + linkedY) * clampedIntensity;

  const contextValue = useMemo<DepthParallaxContextValue>(
    () => ({
      perspectivePx,
      cameraOffsetX: effectiveOffsetX,
      cameraOffsetY: effectiveOffsetY,
      focusZ,
      dofBlurMaxPx: disabled ? 0 : dofBlurMaxPx,
      dofScale,
      quality: resolvedQuality,
      reducedMotion: capabilities.reducedMotion,
    }),
    [
      perspectivePx,
      effectiveOffsetX,
      effectiveOffsetY,
      focusZ,
      disabled,
      dofBlurMaxPx,
      dofScale,
      resolvedQuality,
      capabilities.reducedMotion,
    ]
  );

  return (
    <DepthParallaxContext.Provider value={contextValue}>
      <div
        data-depth-parallax-stack="true"
        style={{
          position: 'relative',
          width,
          height,
          overflow: overflowHidden ? 'hidden' : undefined,
          ...style,
        }}
      >
        {children}
      </div>
    </DepthParallaxContext.Provider>
  );
};

export interface ParallaxLayerProps {
  children: React.ReactNode;
  /** Depth coordinate in px: negative = background (< 0), 0 = focal plane, positive = foreground (> 0). */
  z: number;
  /** Preserves natural design scale at rest (only translates by f/(f-z) parallax gain). */
  preserveSize?: boolean;
  /** Atmospheric haze fade (0..0.6) gently lowering distant background contrast. */
  atmosphericFade?: number;
  zIndex?: number;
  disableDof?: boolean;
  style?: React.CSSProperties;
}

export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  z,
  preserveSize = true,
  atmosphericFade = 0,
  zIndex,
  disableDof = false,
  style,
}) => {
  const ctx = useDepthParallaxContext();
  const {scale, parallaxGain, translateX, translateY} =
    computeParallaxLayerTransform({
      z,
      perspectivePx: ctx.perspectivePx,
      cameraOffsetX: ctx.reducedMotion ? 0 : ctx.cameraOffsetX,
      cameraOffsetY: ctx.reducedMotion ? 0 : ctx.cameraOffsetY,
      preserveSize: ctx.reducedMotion ? true : preserveSize,
    });

  const maxAllowedDof =
    ctx.reducedMotion || disableDof || ctx.quality === 'fast'
      ? 0
      : ctx.quality === 'balanced'
        ? Math.min(3, ctx.dofBlurMaxPx)
        : ctx.dofBlurMaxPx;

  const blurPx =
    maxAllowedDof > 0.01
      ? computeDofBlurPx(z, ctx.focusZ, ctx.dofScale, 0.25, maxAllowedDof)
      : 0;

  const safeFade = Math.max(0, Math.min(0.6, atmosphericFade));
  const depthFactor =
    safeFade > 0 && z < ctx.focusZ
      ? Math.min(1, Math.abs(z - ctx.focusZ) / Math.max(1, ctx.dofScale))
      : 0;
  const layerOpacity = Math.max(0.2, 1 - safeFade * depthFactor);
  const resolvedZIndex = zIndex ?? Math.round(100 + z / 10);

  return (
    <div
      data-parallax-z={z}
      data-parallax-gain={parallaxGain.toFixed(4)}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: resolvedZIndex,
        opacity: layerOpacity < 0.999 ? Number(layerOpacity.toFixed(3)) : undefined,
        transform: `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
        filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
        transformOrigin: 'center center',
        willChange: 'transform',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
