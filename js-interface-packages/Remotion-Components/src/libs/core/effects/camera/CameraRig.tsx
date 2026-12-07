import React, {useMemo} from 'react';
import {random} from 'remotion';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {useDeterministicSeed} from '../../runtime/SeedContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../timeline/TimelineContext';
import {applyEasing, NonSpringEasingPreset} from '../../timeline/motionMath';
import {BaseEffectProps} from '../../timeline/useMotionProgress';
import {
  computeCameraViewportTransform,
  evaluateCameraShake,
} from '../opticsMath';
import {CameraContextProvider, CameraContextValue} from './CameraContext';

export interface CameraKeyframe {
  atFrame?: number;
  atSec?: number;
  /** Target focus X coordinate (percentage 0..100 when unit='percent', or px when unit='px'). */
  x?: number;
  /** Target focus Y coordinate (percentage 0..100 when unit='percent', or px when unit='px'). */
  y?: number;
  /** Camera magnification factor (1 = overview, >1 = zoom in, <1 = zoom out). */
  zoom?: number;
  /** Viewport rotation in degrees around the active focus point. */
  rotationDeg?: number;
  /** Subtle 2.5D stage X tilt in degrees when perspectivePx > 0. */
  tiltXDeg?: number;
  /** Subtle 2.5D stage Y tilt in degrees when perspectivePx > 0. */
  tiltYDeg?: number;
  /** Transition easing arriving at this keyframe. */
  easing?: NonSpringEasingPreset | ((t: number) => number);
}

export interface CameraShakeEvent {
  atFrame?: number;
  atSec?: number;
  durationFrames?: number;
  durationSec?: number;
  amplitudePx?: number;
  /** Optional directional impulse vector (e.g. [1, 0] for horizontal impact). */
  direction?: [number, number];
  frequencyHz?: number;
  dampingLambda?: number;
  seed?: string;
}

export interface CameraRigProps extends BaseEffectProps {
  children: React.ReactNode;
  keyframes: CameraKeyframe[];
  /** Unit for keyframe x/y focus coordinates (default 'percent'). */
  unit?: 'px' | 'percent';
  /** Damped deterministic camera shake events. */
  shakes?: CameraShakeEvent[];
  /** Optional 2.5D perspective depth in px (0 disables 3D tilt). */
  perspectivePx?: number;
  /** Default easing curve used between keyframes (default 'editorialOut'). */
  defaultEasing?: NonSpringEasingPreset | ((t: number) => number);
  /** Clips overflow cleanly to the stage viewport (default true). */
  clipToStage?: boolean;
  /** Optional explicit stage width override in px. */
  width?: number;
  /** Optional explicit stage height override in px. */
  height?: number;
}

interface ResolvedKeyframe {
  index: number;
  frameAt: number;
  x: number;
  y: number;
  zoom: number;
  rotationDeg: number;
  tiltXDeg: number;
  tiltYDeg: number;
  easing: NonSpringEasingPreset | ((t: number) => number);
}

