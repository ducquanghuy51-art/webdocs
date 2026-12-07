import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../timeline/TimelineContext';
import {
  applyEasing,
  BaseEffectProps,
  NonSpringEasingPreset,
} from '../../timeline/useMotionProgress';

export type PulseWaveMode = 'loop' | 'impulse';
export type PulseWaveShape = 'circle' | 'rect' | 'pill' | 'crosshair';

export interface SvgPulseWaveProps extends BaseEffectProps {
  cx: number;
  cy: number;
  rings?: number;
  minRadius?: number;
  maxRadius?: number;
  /** Ring geometry shape (circle, rect border ripple, pill border ripple, or crosshair radar lock). */
  shape?: PulseWaveShape;
  /** Optional base box width for 'rect' / 'pill' shapes (defaults to minRadius * 2). */
  boxWidth?: number;
  /** Optional base box height for 'rect' / 'pill' shapes (defaults to minRadius * 2). */
  boxHeight?: number;
  /** Base corner radius for 'rect' shape. */
  borderRadius?: number;
  color?: string;
  strokeWidth?: number;
  fillCenterDot?: boolean;
  centerDotRadius?: number;
  mode?: PulseWaveMode;
  easing?: NonSpringEasingPreset | ((t: number) => number);
  periodFrames?: number;
  periodSec?: number;
}

