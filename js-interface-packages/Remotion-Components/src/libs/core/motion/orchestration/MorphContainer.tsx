import React, {useMemo} from 'react';
import {lerpRgbColor} from '../../kernel/colorUtils';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../timeline/TimelineContext';
import {
  applyEasing,
  evaluateAnalyticalSpring,
  NonSpringEasingPreset,
  resolvePerceptualSpring,
  SpringPresetName,
} from '../../timeline/motionMath';
import type {StaticBehavior} from '../../timeline/useMotionProgress';

export interface MorphGeometryState {
  /** Keyframe timestamp in frames (default `index * 30` when both `atFrame` and `atSec` are omitted). */
  atFrame?: number;
  /** Keyframe timestamp in seconds (FPS-independent). */
  atSec?: number;
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius?: number;
  rotationDeg?: number;
  scale?: number;
  opacity?: number;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  easing?: NonSpringEasingPreset | ((t: number) => number);
}

export interface MorphContainerCurrentState {
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius: number;
  rotationDeg: number;
  scale: number;
  opacity: number;
  backgroundColor: string;
  borderColor: string;
  borderWidth: number;
  stateIndex: number;
  segmentProgress: number;
}

export interface MorphContainerProps {
  /** Two or more keyframed geometric states in stage coordinates (`px`). */
  states: MorphGeometryState[];
  /** Optional transition window in frames between consecutive states (holds at target state for remaining segment). */
  transitionFrames?: number;
  /** Optional transition window in seconds between consecutive states. */
  transitionSec?: number;
  /** Default easing preset between states when a state does not specify its own (default `'editorialOut'`). */
  easing?: NonSpringEasingPreset | ((t: number) => number);
  /** Optional perceptual spring preset applied across segments instead of cubic easing. */
  springPreset?: SpringPresetName;
  /** Optional perceptual bounce in `[-0.95, 0.95]`. */
  bounce?: number;
  /** Optional children or render-prop receiving interpolated geometric state. */
  children:
    | React.ReactNode
    | ((current: MorphContainerCurrentState) => React.ReactNode);
  staticBehavior?: StaticBehavior;
  disabled?: boolean;
  style?: React.CSSProperties;
}

