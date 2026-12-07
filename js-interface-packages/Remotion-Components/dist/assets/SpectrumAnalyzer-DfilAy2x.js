var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {\r
  mapDomainToSvg,\r
  niceTickValues,\r
  sampleSpectralCurve,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSvgId,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export type SpectrumMode = 'ir' | 'ms' | 'atomic-line';\r
\r
export interface SpectralPeak {\r
  /** Wavenumber (cm^-1) for IR, m/z for MS, or wavelength (nm) for atomic-line */\r
  position: number;\r
  /** Intensity 0..100 (%) */\r
  intensity: number;\r
  /** Peak width (cm^-1 in IR, nm in atomic-line) */\r
  width?: number;\r
  /** Optional LaTeX annotation (e.g. "\\\\text{O-H}\\\\,(3300)", "M^+ = 60", "H_\\\\alpha") */\r
  labelLatex?: string;\r
  highlight?: boolean;\r
  color?: string;\r
}\r
\r
export interface SpectralRegionBand {\r
  from: number;\r
  to: number;\r
  labelLatex: string;\r
  color?: string;\r
}\r
\r
export interface SpectrumAnalyzerProps {\r
  mode: SpectrumMode;\r
  peaks: SpectralPeak[];\r
  titleLatex?: string;\r
  xDomain?: [number, number];\r
  highlightBands?: SpectralRegionBand[];\r
  lineKind?: 'emission' | 'absorption';\r
  molecularIonMz?: number;\r
  showGrid?: boolean;\r
  showPeakLabels?: boolean;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const wavelengthToRgb = (nm: number): [number, number, number] => {\r
  let r = 0;\r
  let g = 0;\r
  let b = 0;\r
  if (nm >= 380 && nm < 440) {\r
    r = -(nm - 440) / (440 - 380);\r
    b = 1;\r
  } else if (nm >= 440 && nm < 490) {\r
    g = (nm - 440) / (490 - 440);\r
    b = 1;\r
  } else if (nm >= 490 && nm < 510) {\r
    g = 1;\r
    b = -(nm - 510) / (510 - 490);\r
  } else if (nm >= 510 && nm < 580) {\r
    r = (nm - 510) / (580 - 510);\r
    g = 1;\r
  } else if (nm >= 580 && nm < 645) {\r
    r = 1;\r
    g = -(nm - 645) / (645 - 580);\r
  } else if (nm >= 645 && nm <= 760) {\r
    r = 1;\r
  }\r
  const factor =\r
    nm < 420\r
      ? 0.45 + (0.55 * (nm - 380)) / 40\r
      : nm > 700\r
        ? 0.45 + (0.55 * (760 - nm)) / 60\r
        : 1;\r
  return [\r
    Math.round(255 * Math.pow(r * factor, 0.85)),\r
    Math.round(255 * Math.pow(g * factor, 0.85)),\r
    Math.round(255 * Math.pow(b * factor, 0.85)),\r
  ];\r
};\r
\r
const DEFAULT_IR_BANDS: SpectralRegionBand[] = [\r
  {from: 3600, to: 3200, labelLatex: '\\\\text{O-H / N-H}'},\r
  {from: 1760, to: 1680, labelLatex: '\\\\text{C=O}'},\r
  {from: 1260, to: 1020, labelLatex: '\\\\text{C-O}'},\r
];\r
\r
export const SpectrumAnalyzer: React.FC<SpectrumAnalyzerProps> = ({\r
  mode,\r
  peaks,\r
  titleLatex,\r
  xDomain,\r
  highlightBands,\r
  lineKind = 'emission',\r
  molecularIonMz,\r
  showGrid = true,\r
  showPeakLabels = true,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1040,\r
  height = 600,\r
  ariaLabel,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const sweepClipId = useSvgId('spec-sweep');\r
  const rainbowGradId = useSvgId('spec-rainbow');\r
\r
  const resolvedAriaLabel =\r
    ariaLabel ??\r
    (mode === 'ir'\r
      ? 'Infrared spectroscopy analyzer'\r
      : mode === 'ms'\r
        ? 'Mass spectrometry analyzer'\r
        : 'Atomic optical line spectrum analyzer');\r
\r
  const padLeft = 96;\r
  const padRight = 48;\r
  const padTop = 84;\r
  const padBottom = 88;\r
  const plotW = width - padLeft - padRight;\r
  const plotH = height - padTop - padBottom;\r
  const plotBottom = padTop + plotH;\r
\r
  const sweepProgress = interpolate(frame - delayFrames, [0, 32], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
  const revealFactor = Math.max(0.08, sweepProgress);\r
\r
  const effXDomain: [number, number] = useMemo(() => {\r
    if (xDomain) return xDomain;\r
    if (mode === 'ir') return [4000, 400];\r
    if (mode === 'atomic-line') return [380, 760];\r
    const maxPos = Math.max(40, ...peaks.map((p) => p.position));\r
    return [0, Math.ceil((maxPos + 12) / 10) * 10];\r
  }, [xDomain, mode, peaks]);\r
\r
  const toX = (val: number) => mapDomainToSvg(val, effXDomain, [padLeft, padLeft + plotW]);\r
  const toY = (pct: number) => mapDomainToSvg(pct, [0, 100], [plotBottom, padTop]);\r
\r
  const xTicks = useMemo(() => {\r
    if (mode === 'ir') {\r
      return [4000, 3500, 3000, 2500, 2000, 1500, 1000, 500].filter(\r
        (v) => v <= Math.max(...effXDomain) && v >= Math.min(...effXDomain)\r
      );\r
    }\r
    if (mode === 'atomic-line') {\r
      return [400, 450, 500, 550, 600, 650, 700, 750].filter(\r
        (v) => v >= effXDomain[0] && v <= effXDomain[1]\r
      );\r
    }\r
    return niceTickValues(effXDomain, 6);\r
  }, [mode, effXDomain]);\r
\r
  // IR Curve synthesis\r
  const irCurveD = useMemo(() => {\r
    if (mode !== 'ir') return '';\r
    const minW = Math.min(effXDomain[0], effXDomain[1]);\r
    const maxW = Math.max(effXDomain[0], effXDomain[1]);\r
    const sampled = sampleSpectralCurve(\r
      peaks.map((pk) => ({\r
        center: pk.position,\r
        intensity: Math.max(0, Math.min(100, pk.intensity)),\r
        width: pk.width ?? 75,\r
      })),\r
      [minW, maxW],\r
      260,\r
      'lorentzian'\r
    );\r
    // Reverse order so it plots left-to-right from 4000 -> 400\r
    const ordered = effXDomain[0] > effXDomain[1] ? sampled.slice().reverse() : sampled;\r
    return ordered\r
      .map((pt, idx) => {\r
        const transmittance = Math.max(4, Math.min(97, 97 - pt.y * 0.9));\r
        return \`\${idx === 0 ? 'M' : 'L'} \${toX(pt.x).toFixed(1)} \${toY(transmittance).toFixed(1)}\`;\r
      })\r
      .join(' ');\r
  }, [mode, peaks, effXDomain, padLeft, plotW, padTop, plotH]);\r
\r
  const defaultTitle =\r
    mode === 'ir'\r
      ? '\\\\text{Phổ hồng ngoại (IR)}'\r
      : mode === 'ms'\r
        ? '\\\\text{Phổ khối lượng (MS)}'\r
        : lineKind === 'emission'\r
          ? '\\\\text{Quang phổ vạch phát xạ nguyên tử}'\r
          : '\\\\text{Quang phổ vạch hấp thụ nguyên tử}';\r
\r
  const effBands =\r
    mode === 'ir' ? (highlightBands ?? DEFAULT_IR_BANDS) : (highlightBands ?? []);\r
\r
  // MS: find base peak (highest intensity)\r
  const maxMsIntensity = useMemo(\r
    () => Math.max(1, ...peaks.map((p) => p.intensity)),\r
    [peaks]\r
  );\r
\r
  // Atomic-line strip geometry\r
  const stripTop = plotBottom - 124;\r
  const stripH = 104;\r
  const upperChartBottom = stripTop - 22;\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label={resolvedAriaLabel}\r
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      <defs>\r
        <clipPath id={sweepClipId}>\r
          <rect\r
            x={padLeft}\r
            y={padTop - 20}\r
            width={plotW * revealFactor}\r
            height={plotH + 40}\r
          />\r
        </clipPath>\r
        <linearGradient id={rainbowGradId} x1="0%" y1="0%" x2="100%" y2="0%">\r
          <stop offset="0%" stopColor="#6d28d9" />\r
          <stop offset="18%" stopColor="#2563eb" />\r
          <stop offset="35%" stopColor="#06b6d4" />\r
          <stop offset="52%" stopColor="#22c55e" />\r
          <stop offset="68%" stopColor="#eab308" />\r
          <stop offset="84%" stopColor="#f97316" />\r
          <stop offset="100%" stopColor="#dc2626" />\r
        </linearGradient>\r
      </defs>\r
\r
      {/* Top Header Banner */}\r
      <g transform={\`translate(\${padLeft}, 20)\`}>\r
        <rect\r
          x={0}\r
          y={0}\r
          width={plotW}\r
          height={42}\r
          rx={10}\r
          fill={theme.colors.surfaceOverlay}\r
          stroke={theme.colors.border}\r
          strokeWidth={1.5}\r
        />\r
        <SvgLatex\r
          latex={titleLatex ?? defaultTitle}\r
          x={plotW / 2}\r
          y={21}\r
          fontSize={21}\r
          color={theme.colors.textPrimary}\r
          boxWidth={plotW - 36}\r
        />\r
      </g>\r
\r
      {/* Grid lines */}\r
      {showGrid && (\r
        <g>\r
          {xTicks.map((xv) => (\r
            <line\r
              key={\`gx-\${xv}\`}\r
              x1={toX(xv)}\r
              y1={padTop}\r
              x2={toX(xv)}\r
              y2={plotBottom}\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.2}\r
            />\r
          ))}\r
          {mode !== 'atomic-line' &&\r
            [20, 40, 60, 80, 100].map((yv) => (\r
              <line\r
                key={\`gy-\${yv}\`}\r
                x1={padLeft}\r
                y1={toY(yv)}\r
                x2={padLeft + plotW}\r
                y2={toY(yv)}\r
                stroke={theme.colors.grid}\r
                strokeWidth={1.2}\r
              />\r
            ))}\r
        </g>\r
      )}\r
\r
      {/* Mode 1: IR Spectrum */}\r
      {mode === 'ir' && (\r
        <g>\r
          {effBands.map((band, idx) => {\r
            const x1 = toX(band.from);\r
            const x2 = toX(band.to);\r
            const left = Math.min(x1, x2);\r
            const w = Math.abs(x2 - x1);\r
            const color = band.color ?? theme.colors.accent;\r
            return (\r
              <g key={\`band-\${idx}\`}>\r
                <rect\r
                  x={left}\r
                  y={padTop}\r
                  width={w}\r
                  height={plotH}\r
                  fill={color}\r
                  fillOpacity={0.11}\r
                />\r
                <SvgLatex\r
                  latex={band.labelLatex}\r
                  x={left + w / 2}\r
                  y={padTop + 18}\r
                  fontSize={14}\r
                  color={color}\r
                  boxWidth={Math.max(80, w + 20)}\r
                  halo={halo}\r
                />\r
              </g>\r
            );\r
          })}\r
\r
          <g clipPath={\`url(#\${sweepClipId})\`}>\r
            <path\r
              d={irCurveD}\r
              fill="none"\r
              stroke={theme.colors.accent}\r
              strokeWidth={3.2}\r
              strokeLinejoin="round"\r
              strokeLinecap="round"\r
            />\r
          </g>\r
\r
          {showPeakLabels &&\r
            peaks.map((pk, idx) => {\r
              if (!pk.labelLatex) return null;\r
              const px = toX(pk.position);\r
              const troughY = toY(Math.max(6, 97 - pk.intensity * 0.9));\r
              const lblY = Math.min(plotBottom - 16, troughY + 22);\r
              const col = pk.highlight ? theme.colors.warning : (pk.color ?? theme.colors.textPrimary);\r
              return (\r
                <g key={\`irlbl-\${idx}\`} opacity={sweepProgress}>\r
                  <circle cx={px} cy={troughY} r={4.5} fill={col} />\r
                  <SvgLatex\r
                    latex={pk.labelLatex}\r
                    x={px}\r
                    y={lblY}\r
                    fontSize={15}\r
                    color={col}\r
                    halo={halo}\r
                    boxWidth={170}\r
                  />\r
                </g>\r
              );\r
            })}\r
        </g>\r
      )}\r
\r
      {/* Mode 2: MS Spectrum */}\r
      {mode === 'ms' && (\r
        <g>\r
          {peaks.map((pk, idx) => {\r
            const px = toX(pk.position);\r
            const normIntensity = Math.min(100, Math.max(1, pk.intensity));\r
            const animY = toY(normIntensity * revealFactor);\r
            const isBase = pk.intensity >= maxMsIntensity - 0.5;\r
            const isMol = molecularIonMz !== undefined && Math.abs(pk.position - molecularIonMz) < 0.6;\r
            const col =\r
              pk.color ??\r
              (isMol\r
                ? theme.colors.danger\r
                : isBase\r
                  ? theme.colors.success\r
                  : pk.highlight\r
                    ? theme.colors.warning\r
                    : theme.colors.accent);\r
            return (\r
              <g key={\`ms-\${idx}\`}>\r
                <line\r
                  x1={px}\r
                  y1={plotBottom}\r
                  x2={px}\r
                  y2={animY}\r
                  stroke={col}\r
                  strokeWidth={isMol || isBase || pk.highlight ? 4.5 : 3.2}\r
                  strokeLinecap="round"\r
                />\r
                {showPeakLabels && (pk.labelLatex || isMol || isBase) && (\r
                  <SvgLatex\r
                    latex={\r
                      pk.labelLatex ??\r
                      (isMol ? \`M^+ = \${pk.position}\` : String(pk.position))\r
                    }\r
                    x={px}\r
                    y={Math.max(padTop + 14, animY - 18)}\r
                    fontSize={15}\r
                    color={col}\r
                    halo={halo}\r
                    boxWidth={140}\r
                  />\r
                )}\r
              </g>\r
            );\r
          })}\r
        </g>\r
      )}\r
\r
      {/* Mode 3: Atomic Optical Line Spectrum */}\r
      {mode === 'atomic-line' && (\r
        <g>\r
          {/* Upper stem intensity reference */}\r
          {peaks.map((pk, idx) => {\r
            const px = toX(pk.position);\r
            const [r, g, b] = wavelengthToRgb(pk.position);\r
            const lineCol = pk.color ?? \`rgb(\${r}, \${g}, \${b})\`;\r
            const topY = mapDomainToSvg(\r
              pk.intensity * revealFactor,\r
              [0, 100],\r
              [upperChartBottom, padTop + 16]\r
            );\r
            return (\r
              <g key={\`astem-\${idx}\`}>\r
                <line\r
                  x1={px}\r
                  y1={upperChartBottom}\r
                  x2={px}\r
                  y2={topY}\r
                  stroke={lineCol}\r
                  strokeWidth={3}\r
                  strokeDasharray="4 3"\r
                  opacity={0.85}\r
                />\r
                <circle cx={px} cy={topY} r={5} fill={lineCol} />\r
                {showPeakLabels && (\r
                  <SvgLatex\r
                    latex={pk.labelLatex ?? \`\${pk.position}\\\\text{ nm}\`}\r
                    x={px}\r
                    y={Math.max(padTop + 10, topY - 18)}\r
                    fontSize={16}\r
                    color={theme.colors.textPrimary}\r
                    halo={halo}\r
                    boxWidth={140}\r
                  />\r
                )}\r
              </g>\r
            );\r
          })}\r
\r
          {/* Optical Spectrogram Strip */}\r
          <rect\r
            x={padLeft}\r
            y={stripTop}\r
            width={plotW}\r
            height={stripH}\r
            rx={8}\r
            fill={lineKind === 'emission' ? '#060913' : \`url(#\${rainbowGradId})\`}\r
            stroke={theme.colors.border}\r
            strokeWidth={2}\r
          />\r
          {peaks.map((pk, idx) => {\r
            const px = toX(pk.position);\r
            const [r, g, b] = wavelengthToRgb(pk.position);\r
            const glowCol = \`rgba(\${r}, \${g}, \${b}, 0.38)\`;\r
            const lineCol = lineKind === 'emission' ? \`rgb(\${r}, \${g}, \${b})\` : '#050811';\r
            const strokeW = Math.max(2.5, (pk.width ?? 4) * 0.85);\r
            return (\r
              <g key={\`aline-\${idx}\`} opacity={revealFactor}>\r
                {lineKind === 'emission' && (\r
                  <line\r
                    x1={px}\r
                    y1={stripTop + 3}\r
                    x2={px}\r
                    y2={stripTop + stripH - 3}\r
                    stroke={glowCol}\r
                    strokeWidth={strokeW + 8}\r
                  />\r
                )}\r
                <line\r
                  x1={px}\r
                  y1={stripTop + 3}\r
                  x2={px}\r
                  y2={stripTop + stripH - 3}\r
                  stroke={lineCol}\r
                  strokeWidth={strokeW}\r
                />\r
              </g>\r
            );\r
          })}\r
        </g>\r
      )}\r
\r
      {/* Axes & Ticks */}\r
      <line\r
        x1={padLeft}\r
        y1={plotBottom}\r
        x2={padLeft + plotW}\r
        y2={plotBottom}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.5}\r
      />\r
      <line\r
        x1={padLeft}\r
        y1={plotBottom}\r
        x2={padLeft}\r
        y2={padTop - 8}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.5}\r
      />\r
\r
      {xTicks.map((xv) => (\r
        <g key={\`xt-\${xv}\`}>\r
          <line\r
            x1={toX(xv)}\r
            y1={plotBottom}\r
            x2={toX(xv)}\r
            y2={plotBottom + 7}\r
            stroke={theme.colors.axis}\r
            strokeWidth={2}\r
          />\r
          <SvgLatex\r
            latex={String(xv)}\r
            x={toX(xv)}\r
            y={plotBottom + 24}\r
            fontSize={16}\r
            color={theme.colors.textMuted}\r
          />\r
        </g>\r
      ))}\r
\r
      {mode !== 'atomic-line' &&\r
        [0, 20, 40, 60, 80, 100].map((yv) => (\r
          <g key={\`yt-\${yv}\`}>\r
            <line\r
              x1={padLeft - 6}\r
              y1={toY(yv)}\r
              x2={padLeft}\r
              y2={toY(yv)}\r
              stroke={theme.colors.axis}\r
              strokeWidth={2}\r
            />\r
            <SvgLatex\r
              latex={String(yv)}\r
              x={padLeft - 14}\r
              y={toY(yv)}\r
              fontSize={15}\r
              color={theme.colors.textMuted}\r
              anchor="end"\r
            />\r
          </g>\r
        ))}\r
\r
      <SvgLatex\r
        latex={\r
          mode === 'ir'\r
            ? '\\\\tilde{\\\\nu}\\\\,(\\\\text{cm}^{-1})'\r
            : mode === 'ms'\r
              ? 'm/z'\r
              : '\\\\lambda\\\\,(\\\\text{nm})'\r
        }\r
        x={padLeft + plotW / 2}\r
        y={plotBottom + 54}\r
        fontSize={20}\r
        color={theme.colors.textPrimary}\r
      />\r
      <SvgLatex\r
        latex={\r
          mode === 'ir'\r
            ? '\\\\%T'\r
            : mode === 'ms'\r
              ? 'I\\\\,(\\\\%)'\r
              : 'I_{\\\\text{rel}}'\r
        }\r
        x={padLeft - 16}\r
        y={padTop - 22}\r
        fontSize={19}\r
        color={theme.colors.textPrimary}\r
        anchor="end"\r
      />\r
    </svg>\r
  );\r
};\r
`;export{e as default};