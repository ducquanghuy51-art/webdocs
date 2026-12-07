import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../timeline/TimelineContext';
import {toRgba} from '../../kernel/colorUtils';
import {BaseEffectProps} from '../../timeline/useMotionProgress';
import {useSvgId} from '../../kernel/useSvgId';
import {
  computeEdgeFadeOpacity,
  computeQuietZoneAttenuation,
} from './backdropMath';

export type DotGridVariant = 'pattern' | 'ripple' | 'radar' | 'wave-mask';
export type DotGridShape = 'dot' | 'cross' | 'plus' | 'diamond' | 'hex';
export type DotGridRenderMode = 'auto' | 'mask' | 'nodes';

export interface DotGridBackdropProps extends BaseEffectProps {
  variant?: DotGridVariant;
  shape?: DotGridShape;
  /** Rendering strategy ('mask' uses <=12 SVG nodes via SVG pattern + gradient mask; 'nodes' scales individual markers). */
  renderMode?: DotGridRenderMode;
  spacing?: number;
  dotRadius?: number;
  color?: string;
  accentColor?: string;
  origin?: {x: number; y: number};
  unit?: 'percent' | 'px';
  periodFrames?: number;
  periodSec?: number;
  bandWidth?: number;
  /** Softly fades grid markers near viewport edges (0..50% of canvas size). */
  edgeFadePct?: number;
  /** Attenuates grid density in the central focal region (0..0.85). */
  quietCenter?: number;
  zIndex?: number;
}

function renderPatternMarker(
  shape: DotGridShape,
  cx: number,
  cy: number,
  radius: number,
  fillOrStroke: string
): React.ReactNode {
  if (shape === 'dot') {
    return <circle cx={cx} cy={cy} r={radius} fill={fillOrStroke} />;
  }
  if (shape === 'diamond') {
    const r = radius * 1.45;
    return (
      <path
        d={`M ${cx} ${cy - r} L ${cx + r} ${cy} L ${cx} ${cy + r} L ${cx - r} ${cy} Z`}
        fill={fillOrStroke}
      />
    );
  }
  if (shape === 'hex') {
    const r = radius * 1.6;
    const pts = Array.from({length: 6}, (_, k) => {
      const a = (k * Math.PI) / 3;
      return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
    });
    return (
      <path
        d={`M ${pts.join(' L ')} Z`}
        fill="none"
        stroke={fillOrStroke}
        strokeWidth={Math.max(1, radius * 0.65)}
      />
    );
  }
  const arm = radius * (shape === 'plus' ? 2.6 : 2.2);
  return (
    <path
      d={`M ${(cx - arm).toFixed(2)} ${cy.toFixed(2)} H ${(cx + arm).toFixed(2)} M ${cx.toFixed(2)} ${(cy - arm).toFixed(2)} V ${(cy + arm).toFixed(2)}`}
      fill="none"
      stroke={fillOrStroke}
      strokeWidth={Math.max(1, radius * 0.75)}
    />
  );
}

