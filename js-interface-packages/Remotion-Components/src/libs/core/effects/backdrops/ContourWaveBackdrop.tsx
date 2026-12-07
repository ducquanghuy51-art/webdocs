import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {useDeterministicSeed} from '../../runtime/SeedContext';
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../timeline/TimelineContext';
import {
  getRelativeLuminance,
  lerpRgbColor,
  toRgba,
} from '../../kernel/colorUtils';
import {BaseEffectProps} from '../../timeline/useMotionProgress';
import {useSvgId} from '../../kernel/useSvgId';
import {
  sampleContourIsolines,
  sampleHarmonicRibbonPath,
  seededBackdropUnit,
} from './backdropMath';

export type ContourWaveVariant = 'topographic' | 'silks';

export interface ContourWaveBackdropProps extends BaseEffectProps {
  /** Visual style ('topographic' Marching Squares isolines or 'silks' layered harmonic waves). */
  variant?: ContourWaveVariant;
  /** Number of contour thresholds or silk layers (default 7, clamped by quality tier). */
  levels?: number;
  /** Spatial frequency multiplier (default 1). */
  frequency?: number;
  /** Wave amplitude in px for 'silks' (default 52) or field steepness scale for 'topographic' (default 1). */
  amplitude?: number;
  /** Renders gradient ribbon skirts beneath silk curves (only used in 'silks', default true). */
  filledBands?: boolean;
  /** Attenuates central focal region (0..0.9, default 0.45) to preserve foreground text readability. */
  quietCenter?: number;
  periodFrames?: number;
  periodSec?: number;
  colors?: string[];
  strokeWidth?: number;
  zIndex?: number;
}

const clamp = (v: number, min: number, max: number): number =>
  !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));

function samplePaletteColor(palette: string[], t: number): string {
  if (palette.length === 0) {
    return 'rgb(56, 189, 248)';
  }
  if (palette.length === 1) {
    return palette[0];
  }
  const clamped = clamp(t, 0, 1);
  const scaled = clamped * (palette.length - 1);
  const idx = Math.min(palette.length - 2, Math.floor(scaled));
  const localT = scaled - idx;
  return lerpRgbColor(palette[idx], palette[idx + 1], localT);
}

