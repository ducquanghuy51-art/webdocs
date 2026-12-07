var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import {toRgba} from '../../kernel/colorUtils';\r
import {BaseEffectProps} from '../../timeline/useMotionProgress';\r
import {useSvgId} from '../../kernel/useSvgId';\r
import {\r
  computeEdgeFadeOpacity,\r
  computeQuietZoneAttenuation,\r
} from './backdropMath';\r
\r
export type DotGridVariant = 'pattern' | 'ripple' | 'radar' | 'wave-mask';\r
export type DotGridShape = 'dot' | 'cross' | 'plus' | 'diamond' | 'hex';\r
export type DotGridRenderMode = 'auto' | 'mask' | 'nodes';\r
\r
export interface DotGridBackdropProps extends BaseEffectProps {\r
  variant?: DotGridVariant;\r
  shape?: DotGridShape;\r
  /** Rendering strategy ('mask' uses <=12 SVG nodes via SVG pattern + gradient mask; 'nodes' scales individual markers). */\r
  renderMode?: DotGridRenderMode;\r
  spacing?: number;\r
  dotRadius?: number;\r
  color?: string;\r
  accentColor?: string;\r
  origin?: {x: number; y: number};\r
  unit?: 'percent' | 'px';\r
  periodFrames?: number;\r
  periodSec?: number;\r
  bandWidth?: number;\r
  /** Softly fades grid markers near viewport edges (0..50% of canvas size). */\r
  edgeFadePct?: number;\r
  /** Attenuates grid density in the central focal region (0..0.85). */\r
  quietCenter?: number;\r
  zIndex?: number;\r
}\r
\r
function renderPatternMarker(\r
  shape: DotGridShape,\r
  cx: number,\r
  cy: number,\r
  radius: number,\r
  fillOrStroke: string\r
): React.ReactNode {\r
  if (shape === 'dot') {\r
    return <circle cx={cx} cy={cy} r={radius} fill={fillOrStroke} />;\r
  }\r
  if (shape === 'diamond') {\r
    const r = radius * 1.45;\r
    return (\r
      <path\r
        d={\`M \${cx} \${cy - r} L \${cx + r} \${cy} L \${cx} \${cy + r} L \${cx - r} \${cy} Z\`}\r
        fill={fillOrStroke}\r
      />\r
    );\r
  }\r
  if (shape === 'hex') {\r
    const r = radius * 1.6;\r
    const pts = Array.from({length: 6}, (_, k) => {\r
      const a = (k * Math.PI) / 3;\r
      return \`\${(cx + r * Math.cos(a)).toFixed(2)},\${(cy + r * Math.sin(a)).toFixed(2)}\`;\r
    });\r
    return (\r
      <path\r
        d={\`M \${pts.join(' L ')} Z\`}\r
        fill="none"\r
        stroke={fillOrStroke}\r
        strokeWidth={Math.max(1, radius * 0.65)}\r
      />\r
    );\r
  }\r
  const arm = radius * (shape === 'plus' ? 2.6 : 2.2);\r
  return (\r
    <path\r
      d={\`M \${(cx - arm).toFixed(2)} \${cy.toFixed(2)} H \${(cx + arm).toFixed(2)} M \${cx.toFixed(2)} \${(cy - arm).toFixed(2)} V \${(cy + arm).toFixed(2)}\`}\r
      fill="none"\r
      stroke={fillOrStroke}\r
      strokeWidth={Math.max(1, radius * 0.75)}\r
    />\r
  );\r
}\r
\r
export const DotGridBackdrop: React.FC<DotGridBackdropProps> = ({\r
  variant = 'pattern',\r
  shape = 'dot',\r
  renderMode = 'auto',\r
  spacing = 64,\r
  dotRadius = 2,\r
  color,\r
  accentColor,\r
  origin = {x: 50, y: 50},\r
  unit = 'percent',\r
  periodFrames,\r
  periodSec,\r
  bandWidth = 170,\r
  edgeFadePct = 0,\r
  quietCenter = 0,\r
  zIndex = STAGE_Z_LAYERS.backdrop,\r
  delayFrames,\r
  delaySec,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const patternId = useSvgId('dot-grid-pattern');\r
  const maskBasePatId = useSvgId('dot-grid-basepat');\r
  const maskHiPatId = useSvgId('dot-grid-hipat');\r
  const waveGradId = useSvgId('dot-grid-wavegrad');\r
  const waveMaskId = useSvgId('dot-grid-wavemask');\r
  const vignetteGradId = useSvgId('dot-grid-vignette');\r
  const vignetteMaskId = useSvgId('dot-grid-vigmask');\r
\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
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
    fallbackFrames: 120,\r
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
  const resolvedBaseColor =\r
    color ??\r
    (theme.mode === 'dark'\r
      ? toRgba(theme.colors.textMuted, 0.26)\r
      : toRgba(theme.colors.textPrimary, 0.14));\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const clampedIntensity = Math.max(0, Math.min(1, intensity));\r
  const safeSpacing = Math.max(24, spacing);\r
  const safeEdgeFade = Math.max(0, Math.min(50, edgeFadePct));\r
  const safeQuiet = Math.max(0, Math.min(0.85, quietCenter));\r
\r
  const effectiveVariant: DotGridVariant =\r
    resolvedQuality === 'fast' || capabilities.reducedMotion\r
      ? 'pattern'\r
      : variant;\r
\r
  const renderEdgeAndQuietMaskDefs =\r
    safeEdgeFade > 0.5 || safeQuiet > 0.01 ? (\r
      <>\r
        <radialGradient id={vignetteGradId} cx="50%" cy="50%" r="70%">\r
          <stop\r
            offset="0%"\r
            stopColor={theme.colors.textPrimary}\r
            stopOpacity={Math.max(0.08, 1 - safeQuiet)}\r
          />\r
          <stop\r
            offset={\`\${Math.max(45, 100 - safeEdgeFade * 1.4).toFixed(1)}%\`}\r
            stopColor={theme.colors.textPrimary}\r
            stopOpacity={1}\r
          />\r
          <stop\r
            offset="100%"\r
            stopColor={theme.colors.textPrimary}\r
            stopOpacity={safeEdgeFade > 0.5 ? 0 : 1}\r
          />\r
        </radialGradient>\r
        <mask id={vignetteMaskId} maskContentUnits="userSpaceOnUse">\r
          <rect\r
            x={0}\r
            y={0}\r
            width={canvasWidth}\r
            height={canvasHeight}\r
            fill={\`url(#\${vignetteGradId})\`}\r
          />\r
        </mask>\r
      </>\r
    ) : null;\r
\r
  const wrapMaskAttr =\r
    safeEdgeFade > 0.5 || safeQuiet > 0.01\r
      ? \`url(#\${vignetteMaskId})\`\r
      : undefined;\r
\r
  if (effectiveVariant === 'pattern') {\r
    const half = safeSpacing / 2;\r
\r
    return (\r
      <svg\r
        width="100%"\r
        height="100%"\r
        viewBox={\`0 0 \${canvasWidth} \${canvasHeight}\`}\r
        preserveAspectRatio="none"\r
        aria-hidden="true"\r
        data-dot-grid-mode="pattern"\r
        style={{\r
          position: 'absolute',\r
          inset: 0,\r
          pointerEvents: 'none',\r
          zIndex,\r
          opacity: clampedIntensity,\r
          ...style,\r
        }}\r
      >\r
        <defs>\r
          <pattern\r
            id={patternId}\r
            width={safeSpacing}\r
            height={safeSpacing}\r
            patternUnits="userSpaceOnUse"\r
          >\r
            {renderPatternMarker(shape, half, half, dotRadius, resolvedBaseColor)}\r
          </pattern>\r
          {renderEdgeAndQuietMaskDefs}\r
        </defs>\r
        <rect\r
          x={0}\r
          y={0}\r
          width={canvasWidth}\r
          height={canvasHeight}\r
          fill={\`url(#\${patternId})\`}\r
          mask={wrapMaskAttr}\r
        />\r
      </svg>\r
    );\r
  }\r
\r
  const originX =\r
    unit === 'percent' ? (origin.x / 100) * canvasWidth : origin.x;\r
  const originY =\r
    unit === 'percent' ? (origin.y / 100) * canvasHeight : origin.y;\r
  const safePeriod = Math.max(1, resolvedPeriod);\r
  const localFrame =\r
    isStatic && !hasExplicitFrame\r
      ? safePeriod * 0.42\r
      : Math.max(0, frame - resolvedDelay);\r
  const phase = (localFrame % safePeriod) / safePeriod;\r
\r
  const maxDist = Math.hypot(\r
    Math.max(originX, canvasWidth - originX),\r
    Math.max(originY, canvasHeight - originY)\r
  );\r
  const waveRadius = phase * (maxDist + bandWidth);\r
  const radarX = phase * (canvasWidth + bandWidth * 2) - bandWidth;\r
\r
  const cols = Math.floor(canvasWidth / safeSpacing);\r
  const rows = Math.floor(canvasHeight / safeSpacing);\r
  const totalCells = cols * rows;\r
\r
  const useMaskEngine =\r
    renderMode === 'mask' ||\r
    effectiveVariant === 'wave-mask' ||\r
    (renderMode === 'auto' &&\r
      (resolvedQuality !== 'high' || totalCells > 360));\r
\r
  if (useMaskEngine) {\r
    const half = safeSpacing / 2;\r
    const isRadar = effectiveVariant === 'radar';\r
    const maskLight = toRgba(theme.colors.textPrimary, 1);\r
    const maskDark = toRgba(theme.colors.textPrimary, 0);\r
\r
    let waveStopInner = 0;\r
    let waveStopPeak = 0.5;\r
    let waveStopOuter = 1;\r
    let radialOuterR = Math.max(1, maxDist + bandWidth);\r
\r
    if (isRadar) {\r
      waveStopInner = Math.max(0, (radarX - bandWidth) / canvasWidth);\r
      waveStopPeak = Math.max(0, Math.min(1, radarX / canvasWidth));\r
      waveStopOuter = Math.min(1, (radarX + bandWidth) / canvasWidth);\r
    } else {\r
      radialOuterR = Math.max(1, waveRadius + bandWidth);\r
      waveStopInner = Math.max(0, (waveRadius - bandWidth) / radialOuterR);\r
      waveStopPeak = Math.max(0, Math.min(1, waveRadius / radialOuterR));\r
      waveStopOuter = 1;\r
    }\r
\r
    return (\r
      <svg\r
        width="100%"\r
        height="100%"\r
        viewBox={\`0 0 \${canvasWidth} \${canvasHeight}\`}\r
        preserveAspectRatio="none"\r
        aria-hidden="true"\r
        data-dot-grid-mode="mask"\r
        style={{\r
          position: 'absolute',\r
          inset: 0,\r
          pointerEvents: 'none',\r
          zIndex,\r
          opacity: clampedIntensity,\r
          ...style,\r
        }}\r
      >\r
        <defs>\r
          <pattern\r
            id={maskBasePatId}\r
            width={safeSpacing}\r
            height={safeSpacing}\r
            patternUnits="userSpaceOnUse"\r
          >\r
            {renderPatternMarker(shape, half, half, dotRadius, resolvedBaseColor)}\r
          </pattern>\r
          <pattern\r
            id={maskHiPatId}\r
            width={safeSpacing}\r
            height={safeSpacing}\r
            patternUnits="userSpaceOnUse"\r
          >\r
            {renderPatternMarker(\r
              shape,\r
              half,\r
              half,\r
              dotRadius * 1.75,\r
              resolvedAccent\r
            )}\r
          </pattern>\r
          {isRadar ? (\r
            <linearGradient id={waveGradId} x1="0%" y1="0%" x2="100%" y2="0%">\r
              <stop offset={\`\${(waveStopInner * 100).toFixed(1)}%\`} stopColor={maskDark} stopOpacity={0} />\r
              <stop offset={\`\${(waveStopPeak * 100).toFixed(1)}%\`} stopColor={maskLight} stopOpacity={0.95} />\r
              <stop offset={\`\${(waveStopOuter * 100).toFixed(1)}%\`} stopColor={maskDark} stopOpacity={0} />\r
            </linearGradient>\r
          ) : (\r
            <radialGradient\r
              id={waveGradId}\r
              gradientUnits="userSpaceOnUse"\r
              cx={originX}\r
              cy={originY}\r
              r={radialOuterR}\r
            >\r
              <stop offset={\`\${(waveStopInner * 100).toFixed(1)}%\`} stopColor={maskDark} stopOpacity={0} />\r
              <stop offset={\`\${(waveStopPeak * 100).toFixed(1)}%\`} stopColor={maskLight} stopOpacity={0.95} />\r
              <stop offset={\`\${(waveStopOuter * 100).toFixed(1)}%\`} stopColor={maskDark} stopOpacity={0} />\r
            </radialGradient>\r
          )}\r
          <mask id={waveMaskId} maskContentUnits="userSpaceOnUse">\r
            <rect\r
              x={0}\r
              y={0}\r
              width={canvasWidth}\r
              height={canvasHeight}\r
              fill={\`url(#\${waveGradId})\`}\r
            />\r
          </mask>\r
          {renderEdgeAndQuietMaskDefs}\r
        </defs>\r
        <g mask={wrapMaskAttr}>\r
          <rect\r
            x={0}\r
            y={0}\r
            width={canvasWidth}\r
            height={canvasHeight}\r
            fill={\`url(#\${maskBasePatId})\`}\r
          />\r
          <rect\r
            x={0}\r
            y={0}\r
            width={canvasWidth}\r
            height={canvasHeight}\r
            fill={\`url(#\${maskHiPatId})\`}\r
            mask={\`url(#\${waveMaskId})\`}\r
          />\r
        </g>\r
      </svg>\r
    );\r
  }\r
\r
  // Individual node-scaling mode (used explicitly or in quality='high' with spacious spacing)\r
  const xOffset = (canvasWidth - (cols - 1) * safeSpacing) / 2;\r
  const yOffset = (canvasHeight - (rows - 1) * safeSpacing) / 2;\r
  const fadePx = (safeEdgeFade / 100) * Math.min(canvasWidth, canvasHeight);\r
\r
  const nodes: React.ReactNode[] = [];\r
  for (let r = 0; r < rows; r++) {\r
    const py = yOffset + r * safeSpacing;\r
    for (let c = 0; c < cols; c++) {\r
      const px = xOffset + c * safeSpacing;\r
      const dist =\r
        effectiveVariant === 'radar'\r
          ? Math.abs(px - radarX)\r
          : Math.abs(Math.hypot(px - originX, py - originY) - waveRadius);\r
\r
      const boost = Math.max(0, 1 - dist / Math.max(1, bandWidth));\r
      const smoothBoost = boost * boost * (3 - 2 * boost);\r
      const radius = dotRadius * (1 + smoothBoost * 1.15);\r
      const isHighlighted = smoothBoost > 0.15;\r
\r
      const edgeMul =\r
        fadePx > 0\r
          ? computeEdgeFadeOpacity(px, py, canvasWidth, canvasHeight, fadePx)\r
          : 1;\r
      const quietMul =\r
        safeQuiet > 0.01\r
          ? computeQuietZoneAttenuation(px, py, canvasWidth, canvasHeight, safeQuiet)\r
          : 1;\r
      const alphaMul = clampedIntensity * edgeMul * quietMul;\r
\r
      if (alphaMul <= 0.01) {\r
        continue;\r
      }\r
\r
      if (shape === 'dot') {\r
        nodes.push(\r
          <circle\r
            key={\`d-\${r}-\${c}\`}\r
            cx={px}\r
            cy={py}\r
            r={radius}\r
            fill={isHighlighted ? resolvedAccent : resolvedBaseColor}\r
            fillOpacity={\r
              isHighlighted ? (0.28 + smoothBoost * 0.65) * alphaMul : alphaMul\r
            }\r
          />\r
        );\r
      } else {\r
        const arm = radius * (shape === 'plus' ? 2.5 : 2.1);\r
        nodes.push(\r
          <path\r
            key={\`c-\${r}-\${c}\`}\r
            d={\`M \${px - arm} \${py} H \${px + arm} M \${px} \${py - arm} V \${py + arm}\`}\r
            stroke={isHighlighted ? resolvedAccent : resolvedBaseColor}\r
            strokeWidth={Math.max(1, dotRadius * (0.75 + smoothBoost * 0.6))}\r
            strokeOpacity={\r
              isHighlighted ? (0.3 + smoothBoost * 0.65) * alphaMul : alphaMul\r
            }\r
          />\r
        );\r
      }\r
    }\r
  }\r
\r
  return (\r
    <svg\r
      width="100%"\r
      height="100%"\r
      viewBox={\`0 0 \${canvasWidth} \${canvasHeight}\`}\r
      preserveAspectRatio="none"\r
      aria-hidden="true"\r
      data-dot-grid-mode="nodes"\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        pointerEvents: 'none',\r
        zIndex,\r
        ...style,\r
      }}\r
    >\r
      {nodes}\r
    </svg>\r
  );\r
};\r
`;export{e as default};