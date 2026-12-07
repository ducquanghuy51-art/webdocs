import React from 'react';
import {toRgba} from '../kernel/colorUtils';
import {Latex} from './Latex';
import {useRenderCapabilities} from '../runtime/RenderCapabilitiesContext';
import {useVideoTheme} from '../runtime/ThemeContext';
import {
  BaseEffectProps,
  EasingPreset,
  NonSpringEasingPreset,
  RateFunctionName,
  useMotionProgress,
} from '../timeline/useMotionProgress';

export type EquationSweepMode = 'reveal' | 'sweep-highlight' | 'dual-wave';

export interface EquationSweepProps extends BaseEffectProps {
  /** LaTeX equation string (rendered safely via <Latex> with trust: false). */
  latex?: string;
  displayMode?: boolean;
  fontSize?: number;
  color?: string;
  /** Optional custom equation node (used when `latex` is omitted). */
  children?: React.ReactNode;
  mode?: EquationSweepMode;
  direction?: 'ltr' | 'rtl';
  /** Width of the luminous scan beam in pixels. */
  beamWidthPx?: number;
  beamColor?: string;
  /** Base opacity of unread terms in `'sweep-highlight'` mode. */
  dimBaseOpacity?: number;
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

export const EquationSweep: React.FC<EquationSweepProps> = ({
  latex,
  displayMode = false,
  fontSize,
  color,
  children,
  mode = 'reveal',
  direction = 'ltr',
  beamWidthPx = 44,
  beamColor,
  dimBaseOpacity = 0.28,
  easing = 'editorialOut',
  rateFunction,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit,
  exitEasing,
  delayFrames,
  delaySec,
  durationFrames = 28,
  durationSec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedQuality = quality ?? capabilities.quality;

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

  const resolvedColor = color ?? theme.colors.textPrimary;
  const resolvedBeamColor = beamColor ?? theme.colors.accent;
  const clampedIntensity = clamp01(intensity);
  const clampedProgress = clamp01(progress);

  const equationNode = latex ? (
    <Latex
      latex={latex}
      displayMode={displayMode}
      fontSize={fontSize}
      color={resolvedColor}
    />
  ) : (
    children
  );

  if (disabled || capabilities.reducedMotion) {
    return (
      <span
        style={{
          position: 'relative',
          display: displayMode ? 'block' : 'inline-block',
          opacity: disabled ? 1 : clampedProgress,
          ...style,
        }}
      >
        {equationNode}
      </span>
    );
  }

  const pct = clampedProgress * 100;
  const isLtr = direction === 'ltr';

  // Reveal / dual-wave: progressive directional clip-path with leading laser beam
  if (mode === 'reveal' || mode === 'dual-wave') {
    const clip = isLtr
      ? `inset(-12% ${(100 - pct).toFixed(2)}% -12% 0%)`
      : `inset(-12% 0% -12% ${(100 - pct).toFixed(2)}%)`;

    const beamAlpha =
      clampedProgress > 0.01 && clampedProgress < 0.985
        ? Math.sin(Math.PI * clampedProgress) * 0.9 * clampedIntensity
        : 0;
    const showBeam = beamAlpha > 0.01 && resolvedQuality !== 'fast';
    const edgeLeftPct = isLtr ? pct : 100 - pct;

    return (
      <span
        style={{
          position: 'relative',
          display: displayMode ? 'inline-block' : 'inline-flex',
          alignItems: 'center',
          ...style,
        }}
      >
        <span style={{clipPath: clip, display: 'inline-block'}}>
          {equationNode}
        </span>

        {showBeam && (
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '-10%',
              bottom: '-10%',
              left: `${edgeLeftPct.toFixed(2)}%`,
              width: beamWidthPx,
              transform: 'translateX(-50%)',
              opacity: beamAlpha,
              pointerEvents: 'none',
              background: `linear-gradient(90deg, ${toRgba(resolvedBeamColor, 0)} 0%, ${toRgba(resolvedBeamColor, 0.55)} 50%, ${toRgba(resolvedBeamColor, 0)} 100%)`,
              mixBlendMode: theme.mode === 'dark' ? 'screen' : 'multiply',
            }}
          />
        )}
      </span>
    );
  }

  // 'sweep-highlight': base equation visible at dimBaseOpacity, swept terms lit up in full color + highlight halo
  const activeEquationNode = latex ? (
    <Latex
      latex={latex}
      displayMode={displayMode}
      fontSize={fontSize}
      color={resolvedBeamColor}
    />
  ) : (
    children
  );

  const activeClip = isLtr
    ? `inset(-12% ${(100 - pct).toFixed(2)}% -12% 0%)`
    : `inset(-12% 0% -12% ${(100 - pct).toFixed(2)}%)`;
  const sweepBandWidth = Math.max(18, beamWidthPx);
  const bandPosPct = isLtr ? pct : 100 - pct;
  const bandOpacity =
    clampedProgress > 0.01 && clampedProgress < 0.99 && resolvedQuality !== 'fast'
      ? Math.sin(Math.PI * clampedProgress) * 0.65 * clampedIntensity
      : 0;

  return (
    <span
      style={{
        position: 'relative',
        display: displayMode ? 'inline-block' : 'inline-flex',
        alignItems: 'center',
        ...style,
      }}
    >
      <span style={{opacity: dimBaseOpacity, display: 'inline-block'}}>
        {equationNode}
      </span>
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          clipPath: activeClip,
          display: 'inline-block',
          pointerEvents: 'none',
        }}
      >
        {activeEquationNode}
      </span>
      {bandOpacity > 0.01 && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-12%',
            bottom: '-12%',
            left: `${bandPosPct.toFixed(2)}%`,
            width: sweepBandWidth,
            transform: 'translateX(-50%)',
            opacity: bandOpacity,
            borderRadius: 999,
            pointerEvents: 'none',
            background: `linear-gradient(90deg, ${toRgba(resolvedBeamColor, 0)} 0%, ${toRgba(resolvedBeamColor, 0.35)} 50%, ${toRgba(resolvedBeamColor, 0)} 100%)`,
          }}
        />
      )}
    </span>
  );
};
