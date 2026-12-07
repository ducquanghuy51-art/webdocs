var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {useDeterministicSeed} from '../../runtime/SeedContext';\r
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import {getRelativeLuminance, toRgba} from '../../kernel/colorUtils';\r
import {BaseEffectProps} from '../../timeline/useMotionProgress';\r
import {useSvgId} from '../../kernel/useSvgId';\r
import {\r
  buildConstellationNetwork,\r
  traceAmbientFlowStreams,\r
} from './backdropMath';\r
\r
export type ConstellationVariant = 'network' | 'flow-streams';\r
\r
export interface ConstellationBackdropProps extends BaseEffectProps {\r
  /** Visualization mode ('network' dynamic node-link constellation or 'flow-streams' RK2 curl streamlines). */\r
  variant?: ConstellationVariant;\r
  /** Node or streamline count (strictly capped by RenderCapabilities.quality). */\r
  count?: number;\r
  /** Proximity threshold in px at 1080p reference for connecting network nodes (default 210). */\r
  connectRadiusPx?: number;\r
  /** Attenuates central focal area (0..0.85, default 0.45) to preserve foreground contrast. */\r
  quietCenter?: number;\r
  periodFrames?: number;\r
  periodSec?: number;\r
  speed?: number;\r
  nodeColor?: string;\r
  lineColor?: string;\r
  accentColor?: string;\r
  /** Enables subtle traveling pulse highlights along edges or curl streamlines (disabled in 'fast' or reducedMotion). */\r
  showPulse?: boolean;\r
  zIndex?: number;\r
}\r
\r
const clamp = (v: number, min: number, max: number): number =>\r
  !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));\r
