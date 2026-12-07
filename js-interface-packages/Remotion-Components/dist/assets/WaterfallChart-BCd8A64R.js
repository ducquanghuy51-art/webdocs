var e=`import React, {useMemo} from 'react';\r
import {spring} from 'remotion';\r
import {\r
  mapDomainToSvg,\r
  niceTickValues,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export type WaterfallItemKind = 'start' | 'delta' | 'total';\r
\r
export interface WaterfallItem {\r
  id: string;\r
  label?: string;\r
  labelLatex?: string;\r
  /** Numeric amount (for 'total', omit or leave undefined to auto-sum running total). */\r
  value?: number;\r
  kind?: WaterfallItemKind;\r
  color?: string;\r
}\r
\r
export interface WaterfallChartProps {\r
  items: WaterfallItem[];\r
  title?: string;\r
  yLabel?: string;\r
  yLabelLatex?: string;\r
  unit?: string;\r
  prefix?: string;\r
  decimalPlaces?: number;\r
  yDomain?: [number, number];\r
  showConnectors?: boolean;\r
  showValues?: boolean;\r
  width?: number;\r
  height?: number;\r
  staggerFrames?: number;\r
  delayFrames?: number;\r
  totalColor?: string;\r
  positiveColor?: string;\r
  negativeColor?: string;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
interface ComputedWaterfallBar {\r
  id: string;\r
  label: string;\r
  labelLatex?: string;\r
  kind: WaterfallItemKind;\r
  displayAmount: number;\r
  startY: number;\r
  endY: number;\r
  connectorY: number;\r
  color: string;\r
}\r
\r
const fmtAmount = (val: number, decimals: number): string => {\r
  if (!Number.isFinite(val)) return '0';\r
  const rounded = Number(val.toFixed(decimals));\r
  return decimals > 0 ? rounded.toFixed(decimals) : String(rounded);\r
};\r
\r
export const WaterfallChart: React.FC<WaterfallChartProps> = ({\r
  items,\r
  title,\r
  yLabel,\r
  yLabelLatex,\r
  unit = '',\r
  prefix = '',\r
  decimalPlaces = 0,\r
  yDomain,\r
  showConnectors = true,\r
  showValues = true,\r
  width = 1100,\r
  height = 650,\r
  staggerFrames = 6,\r
  delayFrames = 0,\r
  totalColor,\r
  positiveColor,\r
  negativeColor,\r
  ariaLabel = 'Cumulative waterfall bridge chart',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const resolvedTotalColor = totalColor ?? theme.colors.accent;\r
  const resolvedPosColor = positiveColor ?? theme.colors.success;\r
  const resolvedNegColor = negativeColor ?? theme.colors.danger;\r
\r
  const computedBars: ComputedWaterfallBar[] = useMemo(() => {\r
    let running = 0;\r
    return items.map((item, idx) => {\r
      const kind: WaterfallItemKind =\r
        item.kind ?? (idx === 0 ? 'start' : 'delta');\r
\r
      if (kind === 'start') {\r
        const val = item.value ?? 0;\r
        running = val;\r
        return {\r
          id: item.id,\r
          label: item.label ?? item.id,\r
          labelLatex: item.labelLatex,\r
          kind,\r
          displayAmount: val,\r
          startY: 0,\r
          endY: val,\r
          connectorY: val,\r
          color: item.color ?? resolvedTotalColor,\r
        };\r
      }\r
\r
      if (kind === 'total') {\r
        const totalVal = item.value ?? running;\r
        running = totalVal;\r
        return {\r
          id: item.id,\r
          label: item.label ?? item.id,\r
          labelLatex: item.labelLatex,\r
          kind,\r
          displayAmount: totalVal,\r
          startY: 0,\r
          endY: totalVal,\r
          connectorY: totalVal,\r
          color: item.color ?? resolvedTotalColor,\r
        };\r
      }\r
\r
      const delta = item.value ?? 0;\r
      const startY = running;\r
      const endY = running + delta;\r
      running = endY;\r
      return {\r
        id: item.id,\r
        label: item.label ?? item.id,\r
        labelLatex: item.labelLatex,\r
        kind,\r
        displayAmount: delta,\r
        startY,\r
        endY,\r
        connectorY: endY,\r
        color: item.color ?? (delta >= 0 ? resolvedPosColor : resolvedNegColor),\r
      };\r
    });\r
  }, [items, resolvedTotalColor, resolvedPosColor, resolvedNegColor]);\r
\r
  const resolvedDomain: [number, number] = useMemo(() => {\r
    if (yDomain) return yDomain;\r
    const allY = [0];\r
    for (const b of computedBars) {\r
      allY.push(b.startY, b.endY);\r
    }\r
    const minY = Math.min(...allY);\r
    const maxY = Math.max(...allY);\r
    const span = Math.max(1, maxY - minY);\r
    return [\r
      minY < 0 ? minY - span * 0.16 : 0,\r
      maxY > 0 ? maxY + span * 0.18 : span * 0.18,\r
    ];\r
  }, [yDomain, computedBars]);\r
\r
  const yTicks = useMemo(() => {\r
    const t = niceTickValues(resolvedDomain, 5);\r
    return resolvedDomain[0] <= 0 && resolvedDomain[1] >= 0 ? [0, ...t] : t;\r
  }, [resolvedDomain]);\r
\r
  const hasTitle = Boolean(title);\r
  const padTop = hasTitle ? 68 : 38;\r
  const padBottom = 86;\r
  const padLeft = yLabel || yLabelLatex ? 104 : 84;\r
  const padRight = 44;\r
  const plotW = Math.max(120, width - padLeft - padRight);\r
  const plotH = Math.max(120, height - padTop - padBottom);\r
\r
  const toSvgY = (v: number) =>\r
    mapDomainToSvg(v, resolvedDomain, [padTop + plotH, padTop]);\r
\r
  const slotW = plotW / Math.max(1, computedBars.length);\r
  const barW = Math.min(96, slotW * 0.56);\r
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
      {/* Grid Lines & Ticks */}\r
      {yTicks.map((tv) => {\r
        const y = toSvgY(tv);\r
        if (y < padTop - 2 || y > padTop + plotH + 2) return null;\r
        return (\r
          <g key={\`wy-\${tv}\`}>\r
            <line\r
              x1={padLeft}\r
              y1={y}\r
              x2={padLeft + plotW}\r
              y2={y}\r
              stroke={tv === 0 ? theme.colors.axis : theme.colors.grid}\r
              strokeWidth={tv === 0 ? 2.2 : 1.5}\r
              strokeOpacity={tv === 0 ? 0.75 : 1}\r
            />\r
            <text\r
              x={padLeft - 12}\r
              y={y + 6}\r
              fill={theme.colors.textMuted}\r
              fontSize={18}\r
              textAnchor="end"\r
              style={{fontVariantNumeric: 'tabular-nums'}}\r
            >\r
              {prefix}\r
              {fmtAmount(tv, decimalPlaces)}\r
              {unit}\r
            </text>\r
          </g>\r
        );\r
      })}\r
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
      {/* Connector Lines & Waterfall Bars */}\r
      {computedBars.map((bar, idx) => {\r
        const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);\r
        const prog = Math.max(\r
          0,\r
          spring({\r
            frame: localFrame,\r
            fps,\r
            config: {damping: 18, stiffness: 120},\r
          })\r
        );\r
\r
        const cx = padLeft + slotW * (idx + 0.5);\r
        const yStart = toSvgY(bar.startY);\r
        const yEnd = toSvgY(bar.endY);\r
        const yAnimEnd = yStart + (yEnd - yStart) * prog;\r
        const rectTop = Math.min(yStart, yAnimEnd);\r
        const rectH = Math.max(2, Math.abs(yAnimEnd - yStart));\r
        const isUp = bar.endY >= bar.startY;\r
        const valTextY = isUp ? rectTop - 12 : rectTop + rectH + 24;\r
\r
        const signedPrefix =\r
          bar.kind === 'delta' && bar.displayAmount > 0 ? '+' : '';\r
        const formattedVal = \`\${signedPrefix}\${prefix}\${fmtAmount(bar.displayAmount * Math.min(1, prog), decimalPlaces)}\${unit}\`;\r
\r
        const nextBar = idx < computedBars.length - 1 ? computedBars[idx + 1] : null;\r
        const nextCx = padLeft + slotW * (idx + 1.5);\r
        const connY = toSvgY(bar.connectorY);\r
\r
        return (\r
          <g key={\`wf-\${bar.id}\`}>\r
            {showConnectors && nextBar && (\r
              <line\r
                x1={cx + barW / 2}\r
                y1={connY}\r
                x2={nextCx - barW / 2}\r
                y2={connY}\r
                stroke={theme.colors.axis}\r
                strokeOpacity={0.55 * Math.min(1, prog * 1.6)}\r
                strokeWidth={2}\r
                strokeDasharray="5 4"\r
              />\r
            )}\r
\r
            <rect\r
              x={cx - barW / 2}\r
              y={rectTop}\r
              width={barW}\r
              height={rectH}\r
              rx={6}\r
              fill={bar.color}\r
              fillOpacity={bar.kind === 'total' || bar.kind === 'start' ? 0.92 : 0.85}\r
            />\r
\r
            {showValues && (\r
              <text\r
                x={cx}\r
                y={valTextY}\r
                fill={bar.kind === 'delta' ? bar.color : theme.colors.textPrimary}\r
                fontSize={19}\r
                fontWeight={700}\r
                textAnchor="middle"\r
                opacity={Math.min(1, prog * 2)}\r
                style={{fontVariantNumeric: 'tabular-nums'}}\r
              >\r
                {formattedVal}\r
              </text>\r
            )}\r
\r
            {bar.labelLatex ? (\r
              <SvgLatex\r
                latex={bar.labelLatex}\r
                x={cx}\r
                y={padTop + plotH + 34}\r
                fontSize={19}\r
                color={theme.colors.textSecondary}\r
              />\r
            ) : (\r
              <text\r
                x={cx}\r
                y={padTop + plotH + 34}\r
                fill={\r
                  bar.kind === 'total'\r
                    ? theme.colors.textPrimary\r
                    : theme.colors.textSecondary\r
                }\r
                fontSize={18}\r
                fontWeight={bar.kind === 'total' ? 700 : 500}\r
                textAnchor="middle"\r
              >\r
                {bar.label}\r
              </text>\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Y Axis Label */}\r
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
        yLabel && (\r
          <text\r
            x={26}\r
            y={padTop + plotH / 2}\r
            fill={theme.colors.textSecondary}\r
            fontSize={20}\r
            fontWeight={600}\r
            textAnchor="middle"\r
            transform={\`rotate(-90 26 \${padTop + plotH / 2})\`}\r
          >\r
            {yLabel}\r
          </text>\r
        )\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};