export const CameraRig: React.FC<CameraRigProps> = ({
  children,
  keyframes,
  unit = 'percent',
  shakes,
  perspectivePx = 0,
  defaultEasing = 'editorialOut',
  clipToStage = true,
  width,
  height,
  delayFrames,
  delaySec,
  intensity = 1,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const frame = useSafeFrame();
  const videoConfig = useSafeVideoConfig();
  const capabilities = useRenderCapabilities();
  const rigSeed = useDeterministicSeed(undefined, 'camera-rig');

  const stageWidth = Math.max(1, width ?? videoConfig.width);
  const stageHeight = Math.max(1, height ?? videoConfig.height);
  const fps = Math.max(1, videoConfig.fps);
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const clampedIntensity = Math.max(0, Math.min(1, intensity));

  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });

  const sortedKeyframes = useMemo<ResolvedKeyframe[]>(() => {
    const resolved = keyframes.map((kf, index) => {
      const frameAt = resolveTimingFrames({
        frames: kf.atFrame,
        seconds: kf.atSec,
        fps,
        fallbackFrames: 0,
      });
      const pxX =
        unit === 'percent'
          ? ((kf.x ?? 50) / 100) * stageWidth
          : (kf.x ?? stageWidth * 0.5);
      const pxY =
        unit === 'percent'
          ? ((kf.y ?? 50) / 100) * stageHeight
          : (kf.y ?? stageHeight * 0.5);

      return {
        index,
        frameAt,
        x: pxX,
        y: pxY,
        zoom: Math.max(0.1, kf.zoom ?? 1),
        rotationDeg: kf.rotationDeg ?? 0,
        tiltXDeg: kf.tiltXDeg ?? 0,
        tiltYDeg: kf.tiltYDeg ?? 0,
        easing: kf.easing ?? defaultEasing,
      };
    });

    return resolved.sort((a, b) => a.frameAt - b.frameAt || a.index - b.index);
  }, [keyframes, unit, stageWidth, stageHeight, fps, defaultEasing]);

  let focusX = stageWidth * 0.5;
  let focusY = stageHeight * 0.5;
  let zoom = 1;
  let rotationDeg = 0;
  let tiltXDeg = 0;
  let tiltYDeg = 0;
  let shakeX = 0;
  let shakeY = 0;

  if (!disabled && sortedKeyframes.length > 0) {
    const first = sortedKeyframes[0];
    const last = sortedKeyframes[sortedKeyframes.length - 1];
    let evalFrame = frame - resolvedDelay;
    if (videoConfig.isStatic && !videoConfig.hasExplicitFrame) {
      evalFrame =
        resolvedStaticBehavior === 'final' ? last.frameAt : first.frameAt;
    }

    if (evalFrame <= first.frameAt || sortedKeyframes.length === 1) {
      focusX = first.x;
      focusY = first.y;
      zoom = first.zoom;
      rotationDeg = first.rotationDeg;
      tiltXDeg = first.tiltXDeg;
      tiltYDeg = first.tiltYDeg;
    } else if (evalFrame >= last.frameAt) {
      focusX = last.x;
      focusY = last.y;
      zoom = last.zoom;
      rotationDeg = last.rotationDeg;
      tiltXDeg = last.tiltXDeg;
      tiltYDeg = last.tiltYDeg;
    } else {
      let fromKf = first;
      let toKf = last;
      for (let i = 0; i < sortedKeyframes.length - 1; i++) {
        const cur = sortedKeyframes[i];
        const next = sortedKeyframes[i + 1];
        if (evalFrame >= cur.frameAt && evalFrame <= next.frameAt) {
          fromKf = cur;
          toKf = next;
          break;
        }
      }

      if (capabilities.reducedMotion) {
        // Vestibular-safe discrete cut at target keyframe without continuous pan sweep
        const target = evalFrame >= toKf.frameAt ? toKf : fromKf;
        focusX = target.x;
        focusY = target.y;
        zoom = target.zoom;
      } else {
        const span = Math.max(1, toKf.frameAt - fromKf.frameAt);
        const rawT = Math.max(0, Math.min(1, (evalFrame - fromKf.frameAt) / span));
        const eased = applyEasing(rawT, toKf.easing);
        focusX = fromKf.x + (toKf.x - fromKf.x) * eased;
        focusY = fromKf.y + (toKf.y - fromKf.y) * eased;
        zoom = fromKf.zoom + (toKf.zoom - fromKf.zoom) * eased;
        rotationDeg = fromKf.rotationDeg + (toKf.rotationDeg - fromKf.rotationDeg) * eased;
        tiltXDeg = fromKf.tiltXDeg + (toKf.tiltXDeg - fromKf.tiltXDeg) * eased;
        tiltYDeg = fromKf.tiltYDeg + (toKf.tiltYDeg - fromKf.tiltYDeg) * eased;
      }
    }

    // Apply intensity scaling around neutral stage overview
    focusX = stageWidth * 0.5 + (focusX - stageWidth * 0.5) * clampedIntensity;
    focusY = stageHeight * 0.5 + (focusY - stageHeight * 0.5) * clampedIntensity;
    zoom = 1 + (zoom - 1) * clampedIntensity;
    rotationDeg = capabilities.reducedMotion ? 0 : rotationDeg * clampedIntensity;
    tiltXDeg = capabilities.reducedMotion ? 0 : tiltXDeg * clampedIntensity;
    tiltYDeg = capabilities.reducedMotion ? 0 : tiltYDeg * clampedIntensity;

    // Evaluate deterministic damped camera shakes when motion is allowed
    if (shakes && shakes.length > 0 && !capabilities.reducedMotion) {
      shakes.forEach((shake, sIdx) => {
        const startFrame = resolveTimingFrames({
          frames: shake.atFrame,
          seconds: shake.atSec,
          fps,
          fallbackFrames: 0,
        });
        const shakeDurationFrames = resolveTimingFrames({
          frames: shake.durationFrames,
          seconds: shake.durationSec,
          fps,
          fallbackFrames: Math.round(fps * 0.35),
        });
        const elapsedSec = (evalFrame - startFrame) / fps;
        const durationSec = shakeDurationFrames / fps;
        const eventSeed = `${rigSeed}:shake:${sIdx}:${shake.seed ?? ''}`;
        const offset = evaluateCameraShake({
          elapsedSec,
          durationSec,
          amplitudePx: (shake.amplitudePx ?? 8) * clampedIntensity,
          direction: shake.direction,
          frequencyHz: shake.frequencyHz,
          dampingLambda: shake.dampingLambda,
          phaseX: random(`${eventSeed}:px`) * Math.PI * 2,
          phaseY: random(`${eventSeed}:py`) * Math.PI * 2,
        });
        shakeX += offset.x;
        shakeY += offset.y;
      });
    }
  }

  const cameraContextValue = useMemo<CameraContextValue>(
    () => ({
      isActive: !disabled,
      panOffsetX: focusX - stageWidth * 0.5,
      panOffsetY: focusY - stageHeight * 0.5,
      zoom,
      rotationDeg,
      shakeX,
      shakeY,
    }),
    [disabled, focusX, stageWidth, focusY, stageHeight, zoom, rotationDeg, shakeX, shakeY]
  );

  const viewportTransform = computeCameraViewportTransform({
    canvasWidth: stageWidth,
    canvasHeight: stageHeight,
    focusX,
    focusY,
    zoom,
    rotationDeg,
    shakeX,
    shakeY,
  });

  const tiltTransform =
    !capabilities.reducedMotion &&
    perspectivePx > 0 &&
    (Math.abs(tiltXDeg) > 0.01 || Math.abs(tiltYDeg) > 0.01)
      ? ` perspective(${perspectivePx}px) rotateX(${tiltXDeg.toFixed(2)}deg) rotateY(${tiltYDeg.toFixed(2)}deg)`
      : '';

  return (
    <CameraContextProvider value={cameraContextValue}>
      <div
        data-camera-rig="true"
        data-camera-zoom={zoom.toFixed(3)}
        data-camera-reduced-motion={capabilities.reducedMotion ? 'true' : 'false'}
        style={{
          position: 'relative',
          width: stageWidth,
          height: stageHeight,
          overflow: clipToStage ? 'hidden' : 'visible',
          ...style,
        }}
      >
        <div
          data-camera-viewport="true"
          style={{
            position: 'relative',
            width: stageWidth,
            height: stageHeight,
            transformOrigin: '0 0',
            transform: `${viewportTransform}${tiltTransform}`,
            willChange: 'transform',
          }}
        >
          {children}
        </div>
      </div>
    </CameraContextProvider>
  );
};