interface NormalizedMorphState {
  frame: number;
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius: number;
  rotationDeg: number;
  scale: number;
  opacity: number;
  backgroundColor: string;
  borderColor: string;
  borderWidth: number;
  easing?: NonSpringEasingPreset | ((t: number) => number);
}

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const MorphContainer: React.FC<MorphContainerProps> = ({
  states,
  transitionFrames,
  transitionSec,
  easing = 'editorialOut',
  springPreset,
  bounce,
  children,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();

  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;

  const normalizedStates = useMemo<NormalizedMorphState[]>(() => {
    const mapped = states.map((s, idx) => ({
      frame: resolveTimingFrames({
        frames: s.atFrame,
        seconds: s.atSec,
        fps,
        fallbackFrames: idx * 30,
      }),
      x: s.x,
      y: s.y,
      width: Math.max(0, s.width),
      height: Math.max(0, s.height),
      borderRadius: s.borderRadius ?? theme.layout.radiusLg,
      rotationDeg: s.rotationDeg ?? 0,
      scale: s.scale ?? 1,
      opacity: s.opacity ?? 1,
      backgroundColor: s.backgroundColor ?? theme.colors.surface,
      borderColor: s.borderColor ?? theme.colors.border,
      borderWidth: s.borderWidth ?? 1,
      easing: s.easing,
    }));

    return mapped.sort((a, b) => a.frame - b.frame);
  }, [
    states,
    fps,
    theme.layout.radiusLg,
    theme.colors.surface,
    theme.colors.border,
  ]);

  if (normalizedStates.length === 0) {
    return null;
  }

  const hasTransitionWindow =
    typeof transitionFrames === 'number' || typeof transitionSec === 'number';
  const resolvedTransition = hasTransitionWindow
    ? Math.max(
        1,
        resolveTimingFrames({
          frames: transitionFrames,
          seconds: transitionSec,
          fps,
          fallbackFrames: 24,
        })
      )
    : undefined;

  const computeCurrent = (): MorphContainerCurrentState => {
    const lastIdx = normalizedStates.length - 1;
    const toResult = (
      s: NormalizedMorphState,
      stateIndex: number,
      segmentProgress: number
    ): MorphContainerCurrentState => ({
      x: s.x,
      y: s.y,
      width: s.width,
      height: s.height,
      borderRadius: s.borderRadius,
      rotationDeg: s.rotationDeg,
      scale: s.scale,
      opacity: s.opacity,
      backgroundColor: s.backgroundColor,
      borderColor: s.borderColor,
      borderWidth: s.borderWidth,
      stateIndex,
      segmentProgress,
    });

    if (disabled || normalizedStates.length === 1) {
      return toResult(normalizedStates[0], 0, 1);
    }

    if (isStatic && !hasExplicitFrame) {
      const targetIdx = resolvedStatic === 'final' ? lastIdx : 0;
      return toResult(normalizedStates[targetIdx], targetIdx, 1);
    }

    if (frame <= normalizedStates[0].frame) {
      return toResult(normalizedStates[0], 0, 0);
    }

    if (frame >= normalizedStates[lastIdx].frame) {
      return toResult(normalizedStates[lastIdx], lastIdx, 1);
    }

    let segIdx = 0;
    for (let i = 0; i < lastIdx; i++) {
      if (
        frame >= normalizedStates[i].frame &&
        frame <= normalizedStates[i + 1].frame
      ) {
        segIdx = i;
        break;
      }
    }

    const fromS = normalizedStates[segIdx];
    const toS = normalizedStates[segIdx + 1];

    if (capabilities.reducedMotion) {
      // Snap cleanly to the next state when entering its segment to eliminate spatial sweeps
      return toResult(toS, segIdx + 1, 1);
    }

    const segSpan = Math.max(1, toS.frame - fromS.frame);
    const activeWindow =
      resolvedTransition !== undefined
        ? Math.min(segSpan, resolvedTransition)
        : segSpan;
    const elapsedInSeg = frame - fromS.frame;
    const rawU = clamp01(elapsedInSeg / activeWindow);

    let easedU: number;
    if (springPreset !== undefined || bounce !== undefined) {
      const presetCfg = springPreset
        ? theme.motion.springs[springPreset]
        : theme.motion.springs.spatial;
      const springParams = resolvePerceptualSpring({
        durationSec: activeWindow / Math.max(1, fps),
        bounce: bounce ?? presetCfg.bounce,
      });
      easedU =
        rawU >= 1
          ? 1
          : evaluateAnalyticalSpring(elapsedInSeg / Math.max(1, fps), springParams).value;
    } else {
      const segEasing = toS.easing ?? easing;
      easedU = applyEasing(rawU, segEasing);
    }

    const clampedColorU = clamp01(easedU);
    return {
      x: lerp(fromS.x, toS.x, easedU),
      y: lerp(fromS.y, toS.y, easedU),
      width: Math.max(0, lerp(fromS.width, toS.width, easedU)),
      height: Math.max(0, lerp(fromS.height, toS.height, easedU)),
      borderRadius: Math.max(0, lerp(fromS.borderRadius, toS.borderRadius, easedU)),
      rotationDeg: lerp(fromS.rotationDeg, toS.rotationDeg, easedU),
      scale: Math.max(0.0001, lerp(fromS.scale, toS.scale, easedU)),
      opacity: clamp01(lerp(fromS.opacity, toS.opacity, clampedColorU)),
      backgroundColor: lerpRgbColor(
        fromS.backgroundColor,
        toS.backgroundColor,
        clampedColorU
      ),
      borderColor: lerpRgbColor(
        fromS.borderColor,
        toS.borderColor,
        clampedColorU
      ),
      borderWidth: Math.max(0, lerp(fromS.borderWidth, toS.borderWidth, clampedColorU)),
      stateIndex: segIdx,
      segmentProgress: rawU,
    };
  };

  const current = computeCurrent();
  const rotateSuffix =
    Math.abs(current.rotationDeg) > 0.005
      ? ` rotate(${current.rotationDeg.toFixed(2)}deg)`
      : '';
  const scaleSuffix =
    Math.abs(current.scale - 1) > 0.0005
      ? ` scale(${current.scale.toFixed(4)})`
      : '';

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: current.width,
        height: current.height,
        borderRadius: current.borderRadius,
        backgroundColor: current.backgroundColor,
        border: `${current.borderWidth.toFixed(2)}px solid ${current.borderColor}`,
        opacity: current.opacity,
        boxSizing: 'border-box',
        overflow: 'hidden',
        transform: `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)${scaleSuffix}${rotateSuffix}`,
        transformOrigin: 'center center',
        ...style,
      }}
    >
      {typeof children === 'function' ? children(current) : children}
    </div>
  );
};
