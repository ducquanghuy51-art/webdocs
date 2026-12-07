var e=`import React, {createContext, useContext, useMemo} from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import {EffectQuality} from '../../timeline/useMotionProgress';\r
import {BaseEffectProps} from '../../timeline/useMotionProgress';\r
import {\r
  computeDofBlurPx,\r
  computeParallaxLayerTransform,\r
} from '../opticsMath';\r
import {useCameraContext} from './CameraContext';\r
\r
export interface DepthParallaxContextValue {\r
  perspectivePx: number;\r
  cameraOffsetX: number;\r
  cameraOffsetY: number;\r
  focusZ: number;\r
  dofBlurMaxPx: number;\r
  dofScale: number;\r
  quality: EffectQuality;\r
  reducedMotion: boolean;\r
}\r
\r
const DEFAULT_PARALLAX_CONTEXT: DepthParallaxContextValue = {\r
  perspectivePx: 1200,\r
  cameraOffsetX: 0,\r
  cameraOffsetY: 0,\r
  focusZ: 0,\r
  dofBlurMaxPx: 0,\r
  dofScale: 450,\r
  quality: 'balanced',\r
  reducedMotion: false,\r
};\r
\r
const DepthParallaxContext =\r
  createContext<DepthParallaxContextValue>(DEFAULT_PARALLAX_CONTEXT);\r
\r
export const useDepthParallaxContext = (): DepthParallaxContextValue =>\r
  useContext(DepthParallaxContext);\r
\r
export interface DepthParallaxStackProps extends BaseEffectProps {\r
  children: React.ReactNode;\r
  /** Focal perspective distance in px (default 1200). */\r
  perspectivePx?: number;\r
  /** Manual horizontal camera pan offset in px. */\r
  cameraOffsetX?: number;\r
  /** Manual vertical camera pan offset in px. */\r
  cameraOffsetY?: number;\r
  /** Optional smooth deterministic ambient drift amplitude along X/Y. */\r
  driftPx?: {x: number; y: number};\r
  /** Ambient drift period in frames. */\r
  driftPeriodFrames?: number;\r
  /** Ambient drift period in seconds (default 6s). */\r
  driftPeriodSec?: number;\r
  /** Focal plane Z depth in px where blur is 0 (default 0). */\r
  focusZ?: number;\r
  /** Maximum optical depth-of-field blur in px (capped to 3px in 'balanced', 0 in 'fast'). */\r
  dofBlurMaxPx?: number;\r
  /** Distance scaling constant in px before reaching max DoF blur (default 450). */\r
  dofScale?: number;\r
  /** Couples automatically to parent CameraRig pan offset when true (default true). */\r
  linkCamera?: boolean;\r
  /** Clips child parallax overflow to stage frame (default true). */\r
  overflowHidden?: boolean;\r
  width?: number | string;\r
  height?: number | string;\r
}\r
\r
export const DepthParallaxStack: React.FC<DepthParallaxStackProps> = ({\r
  children,\r
  perspectivePx = 1200,\r
  cameraOffsetX = 0,\r
  cameraOffsetY = 0,\r
  driftPx,\r
  driftPeriodFrames,\r
  driftPeriodSec,\r
  focusZ = 0,\r
  dofBlurMaxPx = 0,\r
  dofScale = 450,\r
  linkCamera = true,\r
  overflowHidden = true,\r
  width = '100%',\r
  height = '100%',\r
  delayFrames,\r
  delaySec,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const capabilities = useRenderCapabilities();\r
  const camera = useCameraContext();\r
  const frame = useSafeFrame();\r
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();\r
\r
  const resolvedQuality = quality ?? capabilities.quality;\r
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;\r
  const clampedIntensity = Math.max(0, Math.min(1, intensity));\r
\r
  const resolvedDelay = resolveTimingFrames({\r
    frames: delayFrames,\r
    seconds: delaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
  const resolvedDriftPeriod = Math.max(\r
    1,\r
    resolveTimingFrames({\r
      frames: driftPeriodFrames,\r
      seconds: driftPeriodSec,\r
      fps,\r
      fallbackFrames: Math.round(fps * 6),\r
    })\r
  );\r
\r
  let driftX = 0;\r
  let driftY = 0;\r
  if (\r
    driftPx &&\r
    !disabled &&\r
    !capabilities.reducedMotion &&\r
    !(isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled')\r
  ) {\r
    const effectiveFrame =\r
      isStatic && !hasExplicitFrame\r
        ? resolvedDriftPeriod * 0.25\r
        : Math.max(0, frame - resolvedDelay);\r
    const theta = (effectiveFrame / resolvedDriftPeriod) * Math.PI * 2;\r
    driftX = Math.sin(theta) * driftPx.x;\r
    driftY = Math.cos(theta * 0.5) * driftPx.y;\r
  }\r
\r
  const linkedX = linkCamera && camera.isActive ? -camera.panOffsetX : 0;\r
  const linkedY = linkCamera && camera.isActive ? -camera.panOffsetY : 0;\r
\r
  const effectiveOffsetX =\r
    disabled || capabilities.reducedMotion\r
      ? 0\r
      : (cameraOffsetX + driftX + linkedX) * clampedIntensity;\r
  const effectiveOffsetY =\r
    disabled || capabilities.reducedMotion\r
      ? 0\r
      : (cameraOffsetY + driftY + linkedY) * clampedIntensity;\r
\r
  const contextValue = useMemo<DepthParallaxContextValue>(\r
    () => ({\r
      perspectivePx,\r
      cameraOffsetX: effectiveOffsetX,\r
      cameraOffsetY: effectiveOffsetY,\r
      focusZ,\r
      dofBlurMaxPx: disabled ? 0 : dofBlurMaxPx,\r
      dofScale,\r
      quality: resolvedQuality,\r
      reducedMotion: capabilities.reducedMotion,\r
    }),\r
    [\r
      perspectivePx,\r
      effectiveOffsetX,\r
      effectiveOffsetY,\r
      focusZ,\r
      disabled,\r
      dofBlurMaxPx,\r
      dofScale,\r
      resolvedQuality,\r
      capabilities.reducedMotion,\r
    ]\r
  );\r
\r
  return (\r
    <DepthParallaxContext.Provider value={contextValue}>\r
      <div\r
        data-depth-parallax-stack="true"\r
        style={{\r
          position: 'relative',\r
          width,\r
          height,\r
          overflow: overflowHidden ? 'hidden' : undefined,\r
          ...style,\r
        }}\r
      >\r
        {children}\r
      </div>\r
    </DepthParallaxContext.Provider>\r
  );\r
};\r
\r
export interface ParallaxLayerProps {\r
  children: React.ReactNode;\r
  /** Depth coordinate in px: negative = background (< 0), 0 = focal plane, positive = foreground (> 0). */\r
  z: number;\r
  /** Preserves natural design scale at rest (only translates by f/(f-z) parallax gain). */\r
  preserveSize?: boolean;\r
  /** Atmospheric haze fade (0..0.6) gently lowering distant background contrast. */\r
  atmosphericFade?: number;\r
  zIndex?: number;\r
  disableDof?: boolean;\r
  style?: React.CSSProperties;\r
}\r
\r
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({\r
  children,\r
  z,\r
  preserveSize = true,\r
  atmosphericFade = 0,\r
  zIndex,\r
  disableDof = false,\r
  style,\r
}) => {\r
  const ctx = useDepthParallaxContext();\r
  const {scale, parallaxGain, translateX, translateY} =\r
    computeParallaxLayerTransform({\r
      z,\r
      perspectivePx: ctx.perspectivePx,\r
      cameraOffsetX: ctx.reducedMotion ? 0 : ctx.cameraOffsetX,\r
      cameraOffsetY: ctx.reducedMotion ? 0 : ctx.cameraOffsetY,\r
      preserveSize: ctx.reducedMotion ? true : preserveSize,\r
    });\r
\r
  const maxAllowedDof =\r
    ctx.reducedMotion || disableDof || ctx.quality === 'fast'\r
      ? 0\r
      : ctx.quality === 'balanced'\r
        ? Math.min(3, ctx.dofBlurMaxPx)\r
        : ctx.dofBlurMaxPx;\r
\r
  const blurPx =\r
    maxAllowedDof > 0.01\r
      ? computeDofBlurPx(z, ctx.focusZ, ctx.dofScale, 0.25, maxAllowedDof)\r
      : 0;\r
\r
  const safeFade = Math.max(0, Math.min(0.6, atmosphericFade));\r
  const depthFactor =\r
    safeFade > 0 && z < ctx.focusZ\r
      ? Math.min(1, Math.abs(z - ctx.focusZ) / Math.max(1, ctx.dofScale))\r
      : 0;\r
  const layerOpacity = Math.max(0.2, 1 - safeFade * depthFactor);\r
  const resolvedZIndex = zIndex ?? Math.round(100 + z / 10);\r
\r
  return (\r
    <div\r
      data-parallax-z={z}\r
      data-parallax-gain={parallaxGain.toFixed(4)}\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        zIndex: resolvedZIndex,\r
        opacity: layerOpacity < 0.999 ? Number(layerOpacity.toFixed(3)) : undefined,\r
        transform: \`translate3d(\${translateX.toFixed(2)}px, \${translateY.toFixed(2)}px, 0) scale(\${scale.toFixed(4)})\`,\r
        filter: blurPx > 0.05 ? \`blur(\${blurPx.toFixed(2)}px)\` : undefined,\r
        transformOrigin: 'center center',\r
        willChange: 'transform',\r
        ...style,\r
      }}\r
    >\r
      {children}\r
    </div>\r
  );\r
};\r
`;export{e as default};