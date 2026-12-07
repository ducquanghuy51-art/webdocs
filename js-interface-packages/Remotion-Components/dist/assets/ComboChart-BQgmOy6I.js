var e=`import React, {useMemo} from 'react';\r
import {interpolate, spring} from 'remotion';\r
import {\r
  computePolylineLength,\r
  mapDomainToSvg,\r
  MotionTimingProps,\r
  niceTickValues,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export interface ComboBarSeries {\r
  id: string;\r
  label: string;\r
  values: number[];\r
  color?: string;\r
  axis?: 'left' | 'right';\r
}\r
\r
export interface ComboLineSeries {\r
  id: string;\r
  label: string;\r
  values: number[];\r
  color?: string;\r
  axis?: 'left' | 'right';\r
  dashed?: boolean;\r
  smooth?: boolean;\r
  showMarkers?: boolean;\r
}\r
\r
export interface ComboAxisConfig {\r
  label?: string;\r
  labelLatex?: string;\r
  unit?: string;\r
  domain?: [number, number];\r
  color?: string;\r
  decimalPlaces?: number;\r
}\r
\r
export interface ComboChartProps extends MotionTimingProps {\r
  categories: string[];\r
  barSeries?: ComboBarSeries[];\r
  lineSeries?: ComboLineSeries[];\r
  leftAxis?: ComboAxisConfig;\r
  rightAxis?: ComboAxisConfig;\r
  title?: string;\r
  showBarValues?: boolean;\r
  showLineValues?: boolean;\r
  showLegend?: boolean;\r
  width?: number;\r
  height?: number;\r
  staggerFrames?: number;\r
  /** @deprecated Use \`durationFrames\` instead. */\r
  lineDrawDuration?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const fmtAxisVal = (val: number, decimals?: number): string => {\r
  if (!Number.isFinite(val)) return '0';\r
  if (decimals !== undefined) return val.toFixed(decimals);\r
  const rounded = Number(val.toPrecision(6));\r
  if (Math.abs(rounded) < 1e-9) return '0';\r
  return String(Number(rounded.toFixed(2)));\r
};\r
\r
const buildSmoothSvgPath = (pts: ReadonlyArray<{x: number; y: number}>): string => {\r
  if (pts.length === 0) return '';\r
  if (pts.length === 1) return \`M \${pts[0].x.toFixed(2)} \${pts[0].y.toFixed(2)}\`;\r
  if (pts.length === 2) {\r
    return \`M \${pts[0].x.toFixed(2)} \${pts[0].y.toFixed(2)} L \${pts[1].x.toFixed(2)} \${pts[1].y.toFixed(2)}\`;\r
  }\r
  const cmds: string[] = [\`M \${pts[0].x.toFixed(2)} \${pts[0].y.toFixed(2)}\`];\r
  for (let i = 0; i < pts.length - 1; i++) {\r
    const p0 = pts[Math.max(0, i - 1)];\r
    const p1 = pts[i];\r
    const p2 = pts[i + 1];\r
    const p3 = pts[Math.min(pts.length - 1, i + 2)];\r
    const cp1x = p1.x + (p2.x - p0.x) / 6;\r
    const cp1y = p1.y + (p2.y - p0.y) / 6;\r
    const cp2x = p2.x - (p3.x - p1.x) / 6;\r
    const cp2y = p2.y - (p3.y - p1.y) / 6;\r
    cmds.push(\r
      \`C \${cp1x.toFixed(2)} \${cp1y.toFixed(2)}, \${cp2x.toFixed(2)} \${cp2y.toFixed(2)}, \${p2.x.toFixed(2)} \${p2.y.toFixed(2)}\`\r
    );\r
  }\r
  return cmds.join(' ');\r
};\r
\r
export const ComboChart: React.FC<ComboChartProps> = ({\r
  categories,\r
  barSeries = [],\r
  lineSeries = [],\r
  leftAxis,\r
  rightAxis,\r
  title,\r
  showBarValues = false,\r
  showLineValues = true,\r
  showLegend = true,\r
  width = 1100,\r
  height = 660,\r
  staggerFrames = 4,\r
  durationFrames,\r
  lineDrawDuration = 36,\r
  delayFrames = 0,\r
  ariaLabel = 'Dual-axis combo bar and line chart',\r
  style,\r
}) => {\r
  const resolvedDuration = durationFrames ?? lineDrawDuration;\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const barPalette = [\r
    theme.colors.accent,\r
    theme.colors.seriesPalette[1] ?? theme.colors.accent,\r
    theme.colors.seriesPalette[4] ?? theme.colors.accent,\r
  ];\r
  const linePalette = [theme.colors.warning, theme.colors.danger, theme.colors.success];\r
\r
  const resolvedBars = useMemo(\r
    () =>\r
      barSeries.map((s, idx) => ({\r
        ...s,\r
        axis: s.axis ?? 'left',\r
        color: s.color ?? barPalette[idx % barPalette.length],\r
      })),\r
    [barSeries, theme.colors]\r
  );\r
\r
  const resolvedLines = useMemo(\r
    () =>\r
      lineSeries.map((s, idx) => ({\r
        ...s,\r
        axis: s.axis ?? 'right',\r
        color: s.color ?? linePalette[idx % linePalette.length],\r
      })),\r
    [lineSeries, theme.colors]\r
  );\r
\r
  const computeDomain = (\r
    axisName: 'left' | 'right',\r
    explicit?: [number, number]\r
  ): [number, number] => {\r
    if (explicit) return explicit;\r
    const vals: number[] = [];\r
    for (const bs of resolvedBars) {\r
      if (bs.axis === axisName) vals.push(...bs.values);\r
    }\r
    for (const ls of resolvedLines) {\r
      if (ls.axis === axisName) vals.push(...ls.values);\r
    }\r
    if (vals.length === 0) return [0, 100];\r
    const minVal = Math.min(0, ...vals);\r
    const maxVal = Math.max(0, ...vals);\r
    if (minVal === maxVal) return [0, Math.max(1, maxVal + 10)];\r
    const span = maxVal - minVal;\r
    return [minVal < 0 ? minVal - span * 0.1 : 0, maxVal + span * 0.16];\r
  };\r
\r
  const leftDomain = useMemo(\r
    () => computeDomain('left', leftAxis?.domain),\r
    [resolvedBars, resolvedLines, leftAxis?.domain]\r
  );\r
  const hasRightData =\r
    resolvedBars.some((s) => s.axis === 'right') ||\r
    resolvedLines.some((s) => s.axis === 'right') ||\r
    Boolean(rightAxis);\r
  const rightDomain = useMemo(\r
    () => computeDomain('right', rightAxis?.domain),\r
    [resolvedBars, resolvedLines, rightAxis?.domain]\r
  );\r
\r
  const leftTicks = useMemo(() => {\r
    const t = niceTickValues(leftDomain, 5);\r
    return leftDomain[0] <= 0 && leftDomain[1] >= 0 ? [0, ...t] : t;\r
  }, [leftDomain]);\r
  const rightTicks = useMemo(() => {\r
    const t = niceTickValues(rightDomain, 5);\r
    return rightDomain[0] <= 0 && rightDomain[1] >= 0 ? [0, ...t] : t;\r
  }, [rightDomain]);\r
\r
  const hasTitle = Boolean(title);\r
  const legendItems = [\r
    ...resolvedBars.map((b) => ({kind: 'bar' as const, id: b.id, label: b.label, color: b.color, dashed: false})),\r
    ...resolvedLines.map((l) => ({kind: 'line' as const, id: l.id, label: l.label, color: l.color, dashed: Boolean(l.dashed)})),\r
  ];\r
  const padTop = (hasTitle ? 48 : 16) + (showLegend && legendItems.length > 0 ? 40 : 18);\r
  const padLeft = leftAxis?.label || leftAxis?.labelLatex ? 106 : 84;\r
  const padRight = hasRightData ? (rightAxis?.label || rightAxis?.labelLatex ? 106 : 84) : 48;\r
  const padBottom = 74;\r
  const plotW = Math.max(120, width - padLeft - padRight);\r
  const plotH = Math.max(120, height - padTop - padBottom);\r
\r
  const toLeftY = (v: number) => mapDomainToSvg(v, leftDomain, [padTop + plotH, padTop]);\r
  const toRightY = (v: number) => mapDomainToSvg(v, rightDomain, [padTop + plotH, padTop]);\r
  const toAxisY = (axis: 'left' | 'right', v: number) =>\r
    axis === 'right' ? toRightY(v) : toLeftY(v);\r
\r
  const slotW = plotW / Math.max(1, categories.length);\r
  const groupW = Math.min(slotW * 0.68, 120);\r
  const barGap = 6;\r
  const singleBarW =\r
    resolvedBars.length > 0\r
      ? Math.max(10, (groupW - barGap * Math.max(0, resolvedBars.length - 1)) / resolvedBars.length)\r
      : 0;\r
\r
  const lineStartFrame = delayFrames + Math.min(20, categories.length * 2);\r
  const lineProgress =\r
    resolvedDuration > 0\r
      ? interpolate(frame - lineStartFrame, [0, resolvedDuration], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : frame >= lineStartFrame\r
        ? 1\r
        : 0;\r
\r
  const leftAxisColor = leftAxis?.color ?? resolvedBars[0]?.color ?? theme.colors.axis;\r
  const rightAxisColor = rightAxis?.color ?? resolvedLines[0]?.color ?? theme.colors.warning;\r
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
      {/* Legend */}\r
      {showLegend && legendItems.length > 0 && (\r
        <g transform={\`translate(\${padLeft}, \${hasTitle ? 54 : 18})\`}>\r
          {legendItems.map((item, idx) => {\r
            const xOff = (idx % 4) * 230;\r
            const yOff = Math.floor(idx / 4) * 24;\r
            return (\r
              <g key={\`cleg-\${item.kind}-\${item.id}\`} transform={\`translate(\${xOff}, \${yOff})\`}>\r
                {item.kind === 'bar' ? (\r
                  <rect x={0} y={4} width={16} height={14} rx={3} fill={item.color} />\r
                ) : (\r
                  <g>\r
                    <line\r
                      x1={0}\r
                      y1={11}\r
                      x2={22}\r
                      y2={11}\r
                      stroke={item.color}\r
                      strokeWidth={3.5}\r
                      strokeDasharray={item.dashed ? '5 3' : undefined}\r
                    />\r
                    <circle cx={11} cy={11} r={4.5} fill={item.color} />\r
                  </g>\r
                )}\r
                <text\r
                  x={28}\r
                  y={16}\r
                  fill={theme.colors.textPrimary}\r
                  fontSize={17}\r
                  fontWeight={600}\r
                >\r
                  {item.label}\r
                </text>\r
              </g>\r
            );\r
          })}\r
        </g>\r
      )}\r
\r
      {/* Left Axis Grid & Ticks */}\r
      {leftTicks.map((tv) => {\r
        const y = toLeftY(tv);\r
        if (y < padTop - 2 || y > padTop + plotH + 2) return null;\r
        return (\r
          <g key={\`cly-\${tv}\`}>\r
            <line\r
              x1={padLeft}\r
              y1={y}\r
              x2={padLeft + plotW}\r
              y2={y}\r
              stroke={tv === 0 ? theme.colors.axis : theme.colors.grid}\r
              strokeWidth={tv === 0 ? 2 : 1.5}\r
              strokeOpacity={tv === 0 ? 0.65 : 1}\r
            />\r
            <text\r
              x={padLeft - 12}\r
              y={y + 6}\r
              fill={leftAxisColor}\r
              fontSize={17}\r
              fontWeight={600}\r
              textAnchor="end"\r
              style={{fontVariantNumeric: 'tabular-nums'}}\r
            >\r
              {fmtAxisVal(tv, leftAxis?.decimalPlaces)}\r
              {leftAxis?.unit ?? ''}\r
            </text>\r
          </g>\r
        );\r
      })}\r
\r
      {/* Right Axis Ticks */}\r
      {hasRightData &&\r
        rightTicks.map((tv) => {\r
          const y = toRightY(tv);\r
          if (y < padTop - 2 || y > padTop + plotH + 2) return null;\r
          return (\r
            <g key={\`cry-\${tv}\`}>\r
              <line\r
                x1={padLeft + plotW}\r
                y1={y}\r
                x2={padLeft + plotW + 6}\r
                y2={y}\r
                stroke={rightAxisColor}\r
                strokeWidth={2}\r
              />\r
              <text\r
                x={padLeft + plotW + 12}\r
                y={y + 6}\r
                fill={rightAxisColor}\r
                fontSize={17}\r
                fontWeight={600}\r
                textAnchor="start"\r
                style={{fontVariantNumeric: 'tabular-nums'}}\r
              >\r
                {fmtAxisVal(tv, rightAxis?.decimalPlaces)}\r
                {rightAxis?.unit ?? ''}\r
              </text>\r
            </g>\r
          );\r
        })}\r
\r
      {/* Grouped Bars */}\r
      {categories.map((cat, cIdx) => {\r
        const slotCenter = padLeft + slotW * (cIdx + 0.5);\r
        const totalBarsW =\r
          resolvedBars.length * singleBarW + Math.max(0, resolvedBars.length - 1) * barGap;\r
        const groupStart = slotCenter - totalBarsW / 2;\r
\r
        return (\r
          <g key={\`ccat-\${cIdx}-\${cat}\`}>\r
            {resolvedBars.map((bs, bIdx) => {\r
              const val = bs.values[cIdx] ?? 0;\r
              const localFrame = Math.max(\r
                0,\r
                frame - delayFrames - (cIdx * resolvedBars.length + bIdx) * staggerFrames\r
              );\r
              const prog = Math.max(\r
                0,\r
                spring({\r
                  frame: localFrame,\r
                  fps,\r
                  config: {damping: 18, stiffness: 120},\r
                })\r
              );\r
              const zeroY = toAxisY(bs.axis, 0);\r
              const targetY = toAxisY(bs.axis, val);\r
              const fullH = Math.abs(zeroY - targetY);\r
              const animH = fullH * prog;\r
              const barY = val >= 0 ? zeroY - animH : zeroY;\r
              const barX = groupStart + bIdx * (singleBarW + barGap);\r
\r
              return (\r
                <g key={\`cbar-\${bs.id}-\${cIdx}\`}>\r
                  <rect\r
                    x={barX}\r
                    y={barY}\r
                    width={singleBarW}\r
                    height={Math.max(0, animH)}\r
                    rx={5}\r
                    fill={bs.color}\r
                    fillOpacity={0.88}\r
                  />\r
                  {showBarValues && (\r
                    <text\r
                      x={barX + singleBarW / 2}\r
                      y={val >= 0 ? barY - 8 : barY + animH + 18}\r
                      fill={theme.colors.textSecondary}\r
                      fontSize={15}\r
                      fontWeight={600}\r
                      textAnchor="middle"\r
                      opacity={Math.min(1, prog * 2)}\r
                      style={{fontVariantNumeric: 'tabular-nums'}}\r
                    >\r
                      {fmtAxisVal(val * Math.min(1, prog), leftAxis?.decimalPlaces ?? 1)}\r
                    </text>\r
                  )}\r
                </g>\r
              );\r
            })}\r
\r
            <text\r
              x={slotCenter}\r
              y={padTop + plotH + 30}\r
              fill={theme.colors.textMuted}\r
              fontSize={18}\r
              fontWeight={600}\r
              textAnchor="middle"\r
            >\r
              {cat}\r
            </text>\r
          </g>\r
        );\r
      })}\r
\r
      {/* Overlay Lines */}\r
      {resolvedLines.map((ls) => {\r
        const pts = categories.map((_, cIdx) => ({\r
          x: padLeft + slotW * (cIdx + 0.5),\r
          y: toAxisY(ls.axis, ls.values[cIdx] ?? 0),\r
          val: ls.values[cIdx] ?? 0,\r
        }));\r
        const d = ls.smooth\r
          ? buildSmoothSvgPath(pts)\r
          : pts\r
              .map((p, idx) => \`\${idx === 0 ? 'M' : 'L'} \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`)\r
              .join(' ');\r
        const approxLen = Math.max(1, computePolylineLength(pts) * 1.15);\r