export const DotGridBackdrop: React.FC<DotGridBackdropProps> = ({
  variant = 'pattern',
  shape = 'dot',
  renderMode = 'auto',
  spacing = 64,
  dotRadius = 2,
  color,
  accentColor,
  origin = {x: 50, y: 50},
  unit = 'percent',
  periodFrames,
  periodSec,
  bandWidth = 170,
  edgeFadePct = 0,
  quietCenter = 0,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const patternId = useSvgId('dot-grid-pattern');
  const maskBasePatId = useSvgId('dot-grid-basepat');
  const maskHiPatId = useSvgId('dot-grid-hipat');
  const waveGradId = useSvgId('dot-grid-wavegrad');
  const waveMaskId = useSvgId('dot-grid-wavemask');
  const vignetteGradId = useSvgId('dot-grid-vignette');
  const vignetteMaskId = useSvgId('dot-grid-vigmask');

  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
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
    fallbackFrames: 120,
  });

  if (disabled) {
    return null;
  }

  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled') {
    return null;
  }

  const resolvedBaseColor =
    color ??
    (theme.mode === 'dark'
      ? toRgba(theme.colors.textMuted, 0.26)
      : toRgba(theme.colors.textPrimary, 0.14));
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const safeSpacing = Math.max(24, spacing);
  const safeEdgeFade = Math.max(0, Math.min(50, edgeFadePct));
  const safeQuiet = Math.max(0, Math.min(0.85, quietCenter));

  const effectiveVariant: DotGridVariant =
    resolvedQuality === 'fast' || capabilities.reducedMotion
      ? 'pattern'
      : variant;

  const renderEdgeAndQuietMaskDefs =
    safeEdgeFade > 0.5 || safeQuiet > 0.01 ? (
      <>
        <radialGradient id={vignetteGradId} cx="50%" cy="50%" r="70%">
          <stop
            offset="0%"
            stopColor={theme.colors.textPrimary}
            stopOpacity={Math.max(0.08, 1 - safeQuiet)}
          />
          <stop
            offset={`${Math.max(45, 100 - safeEdgeFade * 1.4).toFixed(1)}%`}
            stopColor={theme.colors.textPrimary}
            stopOpacity={1}
          />
          <stop
            offset="100%"
            stopColor={theme.colors.textPrimary}
            stopOpacity={safeEdgeFade > 0.5 ? 0 : 1}
          />
        </radialGradient>
        <mask id={vignetteMaskId} maskContentUnits="userSpaceOnUse">
          <rect
            x={0}
            y={0}
            width={canvasWidth}
            height={canvasHeight}
            fill={`url(#${vignetteGradId})`}
          />
        </mask>
      </>
    ) : null;

  const wrapMaskAttr =
    safeEdgeFade > 0.5 || safeQuiet > 0.01
      ? `url(#${vignetteMaskId})`
      : undefined;

  if (effectiveVariant === 'pattern') {
    const half = safeSpacing / 2;

    return (
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        data-dot-grid-mode="pattern"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex,
          opacity: clampedIntensity,
          ...style,
        }}
      >
        <defs>
          <pattern
            id={patternId}
            width={safeSpacing}
            height={safeSpacing}
            patternUnits="userSpaceOnUse"
          >
            {renderPatternMarker(shape, half, half, dotRadius, resolvedBaseColor)}
          </pattern>
          {renderEdgeAndQuietMaskDefs}
        </defs>
        <rect
          x={0}
          y={0}
          width={canvasWidth}
          height={canvasHeight}
          fill={`url(#${patternId})`}
          mask={wrapMaskAttr}
        />
      </svg>
    );
  }

  const originX =
    unit === 'percent' ? (origin.x / 100) * canvasWidth : origin.x;
  const originY =
    unit === 'percent' ? (origin.y / 100) * canvasHeight : origin.y;
  const safePeriod = Math.max(1, resolvedPeriod);
  const localFrame =
    isStatic && !hasExplicitFrame
      ? safePeriod * 0.42
      : Math.max(0, frame - resolvedDelay);
  const phase = (localFrame % safePeriod) / safePeriod;

  const maxDist = Math.hypot(
    Math.max(originX, canvasWidth - originX),
    Math.max(originY, canvasHeight - originY)
  );
  const waveRadius = phase * (maxDist + bandWidth);
  const radarX = phase * (canvasWidth + bandWidth * 2) - bandWidth;

  const cols = Math.floor(canvasWidth / safeSpacing);
  const rows = Math.floor(canvasHeight / safeSpacing);
  const totalCells = cols * rows;

  const useMaskEngine =
    renderMode === 'mask' ||
    effectiveVariant === 'wave-mask' ||
    (renderMode === 'auto' &&
      (resolvedQuality !== 'high' || totalCells > 360));

  if (useMaskEngine) {
    const half = safeSpacing / 2;
    const isRadar = effectiveVariant === 'radar';
    const maskLight = toRgba(theme.colors.textPrimary, 1);
    const maskDark = toRgba(theme.colors.textPrimary, 0);

    let waveStopInner = 0;
    let waveStopPeak = 0.5;
    let waveStopOuter = 1;
    let radialOuterR = Math.max(1, maxDist + bandWidth);

    if (isRadar) {
      waveStopInner = Math.max(0, (radarX - bandWidth) / canvasWidth);
      waveStopPeak = Math.max(0, Math.min(1, radarX / canvasWidth));
      waveStopOuter = Math.min(1, (radarX + bandWidth) / canvasWidth);
    } else {
      radialOuterR = Math.max(1, waveRadius + bandWidth);
      waveStopInner = Math.max(0, (waveRadius - bandWidth) / radialOuterR);
      waveStopPeak = Math.max(0, Math.min(1, waveRadius / radialOuterR));
      waveStopOuter = 1;
    }

    return (
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        data-dot-grid-mode="mask"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex,
          opacity: clampedIntensity,
          ...style,
        }}
      >
        <defs>
          <pattern
            id={maskBasePatId}
            width={safeSpacing}
            height={safeSpacing}
            patternUnits="userSpaceOnUse"
          >
            {renderPatternMarker(shape, half, half, dotRadius, resolvedBaseColor)}
          </pattern>
          <pattern
            id={maskHiPatId}
            width={safeSpacing}
            height={safeSpacing}
            patternUnits="userSpaceOnUse"
          >
            {renderPatternMarker(
              shape,
              half,
              half,
              dotRadius * 1.75,
              resolvedAccent
            )}
          </pattern>
          {isRadar ? (
            <linearGradient id={waveGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset={`${(waveStopInner * 100).toFixed(1)}%`} stopColor={maskDark} stopOpacity={0} />
              <stop offset={`${(waveStopPeak * 100).toFixed(1)}%`} stopColor={maskLight} stopOpacity={0.95} />
              <stop offset={`${(waveStopOuter * 100).toFixed(1)}%`} stopColor={maskDark} stopOpacity={0} />
            </linearGradient>
          ) : (
            <radialGradient
              id={waveGradId}
              gradientUnits="userSpaceOnUse"
              cx={originX}
              cy={originY}
              r={radialOuterR}
            >
              <stop offset={`${(waveStopInner * 100).toFixed(1)}%`} stopColor={maskDark} stopOpacity={0} />
              <stop offset={`${(waveStopPeak * 100).toFixed(1)}%`} stopColor={maskLight} stopOpacity={0.95} />
              <stop offset={`${(waveStopOuter * 100).toFixed(1)}%`} stopColor={maskDark} stopOpacity={0} />
            </radialGradient>
          )}
          <mask id={waveMaskId} maskContentUnits="userSpaceOnUse">
            <rect
              x={0}
              y={0}
              width={canvasWidth}
              height={canvasHeight}
              fill={`url(#${waveGradId})`}
            />
          </mask>
          {renderEdgeAndQuietMaskDefs}
        </defs>
        <g mask={wrapMaskAttr}>
          <rect
            x={0}
            y={0}
            width={canvasWidth}
            height={canvasHeight}
            fill={`url(#${maskBasePatId})`}
          />
          <rect
            x={0}
            y={0}
            width={canvasWidth}
            height={canvasHeight}
            fill={`url(#${maskHiPatId})`}
            mask={`url(#${waveMaskId})`}
          />
        </g>
      </svg>
    );
  }

  // Individual node-scaling mode (used explicitly or in quality='high' with spacious spacing)
  const xOffset = (canvasWidth - (cols - 1) * safeSpacing) / 2;
  const yOffset = (canvasHeight - (rows - 1) * safeSpacing) / 2;
  const fadePx = (safeEdgeFade / 100) * Math.min(canvasWidth, canvasHeight);

  const nodes: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const py = yOffset + r * safeSpacing;
    for (let c = 0; c < cols; c++) {
      const px = xOffset + c * safeSpacing;
      const dist =
        effectiveVariant === 'radar'
          ? Math.abs(px - radarX)
          : Math.abs(Math.hypot(px - originX, py - originY) - waveRadius);

      const boost = Math.max(0, 1 - dist / Math.max(1, bandWidth));
      const smoothBoost = boost * boost * (3 - 2 * boost);
      const radius = dotRadius * (1 + smoothBoost * 1.15);
      const isHighlighted = smoothBoost > 0.15;

      const edgeMul =
        fadePx > 0
          ? computeEdgeFadeOpacity(px, py, canvasWidth, canvasHeight, fadePx)
          : 1;
      const quietMul =
        safeQuiet > 0.01
          ? computeQuietZoneAttenuation(px, py, canvasWidth, canvasHeight, safeQuiet)
          : 1;
      const alphaMul = clampedIntensity * edgeMul * quietMul;

      if (alphaMul <= 0.01) {
        continue;
      }

      if (shape === 'dot') {
        nodes.push(
          <circle
            key={`d-${r}-${c}`}
            cx={px}
            cy={py}
            r={radius}
            fill={isHighlighted ? resolvedAccent : resolvedBaseColor}
            fillOpacity={
              isHighlighted ? (0.28 + smoothBoost * 0.65) * alphaMul : alphaMul
            }
          />
        );
      } else {
        const arm = radius * (shape === 'plus' ? 2.5 : 2.1);
        nodes.push(
          <path
            key={`c-${r}-${c}`}
            d={`M ${px - arm} ${py} H ${px + arm} M ${px} ${py - arm} V ${py + arm}`}
            stroke={isHighlighted ? resolvedAccent : resolvedBaseColor}
            strokeWidth={Math.max(1, dotRadius * (0.75 + smoothBoost * 0.6))}
            strokeOpacity={
              isHighlighted ? (0.3 + smoothBoost * 0.65) * alphaMul : alphaMul
            }
          />
        );
      }
    }
  }

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      data-dot-grid-mode="nodes"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex,
        ...style,
      }}
    >
      {nodes}
    </svg>
  );
};
