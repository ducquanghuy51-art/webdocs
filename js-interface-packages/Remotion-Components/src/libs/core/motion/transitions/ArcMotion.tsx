import React, {useMemo} from 'react';
import {
  type Point2D,
  sampleArcLengthQuadraticBezier,
} from '../../kernel/geometry';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {
  EasingPreset,
  NonSpringEasingPreset,
  SpringPresetName,
  StaticBehavior,
  useMotionProgress,
} from '../../timeline/useMotionProgress';
import type {MotionTimingProps} from '../../kernel/tokens';

export interface ArcMotionProps extends MotionTimingProps {
  children: React.ReactNode;
  /** Starting stage coordinate `{x, y}` in pixels. */
  from: Point2D;
  /** Target stage coordinate `{x, y}` in pixels. */
  to: Point2D;
  /** Relative perpendicular curvature vs chord AB in `[-1, 1]` (positive arcs upward/left, negative downward; default `0.28`). */
  curvature?: number;
  /** Explicit quadratic Bezier control point overriding `curvature`. */
  controlPoint?: Point2D;
  /** Automatically rotates the element to follow the instantaneous arc tangent (default `false`). */
  autoOrient?: boolean;
  /** Additional rotation offset in degrees added to the tangent angle when `autoOrient` is true (default `0`). */
  orientOffsetDeg?: number;
  /** Draws a subtle dashed SVG guide along the quadratic Bezier curve (default `false`). */
  showGhostPath?: boolean;
  /** Optional stroke color override for `showGhostPath`. */
  ghostPathColor?: string;
  /** Stroke width in px for `showGhostPath` (default `2`). */
  ghostStrokeWidth?: number;
  /** Optional starting opacity faded to 1 on entrance (default `1`). */
  fromOpacity?: number;
  /** Entrance easing preset (default `'editorialOut'`). */
  easing?: EasingPreset;
  /** Exit easing preset (default `'emphasizedAccelerate'`). */
  exitEasing?: NonSpringEasingPreset;
  springPreset?: SpringPresetName;
  bounce?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  staticBehavior?: StaticBehavior;
  disabled?: boolean;
  style?: React.CSSProperties;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const ArcMotion: React.FC<ArcMotionProps> = ({
  children,
  from,
  to,
  curvature = 0.28,
  controlPoint,
  autoOrient = false,
  orientOffsetDeg = 0,
  showGhostPath = false,
  ghostPathColor,
  ghostStrokeWidth = 2,
  fromOpacity = 1,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  easing = 'editorialOut',
  exitEasing = 'emphasizedAccelerate',
  springPreset,
  bounce,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = 'none',
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const hasExplicitDuration =
    typeof durationFrames === 'number' || typeof durationSec === 'number';

  const {progress, inProgress, outProgress, phase} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 28,
    durationSec,
    easing,
    springPreset,
    bounce,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior,
    disabled,
  });

  const resolvedControl = useMemo<Point2D>(() => {
    if (controlPoint) {
      return controlPoint;
    }
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.hypot(dx, dy);
    const mx = (from.x + to.x) * 0.5;
    const my = (from.y + to.y) * 0.5;
    if (dist < 1e-6) {
      return {x: mx, y: my};
    }
    const nx = dy / dist;
    const ny = -dx / dist;
    return {
      x: mx + nx * curvature * dist,
      y: my + ny * curvature * dist,
    };
  }, [controlPoint, curvature, from.x, from.y, to.x, to.y]);

  const sampler = useMemo(
    () => sampleArcLengthQuadraticBezier(from, resolvedControl, to, 48),
    [from, resolvedControl, to]
  );

  if (disabled) {
    return (
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          ...style,
          transform: `translate3d(${to.x.toFixed(2)}px, ${to.y.toFixed(2)}px, 0) translate(-50%, -50%)`,
        }}
      >
        {children}
      </div>
    );
  }

  const exitOpacity = phase === 'exiting' || phase === 'exited' ? 1 - outProgress : 1;
  const computedOpacity =
    (fromOpacity + (1 - fromOpacity) * clamp01(inProgress)) * clamp01(exitOpacity);

  if (capabilities.reducedMotion) {
    return (
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          ...style,
          opacity: clamp01(progress),
          transform: `translate3d(${to.x.toFixed(2)}px, ${to.y.toFixed(2)}px, 0) translate(-50%, -50%)`,
        }}
      >
        {children}
      </div>
    );
  }

  const sample = sampler.sampleAt(clamp01(inProgress));
  const angleDeg = autoOrient ? sample.tangentAngleDeg + orientOffsetDeg : 0;
  const rotateSuffix = autoOrient ? ` rotate(${angleDeg.toFixed(2)}deg)` : '';

  const ghostOverlay = showGhostPath ? (
    <svg
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'visible',
        pointerEvents: 'none',
      }}
    >
      <path
        d={`M ${from.x.toFixed(2)} ${from.y.toFixed(2)} Q ${resolvedControl.x.toFixed(2)} ${resolvedControl.y.toFixed(2)} ${to.x.toFixed(2)} ${to.y.toFixed(2)}`}
        fill="none"
        stroke={ghostPathColor ?? theme.colors.border}
        strokeWidth={ghostStrokeWidth}
        strokeDasharray="8 8"
        strokeOpacity={0.75}
      />
    </svg>
  ) : null;

  return (
    <>
      {ghostOverlay}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          ...style,
          opacity: computedOpacity,
          transform: `translate3d(${sample.x.toFixed(2)}px, ${sample.y.toFixed(2)}px, 0) translate(-50%, -50%)${rotateSuffix}`,
        }}
      >
        {children}
      </div>
    </>
  );
};