\r
        return (\r
          <g key={\`cline-\${ls.id}\`}>\r
            <path\r
              d={d}\r
              fill="none"\r
              stroke={ls.color}\r
              strokeWidth={4}\r
              strokeLinecap="round"\r
              strokeLinejoin="round"\r
              strokeDasharray={ls.dashed ? '9 6' : approxLen}\r
              strokeDashoffset={ls.dashed ? 0 : approxLen * (1 - lineProgress)}\r
              opacity={ls.dashed ? lineProgress : 1}\r
            />\r
            {pts.map((pt, pIdx) => {\r
              const thresh = pts.length > 1 ? pIdx / (pts.length - 1) : 0;\r
              const visible = lineProgress >= thresh;\r
              return (\r
                <g key={\`clpt-\${ls.id}-\${pIdx}\`} opacity={visible ? 1 : 0}>\r
                  {(ls.showMarkers ?? true) && (\r
                    <circle\r
                      cx={pt.x}\r
                      cy={pt.y}\r
                      r={6}\r
                      fill={ls.color}\r
                      stroke={theme.colors.background}\r
                      strokeWidth={2}\r
                    />\r
                  )}\r
                  {showLineValues && (\r
                    <text\r
                      x={pt.x}\r
                      y={pt.y - 12}\r
                      fill={ls.color}\r
                      fontSize={16}\r
                      fontWeight={700}\r
                      textAnchor="middle"\r
                      style={{fontVariantNumeric: 'tabular-nums'}}\r
                    >\r
                      {fmtAxisVal(\r
                        pt.val,\r
                        (ls.axis === 'right' ? rightAxis?.decimalPlaces : leftAxis?.decimalPlaces) ?? 1\r
                      )}\r
                      {ls.axis === 'right' ? (rightAxis?.unit ?? '') : (leftAxis?.unit ?? '')}\r
                    </text>\r
                  )}\r
                </g>\r
              );\r
            })}\r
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
        stroke={leftAxisColor}\r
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
      {hasRightData && (\r
        <line\r
          x1={padLeft + plotW}\r
          y1={padTop}\r
          x2={padLeft + plotW}\r
          y2={padTop + plotH}\r
          stroke={rightAxisColor}\r
          strokeWidth={2.5}\r
        />\r
      )}\r
\r
      {/* Left & Right Axis Labels */}\r
      {leftAxis?.labelLatex ? (\r
        <SvgLatex\r
          latex={leftAxis.labelLatex}\r
          x={26}\r
          y={padTop + plotH / 2}\r
          fontSize={19}\r
          color={leftAxisColor}\r
          rotation={-90}\r
        />\r
      ) : (\r
        leftAxis?.label && (\r
          <text\r
            x={26}\r
            y={padTop + plotH / 2}\r
            fill={leftAxisColor}\r
            fontSize={19}\r
            fontWeight={700}\r
            textAnchor="middle"\r
            transform={\`rotate(-90 26 \${padTop + plotH / 2})\`}\r
          >\r
            {leftAxis.label}\r
          </text>\r
        )\r
      )}\r
\r
      {hasRightData &&\r
        (rightAxis?.labelLatex ? (\r
          <SvgLatex\r
            latex={rightAxis.labelLatex}\r
            x={width - 26}\r
            y={padTop + plotH / 2}\r
            fontSize={19}\r
            color={rightAxisColor}\r
            rotation={90}\r
          />\r
        ) : (\r
          rightAxis?.label && (\r
            <text\r
              x={width - 26}\r
              y={padTop + plotH / 2}\r
              fill={rightAxisColor}\r
              fontSize={19}\r
              fontWeight={700}\r
              textAnchor="middle"\r
              transform={\`rotate(90 \${width - 26} \${padTop + plotH / 2})\`}\r
            >\r
              {rightAxis.label}\r
            </text>\r
          )\r
        ))}\r
    </svg>\r
  );\r
};\r
`;export{e as default};