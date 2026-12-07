import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../timeline/TimelineContext';
import {
  applyEasing,
  EasingPreset,
  SpringPresetName,
  StaticBehavior,
  useMotionProgress,
} from '../../timeline/useMotionProgress';
import type {MotionTimingProps} from '../../kernel/tokens';

export interface FlipCard3DProps extends MotionTimingProps {
  /** Front face (or sole card content when `back` is omitted in `'unfold'` mode). */
  front: React.ReactNode;
  /** Optional back face; when provided, the card flips 0° → 180° from `front` to `back`. */
  back?: React.ReactNode;
  /** Rotation axis in 3D space (default `'y'`). */
  axis?: 'y' | 'x';
  /** Flip rotation direction: `1` (positive) or `-1` (negative; default `1`). */
  direction?: 1 | -1;
  /** Starting tilt angle in degrees when `back` is omitted (unfold mode; default `-78`). */
  fromAngleDeg?: number;
  /** CSS perspective depth in px (default `1200`). */
  perspectivePx?: number;
  /** Darkens the card gently around 90° edge-on orientation to simulate 3D shading (default `true`). */
  dynamicShading?: boolean;
  springPreset?: SpringPresetName;
  bounce?: number;
  /** Entrance / flip easing preset (default `'editorialOut'`). */
  easing?: EasingPreset;
  staticBehavior?: StaticBehavior;
  disabled?: boolean;
  style?: React.CSSProperties;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const FlipCard3D: React.FC<FlipCard3DProps> = ({
  front,
  back,
  axis = 'y',
  direction = 1,
  fromAngleDeg = -78,
  perspectivePx = 1200,
  dynamicShading = true,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  springPreset,
  bounce,
  easing = 'editorialOut',
  staticBehavior,
  disabled = false,
  style,
}) => {
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();
  const hasExplicitDuration =
    typeof durationFrames === 'number' || typeof durationSec === 'number';

  const {progress} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 24,
    durationSec,
    easing,
    springPreset,
    bounce,
    staticBehavior,
    disabled,
  });

  if (disabled) {
    return <div style={style}>{front}</div>;
  }

  const hasBackFace = back !== undefined;

  // Semantic accessibility mapping for reducedMotion:
  // replace 3D rotation with a brief <= 0.2s in-place opacity cross-fade at delayFrames.
  if (capabilities.reducedMotion) {
    const resolvedDelay = resolveTimingFrames({
      frames: delayFrames,
      seconds: delaySec,
      fps,
      fallbackFrames: 0,
    });
    const maxFadeFrames = Math.max(1, Math.round(0.2 * fps));
    const resolvedDuration = resolveTimingFrames({
      frames: durationFrames,
      seconds: durationSec,
      fps,
      fallbackFrames: maxFadeFrames,
    });
    const fadeWindow = Math.max(1, Math.min(maxFadeFrames, resolvedDuration));

    let crossP = 1;
    if (isStatic && !hasExplicitFrame) {
      const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;
      crossP = resolvedStatic === 'final' ? 1 : 0;
    } else if (frame < resolvedDelay) {
      crossP = 0;
    } else {
      crossP = applyEasing(clamp01((frame - resolvedDelay) / fadeWindow), 'linear');
    }

    if (!hasBackFace) {
      return (
        <div style={{...style, opacity: crossP}}>
          {front}
        </div>
      );
    }

    return (
      <div style={{position: 'relative', ...style}}>
        <div style={{opacity: 1 - crossP}}>{front}</div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: crossP,
          }}
        >
          {back}
        </div>
      </div>
    );
  }

  const rotateFn = axis === 'x' ? 'rotateX' : 'rotateY';

  if (!hasBackFace) {
    const angle = (1 - progress) * fromAngleDeg * direction;
    const rad = (angle * Math.PI) / 180;
    const brightness = dynamicShading
      ? Math.max(0.75, 1 - 0.16 * Math.abs(Math.sin(rad)))
      : 1;

    return (
      <div
        style={{
          perspective: `${perspectivePx}px`,
          ...style,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            opacity: clamp01(progress),
            transformStyle: 'preserve-3d',
            transform: `${rotateFn}(${angle.toFixed(2)}deg)`,
            filter: dynamicShading
              ? `brightness(${brightness.toFixed(3)})`
              : undefined,
          }}
        >
          {front}
        </div>
      </div>
    );
  }

  const angle = progress * 180 * direction;
  const rad = (angle * Math.PI) / 180;
  const brightness = dynamicShading
    ? Math.max(0.75, 1 - 0.16 * Math.abs(Math.sin(rad)))
    : 1;

  return (
    <div
      style={{
        perspective: `${perspectivePx}px`,
        ...style,
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transform: `${rotateFn}(${angle.toFixed(2)}deg)`,
          filter: dynamicShading
            ? `brightness(${brightness.toFixed(3)})`
            : undefined,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          {front}
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: `${rotateFn}(180deg)`,
          }}
        >
          {back}
        </div>
      </div>
    </div>
  );
};
