import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {STAGE_Z_LAYERS, useStageContext} from '../../stage/StageLayout';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../timeline/TimelineContext';
import {getRelativeLuminance, toRgba} from '../../kernel/colorUtils';
import {BaseEffectProps} from '../../timeline/useMotionProgress';
import {useSvgId} from '../../kernel/useSvgId';
import {projectHorizonFloorGrid} from './backdropMath';

export type BlueprintGridVariant = 'graph-paper' | 'polar' | 'horizon-3d';

export interface BlueprintGridBackdropProps extends BaseEffectProps {
  /** Blueprint geometry mode ('graph-paper' dual-scale drafting grid, 'polar' radar circles, or 'horizon-3d' perspective plane). */
  variant?: BlueprintGridVariant;
  /** Major grid cell pitch in px at 1080p reference (default 120). */
  majorStepPx?: number;
  /** Number of minor subdivisions per major cell in 'graph-paper' (default 5). */
  subdivisions?: number;
  /** Polar center or 3D horizon vanishing point in percent (0..100). */
  origin?: {x: number; y: number};
  /** Angular spokes in 'polar' or converging floor radials in 'horizon-3d' (default 12). */
  radialDivisions?: number;
  /** Renders subtle crosshairs at major intersections in 'graph-paper' (default true). */
  showCrosshairs?: boolean;
  /** Enables slow ambient sweep, drift, or horizon travel (default true; frozen under reducedMotion). */
  animated?: boolean;
  periodFrames?: number;
  periodSec?: number;
  /** Edge attenuation strength (0..1, default 0.65) blending grid smoothly into stage background. */
  radialFade?: number;
  color?: string;
  accentColor?: string;
  zIndex?: number;
}

const clamp = (v: number, min: number, max: number): number =>
  !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));