export interface PulseWaveProps extends Omit<SvgPulseWaveProps, 'cx' | 'cy'> {
  children?: React.ReactNode;
  cx?: number | string;
  cy?: number | string;
  size?: number;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const SvgPulseWave: React.FC<SvgPulseWaveProps> = ({
  cx,
  cy,
  rings = 3,
  minRadius = 8,
  maxRadius = 64,
  shape = 'circle',
  boxWidth,
  boxHeight,
  borderRadius = 14,
  color,
  strokeWidth = 3,
  fillCenterDot = true,
  centerDotRadius = 5,
  mode = 'loop',
  easing = 'easeOutCubic',
  delayFrames,
  delaySec,
  periodFrames,
  periodSec,
  durationFrames,
  durationSec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();

  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;

  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedPeriod = resolveTimingFrames({
    frames: periodFrames,
    seconds: periodSec,
    fps,
    fallbackFrames: 60,
  });
  const resolvedDuration = resolveTimingFrames({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 45,
  });

  if (disabled) {
    return null;
  }

  const resolvedColor = color ?? theme.colors.accent;
  const clampedIntensity = clamp01(intensity);
  const maxRings = resolvedQuality === 'fast' ? 2 : 5;
  const ringCount = Math.max(1, Math.min(maxRings, Math.round(rings)));
  const localFrame = frame - resolvedDelay;

  if (isStatic && !hasExplicitFrame) {
    if (resolvedStaticBehavior !== 'final') {
      return null;
    }
  } else if (localFrame < 0) {
    return null;
  }

  const ringIndices = Array.from({length: ringCount}, (_, i) => i);
  const safePeriod = Math.max(1, resolvedPeriod);
  const safeDuration = Math.max(1, resolvedDuration);
  const freezeOscillation =
    (isStatic && !hasExplicitFrame) || capabilities.reducedMotion;

  const baseW = boxWidth ?? minRadius * 2;
  const baseH = boxHeight ?? minRadius * 2;
  const radialGrow = Math.max(0, maxRadius - minRadius);

  return (
    <g pointerEvents="none" style={style}>
      {ringIndices.map((idx) => {
        let u = 0;
        if (freezeOscillation) {
          u = (0.22 + idx / ringCount) % 1;
        } else if (mode === 'loop') {
          u = (localFrame / safePeriod + idx / ringCount) % 1;
        } else {
          const stagger = idx * 0.18;
          const totalRatio = localFrame / safeDuration;
          u = clamp01((totalRatio - stagger) / Math.max(0.25, 1 - stagger));
          if (totalRatio < stagger || u >= 1) {
            return null;
          }
        }

        const eased = applyEasing(u, easing);
        const radius = minRadius + radialGrow * eased;
        const opacity = Math.pow(1 - u, 1.8) * 0.85 * clampedIntensity;
        const width = Math.max(0.75, strokeWidth * (1 - 0.7 * u));

        if (opacity <= 0.005) {
          return null;
        }

        if (shape === 'rect' || shape === 'pill') {
          const w = baseW + radialGrow * 2 * eased;
          const h = baseH + radialGrow * 2 * eased;
          const rx =
            shape === 'pill'
              ? Math.min(w, h) / 2
              : Math.min(Math.min(w, h) / 2, borderRadius + radialGrow * 0.5 * eased);
          return (
            <rect
              key={`pulse-ring-${idx}`}
              x={cx - w / 2}
              y={cy - h / 2}
              width={w}
              height={h}
              rx={rx}
              ry={rx}
              fill="none"
              stroke={resolvedColor}
              strokeWidth={width}
              strokeOpacity={opacity}
            />
          );
        }

        return (
          <circle
            key={`pulse-ring-${idx}`}
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={resolvedColor}
            strokeWidth={width}
            strokeOpacity={opacity}
          />
        );
      })}

      {shape === 'crosshair' && (
        <g
          stroke={resolvedColor}
          strokeWidth={Math.max(1.5, strokeWidth * 0.75)}
          strokeLinecap="round"
          strokeOpacity={0.85 * clampedIntensity}
        >
          <line x1={cx - maxRadius * 0.9} y1={cy} x2={cx - minRadius * 0.9} y2={cy} />
          <line x1={cx + minRadius * 0.9} y1={cy} x2={cx + maxRadius * 0.9} y2={cy} />
          <line x1={cx} y1={cy - maxRadius * 0.9} x2={cx} y2={cy - minRadius * 0.9} />
          <line x1={cx} y1={cy + minRadius * 0.9} x2={cx} y2={cy + maxRadius * 0.9} />
        </g>
      )}

      {fillCenterDot && shape !== 'rect' && shape !== 'pill' && (
        <circle
          cx={cx}
          cy={cy}
          r={centerDotRadius}
          fill={resolvedColor}
          fillOpacity={0.95 * clampedIntensity}
        />
      )}
    </g>
  );
};

export const PulseWave: React.FC<PulseWaveProps> = ({
  children,
  cx = '50%',
  cy = '50%',
  size,
  maxRadius = 64,
  shape = 'circle',
  boxWidth,
  boxHeight,
  style,
  ...svgProps
}) => {
  const boxSizeW =
    size ??
    (shape === 'rect' || shape === 'pill'
      ? Math.max(boxWidth ?? maxRadius * 2, maxRadius * 2) + 24
      : maxRadius * 2 + 16);
  const boxSizeH =
    size ??
    (shape === 'rect' || shape === 'pill'
      ? Math.max(boxHeight ?? maxRadius * 2, maxRadius * 2) + 24
      : maxRadius * 2 + 16);

  if (children) {
    return (
      <div
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          ...style,
        }}
      >
        <svg
          width={boxSizeW}
          height={boxSizeH}
          viewBox={`0 0 ${boxSizeW} ${boxSizeH}`}
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: cx,
            top: cy,
            transform: 'translate(-50%, -50%)',
            overflow: 'visible',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <SvgPulseWave
            cx={boxSizeW / 2}
            cy={boxSizeH / 2}
            maxRadius={maxRadius}
            shape={shape}
            boxWidth={boxWidth}
            boxHeight={boxHeight}
            {...svgProps}
          />
        </svg>
        <div style={{position: 'relative', zIndex: 1}}>{children}</div>
      </div>
    );
  }

  return (
    <svg
      width={boxSizeW}
      height={boxSizeH}
      viewBox={`0 0 ${boxSizeW} ${boxSizeH}`}
      aria-hidden="true"
      style={{
        overflow: 'visible',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <SvgPulseWave
        cx={boxSizeW / 2}
        cy={boxSizeH / 2}
        maxRadius={maxRadius}
        shape={shape}
        boxWidth={boxWidth}
        boxHeight={boxHeight}
        {...svgProps}
      />
    </svg>
  );
};
