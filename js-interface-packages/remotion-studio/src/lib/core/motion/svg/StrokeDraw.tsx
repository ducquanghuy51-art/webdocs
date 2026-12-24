import React from 'react';
import {
  EasingPreset,
  NonSpringEasingPreset,
  SpringPresetName,
  StaticBehavior,
  useMotionProgress,
} from '../../timeline/useMotionProgress';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import type {MotionTimingProps} from '../../tokens/tokens';

export type StrokeDrawDirection = 'forward' | 'reverse' | 'center-out';

export interface StrokeDrawRenderProps {
  pathLength: number;
  strokeDasharray: string;
  strokeDashoffset: number;
  strokeOpacity: number;
  fillOpacity: number;
  progress: number;
}

export interface StrokeDrawProps extends MotionTimingProps {
  /** Single SVG shape element (`<path>`, `<circle>`, `<rect>`, `<polygon>`, ...) or a render-prop receiving computed stroke props. */
  children:
    | React.ReactElement<React.SVGProps<SVGElement>>
    | ((strokeProps: StrokeDrawRenderProps) => React.ReactNode);
  /** Drawing direction along the path (default `'forward'`). */
  direction?: StrokeDrawDirection;
  /** Fraction `[0, 0.85]` at the end of the reveal reserved for fading in the fill after outline draw (Manim `DrawBorderThenFill`; default `0`). */
  fillFadeRatio?: number;
  /** Settled fill opacity when animating fill (defaults to element `fillOpacity` or `1`). */
  targetFillOpacity?: number;
  /** Settled stroke opacity (defaults to element `strokeOpacity` or `1`). */
  targetStrokeOpacity?: number;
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
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const StrokeDraw: React.FC<StrokeDrawProps> = ({
  children,
  direction = 'forward',
  fillFadeRatio = 0,
  targetFillOpacity,
  targetStrokeOpacity,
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
}) => {
  const hasExplicitDuration =
    typeof durationFrames === 'number' || typeof durationSec === 'number';

  const {progress} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 30,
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

  const {reducedMotion} = useRenderCapabilities();
  const effectiveProgress = reducedMotion ? 1 : progress;
  const childProps =
    typeof children === 'function' ? undefined : children.props;

  const baseStrokeOpacity =
    targetStrokeOpacity ??
    (typeof childProps?.strokeOpacity === 'number'
      ? childProps.strokeOpacity
      : 1);
  const baseFillOpacity =
    targetFillOpacity ??
    (typeof childProps?.fillOpacity === 'number'
      ? childProps.fillOpacity
      : 1);

  if (disabled) {
    if (typeof children === 'function') {
      return (
        <>
          {children({
            pathLength: 1,
            strokeDasharray: '1 1',
            strokeDashoffset: 0,
            strokeOpacity: baseStrokeOpacity,
            fillOpacity: baseFillOpacity,
            progress: 1,
          })}
        </>
      );
    }
    return children;
  }

  const p = clamp01(effectiveProgress);
  let strokeDrawP = p;
  let fillP = p <= 0.002 ? 0 : 1;

  if (fillFadeRatio > 0) {
    const ratio = Math.max(0.05, Math.min(0.85, fillFadeRatio));
    const strokeEnd = 1 - ratio;
    strokeDrawP = clamp01(p / strokeEnd);
    fillP = clamp01((p - strokeEnd) / ratio);
  }

  // Hide stroke completely at progress <= 0.002 to avoid strokeLinecap="round" dot artifacts
  const strokeOpacity = strokeDrawP <= 0.002 ? 0 : baseStrokeOpacity;
  const fillOpacity =
    fillFadeRatio > 0 || targetFillOpacity !== undefined
      ? baseFillOpacity * fillP
      : p <= 0.002
        ? 0
        : baseFillOpacity;

  let strokeDasharray = '1 1';
  let strokeDashoffset = 1 - strokeDrawP;

  if (direction === 'reverse') {
    strokeDasharray = '1 1';
    strokeDashoffset = -(1 - strokeDrawP);
  } else if (direction === 'center-out') {
    strokeDasharray = `${strokeDrawP.toFixed(4)} 2`;
    strokeDashoffset = strokeDrawP * 0.5 - 0.5;
  }

  const strokeProps: StrokeDrawRenderProps = {
    pathLength: 1,
    strokeDasharray,
    strokeDashoffset: Number(strokeDashoffset.toFixed(4)),
    strokeOpacity: Number(strokeOpacity.toFixed(4)),
    fillOpacity: Number(fillOpacity.toFixed(4)),
    progress: p,
  };

  if (typeof children === 'function') {
    return <>{children(strokeProps)}</>;
  }

  return React.cloneElement(children, {
    pathLength: strokeProps.pathLength,
    strokeDasharray: strokeProps.strokeDasharray,
    strokeDashoffset: strokeProps.strokeDashoffset,
    strokeOpacity: strokeProps.strokeOpacity,
    ...(fillFadeRatio > 0 || targetFillOpacity !== undefined || p <= 0.002
      ? {fillOpacity: strokeProps.fillOpacity}
      : null),
  });
};
