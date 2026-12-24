import React from 'react';
import {random} from 'remotion';
import {useDeterministicSeed, useRenderCapabilities} from '@lib/core';
import {useVideoTheme} from '@lib/core';
import {
  BaseEffectProps,
  EasingPreset,
  NonSpringEasingPreset,
  RateFunctionName,
  useMotionProgress,
} from '@lib/core';

export type HighlightVariant =
  | 'marker'
  | 'underline'
  | 'double-underline'
  | 'circle'
  | 'bracket'
  | 'strikethrough'
  | 'cross'
  | 'box'
  | 'underline-wave';

export interface HighlighterSweepProps extends BaseEffectProps {
  children: React.ReactNode;
  variant?: HighlightVariant;
  color?: string;
  strokeWidth?: number;
  organicRoughness?: number;
  padding?: number;
  easing?: EasingPreset | ((t: number) => number);
  rateFunction?: RateFunctionName | ((t: number) => number);
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  exitEasing?: NonSpringEasingPreset | ((t: number) => number);
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const buildWavePath = (yBase: number, amplitude: number, cycles: number): string => {
  const segments = Math.max(4, Math.round(cycles * 2));
  const step = 96 / segments;
  let d = `M 2 ${yBase.toFixed(2)}`;
  for (let i = 0; i < segments; i++) {
    const xStart = 2 + i * step;
    const xMid = xStart + step * 0.5;
    const xEnd = xStart + step;
    const yCtrl = i % 2 === 0 ? yBase - amplitude : yBase + amplitude;
    d += ` Q ${xMid.toFixed(2)} ${yCtrl.toFixed(2)} ${xEnd.toFixed(2)} ${yBase.toFixed(2)}`;
  }
  return d;
};

export const HighlighterSweep: React.FC<HighlighterSweepProps> = ({
  children,
  variant = 'underline',
  color,
  strokeWidth,
  organicRoughness = 0.35,
  padding = 6,
  delayFrames,
  delaySec,
  durationFrames = 20,
  durationSec,
  easing = 'editorialOut',
  rateFunction,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit,
  exitEasing,
  intensity = 1,
  staticBehavior,
  disabled = false,
  seed,
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion, quality} = useRenderCapabilities();
  const resolvedSeed = useDeterministicSeed(seed, 'highlighter');
  const {progress} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== undefined ? undefined : durationFrames,
    durationSec,
    easing,
    rateFunction,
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
    return (
      <span style={{display: 'inline-flex', alignItems: 'center', ...style}}>
        {children}
      </span>
    );
  }

  const clampedProgress = reducedMotion ? 1 : clamp01(progress);
  const clampedIntensity = clamp01(intensity);
  const roughness = quality === 'fast' ? 0 : clamp01(organicRoughness);

  // Deterministic organic jitter offsets in SVG normalized [0..100] coordinates
  const j1 = (random(`${resolvedSeed}-1`) - 0.5) * 8 * roughness;
  const j2 = (random(`${resolvedSeed}-2`) - 0.5) * 8 * roughness;
  const j3 = (random(`${resolvedSeed}-3`) - 0.5) * 6 * roughness;
  const j4 = (random(`${resolvedSeed}-4`) - 0.5) * 6 * roughness;

