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
import {getRelativeLuminance, toRgba} from '../../kernel/colorUtils';
import {BaseEffectProps} from '../../timeline/useMotionProgress';
import {useSvgId} from '../../kernel/useSvgId';
import {
  buildConstellationNetwork,
  traceAmbientFlowStreams,
} from './backdropMath';

export type ConstellationVariant = 'network' | 'flow-streams';

export interface ConstellationBackdropProps extends BaseEffectProps {
  /** Visualization mode ('network' dynamic node-link constellation or 'flow-streams' RK2 curl streamlines). */
  variant?: ConstellationVariant;
  /** Node or streamline count (strictly capped by RenderCapabilities.quality). */
  count?: number;
  /** Proximity threshold in px at 1080p reference for connecting network nodes (default 210). */
  connectRadiusPx?: number;
  /** Attenuates central focal area (0..0.85, default 0.45) to preserve foreground contrast. */
  quietCenter?: number;
  periodFrames?: number;
  periodSec?: number;
  speed?: number;
  nodeColor?: string;
  lineColor?: string;
  accentColor?: string;
  /** Enables subtle traveling pulse highlights along edges or curl streamlines (disabled in 'fast' or reducedMotion). */
  showPulse?: boolean;
  zIndex?: number;
}

const clamp = (v: number, min: number, max: number): number =>
  !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));

