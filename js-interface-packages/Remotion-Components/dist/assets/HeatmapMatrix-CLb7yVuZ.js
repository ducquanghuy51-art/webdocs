var e=`import React, {useMemo} from 'react';\r
import {spring} from 'remotion';\r
import {\r
  isBrightColor,\r
  lerpRgbColor,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useSvgId,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export type HeatmapColorScale =\r
  | 'sequential'\r
  | 'diverging'\r
  | 'confusion'\r
  | {lowColor: string; midColor?: string; highColor: string};\r
\r
export interface HeatmapAxisItem {\r
  label: string;\r
  labelLatex?: string;\r
}\r
\r
export interface HeatmapHighlightCell {\r
  row: number;\r
  col: number;\r
  color?: string;\r
}\r
\r
export interface HeatmapMatrixProps {\r
  values: Array<Array<number | null>>;\r
  rowLabels: Array<string | HeatmapAxisItem>;\r
  colLabels: Array<string | HeatmapAxisItem>;\r
  colorScale?: HeatmapColorScale;\r
  minValue?: number;\r
  maxValue?: number;\r
  title?: string;\r
  xAxisTitle?: string;\r
  yAxisTitle?: string;\r
  showValues?: boolean;\r
  showColorbar?: boolean;\r
  decimalPlaces?: number;\r
  unit?: string;\r
  nullLabel?: string;\r
  highlightCells?: HeatmapHighlightCell[];\r
  width?: number;\r
  height?: number;\r
  staggerFrames?: number;\r
  delayFrames?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const normalizeAxisItem = (item: string | HeatmapAxisItem): HeatmapAxisItem =>\r
  typeof item === 'string' ? {label: item} : item;\r
\r
const formatCellNumber = (v: number, decimals?: number): string => {\r
  if (!Number.isFinite(v)) return '—';\r
  if (decimals !== undefined) return v.toFixed(decimals);\r
  return Number.isInteger(v) ? String(v) : String(Number(v.toFixed(2)));\r
};\r
\r
export const HeatmapMatrix: React.FC<HeatmapMatrixProps> = ({\r
  values,\r
  rowLabels,\r
  colLabels,\r
  colorScale = 'sequential',\r
  minValue,\r
  maxValue,\r
  title,\r
  xAxisTitle,\r
  yAxisTitle,\r
  showValues = true,\r
  showColorbar = true,\r
  decimalPlaces,\r
  unit = '',\r
  nullLabel = '—',\r
  highlightCells,\r
  width = 1040,\r
  height = 660,\r
  staggerFrames = 2,\r
  delayFrames = 0,\r
  ariaLabel = '2D heatmap and confusion matrix',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const numRows = Math.max(1, rowLabels.length, values.length);\r
  const numCols = Math.max(1, colLabels.length, ...(values.map((r) => r.length)));\r
\r
  const {resolvedMin, resolvedMax, resolvedDecimals} = useMemo(() => {\r
    const nums: number[] = [];\r
    for (const row of values) {\r
      for (const v of row) {\r
        if (v !== null && Number.isFinite(v)) nums.push(v);\r
      }\r
    }\r
    const rawMin = nums.length > 0 ? Math.min(...nums) : 0;\r
    const rawMax = nums.length > 0 ? Math.max(...nums) : 1;\r
    const hasDecimal = nums.some((v) => !Number.isInteger(v));\r
\r
    if (colorScale === 'diverging' && minValue === undefined && maxValue === undefined) {\r
      const absMax = Math.max(1e-6, Math.abs(rawMin), Math.abs(rawMax));\r
      return {\r
        resolvedMin: -absMax,\r
        resolvedMax: absMax,\r
        resolvedDecimals: decimalPlaces ?? (hasDecimal ? 2 : 0),\r
      };\r
    }\r
\r
    const rMin = minValue ?? (colorScale === 'confusion' || rawMin >= 0 ? Math.min(0, rawMin) : rawMin);\r
    const rMax = maxValue ?? (rawMax > rMin ? rawMax : rMin + 1);\r
    return {\r
      resolvedMin: rMin,\r
      resolvedMax: rMax,\r
      resolvedDecimals: decimalPlaces ?? (hasDecimal ? 2 : 0),\r
    };\r
  }, [values, colorScale, minValue, maxValue, decimalPlaces]);\r
\r
  const palette = useMemo(() => {\r
    const baseSurface = theme.colors.surfaceElevated;\r
    if (typeof colorScale === 'object') {\r
      return {\r
        low: colorScale.lowColor,\r
        mid: colorScale.midColor ?? baseSurface,\r
        high: colorScale.highColor,\r
      };\r
    }\r
    if (colorScale === 'diverging') {\r
      return {\r
        low: theme.colors.danger,\r
        mid: baseSurface,\r
        high: theme.colors.accent,\r
      };\r
    }\r
    if (colorScale === 'confusion') {\r
      return {\r
        low: baseSurface,\r
        mid: baseSurface,\r
        high: theme.colors.success,\r
        offDiagHigh: theme.colors.danger,\r
      };\r
    }\r
    return {\r
      low: baseSurface,\r
      mid: baseSurface,\r
      high: theme.colors.accent,\r
    };\r
  }, [colorScale, theme.colors]);\r
\r
  const getCellFill = (val: number | null, r: number, c: number): string => {\r
    if (val === null || !Number.isFinite(val)) {\r
      return theme.mode === 'dark' ? theme.colors.background : theme.colors.grid;\r
    }\r
    if (colorScale === 'confusion') {\r
      const norm = (val - resolvedMin) / Math.max(1e-6, resolvedMax - resolvedMin);\r
      const t = Math.max(0.08, Math.min(1, norm));\r
      return r === c\r
        ? lerpRgbColor(palette.low, palette.high, t)\r
        : lerpRgbColor(palette.low, palette.offDiagHigh ?? theme.colors.danger, norm * 0.85);\r
    }\r
    if (colorScale === 'diverging' || (typeof colorScale === 'object' && colorScale.midColor)) {\r
      const mid = (resolvedMin + resolvedMax) / 2;\r
      if (val >= mid) {\r
        const t = (val - mid) / Math.max(1e-6, resolvedMax - mid);\r
        return lerpRgbColor(palette.mid, palette.high, t);\r
      }\r
      const t = (mid - val) / Math.max(1e-6, mid - resolvedMin);\r
      return lerpRgbColor(palette.mid, palette.low, t);\r
    }\r
    const t = (val - resolvedMin) / Math.max(1e-6, resolvedMax - resolvedMin);\r
    return lerpRgbColor(palette.low, palette.high, t);\r
  };\r
\r
  const hasTitle = Boolean(title);\r
  const padTop = (hasTitle ? 60 : 28) + (xAxisTitle ? 38 : 10) + 46;\r
  const padLeft = (yAxisTitle ? 56 : 24) + 132;\r
  const padRight = showColorbar ? 108 : 36;\r
  const padBottom = 34;\r
\r
  const gridW = Math.max(120, width - padLeft - padRight);\r
  const gridH = Math.max(120, height - padTop - padBottom);\r
  const cellW = gridW / numCols;\r
  const cellH = gridH / numRows;\r
\r
  const parsedRows = rowLabels.map(normalizeAxisItem);\r
  const parsedCols = colLabels.map(normalizeAxisItem);\r
  const gradId = useSvgId('hm-grad');\r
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
      <defs>\r
        <linearGradient id={gradId} x1="0" y1="1" x2="0" y2="0">\r
          <stop offset="0%" stopColor={palette.low} />\r
          {(colorScale === 'diverging' || (typeof colorScale === 'object' && colorScale.midColor)) && (\r
            <stop offset="50%" stopColor={palette.mid} />\r
          )}\r
          <stop offset="100%" stopColor={palette.high} />\r
        </linearGradient>\r
      </defs>\r
\r
      {title && (\r
        <text\r
          x={width / 2}\r
          y={36}\r
          fill={theme.colors.textPrimary}\r
          fontSize={26}\r
          fontWeight={700}\r
          textAnchor="middle"\r
        >\r
          {title}\r
        </text>\r
      )}\r
\r
      {xAxisTitle && (\r
        <text\r
          x={padLeft + gridW / 2}\r
          y={hasTitle ? 72 : 34}\r
          fill={theme.colors.textSecondary}\r
          fontSize={19}\r
          fontWeight={700}\r
          textAnchor="middle"\r
        >\r
          {xAxisTitle}\r
        </text>\r
      )}\r
\r
      {yAxisTitle && (\r
        <text\r
          x={32}\r
          y={padTop + gridH / 2}\r
          fill={theme.colors.textSecondary}\r
          fontSize={19}\r
          fontWeight={700}\r
          textAnchor="middle"\r
          transform={\`rotate(-90 32 \${padTop + gridH / 2})\`}\r
        >\r
          {yAxisTitle}\r
        </text>\r
      )}\r
\r
      {/* Column Headers */}\r
      {parsedCols.map((col, cIdx) => {\r
        const cx = padLeft + (cIdx + 0.5) * cellW;\r
        const cy = padTop - 20;\r
        return col.labelLatex ? (\r
          <SvgLatex\r
            key={\`hm-col-\${cIdx}\`}\r
            latex={col.labelLatex}\r
            x={cx}\r
            y={cy}\r
            fontSize={18}\r
            color={theme.colors.textPrimary}\r
          />\r
        ) : (\r
          <text\r
            key={\`hm-col-\${cIdx}\`}\r
            x={cx}\r
            y={cy + 6}\r
            fill={theme.colors.textPrimary}\r
            fontSize={18}\r
            fontWeight={600}\r
            textAnchor="middle"\r
          >\r
            {col.label}\r
          </text>\r
        );\r
      })}\r
\r
      {/* Row Headers */}\r
      {parsedRows.map((row, rIdx) => {\r
        const rx = padLeft - 14;\r
        const ry = padTop + (rIdx + 0.5) * cellH;\r
        return row.labelLatex ? (\r
          <SvgLatex\r
            key={\`hm-row-\${rIdx}\`}\r
            latex={row.labelLatex}\r
            x={rx}\r
            y={ry}\r
            fontSize={18}\r
            anchor="end"\r
            color={theme.colors.textPrimary}\r
          />\r
        ) : (\r
          <text\r
            key={\`hm-row-\${rIdx}\`}\r
            x={rx}\r
            y={ry + 6}\r
            fill={theme.colors.textPrimary}\r
            fontSize={18}\r
            fontWeight={600}\r
            textAnchor="end"\r
          >\r
            {row.label}\r
          </text>\r
        );\r
      })}\r
\r
      {/* Heatmap Cells */}\r
      {Array.from({length: numRows}, (_, rIdx) =>\r
        Array.from({length: numCols}, (__, cIdx) => {\r
          const val = values[rIdx]?.[cIdx] ?? null;\r
          const cellDelay = delayFrames + (rIdx + cIdx) * staggerFrames;\r
          const pop = Math.max(\r
            0,\r
            spring({\r
              frame: Math.max(0, frame - cellDelay),\r
              fps,\r
              config: {damping: 20, stiffness: 150},\r
            })\r
          );\r
          const x = padLeft + cIdx * cellW;\r
          const y = padTop + rIdx * cellH;\r
          const fill = getCellFill(val, rIdx, cIdx);\r
          const darkContrastText =\r
            theme.mode === 'light' ? theme.colors.textPrimary : theme.colors.textOnAccent;\r
          const lightContrastText =\r
            theme.mode === 'dark' ? theme.colors.textPrimary : theme.colors.textOnAccent;\r
          const textColor =\r
            val === null\r
              ? theme.colors.textMuted\r
              : isBrightColor(fill)\r
                ? darkContrastText\r
                : lightContrastText;\r
          const hl = highlightCells?.find((h) => h.row === rIdx && h.col === cIdx);\r
          const cellFontSize = Math.max(15, Math.min(24, Math.round(Math.min(cellW, cellH) * 0.28)));\r
\r
          return (\r
            <g key={\`hm-cell-\${rIdx}-\${cIdx}\`} opacity={Math.min(1, pop * 1.4)}>\r
              <rect\r
                x={x + 2}\r
                y={y + 2}\r
                width={Math.max(4, cellW - 4)}\r
                height={Math.max(4, cellH - 4)}\r
                rx={8}\r
                fill={fill}\r
                stroke={hl ? (hl.color ?? theme.colors.warning) : theme.colors.borderSubtle}\r
                strokeWidth={hl ? 3.5 : 1.5}\r
              />\r
              {showValues && (\r
                <text\r
                  x={x + cellW / 2}\r
                  y={y + cellH / 2 + cellFontSize * 0.34}\r
                  fill={textColor}\r
                  fontSize={cellFontSize}\r
                  fontWeight={700}\r
                  textAnchor="middle"\r
                  style={{fontVariantNumeric: 'tabular-nums'}}\r
                >\r
                  {val === null ? nullLabel : \`\${formatCellNumber(val, resolvedDecimals)}\${unit}\`}\r
                </text>\r
              )}\r
            </g>\r
          );\r
        })\r
      )}\r
\r
      {/* Colorbar Scale */}\r
      {showColorbar && (\r
        <g transform={\`translate(\${padLeft + gridW + 26}, \${padTop})\`}>\r
          <rect\r
            x={0}\r
            y={0}\r
            width={20}\r
            height={gridH}\r
            rx={6}\r
            fill={\`url(#\${gradId})\`}\r
            stroke={theme.colors.border}\r
            strokeWidth={1.5}\r
          />\r
          <text\r
            x={28}\r
            y={14}\r
            fill={theme.colors.textSecondary}\r
            fontSize={16}\r
            fontWeight={600}\r
            style={{fontVariantNumeric: 'tabular-nums'}}\r
          >\r
            {formatCellNumber(resolvedMax, resolvedDecimals)}\r
            {unit}\r
          </text>\r
          {(colorScale === 'diverging' || (typeof colorScale === 'object' && colorScale.midColor)) && (\r
            <text\r
              x={28}\r
              y={gridH / 2 + 5}\r
              fill={theme.colors.textMuted}\r
              fontSize={16}\r
              style={{fontVariantNumeric: 'tabular-nums'}}\r
            >\r
              {formatCellNumber((resolvedMin + resolvedMax) / 2, resolvedDecimals)}\r
            </text>\r
          )}\r
          <text\r
            x={28}\r
            y={gridH - 2}\r
            fill={theme.colors.textSecondary}\r
            fontSize={16}\r
            fontWeight={600}\r
            style={{fontVariantNumeric: 'tabular-nums'}}\r
          >\r
            {formatCellNumber(resolvedMin, resolvedDecimals)}\r
            {unit}\r
          </text>\r
        </g>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};