  if (variant === 'marker') {
    const markerBg =
      color ?? theme.effects?.highlightMarker ?? 'rgba(251, 191, 36, 0.34)';
    const hiddenRightPct = ((1 - clampedProgress) * 100).toFixed(2);
    const tiltDeg = (-1.1 + j3 * 0.15).toFixed(2);

    return (
      <span
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          paddingInline: Math.max(4, padding * 0.8),
          ...style,
        }}
      >
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: `${Math.round(-padding * 0.25)}px 0px`,
            backgroundColor: markerBg,
            borderRadius: theme.layout.radiusSm,
            transform: `rotate(${tiltDeg}deg)`,
            clipPath: `inset(0% ${hiddenRightPct}% 0% 0%)`,
            opacity: clampedProgress > 0.002 ? clampedIntensity : 0,
            mixBlendMode: theme.mode === 'light' ? 'multiply' : 'normal',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        <span style={{position: 'relative', zIndex: 1}}>{children}</span>
      </span>
    );
  }

  const defaultColor =
    variant === 'cross' || variant === 'strikethrough'
      ? theme.colors.danger
      : theme.effects?.highlightStroke ?? theme.colors.warning;
  const strokeColor = color ?? defaultColor;
  const resolvedStrokeWidth = strokeWidth ?? theme.layout.strokeBold;

  const underlinePath = `M 2 ${(94 + j1 * 0.4).toFixed(2)} Q 50 ${(88 + j2).toFixed(2)} 98 ${(93 + j3 * 0.4).toFixed(2)}`;
  const doubleLine1 = `M 2 ${(89 + j1 * 0.3).toFixed(2)} Q 50 ${(85 + j2 * 0.5).toFixed(2)} 98 ${(88 + j3 * 0.3).toFixed(2)}`;
  const doubleLine2 = `M 4 ${(98 + j4 * 0.3).toFixed(2)} Q 52 ${(94 + j1 * 0.4).toFixed(2)} 96 ${(97 + j2 * 0.3).toFixed(2)}`;
  const circlePath = `M ${(18 + j1 * 0.35).toFixed(2)} ${(17 + j2 * 0.35).toFixed(2)} C 52 ${(4 + j3 * 0.5).toFixed(2)}, 98 ${(17 + j4 * 0.5).toFixed(2)}, 96 ${(51 + j1 * 0.35).toFixed(2)} C 94 ${(86 + j2 * 0.5).toFixed(2)}, 45 ${(97 + j3 * 0.5).toFixed(2)}, 6 ${(82 + j4 * 0.5).toFixed(2)} C 0 ${(50 + j1 * 0.5).toFixed(2)}, 9 ${(15 + j2 * 0.5).toFixed(2)}, ${(31 + j3 * 0.4).toFixed(2)} ${(13 + j4 * 0.3).toFixed(2)}`;
  const bracketLeft = `M 14 6 L 3 6 L 3 94 L 14 94`;
  const bracketRight = `M 86 6 L 97 6 L 97 94 L 86 94`;
  const strikePath = `M 2 ${(53 + j1 * 0.4).toFixed(2)} Q 50 ${(47 + j2 * 0.5).toFixed(2)} 98 ${(50 + j3 * 0.4).toFixed(2)}`;
  const crossLine1 = `M ${(6 + j1 * 0.3).toFixed(2)} ${(10 + j2 * 0.3).toFixed(2)} Q 50 ${(49 + j3 * 0.4).toFixed(2)} ${(94 + j4 * 0.3).toFixed(2)} ${(90 + j1 * 0.3).toFixed(2)}`;
  const crossLine2 = `M ${(94 + j2 * 0.3).toFixed(2)} ${(10 + j3 * 0.3).toFixed(2)} Q 50 ${(51 + j4 * 0.4).toFixed(2)} ${(6 + j1 * 0.3).toFixed(2)} ${(90 + j2 * 0.3).toFixed(2)}`;
  const boxPath = `M ${(4 + j1 * 0.25).toFixed(2)} ${(7 + j2 * 0.25).toFixed(2)} L ${(96 + j3 * 0.25).toFixed(2)} ${(6 + j4 * 0.25).toFixed(2)} L ${(97 + j1 * 0.25).toFixed(2)} ${(94 + j2 * 0.25).toFixed(2)} L ${(3 + j3 * 0.25).toFixed(2)} ${(93 + j4 * 0.25).toFixed(2)} Z`;
  const wavePath = buildWavePath(91 + j1 * 0.2, 5.5, 4);

  const isDualStroke =
    variant === 'double-underline' ||
    variant === 'bracket' ||
    variant === 'cross';

  const p1 = isDualStroke
    ? clamp01(clampedProgress / (variant === 'cross' ? 0.55 : 0.65))
    : clampedProgress;
  const p2 = isDualStroke
    ? clamp01(
        (clampedProgress - (variant === 'cross' ? 0.42 : 0.35)) /
          (variant === 'cross' ? 0.58 : 0.65)
      )
    : clampedProgress;

  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        ...style,
      }}
    >
      <span style={{position: 'relative', zIndex: 1}}>{children}</span>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: -padding,
          top: -padding,
          width: `calc(100% + ${padding * 2}px)`,
          height: `calc(100% + ${padding * 2}px)`,
          overflow: 'visible',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      >
        {variant === 'underline' && (
          <path
            d={underlinePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth={resolvedStrokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - p1}
            strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}
          />
        )}

        {variant === 'double-underline' && (
          <>
            <path
              d={doubleLine1}
              fill="none"
              stroke={strokeColor}
              strokeWidth={Math.max(2, resolvedStrokeWidth * 0.8)}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - p1}
              strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}
            />
            <path
              d={doubleLine2}
              fill="none"
              stroke={strokeColor}
              strokeWidth={Math.max(2, resolvedStrokeWidth * 0.8)}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - p2}
              strokeOpacity={p2 > 0.002 ? clampedIntensity : 0}
            />
          </>
        )}

        {variant === 'circle' && (
          <path
            d={circlePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth={resolvedStrokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - p1}
            strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}
          />
        )}

        {variant === 'bracket' && (
          <>
            <path
              d={bracketLeft}
              fill="none"
              stroke={strokeColor}
              strokeWidth={resolvedStrokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - p1}
              strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}
            />
            <path
              d={bracketRight}
              fill="none"
              stroke={strokeColor}
              strokeWidth={resolvedStrokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - p2}
              strokeOpacity={p2 > 0.002 ? clampedIntensity : 0}
            />
          </>
        )}

        {variant === 'strikethrough' && (
          <path
            d={strikePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth={resolvedStrokeWidth}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - p1}
            strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}
          />
        )}

        {variant === 'cross' && (
          <>
            <path
              d={crossLine1}
              fill="none"
              stroke={strokeColor}
              strokeWidth={resolvedStrokeWidth}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - p1}
              strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}
            />
            <path
              d={crossLine2}
              fill="none"
              stroke={strokeColor}
              strokeWidth={resolvedStrokeWidth}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - p2}
              strokeOpacity={p2 > 0.002 ? clampedIntensity : 0}
            />
          </>
        )}

        {variant === 'box' && (
          <path
            d={boxPath}
            fill="none"
            stroke={strokeColor}
            strokeWidth={resolvedStrokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - p1}
            strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}
          />
        )}

        {variant === 'underline-wave' && (
          <path
            d={wavePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth={Math.max(2, resolvedStrokeWidth * 0.85)}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - p1}
            strokeOpacity={p1 > 0.002 ? clampedIntensity : 0}
          />
        )}
      </svg>
    </span>
  );
};
