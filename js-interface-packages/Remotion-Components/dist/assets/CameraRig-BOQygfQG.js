var e=`import React, {useMemo} from 'react';\r
import {random} from 'remotion';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {useDeterministicSeed} from '../../runtime/SeedContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import {applyEasing, NonSpringEasingPreset} from '../../timeline/motionMath';\r
import {BaseEffectProps} from '../../timeline/useMotionProgress';\r
import {\r
  computeCameraViewportTransform,\r
  evaluateCameraShake,\r
} from '../opticsMath';\r
import {CameraContextProvider, CameraContextValue} from './CameraContext';\r
\r
export interface CameraKeyframe {\r
  atFrame?: number;\r
  atSec?: number;\r
  /** Target focus X coordinate (percentage 0..100 when unit='percent', or px when unit='px'). */\r
  x?: number;\r
  /** Target focus Y coordinate (percentage 0..100 when unit='percent', or px when unit='px'). */\r
  y?: number;\r
  /** Camera magnification factor (1 = overview, >1 = zoom in, <1 = zoom out). */\r
  zoom?: number;\r
  /** Viewport rotation in degrees around the active focus point. */\r
  rotationDeg?: number;\r
  /** Subtle 2.5D stage X tilt in degrees when perspectivePx > 0. */\r
  tiltXDeg?: number;\r
  /** Subtle 2.5D stage Y tilt in degrees when perspectivePx > 0. */\r
  tiltYDeg?: number;\r
  /** Transition easing arriving at this keyframe. */\r
  easing?: NonSpringEasingPreset | ((t: number) => number);\r
}\r
\r
export interface CameraShakeEvent {\r
  atFrame?: number;\r
  atSec?: number;\r
  durationFrames?: number;\r
  durationSec?: number;\r
  amplitudePx?: number;\r
  /** Optional directional impulse vector (e.g. [1, 0] for horizontal impact). */\r
  direction?: [number, number];\r
  frequencyHz?: number;\r
  dampingLambda?: number;\r
  seed?: string;\r
}\r
\r
export interface CameraRigProps extends BaseEffectProps {\r
  children: React.ReactNode;\r
  keyframes: CameraKeyframe[];\r
  /** Unit for keyframe x/y focus coordinates (default 'percent'). */\r
  unit?: 'px' | 'percent';\r
  /** Damped deterministic camera shake events. */\r
  shakes?: CameraShakeEvent[];\r
  /** Optional 2.5D perspective depth in px (0 disables 3D tilt). */\r
  perspectivePx?: number;\r
  /** Default easing curve used between keyframes (default 'editorialOut'). */\r
  defaultEasing?: NonSpringEasingPreset | ((t: number) => number);\r
  /** Clips overflow cleanly to the stage viewport (default true). */\r
  clipToStage?: boolean;\r
  /** Optional explicit stage width override in px. */\r
  width?: number;\r
  /** Optional explicit stage height override in px. */\r
  height?: number;\r
}\r
\r
interface ResolvedKeyframe {\r
  index: number;\r
  frameAt: number;\r
  x: number;\r
  y: number;\r
  zoom: number;\r
  rotationDeg: number;\r
  tiltXDeg: number;\r
  tiltYDeg: number;\r
  easing: NonSpringEasingPreset | ((t: number) => number);\r
}\r
\r
export const CameraRig: React.FC<CameraRigProps> = ({\r
  children,\r
  keyframes,\r
  unit = 'percent',\r
  shakes,\r
  perspectivePx = 0,\r
  defaultEasing = 'editorialOut',\r
  clipToStage = true,\r
  width,\r
  height,\r
  delayFrames,\r
  delaySec,\r
  intensity = 1,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const frame = useSafeFrame();\r
  const videoConfig = useSafeVideoConfig();\r
  const capabilities = useRenderCapabilities();\r
  const rigSeed = useDeterministicSeed(undefined, 'camera-rig');\r
\r
  const stageWidth = Math.max(1, width ?? videoConfig.width);\r
  const stageHeight = Math.max(1, height ?? videoConfig.height);\r
  const fps = Math.max(1, videoConfig.fps);\r
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;\r
  const clampedIntensity = Math.max(0, Math.min(1, intensity));\r
\r
  const resolvedDelay = resolveTimingFrames({\r
    frames: delayFrames,\r
    seconds: delaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
\r
  const sortedKeyframes = useMemo<ResolvedKeyframe[]>(() => {\r
    const resolved = keyframes.map((kf, index) => {\r
      const frameAt = resolveTimingFrames({\r
        frames: kf.atFrame,\r
        seconds: kf.atSec,\r
        fps,\r
        fallbackFrames: 0,\r
      });\r
      const pxX =\r
        unit === 'percent'\r
          ? ((kf.x ?? 50) / 100) * stageWidth\r
          : (kf.x ?? stageWidth * 0.5);\r
      const pxY =\r
        unit === 'percent'\r
          ? ((kf.y ?? 50) / 100) * stageHeight\r
          : (kf.y ?? stageHeight * 0.5);\r
\r
      return {\r
        index,\r
        frameAt,\r
        x: pxX,\r
        y: pxY,\r
        zoom: Math.max(0.1, kf.zoom ?? 1),\r
        rotationDeg: kf.rotationDeg ?? 0,\r
        tiltXDeg: kf.tiltXDeg ?? 0,\r
        tiltYDeg: kf.tiltYDeg ?? 0,\r
        easing: kf.easing ?? defaultEasing,\r
      };\r
    });\r
\r
    return resolved.sort((a, b) => a.frameAt - b.frameAt || a.index - b.index);\r
  }, [keyframes, unit, stageWidth, stageHeight, fps, defaultEasing]);\r
\r
  let focusX = stageWidth * 0.5;\r
  let focusY = stageHeight * 0.5;\r
  let zoom = 1;\r
  let rotationDeg = 0;\r
  let tiltXDeg = 0;\r
  let tiltYDeg = 0;\r
  let shakeX = 0;\r
  let shakeY = 0;\r
\r
  if (!disabled && sortedKeyframes.length > 0) {\r
    const first = sortedKeyframes[0];\r
    const last = sortedKeyframes[sortedKeyframes.length - 1];\r
    let evalFrame = frame - resolvedDelay;\r
    if (videoConfig.isStatic && !videoConfig.hasExplicitFrame) {\r
      evalFrame =\r
        resolvedStaticBehavior === 'final' ? last.frameAt : first.frameAt;\r
    }\r
\r
    if (evalFrame <= first.frameAt || sortedKeyframes.length === 1) {\r
      focusX = first.x;\r
      focusY = first.y;\r
      zoom = first.zoom;\r
      rotationDeg = first.rotationDeg;\r
      tiltXDeg = first.tiltXDeg;\r
      tiltYDeg = first.tiltYDeg;\r
    } else if (evalFrame >= last.frameAt) {\r
      focusX = last.x;\r
      focusY = last.y;\r
      zoom = last.zoom;\r
      rotationDeg = last.rotationDeg;\r
      tiltXDeg = last.tiltXDeg;\r
      tiltYDeg = last.tiltYDeg;\r
    } else {\r
      let fromKf = first;\r
      let toKf = last;\r
      for (let i = 0; i < sortedKeyframes.length - 1; i++) {\r
        const cur = sortedKeyframes[i];\r
        const next = sortedKeyframes[i + 1];\r
        if (evalFrame >= cur.frameAt && evalFrame <= next.frameAt) {\r
          fromKf = cur;\r
          toKf = next;\r
          break;\r
        }\r
      }\r
\r
      if (capabilities.reducedMotion) {\r
        // Vestibular-safe discrete cut at target keyframe without continuous pan sweep\r
        const target = evalFrame >= toKf.frameAt ? toKf : fromKf;\r
        focusX = target.x;\r
        focusY = target.y;\r
        zoom = target.zoom;\r
      } else {\r
        const span = Math.max(1, toKf.frameAt - fromKf.frameAt);\r
        const rawT = Math.max(0, Math.min(1, (evalFrame - fromKf.frameAt) / span));\r
        const eased = applyEasing(rawT, toKf.easing);\r
        focusX = fromKf.x + (toKf.x - fromKf.x) * eased;\r
        focusY = fromKf.y + (toKf.y - fromKf.y) * eased;\r
        zoom = fromKf.zoom + (toKf.zoom - fromKf.zoom) * eased;\r
        rotationDeg = fromKf.rotationDeg + (toKf.rotationDeg - fromKf.rotationDeg) * eased;\r
        tiltXDeg = fromKf.tiltXDeg + (toKf.tiltXDeg - fromKf.tiltXDeg) * eased;\r
        tiltYDeg = fromKf.tiltYDeg + (toKf.tiltYDeg - fromKf.tiltYDeg) * eased;\r
      }\r
    }\r
\r
    // Apply intensity scaling around neutral stage overview\r
    focusX = stageWidth * 0.5 + (focusX - stageWidth * 0.5) * clampedIntensity;\r
    focusY = stageHeight * 0.5 + (focusY - stageHeight * 0.5) * clampedIntensity;\r
    zoom = 1 + (zoom - 1) * clampedIntensity;\r
    rotationDeg = capabilities.reducedMotion ? 0 : rotationDeg * clampedIntensity;\r
    tiltXDeg = capabilities.reducedMotion ? 0 : tiltXDeg * clampedIntensity;\r
    tiltYDeg = capabilities.reducedMotion ? 0 : tiltYDeg * clampedIntensity;\r
\r
    // Evaluate deterministic damped camera shakes when motion is allowed\r
    if (shakes && shakes.length > 0 && !capabilities.reducedMotion) {\r
      shakes.forEach((shake, sIdx) => {\r
        const startFrame = resolveTimingFrames({\r
          frames: shake.atFrame,\r
          seconds: shake.atSec,\r
          fps,\r
          fallbackFrames: 0,\r
        });\r
        const shakeDurationFrames = resolveTimingFrames({\r
          frames: shake.durationFrames,\r
          seconds: shake.durationSec,\r
          fps,\r
          fallbackFrames: Math.round(fps * 0.35),\r
        });\r
        const elapsedSec = (evalFrame - startFrame) / fps;\r
        const durationSec = shakeDurationFrames / fps;\r
        const eventSeed = \`\${rigSeed}:shake:\${sIdx}:\${shake.seed ?? ''}\`;\r
        const offset = evaluateCameraShake({\r
          elapsedSec,\r
          durationSec,\r
          amplitudePx: (shake.amplitudePx ?? 8) * clampedIntensity,\r
          direction: shake.direction,\r
          frequencyHz: shake.frequencyHz,\r
          dampingLambda: shake.dampingLambda,\r
          phaseX: random(\`\${eventSeed}:px\`) * Math.PI * 2,\r
          phaseY: random(\`\${eventSeed}:py\`) * Math.PI * 2,\r
        });\r
        shakeX += offset.x;\r
        shakeY += offset.y;\r
      });\r
    }\r
  }\r
\r
  const cameraContextValue = useMemo<CameraContextValue>(\r
    () => ({\r
      isActive: !disabled,\r
      panOffsetX: focusX - stageWidth * 0.5,\r
      panOffsetY: focusY - stageHeight * 0.5,\r
      zoom,\r
      rotationDeg,\r
      shakeX,\r
      shakeY,\r
    }),\r
    [disabled, focusX, stageWidth, focusY, stageHeight, zoom, rotationDeg, shakeX, shakeY]\r
  );\r
\r
  const viewportTransform = computeCameraViewportTransform({\r
    canvasWidth: stageWidth,\r
    canvasHeight: stageHeight,\r
    focusX,\r
    focusY,\r
    zoom,\r
    rotationDeg,\r
    shakeX,\r
    shakeY,\r
  });\r
\r
  const tiltTransform =\r
    !capabilities.reducedMotion &&\r
    perspectivePx > 0 &&\r
    (Math.abs(tiltXDeg) > 0.01 || Math.abs(tiltYDeg) > 0.01)\r
      ? \` perspective(\${perspectivePx}px) rotateX(\${tiltXDeg.toFixed(2)}deg) rotateY(\${tiltYDeg.toFixed(2)}deg)\`\r
      : '';\r
\r
  return (\r
    <CameraContextProvider value={cameraContextValue}>\r
      <div\r
        data-camera-rig="true"\r
        data-camera-zoom={zoom.toFixed(3)}\r
        data-camera-reduced-motion={capabilities.reducedMotion ? 'true' : 'false'}\r
        style={{\r
          position: 'relative',\r
          width: stageWidth,\r
          height: stageHeight,\r
          overflow: clipToStage ? 'hidden' : 'visible',\r
          ...style,\r
        }}\r
      >\r
        <div\r
          data-camera-viewport="true"\r
          style={{\r
            position: 'relative',\r
            width: stageWidth,\r
            height: stageHeight,\r
            transformOrigin: '0 0',\r
            transform: \`\${viewportTransform}\${tiltTransform}\`,\r
            willChange: 'transform',\r
          }}\r
        >\r
          {children}\r
        </div>\r
      </div>\r
    </CameraContextProvider>\r
  );\r
};\r
`;export{e as default};