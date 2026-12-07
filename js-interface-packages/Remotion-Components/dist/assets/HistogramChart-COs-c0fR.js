var e=`import React, {useMemo} from 'react';\r
import {interpolate, spring} from 'remotion';\r
import {\r
  binNumericValues,\r
  ComputedHistogramBin,\r
  computeHistogramBins,\r
  computePolylineLength,\r
  HistogramBinInput,\r
  mapDomainToSvg,\r
  MotionTimingProps,\r
  niceTickValues,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export type HistogramMetric = 'auto' | 'count' | 'frequency' | 'density';\r
\r
export interface HistogramChartProps extends MotionTimingProps {\r
  /** Grouped continuous interval bins [from, to) with counts. */\r
  bins?: HistogramBinInput[];\r
  /** Optional raw sample values to auto-bin when \`bins\` is omitted. */\r
  values?: number[];\r
  binCount?: number;\r
  binRange?: [number, number];\r
  binStep?: number;\r
  metric?: HistogramMetric;\r
  title?: string;\r
  xLabel?: string;\r
  xLabelLatex?: string;\r
  yLabel?: string;\r
  yLabelLatex?: string;\r
  showValues?: boolean;\r
  showPolygon?: boolean;\r
  showOgive?: boolean;\r
  intervalNotation?: boolean;\r
  highlightBins?: number[];\r
  decimalPlaces?: number;\r
  width?: number;\r
  height?: number;\r
  staggerFrames?: number;\r
  /** @deprecated Use \`durationFrames\` instead. */\r
  overlayDuration?: number;\r
  defaultColor?: string;\r
  polygonColor?: string;\r
  ogiveColor?: string;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const formatNum = (val: number, decimals?: number): string => {\r
  if (!Number.isFinite(val)) return '0';\r
  if (decimals !== undefined) {\r
    return val.toFixed(decimals);\r
  }\r
  const rounded = Number(val.toPrecision(6));\r
  if (Number.isInteger(rounded)) return String(rounded);\r
  return String(Number(rounded.toFixed(3)));\r
};\r
\r
export const HistogramChart: React.FC<HistogramChartProps> = ({\r
  bins,\r
  values,\r
  binCount,\r
  binRange,\r
  binStep,\r
  metric = 'auto',\r
  title,\r
  xLabel,\r
  xLabelLatex,\r
  yLabel,\r
  yLabelLatex,\r
  showValues = true,\r
  showPolygon = false,\r
  showOgive = false,\r
  intervalNotation = false,\r
  highlightBins,\r
  decimalPlaces,\r
  width = 1080,\r
  height = 640,\r
  staggerFrames = 4,\r
  delayFrames = 0,\r
  durationFrames,\r
  overlayDuration = 28,\r
  defaultColor,\r
  polygonColor,\r
  ogiveColor,\r
  ariaLabel = 'Grouped frequency histogram chart',\r
  style,\r
}) => {\r
  const resolvedDuration = durationFrames ?? overlayDuration;\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const barBaseColor = defaultColor ?? theme.colors.accent;\r
  const resolvedPolygonColor = polygonColor ?? theme.colors.warning;\r
  const resolvedOgiveColor = ogiveColor ?? theme.colors.success;\r
\r
  const computedBins: ComputedHistogramBin[] = useMemo(() => {\r
    const source =\r
      bins && bins.length > 0\r
        ? bins\r
        : binNumericValues(values ?? [], {\r
            binCount,\r
            min: binRange?.[0],\r
            max: binRange?.[1],\r
            step: binStep,\r
          });\r
    return computeHistogramBins(source);\r
  }, [bins, values, binCount, binRange, binStep]);\r
\r
  const resolvedMetric: Exclude<HistogramMetric, 'auto'> = useMemo(() => {\r
    if (metric !== 'auto') return metric;\r
    if (computedBins.length <= 1) return 'count';\r
    const w0 = computedBins[0].width;\r
    const unequal = computedBins.some((b) => Math.abs(b.width - w0) > Math.max(1e-6, w0 * 0.02));\r
    return unequal ? 'density' : 'count';\r
  }, [metric, computedBins]);\r
\r
  const getMetricValue = (b: ComputedHistogramBin): number => {\r
    if (resolvedMetric === 'frequency') return b.relativeFrequency * 100;\r
    if (resolvedMetric === 'density') return b.density;\r
    return b.count;\r
  };\r
\r
  const resolvedDecimals =\r
    decimalPlaces ?? (resolvedMetric === 'count' ? 0 : resolvedMetric === 'frequency' ? 1 : 2);\r
\r
  const hasTitle = Boolean(title);\r
  const hasLegend = showPolygon || showOgive;\r
  const padLeft = yLabel || yLabelLatex ? 102 : 84;\r
  const padRight = showOgive ? 92 : 48;\r
  const padTop = (hasTitle ? 48 : 16) + (hasLegend ? 38 : 20);\r
  const padBottom = xLabel || xLabelLatex ? 98 : 72;\r
  const plotW = width - padLeft - padRight;\r
  const plotH = height - padTop - padBottom;\r
\r
  const minX = computedBins.length > 0 ? computedBins[0].from : 0;\r
  const maxX = computedBins.length > 0 ? computedBins[computedBins.length - 1].to : 1;\r
  const maxMetricVal = Math.max(\r
    1e-6,\r
    ...computedBins.map((b) => getMetricValue(b))\r
  );\r
  const yMax = maxMetricVal * 1.16;\r
\r
  const toSvgX = (x: number) => mapDomainToSvg(x, [minX, maxX], [padLeft, padLeft + plotW]);\r
  const toSvgY = (y: number) => mapDomainToSvg(y, [0, yMax], [padTop + plotH, padTop]);\r
  const toOgiveY = (pct: number) => mapDomainToSvg(pct, [0, 100], [padTop + plotH, padTop]);\r
\r
  const yTicks = useMemo(() => niceTickValues([0, yMax], 5), [yMax]);\r
\r
  const xBoundaries = useMemo(() => {\r
    if (computedBins.length === 0) return [];\r
    const pts: number[] = [computedBins[0].from];\r
    for (const b of computedBins) {\r
      const last = pts[pts.length - 1];\r
      if (Math.abs(b.from - last) > 1e-6) {\r
        pts.push(b.from);\r
      }\r
      pts.push(b.to);\r
    }\r
    return pts;\r
  }, [computedBins]);\r
\r
  const polygonData = useMemo(() => {\r
    if (!showPolygon || computedBins.length === 0) return null;\r
    const pts = computedBins.map((b) => ({\r
      x: toSvgX(b.midpoint),\r
      y: toSvgY(getMetricValue(b)),\r
    }));\r
    const d = pts\r
      .map((p, idx) => \`\${idx === 0 ? 'M' : 'L'} \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`)\r
      .join(' ');\r
    return {pts, d, length: computePolylineLength(pts)};\r
  }, [showPolygon, computedBins, resolvedMetric, width, height, padTop, padLeft, padRight, padBottom]);\r