export const ContourWaveBackdrop: React.FC<ContourWaveBackdropProps> = ({
  variant = 'topographic',
  levels = 7,
  frequency = 1,
  amplitude,
  filledBands = true,
  quietCenter = 0.45,
  periodFrames,
  periodSec,
  colors,
  strokeWidth = 1.6,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  seed,
  style,
}) => {
  const quietGradId = useSvgId('cw-quiet-grad');
  const quietMaskId = useSvgId('cw-quiet-mask');
  const silkGradBaseId = useSvgId('cw-silk-grad');

  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedSeed = useDeterministicSeed(seed, 'contour-wave');
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    fps,
    isStatic,
    hasExplicitFrame,
  } = useSafeVideoConfig();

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
    fallbackFrames: 240,
  });

  if (disabled) {
    return null;
  }

  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled') {
    return null;
  }

  const clampedIntensity = clamp(intensity, 0, 1);
  if (clampedIntensity <= 0.001) {
    return null;
  }

  const palette =
    colors && colors.length > 0
      ? colors
      : theme.effects?.auroraPalette ?? theme.colors.seriesPalette.slice(0, 3);

  const bgLuminance = getRelativeLuminance(theme.colors.background);
  const defaultStrokeAlpha =
    theme.mode === 'dark'
      ? bgLuminance < 0.015
        ? 0.22
        : 0.24
      : bgLuminance > 0.92
        ? 0.16
        : 0.18;
  const resolvedStrokeAlpha = defaultStrokeAlpha * clampedIntensity;

  const freezeMotion =
    capabilities.reducedMotion || (isStatic && !hasExplicitFrame);
  const safePeriod = Math.max(1, resolvedPeriod);
  const localFrame = Math.max(0, frame - resolvedDelay);
  const loopPhase = freezeMotion
    ? 0.14
    : (((localFrame % safePeriod) + safePeriod) % safePeriod) / safePeriod;
  const theta = loopPhase * Math.PI * 2;

  const maxLevels =
    resolvedQuality === 'fast' ? 4 : resolvedQuality === 'balanced' ? 7 : 10;
  const resolvedLevels = Math.max(2, Math.min(maxLevels, Math.round(levels)));
  const safeFreq = clamp(frequency, 0.25, 4);
  const safeQuiet = clamp(quietCenter, 0, 0.9);
  const maskAttr = safeQuiet > 0.01 ? `url(#${quietMaskId})` : undefined;

  const renderQuietMaskDefs =
    safeQuiet > 0.01 ? (
      <>
        <radialGradient id={quietGradId} cx="50%" cy="50%" r="58%">
          <stop
            offset="0%"
            stopColor={theme.colors.textPrimary}
            stopOpacity={Math.max(0.06, 1 - safeQuiet)}
          />
          <stop
            offset="55%"
            stopColor={theme.colors.textPrimary}
            stopOpacity={Math.max(0.25, 1 - safeQuiet * 0.4)}
          />
          <stop
            offset="100%"
            stopColor={theme.colors.textPrimary}
            stopOpacity={1}
          />
        </radialGradient>
        <mask id={quietMaskId} maskContentUnits="userSpaceOnUse">
          <rect
            x={0}
            y={0}
            width={canvasWidth}
            height={canvasHeight}
            fill={`url(#${quietGradId})`}
          />
        </mask>
      </>
    ) : null;

  if (variant === 'silks') {
    const silkAmplitude = amplitude ?? 52;
    const stepPx =
      resolvedQuality === 'fast' ? 96 : resolvedQuality === 'balanced' ? 56 : 36;
    const bands = Array.from({length: resolvedLevels}, (_, lv) => {
      const ratio = resolvedLevels > 1 ? lv / (resolvedLevels - 1) : 0.5;
      const bandColor = samplePaletteColor(palette, ratio);
      const {pathD, skirtPathD, baselineY} = sampleHarmonicRibbonPath({
        width: canvasWidth,
        height: canvasHeight,
        levelIndex: lv,
        totalLevels: resolvedLevels,
        theta,
        frequency: safeFreq,
        amplitude: silkAmplitude,
        stepPx,
      });
      return {
        key: `silk-${lv}`,
        gradId: `${silkGradBaseId}-${lv}`,
        bandColor,
        pathD,
        skirtPathD,
        baselineY,
        ratio,
      };
    });

    return (
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        data-contour-variant="silks"
        data-contour-frozen={freezeMotion ? 'true' : 'false'}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex,
          ...style,
        }}
      >
        <defs>
          {filledBands &&
            resolvedQuality !== 'fast' &&
            bands.map((b) => (
              <linearGradient
                key={b.gradId}
                id={b.gradId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor={b.bandColor}
                  stopOpacity={resolvedStrokeAlpha * 0.42}
                />
                <stop
                  offset="48%"
                  stopColor={b.bandColor}
                  stopOpacity={resolvedStrokeAlpha * 0.12}
                />
                <stop offset="100%" stopColor={b.bandColor} stopOpacity={0} />
              </linearGradient>
            ))}
          {renderQuietMaskDefs}
        </defs>
        <g mask={maskAttr}>
          {bands.map((b) => (
            <g key={b.key}>
              {filledBands && resolvedQuality !== 'fast' && (
                <path d={b.skirtPathD} fill={`url(#${b.gradId})`} />
              )}
              <path
                d={b.pathD}
                fill="none"
                stroke={toRgba(
                  b.bandColor,
                  resolvedStrokeAlpha * (0.7 + b.ratio * 0.45)
                )}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ))}
        </g>
      </svg>
    );
  }

  // variant === 'topographic'
  const gridCols =
    resolvedQuality === 'fast' ? 18 : resolvedQuality === 'balanced' ? 26 : 38;
  const gridRows =
    resolvedQuality === 'fast' ? 10 : resolvedQuality === 'balanced' ? 15 : 22;
  const seedOffset = seededBackdropUnit(resolvedSeed) * 12;
  const topoAmplitude = amplitude !== undefined ? clamp(amplitude, 0.25, 2.5) : 1;

  const isolines = sampleContourIsolines({
    width: canvasWidth,
    height: canvasHeight,
    cols: gridCols,
    rows: gridRows,
    levels: resolvedLevels,
    theta,
    frequency: safeFreq,
    amplitude: topoAmplitude,
    seedOffset,
  });

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      data-contour-variant="topographic"
      data-contour-frozen={freezeMotion ? 'true' : 'false'}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex,
        ...style,
      }}
    >
      <defs>{renderQuietMaskDefs}</defs>
      <g mask={maskAttr}>
        {isolines.map((band) => {
          const t =
            resolvedLevels > 1 ? band.levelIndex / (resolvedLevels - 1) : 0.5;
          const bandColor = samplePaletteColor(palette, t);
          const isIndexContour = band.levelIndex % 2 === 0;
          return (
            <path
              key={`iso-${band.levelIndex}`}
              d={band.pathD}
              fill="none"
              stroke={toRgba(
                bandColor,
                resolvedStrokeAlpha * (isIndexContour ? 1.15 : 0.78)
              )}
              strokeWidth={isIndexContour ? strokeWidth * 1.18 : strokeWidth * 0.86}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
      </g>
    </svg>
  );
};
