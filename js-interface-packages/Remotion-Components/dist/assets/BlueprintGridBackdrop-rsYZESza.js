var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {STAGE_Z_LAYERS, useStageContext} from '../../stage/StageLayout';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import {getRelativeLuminance, toRgba} from '../../kernel/colorUtils';\r
import {BaseEffectProps} from '../../timeline/useMotionProgress';\r
import {useSvgId} from '../../kernel/useSvgId';\r
import {projectHorizonFloorGrid} from './backdropMath';\r
\r
export type BlueprintGridVariant = 'graph-paper' | 'polar' | 'horizon-3d';\r
\r
export interface BlueprintGridBackdropProps extends BaseEffectProps {\r
  /** Blueprint geometry mode ('graph-paper' dual-scale drafting grid, 'polar' radar circles, or 'horizon-3d' perspective plane). */\r
  variant?: BlueprintGridVariant;\r
  /** Major grid cell pitch in px at 1080p reference (default 120). */\r
  majorStepPx?: number;\r
  /** Number of minor subdivisions per major cell in 'graph-paper' (default 5). */\r
  subdivisions?: number;\r
  /** Polar center or 3D horizon vanishing point in percent (0..100). */\r
  origin?: {x: number; y: number};\r
  /** Angular spokes in 'polar' or converging floor radials in 'horizon-3d' (default 12). */\r
  radialDivisions?: number;\r
  /** Renders subtle crosshairs at major intersections in 'graph-paper' (default true). */\r
  showCrosshairs?: boolean;\r
  /** Enables slow ambient sweep, drift, or horizon travel (default true; frozen under reducedMotion). */\r
  animated?: boolean;\r
  periodFrames?: number;\r
  periodSec?: number;\r
  /** Edge attenuation strength (0..1, default 0.65) blending grid smoothly into stage background. */\r
  radialFade?: number;\r
  color?: string;\r
  accentColor?: string;\r
  zIndex?: number;\r
}\r
\r
const clamp = (v: number, min: number, max: number): number =>\r
  !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));\r
