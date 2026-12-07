import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {
  EasingPreset,
  NonSpringEasingPreset,
  SpringPresetName,
  StaticBehavior,
  useMotionProgress,
} from '../../timeline/useMotionProgress';
import type {MotionTimingProps} from '../../kernel/tokens';

export type MaskedRiseDirection = 'up' | 'down' | 'left' | 'right';

export interface MaskedRiseProps extends MotionTimingProps {
  children: React.ReactNode;
  /** Direction the content rises into its mask window (default `'up'`). */
  direction?: MaskedRiseDirection;
  /** Initial displacement percentage outside the mask boundary (default `108`). */
  distancePct?: number;
  /** Subtle editorial starting rotation in degrees that settles to 0 (default `0`, try `1.5`–`2.5` for display titles). */
  tiltDeg?: number;
  /** Safe padding inside the `overflow: hidden` mask to prevent clipping Vietnamese diacritics or descenders (default `'0.16em'`). */
  overflowPadding?: string | number;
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

const formatPaddingCss = (value: string | number | undefined): string => {
  if (value === undefined) return '0.16em';
  if (typeof value === 'number') return `${value}px`;
  return value;
};

export const MaskedRise: React.FC<MaskedRiseProps> = ({
  children,
  direction = 'up',
  distancePct = 108,
  tiltDeg = 0,
  overflowPadding = '0.16em',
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
  const capabilities = useRenderCapabilities();
  const hasExplicitDuration =
    typeof durationFrames === 'number' || typeof durationSec === 'number';

  const {progress, inProgress, outProgress, phase} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 20,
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

  if (disabled) {
    return <div style={style}>{children}</div>;
  }

  const padCss = formatPaddingCss(overflowPadding);
  const hasPad = padCss !== '0' && padCss !== '0px' && padCss !== '0em';
  const outerMaskStyle: React.CSSProperties = {
    overflow: 'hidden',
    ...(hasPad
      ? {
          padding: padCss,
          margin: `calc((${padCss}) * -1)`,
        }
      : null),
    ...style,
  };

  if (capabilities.reducedMotion) {
    return (
      <div style={outerMaskStyle}>
        <div
          style={{
            opacity: clamp01(progress),
            transform: 'translate3d(0.00px, 0.00px, 0)',
          }}
        >
          {children}
        </div>
      </div>
    );
  }

  const isExiting = phase === 'exiting' || phase === 'exited';
  const signedTravelPct = isExiting
    ? outProgress * distancePct
    : (1 - inProgress) * distancePct;

  let txPct = 0;
  let tyPct = 0;
  if (direction === 'up') {
    tyPct = signedTravelPct;
  } else if (direction === 'down') {
    tyPct = -signedTravelPct;
  } else if (direction === 'left') {
    txPct = signedTravelPct;
  } else {
    txPct = -signedTravelPct;
  }

  const activeTilt = isExiting
    ? -tiltDeg * outProgress
    : tiltDeg * (1 - inProgress);
  const transform =
    Math.abs(activeTilt) > 0.005
      ? `translate3d(${txPct.toFixed(2)}%, ${tyPct.toFixed(2)}%, 0) rotate(${activeTilt.toFixed(2)}deg)`
      : `translate3d(${txPct.toFixed(2)}%, ${tyPct.toFixed(2)}%, 0)`;

  return (
    <div style={outerMaskStyle}>
      <div
        style={{
          transform,
          transformOrigin: 'left bottom',
          opacity: phase === 'before' || phase === 'exited' ? 0 : 1,
        }}
      >
        {children}
      </div>
    </div>
  );
};