\r
export const ConstellationBackdrop: React.FC<ConstellationBackdropProps> = ({\r
  variant = 'network',\r
  count,\r
  connectRadiusPx = 210,\r
  quietCenter = 0.45,\r
  periodFrames,\r
  periodSec,\r
  speed = 1,\r
  nodeColor,\r
  lineColor,\r
  accentColor,\r
  showPulse = true,\r
  zIndex = STAGE_Z_LAYERS.backdrop,\r
  delayFrames,\r
  delaySec,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  seed,\r
  style,\r
}) => {\r
  const quietGradId = useSvgId('cs-quiet-grad');\r
  const quietMaskId = useSvgId('cs-quiet-mask');\r
\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const resolvedSeed = useDeterministicSeed(seed, 'constellation');\r
  const frame = useSafeFrame();\r
  const {\r
    width: canvasWidth,\r
    height: canvasHeight,\r
    fps,\r
    isStatic,\r
    hasExplicitFrame,\r
  } = useSafeVideoConfig();\r
\r
  const resolvedQuality = quality ?? capabilities.quality;\r
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;\r
\r
  const resolvedDelay = resolveTimingFrames({\r
    frames: delayFrames,\r
    seconds: delaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
  const resolvedPeriod = resolveTimingFrames({\r
    frames: periodFrames,\r
    seconds: periodSec,\r
    fps,\r
    fallbackFrames: 240,\r
  });\r
\r
  if (disabled) {\r
    return null;\r
  }\r
\r
  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled') {\r
    return null;\r
  }\r
\r
  const clampedIntensity = clamp(intensity, 0, 1);\r
  if (clampedIntensity <= 0.001) {\r
    return null;\r
  }\r
\r
  const freezeMotion =\r
    capabilities.reducedMotion || (isStatic && !hasExplicitFrame);\r
  const safePeriod = Math.max(1, resolvedPeriod);\r
  const localFrame = Math.max(0, frame - resolvedDelay) * speed;\r
  const loopPhase = freezeMotion\r
    ? 0.12\r
    : (((localFrame % safePeriod) + safePeriod) % safePeriod) / safePeriod;\r
  const theta = loopPhase * Math.PI * 2;\r
\r
  const areaRatio = clamp(\r
    Math.sqrt((canvasWidth * canvasHeight) / (1920 * 1080)),\r
    0.65,\r
    1.35\r
  );\r
\r
  const bgLuminance = getRelativeLuminance(theme.colors.background);\r
  const isVeryDark = theme.mode === 'dark' && bgLuminance < 0.015;\r
  const baseNodeAlpha =\r
    (isVeryDark ? 0.55 : theme.mode === 'dark' ? 0.45 : bgLuminance > 0.92 ? 0.28 : 0.32) *\r
    clampedIntensity;\r
  const baseLineAlpha =\r
    (isVeryDark ? 0.24 : theme.mode === 'dark' ? 0.22 : bgLuminance > 0.92 ? 0.12 : 0.14) *\r
    clampedIntensity;\r
\r
  const resolvedNodeColor =\r
    nodeColor ??\r
    (theme.mode === 'dark' ? theme.colors.textSecondary : theme.colors.textPrimary);\r
  const resolvedLineColor = lineColor ?? theme.colors.accent;\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
\r
  const safeQuiet = clamp(quietCenter, 0, 0.85);\r
  const pulseActive = showPulse && !freezeMotion && resolvedQuality !== 'fast';\r
\r
  if (variant === 'flow-streams') {\r
    const streamCap =\r
      resolvedQuality === 'fast' ? 12 : resolvedQuality === 'balanced' ? 20 : 32;\r
    const defaultStreams =\r
      resolvedQuality === 'fast' ? 10 : resolvedQuality === 'balanced' ? 20 : 30;\r
    const requested = count ?? Math.round(defaultStreams * areaRatio);\r
    const resolvedStreamCount = Math.max(1, Math.min(streamCap, requested));\r
\r
    const streams = traceAmbientFlowStreams({\r
      width: canvasWidth,\r
      height: canvasHeight,\r
      count: resolvedStreamCount,\r
      steps: resolvedQuality === 'high' ? 30 : 22,\r
      stepLengthPx: 22 * areaRatio,\r
      theta,\r
      seedPrefix: resolvedSeed,\r
    });\r
\r
    const maskAttr = safeQuiet > 0.01 ? \`url(#\${quietMaskId})\` : undefined;\r
\r
    return (\r
      <svg\r
        width="100%"\r
        height="100%"\r
        viewBox={\`0 0 \${canvasWidth} \${canvasHeight}\`}\r
        preserveAspectRatio="none"\r
        aria-hidden="true"\r
        data-constellation-variant="flow-streams"\r
        data-constellation-frozen={freezeMotion ? 'true' : 'false'}\r
        data-constellation-nodes={streams.length}\r
        style={{\r
          position: 'absolute',\r
          inset: 0,\r
          pointerEvents: 'none',\r
          zIndex,\r
          ...style,\r
        }}\r
      >\r
        {safeQuiet > 0.01 && (\r
          <defs>\r
            <radialGradient id={quietGradId} cx="50%" cy="50%" r="56%">\r
              <stop\r
                offset="0%"\r
                stopColor={theme.colors.textPrimary}\r
                stopOpacity={Math.max(0.08, 1 - safeQuiet)}\r
              />\r
              <stop\r
                offset="58%"\r
                stopColor={theme.colors.textPrimary}\r
                stopOpacity={Math.max(0.32, 1 - safeQuiet * 0.35)}\r
              />\r
              <stop\r
                offset="100%"\r
                stopColor={theme.colors.textPrimary}\r
                stopOpacity={1}\r
              />\r
            </radialGradient>\r
            <mask id={quietMaskId} maskContentUnits="userSpaceOnUse">\r
              <rect\r
                x={0}\r
                y={0}\r
                width={canvasWidth}\r
                height={canvasHeight}\r
                fill={\`url(#\${quietGradId})\`}\r
              />\r
            </mask>\r
          </defs>\r
        )}\r
        <g mask={maskAttr}>\r
          {streams.map((stream, idx) => {\r
            const dashTravel = -((loopPhase + stream.phaseOffset) * 260);\r
            return (\r
              <g key={stream.id}>\r
                <path\r
                  d={stream.pathD}\r
                  fill="none"\r
                  stroke={toRgba(resolvedLineColor, baseLineAlpha * 0.9)}\r
                  strokeWidth={1.35}\r
                  strokeLinecap="round"\r
                  strokeLinejoin="round"\r
                />\r
                {pulseActive && idx % 2 === 0 && (\r
                  <path\r
                    d={stream.pathD}\r
                    fill="none"\r
                    stroke={toRgba(resolvedAccent, baseNodeAlpha * 0.85)}\r
                    strokeWidth={2}\r
                    strokeLinecap="round"\r
                    strokeLinejoin="round"\r
                    strokeDasharray="24 140"\r
                    strokeDashoffset={dashTravel.toFixed(1)}\r
                  />\r
                )}\r
              </g>\r
            );\r
          })}\r
        </g>\r
      </svg>\r
    );\r
  }\r
\r
  // variant === 'network'\r
  const nodeCap =\r
    resolvedQuality === 'fast' ? 14 : resolvedQuality === 'balanced' ? 26 : 42;\r
  const defaultNodes =\r
    resolvedQuality === 'fast' ? 12 : resolvedQuality === 'balanced' ? 24 : 36;\r
  const requestedNodes = count ?? Math.round(defaultNodes * areaRatio);\r
  const resolvedNodeCount = Math.max(0, Math.min(nodeCap, requestedNodes));\r
  const scaledConnectRadius = Math.max(32, connectRadiusPx * areaRatio);\r
\r
  const network = buildConstellationNetwork({\r
    width: canvasWidth,\r
    height: canvasHeight,\r
    count: resolvedNodeCount,\r
    theta,\r
    connectRadiusPx: scaledConnectRadius,\r
    quietStrength: safeQuiet,\r
    marginPx: 48 * areaRatio,\r
    seedPrefix: resolvedSeed,\r
  });\r
\r
  return (\r
    <svg\r
      width="100%"\r
      height="100%"\r
      viewBox={\`0 0 \${canvasWidth} \${canvasHeight}\`}\r
      preserveAspectRatio="none"\r
      aria-hidden="true"\r
      data-constellation-variant="network"\r
      data-constellation-frozen={freezeMotion ? 'true' : 'false'}\r
      data-constellation-nodes={network.nodes.length}\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        pointerEvents: 'none',\r
        zIndex,\r
        ...style,\r
      }}\r
    >\r
      {network.edges.map((edge, idx) => {\r
        const isHighlighted = pulseActive && idx % 5 === 0;\r
        return (\r
          <line\r
            key={edge.id}\r
            x1={edge.x1.toFixed(2)}\r
            y1={edge.y1.toFixed(2)}\r
            x2={edge.x2.toFixed(2)}\r
            y2={edge.y2.toFixed(2)}\r
            stroke={isHighlighted ? resolvedAccent : resolvedLineColor}\r
            strokeOpacity={\r
              edge.opacity * baseLineAlpha * (isHighlighted ? 1.45 : 1)\r
            }\r
            strokeWidth={isHighlighted ? 1.4 : 1.05}\r
          />\r
        );\r
      })}\r
      {network.nodes.map((node, idx) => {\r
        const isHub = idx % 5 === 0;\r
        const pulseWave = pulseActive\r
          ? 0.5 + 0.5 * Math.sin(theta * 2 + idx * 0.9)\r
          : 0;\r
        return (\r
          <g key={node.id}>\r
            {isHub && pulseActive && (\r
              <circle\r
                cx={node.x.toFixed(2)}\r
                cy={node.y.toFixed(2)}\r
                r={(node.radius * (2.2 + pulseWave * 1.4)).toFixed(2)}\r
                fill="none"\r
                stroke={resolvedAccent}\r
                strokeOpacity={node.opacity * baseLineAlpha * (0.9 - pulseWave * 0.5)}\r
                strokeWidth={1.1}\r
              />\r
            )}\r
            <circle\r
              cx={node.x.toFixed(2)}\r
              cy={node.y.toFixed(2)}\r
              r={node.radius.toFixed(2)}\r
              fill={isHub ? resolvedAccent : resolvedNodeColor}\r
              fillOpacity={node.opacity * baseNodeAlpha}\r
            />\r
          </g>\r
        );\r
      })}\r
    </svg>\r
  );\r
};\r
`;export{e as default};