export const ConstellationBackdrop: React.FC<ConstellationBackdropProps> = ({
  variant = 'network',
  count,
  connectRadiusPx = 210,
  quietCenter = 0.45,
  periodFrames,
  periodSec,
  speed = 1,
  nodeColor,
  lineColor,
  accentColor,
  showPulse = true,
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
  const quietGradId = useSvgId('cs-quiet-grad');
  const quietMaskId = useSvgId('cs-quiet-mask');

  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedSeed = useDeterministicSeed(seed, 'constellation');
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
    capabilities.reducedMotion || (isStatic && !hasExplicitFrame);
  const safePeriod = Math.max(1, resolvedPeriod);
  const localFrame = Math.max(0, frame - resolvedDelay) * speed;
  const loopPhase = freezeMotion
    ? 0.12
    : (((localFrame % safePeriod) + safePeriod) % safePeriod) / safePeriod;
  const theta = loopPhase * Math.PI * 2;

  const areaRatio = clamp(
    Math.sqrt((canvasWidth * canvasHeight) / (1920 * 1080)),
    0.65,
    1.35
  );

  const bgLuminance = getRelativeLuminance(theme.colors.background);
  const isVeryDark = theme.mode === 'dark' && bgLuminance < 0.015;
  const baseNodeAlpha =
    (isVeryDark ? 0.55 : theme.mode === 'dark' ? 0.45 : bgLuminance > 0.92 ? 0.28 : 0.32) *
    clampedIntensity;
  const baseLineAlpha =
    (isVeryDark ? 0.24 : theme.mode === 'dark' ? 0.22 : bgLuminance > 0.92 ? 0.12 : 0.14) *
    clampedIntensity;

  const resolvedNodeColor =
    nodeColor ??
    (theme.mode === 'dark' ? theme.colors.textSecondary : theme.colors.textPrimary);
  const resolvedLineColor = lineColor ?? theme.colors.accent;
  const resolvedAccent = accentColor ?? theme.colors.accent;

  const safeQuiet = clamp(quietCenter, 0, 0.85);
  const pulseActive = showPulse && !freezeMotion && resolvedQuality !== 'fast';

  if (variant === 'flow-streams') {
    const streamCap =
      resolvedQuality === 'fast' ? 12 : resolvedQuality === 'balanced' ? 20 : 32;
    const defaultStreams =
      resolvedQuality === 'fast' ? 10 : resolvedQuality === 'balanced' ? 20 : 30;
    const requested = count ?? Math.round(defaultStreams * areaRatio);
    const resolvedStreamCount = Math.max(1, Math.min(streamCap, requested));

    const streams = traceAmbientFlowStreams({
      width: canvasWidth,
      height: canvasHeight,
      count: resolvedStreamCount,
      steps: resolvedQuality === 'high' ? 30 : 22,
      stepLengthPx: 22 * areaRatio,
      theta,
      seedPrefix: resolvedSeed,
    });

    const maskAttr = safeQuiet > 0.01 ? `url(#${quietMaskId})` : undefined;

    return (
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        data-constellation-variant="flow-streams"
        data-constellation-frozen={freezeMotion ? 'true' : 'false'}
        data-constellation-nodes={streams.length}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex,
          ...style,
        }}
      >
        {safeQuiet > 0.01 && (
          <defs>
            <radialGradient id={quietGradId} cx="50%" cy="50%" r="56%">
              <stop
                offset="0%"
                stopColor={theme.colors.textPrimary}
                stopOpacity={Math.max(0.08, 1 - safeQuiet)}
              />
              <stop
                offset="58%"
                stopColor={theme.colors.textPrimary}
                stopOpacity={Math.max(0.32, 1 - safeQuiet * 0.35)}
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
          </defs>
        )}
        <g mask={maskAttr}>
          {streams.map((stream, idx) => {
            const dashTravel = -((loopPhase + stream.phaseOffset) * 260);
            return (
              <g key={stream.id}>
                <path
                  d={stream.pathD}
                  fill="none"
                  stroke={toRgba(resolvedLineColor, baseLineAlpha * 0.9)}
                  strokeWidth={1.35}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {pulseActive && idx % 2 === 0 && (
                  <path
                    d={stream.pathD}
                    fill="none"
                    stroke={toRgba(resolvedAccent, baseNodeAlpha * 0.85)}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="24 140"
                    strokeDashoffset={dashTravel.toFixed(1)}
                  />
                )}
              </g>
            );
          })}
        </g>
      </svg>
    );
  }

  // variant === 'network'
  const nodeCap =
    resolvedQuality === 'fast' ? 14 : resolvedQuality === 'balanced' ? 26 : 42;
  const defaultNodes =
    resolvedQuality === 'fast' ? 12 : resolvedQuality === 'balanced' ? 24 : 36;
  const requestedNodes = count ?? Math.round(defaultNodes * areaRatio);
  const resolvedNodeCount = Math.max(0, Math.min(nodeCap, requestedNodes));
  const scaledConnectRadius = Math.max(32, connectRadiusPx * areaRatio);

  const network = buildConstellationNetwork({
    width: canvasWidth,
    height: canvasHeight,
    count: resolvedNodeCount,
    theta,
    connectRadiusPx: scaledConnectRadius,
    quietStrength: safeQuiet,
    marginPx: 48 * areaRatio,
    seedPrefix: resolvedSeed,
  });

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      data-constellation-variant="network"
      data-constellation-frozen={freezeMotion ? 'true' : 'false'}
      data-constellation-nodes={network.nodes.length}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex,
        ...style,
      }}
    >
      {network.edges.map((edge, idx) => {
        const isHighlighted = pulseActive && idx % 5 === 0;
        return (
          <line
            key={edge.id}
            x1={edge.x1.toFixed(2)}
            y1={edge.y1.toFixed(2)}
            x2={edge.x2.toFixed(2)}
            y2={edge.y2.toFixed(2)}
            stroke={isHighlighted ? resolvedAccent : resolvedLineColor}
            strokeOpacity={
              edge.opacity * baseLineAlpha * (isHighlighted ? 1.45 : 1)
            }
            strokeWidth={isHighlighted ? 1.4 : 1.05}
          />
        );
      })}
      {network.nodes.map((node, idx) => {
        const isHub = idx % 5 === 0;
        const pulseWave = pulseActive
          ? 0.5 + 0.5 * Math.sin(theta * 2 + idx * 0.9)
          : 0;
        return (
          <g key={node.id}>
            {isHub && pulseActive && (
              <circle
                cx={node.x.toFixed(2)}
                cy={node.y.toFixed(2)}
                r={(node.radius * (2.2 + pulseWave * 1.4)).toFixed(2)}
                fill="none"
                stroke={resolvedAccent}
                strokeOpacity={node.opacity * baseLineAlpha * (0.9 - pulseWave * 0.5)}
                strokeWidth={1.1}
              />
            )}
            <circle
              cx={node.x.toFixed(2)}
              cy={node.y.toFixed(2)}
              r={node.radius.toFixed(2)}
              fill={isHub ? resolvedAccent : resolvedNodeColor}
              fillOpacity={node.opacity * baseNodeAlpha}
            />
          </g>
        );
      })}
    </svg>
  );
};