\r
  const ogiveData = useMemo(() => {\r
    if (!showOgive || computedBins.length === 0) return null;\r
    const pts = [\r
      {x: toSvgX(computedBins[0].from), y: toOgiveY(0), pct: 0},\r
      ...computedBins.map((b) => ({\r
        x: toSvgX(b.to),\r
        y: toOgiveY(b.cumulativeFrequency * 100),\r
        pct: b.cumulativeFrequency * 100,\r
      })),\r
    ];\r
    const d = pts\r
      .map((p, idx) => \`\${idx === 0 ? 'M' : 'L'} \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`)\r
      .join(' ');\r
    return {pts, d, length: computePolylineLength(pts)};\r
  }, [showOgive, computedBins, width, height, padTop, padLeft, padRight, padBottom]);\r
\r
  const overlayStart = delayFrames + computedBins.length * staggerFrames + 8;\r
  const overlayProgress =\r
    resolvedDuration > 0\r
      ? interpolate(frame - overlayStart, [0, resolvedDuration], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : frame >= overlayStart\r
        ? 1\r
        : 0;\r
\r
  const autoYAxisLabel =\r
    yLabel ??\r
    (resolvedMetric === 'density'\r
      ? 'Mật độ tần số'\r
      : resolvedMetric === 'frequency'\r
        ? 'Tần suất (%)'\r
        : 'Tần số (n)');\r
\r
  const hasHighlightFilter = Boolean(highlightBins && highlightBins.length > 0);\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label={ariaLabel}\r
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      {/* Title */}\r
      {title && (\r
        <text\r
          x={width / 2}\r
          y={34}\r
          fill={theme.colors.textPrimary}\r
          fontSize={26}\r
          fontWeight={700}\r
          textAnchor="middle"\r
        >\r
          {title}\r
        </text>\r
      )}\r
\r
      {/* Overlay Legend */}\r
      {hasLegend && (\r
        <g transform={\`translate(\${padLeft}, \${hasTitle ? 54 : 18})\`}>\r
          <g>\r
            <rect x={0} y={4} width={18} height={14} rx={3} fill={barBaseColor} fillOpacity={0.8} />\r
            <text x={26} y={16} fill={theme.colors.textSecondary} fontSize={18} fontWeight={600}>\r
              {resolvedMetric === 'density'\r
                ? 'Biểu đồ cột (Mật độ)'\r
                : resolvedMetric === 'frequency'\r
                  ? 'Biểu đồ cột (Tần suất %)'\r
                  : 'Biểu đồ tần số'}\r
            </text>\r
          </g>\r
          {showPolygon && (\r
            <g transform="translate(240, 0)">\r
              <line\r
                x1={0}\r
                y1={11}\r
                x2={24}\r
                y2={11}\r
                stroke={resolvedPolygonColor}\r
                strokeWidth={3.5}\r
              />\r
              <circle cx={12} cy={11} r={4.5} fill={resolvedPolygonColor} />\r
              <text x={32} y={16} fill={theme.colors.textPrimary} fontSize={18} fontWeight={600}>\r
                Đa giác tần số\r
              </text>\r
            </g>\r
          )}\r
          {showOgive && (\r
            <g transform={\`translate(\${showPolygon ? 440 : 240}, 0)\`}>\r
              <line\r
                x1={0}\r
                y1={11}\r
                x2={24}\r
                y2={11}\r
                stroke={resolvedOgiveColor}\r
                strokeWidth={3.5}\r
                strokeDasharray="6 4"\r
              />\r
              <circle cx={12} cy={11} r={4.5} fill={resolvedOgiveColor} />\r
              <text x={32} y={16} fill={theme.colors.textPrimary} fontSize={18} fontWeight={600}>\r
                Tần số tích lũy (Ogive)\r
              </text>\r
            </g>\r
          )}\r
        </g>\r
      )}\r
\r
      {/* Horizontal Grid & Left Y Ticks */}\r
      {[0, ...yTicks].map((tv) => {\r
        const y = toSvgY(tv);\r
        if (y < padTop - 2 || y > padTop + plotH + 2) return null;\r
        return (\r
          <g key={\`hy-\${tv}\`}>\r
            <line\r
              x1={padLeft}\r
              y1={y}\r
              x2={padLeft + plotW}\r
              y2={y}\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.5}\r
            />\r
            <text\r
              x={padLeft - 12}\r
              y={y + 6}\r
              fill={theme.colors.textMuted}\r
              fontSize={18}\r
              textAnchor="end"\r
              style={{fontVariantNumeric: 'tabular-nums'}}\r
            >\r
              {formatNum(tv, resolvedMetric === 'count' ? 0 : undefined)}\r
            </text>\r
          </g>\r
        );\r
      })}\r
\r
      {/* Right Y Axis for Ogive % */}\r
      {showOgive && (\r
        <g>\r
          <line\r
            x1={padLeft + plotW}\r
            y1={padTop}\r
            x2={padLeft + plotW}\r
            y2={padTop + plotH}\r
            stroke={resolvedOgiveColor}\r
            strokeOpacity={0.6}\r
            strokeWidth={2}\r
          />\r
          {[0, 25, 50, 75, 100].map((pct) => {\r
            const y = toOgiveY(pct);\r
            return (\r
              <g key={\`og-tick-\${pct}\`}>\r
                <line\r
                  x1={padLeft + plotW}\r
                  y1={y}\r
                  x2={padLeft + plotW + 6}\r
                  y2={y}\r
                  stroke={resolvedOgiveColor}\r
                  strokeWidth={2}\r
                />\r
                <text\r
                  x={padLeft + plotW + 12}\r
                  y={y + 6}\r
                  fill={resolvedOgiveColor}\r
                  fontSize={17}\r
                  fontWeight={600}\r
                  textAnchor="start"\r
                  style={{fontVariantNumeric: 'tabular-nums'}}\r
                >\r
                  {pct}%\r
                </text>\r
              </g>\r
            );\r
          })}\r
        </g>\r
      )}\r
\r
      {/* Adjacent Histogram Bars */}\r
      {computedBins.map((bin, idx) => {\r
        const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);\r
        const progress = Math.max(\r
          0,\r
          spring({\r
            frame: localFrame,\r
            fps,\r
            config: {damping: 18, stiffness: 120},\r
          })\r
        );\r
        const val = getMetricValue(bin);\r
        const x1 = toSvgX(bin.from);\r
        const x2 = toSvgX(bin.to);\r
        const barW = Math.max(2, x2 - x1);\r
        const fullY = toSvgY(val);\r
        const fullH = Math.max(0, padTop + plotH - fullY);\r
        const barH = fullH * progress;\r
        const barY = padTop + plotH - barH;\r
        const isHighlighted = !hasHighlightFilter || highlightBins?.includes(idx);\r
        const fill = bin.color ?? barBaseColor;\r
        const displayVal = val * Math.min(1, progress);\r
\r
        return (\r
          <g key={\`hbin-\${bin.from}-\${bin.to}-\${idx}\`}>\r
            <rect\r
              x={x1}\r
              y={barY}\r
              width={barW}\r
              height={barH}\r
              fill={fill}\r
              fillOpacity={isHighlighted ? 0.85 : 0.25}\r
              stroke={theme.colors.background}\r
              strokeWidth={2}\r
            />\r
            {showValues && val > 0 && (\r
              <text\r
                x={(x1 + x2) / 2}\r
                y={barY - 10}\r
                fill={isHighlighted ? theme.colors.textPrimary : theme.colors.textMuted}\r
                fontSize={18}\r
                fontWeight={600}\r
                textAnchor="middle"\r
                opacity={Math.min(1, progress * 2)}\r
                style={{fontVariantNumeric: 'tabular-nums'}}\r
              >\r
                {formatNum(displayVal, resolvedDecimals)}\r
                {resolvedMetric === 'frequency' ? '%' : ''}\r
              </text>\r
            )}\r
            {intervalNotation && (\r
              <text\r
                x={(x1 + x2) / 2}\r
                y={padTop + plotH + 30}\r
                fill={theme.colors.textMuted}\r
                fontSize={16}\r
                textAnchor="middle"\r
                style={{fontVariantNumeric: 'tabular-nums'}}\r
              >\r
                {bin.label ?? \`[\${formatNum(bin.from)}; \${formatNum(bin.to)})\`}\r
              </text>\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Frequency Polygon */}\r
      {polygonData && (\r
        <g>\r
          <path\r
            d={polygonData.d}\r
            fill="none"\r
            stroke={resolvedPolygonColor}\r
            strokeWidth={3.5}\r
            strokeLinecap="round"\r
            strokeLinejoin="round"\r
            strokeDasharray={polygonData.length || 1}\r
            strokeDashoffset={(polygonData.length || 1) * (1 - overlayProgress)}\r
          />\r
          {polygonData.pts.map((pt, idx) => {\r
            const thresh = computedBins.length > 1 ? idx / (computedBins.length - 1) : 0;\r
            return (\r
              <circle\r
                key={\`poly-pt-\${idx}\`}\r
                cx={pt.x}\r
                cy={pt.y}\r
                r={5.5}\r
                fill={resolvedPolygonColor}\r
                stroke={theme.colors.background}\r
                strokeWidth={2}\r
                opacity={overlayProgress >= thresh ? 1 : 0}\r
              />\r
            );\r
          })}\r
        </g>\r
      )}\r
\r
      {/* Cumulative Ogive */}\r
      {ogiveData && (\r
        <g>\r
          <path\r
            d={ogiveData.d}\r
            fill="none"\r
            stroke={resolvedOgiveColor}\r
            strokeWidth={3.5}\r
            strokeLinecap="round"\r
            strokeLinejoin="round"\r
            strokeDasharray={ogiveData.length || 1}\r
            strokeDashoffset={(ogiveData.length || 1) * (1 - overlayProgress)}\r
          />\r
          {ogiveData.pts.map((pt, idx) => {\r
            const thresh = ogiveData.pts.length > 1 ? idx / (ogiveData.pts.length - 1) : 0;\r
            return (\r
              <circle\r
                key={\`og-pt-\${idx}\`}\r
                cx={pt.x}\r
                cy={pt.y}\r
                r={5}\r
                fill={resolvedOgiveColor}\r
                stroke={theme.colors.background}\r
                strokeWidth={2}\r
                opacity={overlayProgress >= thresh ? 1 : 0}\r
              />\r
            );\r
          })}\r
        </g>\r
      )}\r
\r
      {/* Axes */}\r
      <line\r
        x1={padLeft}\r
        y1={padTop}\r
        x2={padLeft}\r
        y2={padTop + plotH}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.5}\r
      />\r
      <line\r
        x1={padLeft}\r
        y1={padTop + plotH}\r
        x2={padLeft + plotW}\r
        y2={padTop + plotH}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.5}\r
      />\r
\r
      {/* Continuous Boundary Ticks */}\r
      {!intervalNotation &&\r
        xBoundaries.map((bv, idx) => {\r
          const x = toSvgX(bv);\r
          return (\r
            <g key={\`xb-\${idx}-\${bv}\`}>\r
              <line\r
                x1={x}\r
                y1={padTop + plotH}\r
                x2={x}\r
                y2={padTop + plotH + 7}\r
                stroke={theme.colors.axis}\r
                strokeWidth={2}\r
              />\r
              <text\r
                x={x}\r
                y={padTop + plotH + 28}\r
                fill={theme.colors.textMuted}\r
                fontSize={18}\r
                textAnchor="middle"\r
                style={{fontVariantNumeric: 'tabular-nums'}}\r
              >\r
                {formatNum(bv)}\r
              </text>\r
            </g>\r
          );\r
        })}\r
\r
      {/* Axis Labels */}\r
      {xLabelLatex ? (\r
        <SvgLatex\r
          latex={xLabelLatex}\r
          x={padLeft + plotW / 2}\r
          y={height - 22}\r
          fontSize={20}\r
          color={theme.colors.textSecondary}\r
        />\r
      ) : (\r
        xLabel && (\r
          <text\r
            x={padLeft + plotW / 2}\r
            y={height - 16}\r
            fill={theme.colors.textSecondary}\r
            fontSize={20}\r
            fontWeight={600}\r
            textAnchor="middle"\r
          >\r
            {xLabel}\r
          </text>\r
        )\r
      )}\r
\r
      {yLabelLatex ? (\r
        <SvgLatex\r
          latex={yLabelLatex}\r
          x={26}\r
          y={padTop + plotH / 2}\r
          fontSize={20}\r
          color={theme.colors.textSecondary}\r
          rotation={-90}\r
        />\r
      ) : (\r
        <text\r
          x={26}\r
          y={padTop + plotH / 2}\r
          fill={theme.colors.textSecondary}\r
          fontSize={20}\r
          fontWeight={600}\r
          textAnchor="middle"\r
          transform={\`rotate(-90 26 \${padTop + plotH / 2})\`}\r
        >\r
          {autoYAxisLabel}\r
        </text>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};