export const BlueprintGridBackdrop: React.FC<BlueprintGridBackdropProps> = ({
  variant = 'graph-paper',
  majorStepPx = 120,
  subdivisions = 5,
  origin,
  radialDivisions = 12,
  showCrosshairs = true,
  animated = true,
  periodFrames,
  periodSec,
  radialFade = 0.65,
  color,
  accentColor,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const minorPatternId = useSvgId('bp-minor');
  const majorPatternId = useSvgId('bp-major');
  const fadeGradId = useSvgId('bp-fade-grad');
  const fadeMaskId = useSvgId('bp-fade-mask');
  const radarGradId = useSvgId('bp-radar-grad');
  const horizonGradId = useSvgId('bp-horizon-grad');

  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const stage = useStageContext();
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

  const freezeMotion =
    !animated ||
    capabilities.reducedMotion ||
    (isStatic && !hasExplicitFrame) ||
    resolvedQuality === 'fast';

  const safePeriod = Math.max(1, resolvedPeriod);
  const localFrame = Math.max(0, frame - resolvedDelay);
  const loopPhase = freezeMotion
    ? 0
    : (((localFrame % safePeriod) + safePeriod) % safePeriod) / safePeriod;
  const theta = loopPhase * Math.PI * 2;

  const bgLuminance = getRelativeLuminance(theme.colors.background);
  const isVeryDark = theme.mode === 'dark' && bgLuminance < 0.015;
  const isWarmLight = theme.mode === 'light' && bgLuminance < 0.96;

  const majorBaseColor =
    color ??
    (theme.mode === 'dark'
      ? theme.colors.textMuted
      : isWarmLight
        ? theme.colors.accent
        : theme.colors.textPrimary);
  const resolvedAccent = accentColor ?? theme.colors.accent;

  const majorAlpha =
    (isVeryDark ? 0.18 : theme.mode === 'dark' ? 0.17 : isWarmLight ? 0.12 : 0.1) *
    clampedIntensity;
  const minorAlpha = majorAlpha * 0.42;

  const majorStroke = toRgba(majorBaseColor, majorAlpha);
  const minorStroke = toRgba(
    isWarmLight ? theme.colors.textMuted : majorBaseColor,
    minorAlpha
  );
  const crosshairStroke = toRgba(resolvedAccent, majorAlpha * 1.35);

  // Maintain consistent visual pitch across 16:9, 9:16, 1:1, and 4K stages
  const densityScale = clamp(stage.scaleFrom1080p || 1, 0.75, 1.25);
  const safeMajor = Math.max(48, majorStepPx * densityScale);
  const safeSubs = Math.max(2, Math.min(10, Math.round(subdivisions)));
  const minorStep = safeMajor / safeSubs;

  const safeRadialFade = clamp(radialFade, 0, 1);
  const fadeMaskUrl = safeRadialFade > 0.02 ? `url(#${fadeMaskId})` : undefined;

  const renderFadeDefs =
    safeRadialFade > 0.02 ? (
      <>
        <radialGradient id={fadeGradId} cx="50%" cy="50%" r="68%">
          <stop
            offset="0%"
            stopColor={theme.colors.textPrimary}
            stopOpacity={1}
          />
          <stop
            offset={`${(100 - safeRadialFade * 42).toFixed(1)}%`}
            stopColor={theme.colors.textPrimary}
            stopOpacity={0.88}
          />
          <stop
            offset="100%"
            stopColor={theme.colors.textPrimary}
            stopOpacity={Math.max(0.05, 1 - safeRadialFade)}
          />
        </radialGradient>
        <mask id={fadeMaskId} maskContentUnits="userSpaceOnUse">
          <rect
            x={0}
            y={0}
            width={canvasWidth}
            height={canvasHeight}
            fill={`url(#${fadeGradId})`}
          />
        </mask>
      </>
    ) : null;

  if (variant === 'graph-paper') {
    const panX = freezeMotion ? 0 : loopPhase * safeMajor;
    const panY = freezeMotion ? 0 : loopPhase * safeMajor * 0.5;
    const patternTransform =
      panX !== 0 || panY !== 0
        ? `translate(${panX.toFixed(2)} ${panY.toFixed(2)})`
        : undefined;
    const arm = Math.min(7, Math.max(3, safeMajor * 0.045));

    return (
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        data-blueprint-variant="graph-paper"
        data-blueprint-frozen={freezeMotion ? 'true' : 'false'}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex,
          ...style,
        }}
      >
        <defs>
          <pattern
            id={minorPatternId}
            width={minorStep}
            height={minorStep}
            patternUnits="userSpaceOnUse"
            patternTransform={patternTransform}
          >
            <path
              d={`M ${minorStep.toFixed(2)} 0 L 0 0 0 ${minorStep.toFixed(2)}`}
              fill="none"
              stroke={minorStroke}
              strokeWidth={0.75}
            />
          </pattern>
          <pattern
            id={majorPatternId}
            width={safeMajor}
            height={safeMajor}
            patternUnits="userSpaceOnUse"
            patternTransform={patternTransform}
          >
            <path
              d={`M ${safeMajor.toFixed(2)} 0 L 0 0 0 ${safeMajor.toFixed(2)}`}
              fill="none"
              stroke={majorStroke}
              strokeWidth={1.25}
            />
            {showCrosshairs && resolvedQuality !== 'fast' && (
              <path
                d={`M 0 ${arm.toFixed(1)} V 0 H ${arm.toFixed(1)} M ${(safeMajor - arm).toFixed(1)} 0 H ${safeMajor.toFixed(1)}`}
                fill="none"
                stroke={crosshairStroke}
                strokeWidth={1.4}
              />
            )}
          </pattern>
          {renderFadeDefs}
        </defs>
        <g mask={fadeMaskUrl}>
          {resolvedQuality !== 'fast' && (
            <rect
              x={0}
              y={0}
              width={canvasWidth}
              height={canvasHeight}
              fill={`url(#${minorPatternId})`}
            />
          )}
          <rect
            x={0}
            y={0}
            width={canvasWidth}
            height={canvasHeight}
            fill={`url(#${majorPatternId})`}
          />
        </g>
      </svg>
    );
  }

  if (variant === 'polar') {
    const resolvedOrigin = origin ?? {x: 50, y: stage.isPortrait ? 44 : 50};
    const cx = (clamp(resolvedOrigin.x, 0, 100) / 100) * canvasWidth;
    const cy = (clamp(resolvedOrigin.y, 0, 100) / 100) * canvasHeight;
    const maxRadius = Math.hypot(
      Math.max(cx, canvasWidth - cx),
      Math.max(cy, canvasHeight - cy)
    );
    const ringCount = Math.max(
      3,
      Math.min(
        resolvedQuality === 'fast' ? 5 : 10,
        Math.ceil(maxRadius / safeMajor)
      )
    );
    const spokeCap =
      resolvedQuality === 'fast' ? 8 : resolvedQuality === 'balanced' ? 16 : 24;
    const spokes = Math.max(4, Math.min(spokeCap, Math.round(radialDivisions)));

    const sweepArcSpan = Math.PI * 0.28;
    const sweepEndAngle = theta;
    const sweepStartAngle = theta - sweepArcSpan;
    const sweepR = maxRadius * 0.92;
    const x1 = cx + Math.cos(sweepStartAngle) * sweepR;
    const y1 = cy + Math.sin(sweepStartAngle) * sweepR;
    const x2 = cx + Math.cos(sweepEndAngle) * sweepR;
    const y2 = cy + Math.sin(sweepEndAngle) * sweepR;
    const sweepPathD = `M ${cx.toFixed(1)} ${cy.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${sweepR.toFixed(1)} ${sweepR.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;

    return (
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        data-blueprint-variant="polar"
        data-blueprint-frozen={freezeMotion ? 'true' : 'false'}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex,
          ...style,
        }}
      >
        <defs>
          <radialGradient
            id={radarGradId}
            gradientUnits="userSpaceOnUse"
            cx={cx}
            cy={cy}
            r={sweepR}
          >
            <stop offset="0%" stopColor={resolvedAccent} stopOpacity={0.22 * clampedIntensity} />
            <stop offset="65%" stopColor={resolvedAccent} stopOpacity={0.08 * clampedIntensity} />
            <stop offset="100%" stopColor={resolvedAccent} stopOpacity={0} />
          </radialGradient>
          {renderFadeDefs}
        </defs>
        <g mask={fadeMaskUrl}>
          {Array.from({length: ringCount}, (_, idx) => {
            const r = (idx + 1) * safeMajor;
            const isMajor = (idx + 1) % 2 === 0;
            return (
              <circle
                key={`polar-r-${idx}`}
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke={isMajor ? majorStroke : minorStroke}
                strokeWidth={isMajor ? 1.2 : 0.85}
                strokeDasharray={isMajor ? undefined : '4 6'}
              />
            );
          })}
          {Array.from({length: spokes}, (_, idx) => {
            const angle = (idx / spokes) * Math.PI * 2;
            const tx = cx + Math.cos(angle) * maxRadius;
            const ty = cy + Math.sin(angle) * maxRadius;
            const isCardinal = idx % Math.max(1, Math.round(spokes / 4)) === 0;
            return (
              <line
                key={`polar-s-${idx}`}
                x1={cx}
                y1={cy}
                x2={tx}
                y2={ty}
                stroke={isCardinal ? majorStroke : minorStroke}
                strokeWidth={isCardinal ? 1.25 : 0.75}
              />
            );
          })}
          {showCrosshairs && (
            <path
              d={`M ${(cx - 12).toFixed(1)} ${cy.toFixed(1)} H ${(cx + 12).toFixed(1)} M ${cx.toFixed(1)} ${(cy - 12).toFixed(1)} V ${(cy + 12).toFixed(1)}`}
              fill="none"
              stroke={crosshairStroke}
              strokeWidth={1.5}
            />
          )}
          {!freezeMotion && (
            <g>
              <path d={sweepPathD} fill={`url(#${radarGradId})`} />
              <line
                x1={cx}
                y1={cy}
                x2={x2}
                y2={y2}
                stroke={toRgba(resolvedAccent, majorAlpha * 1.9)}
                strokeWidth={1.5}
              />
            </g>
          )}
        </g>
      </svg>
    );
  }

  // variant === 'horizon-3d'
  const resolvedOrigin = origin ?? {x: 50, y: stage.isPortrait ? 36 : 42};
  const vanishXRatio = clamp(resolvedOrigin.x, 10, 90) / 100;
  const horizonYRatio = clamp(resolvedOrigin.y, 15, 78) / 100;

  const grid = projectHorizonFloorGrid({
    width: canvasWidth,
    height: canvasHeight,
    vanishXRatio,
    horizonYRatio,
    travelPhase: freezeMotion ? 0.25 : loopPhase,
    radialCount:
      resolvedQuality === 'fast'
        ? Math.min(10, radialDivisions)
        : Math.min(28, Math.max(6, radialDivisions)),
    horizontalCount: resolvedQuality === 'fast' ? 8 : 14,
  });

  const glowAlpha =
    (theme.mode === 'dark' ? 0.24 : 0.14) * clampedIntensity;

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      data-blueprint-variant="horizon-3d"
      data-blueprint-frozen={freezeMotion ? 'true' : 'false'}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex,
        ...style,
      }}
    >
      <defs>
        <linearGradient id={horizonGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={resolvedAccent} stopOpacity={glowAlpha} />
          <stop offset="35%" stopColor={resolvedAccent} stopOpacity={glowAlpha * 0.22} />
          <stop offset="100%" stopColor={resolvedAccent} stopOpacity={0} />
        </linearGradient>
        {renderFadeDefs}
      </defs>
      <g mask={fadeMaskUrl}>
        <rect
          x={0}
          y={grid.horizonY}
          width={canvasWidth}
          height={Math.max(1, canvasHeight - grid.horizonY)}
          fill={`url(#${horizonGradId})`}
        />
        {grid.radialLines.map((ln, idx) => (
          <line
            key={`h3-r-${idx}`}
            x1={ln.x1}
            y1={ln.y1}
            x2={ln.x2}
            y2={ln.y2}
            stroke={majorStroke}
            strokeWidth={1}
          />
        ))}
        {grid.horizontalLines.map((hl, idx) => (
          <line
            key={`h3-h-${idx}`}
            x1={0}
            y1={hl.y}
            x2={canvasWidth}
            y2={hl.y}
            stroke={majorStroke}
            strokeOpacity={hl.opacity}
            strokeWidth={1.1}
          />
        ))}
        <line
          x1={0}
          y1={grid.horizonY}
          x2={canvasWidth}
          y2={grid.horizonY}
          stroke={toRgba(resolvedAccent, majorAlpha * 1.85)}
          strokeWidth={1.6}
        />
        {showCrosshairs && (
          <circle
            cx={grid.vanishX}
            cy={grid.horizonY}
            r={3.5}
            fill={resolvedAccent}
            fillOpacity={majorAlpha * 2.2}
          />
        )}
      </g>
    </svg>
  );
};