\r
export const BlueprintGridBackdrop: React.FC<BlueprintGridBackdropProps> = ({\r
  variant = 'graph-paper',\r
  majorStepPx = 120,\r
  subdivisions = 5,\r
  origin,\r
  radialDivisions = 12,\r
  showCrosshairs = true,\r
  animated = true,\r
  periodFrames,\r
  periodSec,\r
  radialFade = 0.65,\r
  color,\r
  accentColor,\r
  zIndex = STAGE_Z_LAYERS.backdrop,\r
  delayFrames,\r
  delaySec,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const minorPatternId = useSvgId('bp-minor');\r
  const majorPatternId = useSvgId('bp-major');\r
  const fadeGradId = useSvgId('bp-fade-grad');\r
  const fadeMaskId = useSvgId('bp-fade-mask');\r
  const radarGradId = useSvgId('bp-radar-grad');\r
  const horizonGradId = useSvgId('bp-horizon-grad');\r
\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const stage = useStageContext();\r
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
    !animated ||\r
    capabilities.reducedMotion ||\r
    (isStatic && !hasExplicitFrame) ||\r
    resolvedQuality === 'fast';\r
\r
  const safePeriod = Math.max(1, resolvedPeriod);\r
  const localFrame = Math.max(0, frame - resolvedDelay);\r
  const loopPhase = freezeMotion\r
    ? 0\r
    : (((localFrame % safePeriod) + safePeriod) % safePeriod) / safePeriod;\r
  const theta = loopPhase * Math.PI * 2;\r
\r
  const bgLuminance = getRelativeLuminance(theme.colors.background);\r
  const isVeryDark = theme.mode === 'dark' && bgLuminance < 0.015;\r
  const isWarmLight = theme.mode === 'light' && bgLuminance < 0.96;\r
\r
  const majorBaseColor =\r
    color ??\r
    (theme.mode === 'dark'\r
      ? theme.colors.textMuted\r
      : isWarmLight\r
        ? theme.colors.accent\r
        : theme.colors.textPrimary);\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
\r
  const majorAlpha =\r
    (isVeryDark ? 0.18 : theme.mode === 'dark' ? 0.17 : isWarmLight ? 0.12 : 0.1) *\r
    clampedIntensity;\r
  const minorAlpha = majorAlpha * 0.42;\r
\r
  const majorStroke = toRgba(majorBaseColor, majorAlpha);\r
  const minorStroke = toRgba(\r
    isWarmLight ? theme.colors.textMuted : majorBaseColor,\r
    minorAlpha\r
  );\r
  const crosshairStroke = toRgba(resolvedAccent, majorAlpha * 1.35);\r
\r
  // Maintain consistent visual pitch across 16:9, 9:16, 1:1, and 4K stages\r
  const densityScale = clamp(stage.scaleFrom1080p || 1, 0.75, 1.25);\r
  const safeMajor = Math.max(48, majorStepPx * densityScale);\r
  const safeSubs = Math.max(2, Math.min(10, Math.round(subdivisions)));\r
  const minorStep = safeMajor / safeSubs;\r
\r
  const safeRadialFade = clamp(radialFade, 0, 1);\r
  const fadeMaskUrl = safeRadialFade > 0.02 ? \`url(#\${fadeMaskId})\` : undefined;\r
\r
  const renderFadeDefs =\r
    safeRadialFade > 0.02 ? (\r
      <>\r
        <radialGradient id={fadeGradId} cx="50%" cy="50%" r="68%">\r
          <stop\r
            offset="0%"\r
            stopColor={theme.colors.textPrimary}\r
            stopOpacity={1}\r
          />\r
          <stop\r
            offset={\`\${(100 - safeRadialFade * 42).toFixed(1)}%\`}\r
            stopColor={theme.colors.textPrimary}\r
            stopOpacity={0.88}\r
          />\r
          <stop\r
            offset="100%"\r
            stopColor={theme.colors.textPrimary}\r
            stopOpacity={Math.max(0.05, 1 - safeRadialFade)}\r
          />\r
        </radialGradient>\r
        <mask id={fadeMaskId} maskContentUnits="userSpaceOnUse">\r
          <rect\r
            x={0}\r
            y={0}\r
            width={canvasWidth}\r
            height={canvasHeight}\r
            fill={\`url(#\${fadeGradId})\`}\r
          />\r
        </mask>\r
      </>\r
    ) : null;\r
\r
  if (variant === 'graph-paper') {\r
    const panX = freezeMotion ? 0 : loopPhase * safeMajor;\r
    const panY = freezeMotion ? 0 : loopPhase * safeMajor * 0.5;\r
    const patternTransform =\r
      panX !== 0 || panY !== 0\r
        ? \`translate(\${panX.toFixed(2)} \${panY.toFixed(2)})\`\r
        : undefined;\r
    const arm = Math.min(7, Math.max(3, safeMajor * 0.045));\r
\r
    return (\r
      <svg\r
        width="100%"\r
        height="100%"\r
        viewBox={\`0 0 \${canvasWidth} \${canvasHeight}\`}\r
        preserveAspectRatio="none"\r
        aria-hidden="true"\r
        data-blueprint-variant="graph-paper"\r
        data-blueprint-frozen={freezeMotion ? 'true' : 'false'}\r
        style={{\r
          position: 'absolute',\r
          inset: 0,\r
          pointerEvents: 'none',\r
          zIndex,\r
          ...style,\r
        }}\r
      >\r
        <defs>\r
          <pattern\r
            id={minorPatternId}\r
            width={minorStep}\r
            height={minorStep}\r
            patternUnits="userSpaceOnUse"\r
            patternTransform={patternTransform}\r
          >\r
            <path\r
              d={\`M \${minorStep.toFixed(2)} 0 L 0 0 0 \${minorStep.toFixed(2)}\`}\r
              fill="none"\r
              stroke={minorStroke}\r
              strokeWidth={0.75}\r
            />\r
          </pattern>\r
          <pattern\r
            id={majorPatternId}\r
            width={safeMajor}\r
            height={safeMajor}\r
            patternUnits="userSpaceOnUse"\r
            patternTransform={patternTransform}\r
          >\r
            <path\r
              d={\`M \${safeMajor.toFixed(2)} 0 L 0 0 0 \${safeMajor.toFixed(2)}\`}\r
              fill="none"\r
              stroke={majorStroke}\r
              strokeWidth={1.25}\r
            />\r
            {showCrosshairs && resolvedQuality !== 'fast' && (\r
              <path\r
                d={\`M 0 \${arm.toFixed(1)} V 0 H \${arm.toFixed(1)} M \${(safeMajor - arm).toFixed(1)} 0 H \${safeMajor.toFixed(1)}\`}\r
                fill="none"\r
                stroke={crosshairStroke}\r
                strokeWidth={1.4}\r
              />\r
            )}\r
          </pattern>\r
          {renderFadeDefs}\r
        </defs>\r
        <g mask={fadeMaskUrl}>\r
          {resolvedQuality !== 'fast' && (\r
            <rect\r
              x={0}\r
              y={0}\r
              width={canvasWidth}\r
              height={canvasHeight}\r
              fill={\`url(#\${minorPatternId})\`}\r
            />\r
          )}\r
          <rect\r
            x={0}\r
            y={0}\r
            width={canvasWidth}\r
            height={canvasHeight}\r
            fill={\`url(#\${majorPatternId})\`}\r
          />\r
        </g>\r
      </svg>\r
    );\r
  }\r
\r
  if (variant === 'polar') {\r
    const resolvedOrigin = origin ?? {x: 50, y: stage.isPortrait ? 44 : 50};\r
    const cx = (clamp(resolvedOrigin.x, 0, 100) / 100) * canvasWidth;\r
    const cy = (clamp(resolvedOrigin.y, 0, 100) / 100) * canvasHeight;\r
    const maxRadius = Math.hypot(\r
      Math.max(cx, canvasWidth - cx),\r
      Math.max(cy, canvasHeight - cy)\r
    );\r
    const ringCount = Math.max(\r
      3,\r
      Math.min(\r
        resolvedQuality === 'fast' ? 5 : 10,\r
        Math.ceil(maxRadius / safeMajor)\r
      )\r
    );\r
    const spokeCap =\r
      resolvedQuality === 'fast' ? 8 : resolvedQuality === 'balanced' ? 16 : 24;\r
    const spokes = Math.max(4, Math.min(spokeCap, Math.round(radialDivisions)));\r
\r
    const sweepArcSpan = Math.PI * 0.28;\r
    const sweepEndAngle = theta;\r
    const sweepStartAngle = theta - sweepArcSpan;\r
    const sweepR = maxRadius * 0.92;\r
    const x1 = cx + Math.cos(sweepStartAngle) * sweepR;\r
    const y1 = cy + Math.sin(sweepStartAngle) * sweepR;\r
    const x2 = cx + Math.cos(sweepEndAngle) * sweepR;\r
    const y2 = cy + Math.sin(sweepEndAngle) * sweepR;\r
    const sweepPathD = \`M \${cx.toFixed(1)} \${cy.toFixed(1)} L \${x1.toFixed(1)} \${y1.toFixed(1)} A \${sweepR.toFixed(1)} \${sweepR.toFixed(1)} 0 0 1 \${x2.toFixed(1)} \${y2.toFixed(1)} Z\`;\r
\r
    return (\r
      <svg\r
        width="100%"\r
        height="100%"\r
        viewBox={\`0 0 \${canvasWidth} \${canvasHeight}\`}\r
        preserveAspectRatio="none"\r
        aria-hidden="true"\r
        data-blueprint-variant="polar"\r
        data-blueprint-frozen={freezeMotion ? 'true' : 'false'}\r
        style={{\r
          position: 'absolute',\r
          inset: 0,\r
          pointerEvents: 'none',\r
          zIndex,\r
          ...style,\r
        }}\r
      >\r
        <defs>\r
          <radialGradient\r
            id={radarGradId}\r
            gradientUnits="userSpaceOnUse"\r
            cx={cx}\r
            cy={cy}\r
            r={sweepR}\r
          >\r
            <stop offset="0%" stopColor={resolvedAccent} stopOpacity={0.22 * clampedIntensity} />\r
            <stop offset="65%" stopColor={resolvedAccent} stopOpacity={0.08 * clampedIntensity} />\r
            <stop offset="100%" stopColor={resolvedAccent} stopOpacity={0} />\r
          </radialGradient>\r
          {renderFadeDefs}\r
        </defs>\r
        <g mask={fadeMaskUrl}>\r
          {Array.from({length: ringCount}, (_, idx) => {\r
            const r = (idx + 1) * safeMajor;\r
            const isMajor = (idx + 1) % 2 === 0;\r
            return (\r
              <circle\r
                key={\`polar-r-\${idx}\`}\r
                cx={cx}\r
                cy={cy}\r
                r={r}\r
                fill="none"\r
                stroke={isMajor ? majorStroke : minorStroke}\r
                strokeWidth={isMajor ? 1.2 : 0.85}\r
                strokeDasharray={isMajor ? undefined : '4 6'}\r
              />\r
            );\r
          })}\r
          {Array.from({length: spokes}, (_, idx) => {\r
            const angle = (idx / spokes) * Math.PI * 2;\r
            const tx = cx + Math.cos(angle) * maxRadius;\r
            const ty = cy + Math.sin(angle) * maxRadius;\r
            const isCardinal = idx % Math.max(1, Math.round(spokes / 4)) === 0;\r
            return (\r
              <line\r
                key={\`polar-s-\${idx}\`}\r
                x1={cx}\r
                y1={cy}\r
                x2={tx}\r
                y2={ty}\r
                stroke={isCardinal ? majorStroke : minorStroke}\r
                strokeWidth={isCardinal ? 1.25 : 0.75}\r
              />\r
            );\r
          })}\r
          {showCrosshairs && (\r
            <path\r
              d={\`M \${(cx - 12).toFixed(1)} \${cy.toFixed(1)} H \${(cx + 12).toFixed(1)} M \${cx.toFixed(1)} \${(cy - 12).toFixed(1)} V \${(cy + 12).toFixed(1)}\`}\r
              fill="none"\r
              stroke={crosshairStroke}\r
              strokeWidth={1.5}\r
            />\r
          )}\r
          {!freezeMotion && (\r
            <g>\r
              <path d={sweepPathD} fill={\`url(#\${radarGradId})\`} />\r
              <line\r
                x1={cx}\r
                y1={cy}\r
                x2={x2}\r
                y2={y2}\r
                stroke={toRgba(resolvedAccent, majorAlpha * 1.9)}\r
                strokeWidth={1.5}\r
              />\r
            </g>\r
          )}\r
        </g>\r
      </svg>\r
    );\r
  }\r
\r
  // variant === 'horizon-3d'\r
  const resolvedOrigin = origin ?? {x: 50, y: stage.isPortrait ? 36 : 42};\r
  const vanishXRatio = clamp(resolvedOrigin.x, 10, 90) / 100;\r
  const horizonYRatio = clamp(resolvedOrigin.y, 15, 78) / 100;\r
\r
  const grid = projectHorizonFloorGrid({\r
    width: canvasWidth,\r
    height: canvasHeight,\r
    vanishXRatio,\r
    horizonYRatio,\r
    travelPhase: freezeMotion ? 0.25 : loopPhase,\r
    radialCount:\r
      resolvedQuality === 'fast'\r
        ? Math.min(10, radialDivisions)\r
        : Math.min(28, Math.max(6, radialDivisions)),\r
    horizontalCount: resolvedQuality === 'fast' ? 8 : 14,\r
  });\r
\r
  const glowAlpha =\r
    (theme.mode === 'dark' ? 0.24 : 0.14) * clampedIntensity;\r
\r
  return (\r
    <svg\r
      width="100%"\r
      height="100%"\r
      viewBox={\`0 0 \${canvasWidth} \${canvasHeight}\`}\r
      preserveAspectRatio="none"\r
      aria-hidden="true"\r
      data-blueprint-variant="horizon-3d"\r
      data-blueprint-frozen={freezeMotion ? 'true' : 'false'}\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        pointerEvents: 'none',\r
        zIndex,\r
        ...style,\r
      }}\r
    >\r
      <defs>\r
        <linearGradient id={horizonGradId} x1="0%" y1="0%" x2="0%" y2="100%">\r
          <stop offset="0%" stopColor={resolvedAccent} stopOpacity={glowAlpha} />\r
          <stop offset="35%" stopColor={resolvedAccent} stopOpacity={glowAlpha * 0.22} />\r
          <stop offset="100%" stopColor={resolvedAccent} stopOpacity={0} />\r
        </linearGradient>\r
        {renderFadeDefs}\r
      </defs>\r
      <g mask={fadeMaskUrl}>\r
        <rect\r
          x={0}\r
          y={grid.horizonY}\r
          width={canvasWidth}\r
          height={Math.max(1, canvasHeight - grid.horizonY)}\r
          fill={\`url(#\${horizonGradId})\`}\r
        />\r
        {grid.radialLines.map((ln, idx) => (\r
          <line\r
            key={\`h3-r-\${idx}\`}\r
            x1={ln.x1}\r
            y1={ln.y1}\r
            x2={ln.x2}\r
            y2={ln.y2}\r
            stroke={majorStroke}\r
            strokeWidth={1}\r
          />\r
        ))}\r
        {grid.horizontalLines.map((hl, idx) => (\r
          <line\r
            key={\`h3-h-\${idx}\`}\r
            x1={0}\r
            y1={hl.y}\r
            x2={canvasWidth}\r
            y2={hl.y}\r
            stroke={majorStroke}\r
            strokeOpacity={hl.opacity}\r
            strokeWidth={1.1}\r
          />\r
        ))}\r
        <line\r
          x1={0}\r
          y1={grid.horizonY}\r
          x2={canvasWidth}\r
          y2={grid.horizonY}\r
          stroke={toRgba(resolvedAccent, majorAlpha * 1.85)}\r
          strokeWidth={1.6}\r
        />\r
        {showCrosshairs && (\r
          <circle\r
            cx={grid.vanishX}\r
            cy={grid.horizonY}\r
            r={3.5}\r
            fill={resolvedAccent}\r
            fillOpacity={majorAlpha * 2.2}\r
          />\r
        )}\r
      </g>\r
    </svg>\r
  );\r
};\r
`;export{e as default};