var e=`import React, {useMemo} from 'react';\r
import {spring} from 'remotion';\r
import {\r
  computeQuartiles,\r
  mapDomainToSvg,\r
  niceTickValues,\r
  QuartileSummary,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export interface BoxPlotStatsInput {\r
  min: number;\r
  q1: number;\r
  median: number;\r
  q3: number;\r
  max: number;\r
  mean?: number;\r
  outliers?: number[];\r
}\r
\r
export interface BoxPlotGroup {\r
  id: string;\r
  label?: string;\r
  labelLatex?: string;\r
  /** Raw sample observations (auto-computes Q1, Me, Q3, IQR, and 1.5*IQR outliers). */\r
  values?: readonly number[];\r
  /** Explicit five-number summary when values are pre-aggregated. */\r
  stats?: BoxPlotStatsInput;\r
  color?: string;\r
}\r
\r
export interface BoxPlotReferenceLine {\r
  value: number;\r
  label?: string;\r
  color?: string;\r
}\r
\r
export interface BoxPlotChartProps {\r
  groups: BoxPlotGroup[];\r
  orientation?: 'vertical' | 'horizontal';\r
  domain?: [number, number];\r
  title?: string;\r
  valueLabel?: string;\r
  valueLabelLatex?: string;\r
  showOutliers?: boolean;\r
  showMean?: boolean;\r
  showAnnotations?: boolean;\r
  showIqrBracket?: boolean;\r
  referenceLine?: BoxPlotReferenceLine;\r
  highlightGroupId?: string;\r
  decimalPlaces?: number;\r
  width?: number;\r
  height?: number;\r
  staggerFrames?: number;\r
  delayFrames?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const formatStat = (val: number, decimals = 2): string => {\r
  if (!Number.isFinite(val)) return '0';\r
  const rounded = Number(val.toFixed(decimals));\r
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);\r
};\r
\r
export const BoxPlotChart: React.FC<BoxPlotChartProps> = ({\r
  groups,\r
  orientation = 'vertical',\r
  domain,\r
  title,\r
  valueLabel,\r
  valueLabelLatex,\r
  showOutliers = true,\r
  showMean = true,\r
  showAnnotations = true,\r
  showIqrBracket = false,\r
  referenceLine,\r
  highlightGroupId,\r
  decimalPlaces = 2,\r
  width = 1080,\r
  height = 640,\r
  staggerFrames = 8,\r
  delayFrames = 0,\r
  ariaLabel = 'Box and whisker quartile distribution chart',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const resolvedGroups = useMemo(() => {\r
    const palette =\r
      theme.colors.seriesPalette.length > 0\r
        ? theme.colors.seriesPalette\r
        : [theme.colors.accent, theme.colors.success, theme.colors.warning];\r
    return groups.map((g, idx) => {\r
      const summary: QuartileSummary = g.stats\r
        ? {\r
            min: g.stats.min,\r
            q1: g.stats.q1,\r
            median: g.stats.median,\r
            q3: g.stats.q3,\r
            max: g.stats.max,\r
            iqr: g.stats.q3 - g.stats.q1,\r
            mean: g.stats.mean ?? g.stats.median,\r
            rawMin: Math.min(g.stats.min, ...(g.stats.outliers ?? [g.stats.min])),\r
            rawMax: Math.max(g.stats.max, ...(g.stats.outliers ?? [g.stats.max])),\r
            outliers: g.stats.outliers ?? [],\r
            n: g.values?.length ?? 0,\r
          }\r
        : computeQuartiles(g.values ?? []);\r
      return {\r
        ...g,\r
        summary,\r
        color: g.color ?? palette[idx % palette.length],\r
      };\r
    });\r
  }, [groups, theme.colors]);\r
\r
  const resolvedDomain: [number, number] = useMemo(() => {\r
    if (domain) return domain;\r
    const allVals: number[] = [];\r
    for (const g of resolvedGroups) {\r
      allVals.push(g.summary.min, g.summary.max);\r
      if (showOutliers) {\r
        allVals.push(...g.summary.outliers);\r
      }\r
    }\r
    if (referenceLine) {\r
      allVals.push(referenceLine.value);\r
    }\r
    if (allVals.length === 0) return [0, 10];\r
    const lo = Math.min(...allVals);\r
    const hi = Math.max(...allVals);\r
    const pad = Math.max(1e-3, (hi - lo) * 0.14);\r
    return [lo - pad, hi + pad];\r
  }, [domain, resolvedGroups, showOutliers, referenceLine]);\r
\r
  const hasTitle = Boolean(title);\r
  const padTop = hasTitle ? 72 : 44;\r
  const padBottom = orientation === 'vertical' ? 84 : valueLabel || valueLabelLatex ? 92 : 68;\r
  const padLeft = orientation === 'vertical' ? (valueLabel || valueLabelLatex ? 102 : 84) : 170;\r
  const padRight = showIqrBracket ? 120 : 56;\r
  const plotW = width - padLeft - padRight;\r
  const plotH = height - padTop - padBottom;\r
\r
  const ticks = useMemo(() => niceTickValues(resolvedDomain, 6), [resolvedDomain]);\r
\r
  const toValPos = (v: number): number =>\r
    orientation === 'vertical'\r
      ? mapDomainToSvg(v, resolvedDomain, [padTop + plotH, padTop])\r
      : mapDomainToSvg(v, resolvedDomain, [padLeft, padLeft + plotW]);\r
\r
  const hasHighlight = Boolean(highlightGroupId);\r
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
      {/* Numeric Grid & Ticks */}\r
      {ticks.map((tv) => {\r
        const pos = toValPos(tv);\r
        if (orientation === 'vertical') {\r
          return (\r
            <g key={\`bpt-\${tv}\`}>\r
              <line\r
                x1={padLeft}\r
                y1={pos}\r
                x2={padLeft + plotW}\r
                y2={pos}\r
                stroke={theme.colors.grid}\r
                strokeWidth={1.5}\r
              />\r
              <text\r
                x={padLeft - 12}\r
                y={pos + 6}\r
                fill={theme.colors.textMuted}\r
                fontSize={18}\r
                textAnchor="end"\r
                style={{fontVariantNumeric: 'tabular-nums'}}\r
              >\r
                {formatStat(tv, 2)}\r
              </text>\r
            </g>\r
          );\r
        }\r
        return (\r
          <g key={\`bpt-\${tv}\`}>\r
            <line\r
              x1={pos}\r
              y1={padTop}\r
              x2={pos}\r
              y2={padTop + plotH}\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.5}\r
            />\r
            <text\r
              x={pos}\r
              y={padTop + plotH + 28}\r
              fill={theme.colors.textMuted}\r
              fontSize={18}\r
              textAnchor="middle"\r
              style={{fontVariantNumeric: 'tabular-nums'}}\r
            >\r
              {formatStat(tv, 2)}\r
            </text>\r
          </g>\r
        );\r
      })}\r
\r
      {/* Reference Benchmark Line */}\r
      {referenceLine && (\r
        <g>\r
          {orientation === 'vertical' ? (\r
            <>\r
              <line\r
                x1={padLeft}\r
                y1={toValPos(referenceLine.value)}\r
                x2={padLeft + plotW}\r
                y2={toValPos(referenceLine.value)}\r
                stroke={referenceLine.color ?? theme.colors.danger}\r
                strokeWidth={2}\r
                strokeDasharray="7 5"\r
              />\r
              {referenceLine.label && (\r
                <text\r
                  x={padLeft + plotW - 6}\r
                  y={toValPos(referenceLine.value) - 8}\r
                  fill={referenceLine.color ?? theme.colors.danger}\r
                  fontSize={16}\r
                  fontWeight={600}\r
                  textAnchor="end"\r
                >\r
                  {referenceLine.label}\r
                </text>\r
              )}\r
            </>\r
          ) : (\r
            <>\r
              <line\r
                x1={toValPos(referenceLine.value)}\r
                y1={padTop}\r
                x2={toValPos(referenceLine.value)}\r
                y2={padTop + plotH}\r
                stroke={referenceLine.color ?? theme.colors.danger}\r
                strokeWidth={2}\r
                strokeDasharray="7 5"\r
              />\r
              {referenceLine.label && (\r
                <text\r
                  x={toValPos(referenceLine.value) + 8}\r
                  y={padTop + 18}\r
                  fill={referenceLine.color ?? theme.colors.danger}\r
                  fontSize={16}\r
                  fontWeight={600}\r
                  textAnchor="start"\r
                >\r
                  {referenceLine.label}\r
                </text>\r
              )}\r
            </>\r
          )}\r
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
      {/* Box & Whisker Groups */}\r
      {resolvedGroups.map((g, idx) => {\r
        const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);\r
        const boxProgress = Math.max(\r
          0,\r
          spring({\r
            frame: localFrame,\r
            fps,\r
            config: {damping: 18, stiffness: 120},\r
          })\r
        );\r
        const whiskerProgress = Math.max(\r
          0,\r
          spring({\r
            frame: Math.max(0, localFrame - 6),\r
            fps,\r
            config: {damping: 18, stiffness: 110},\r
          })\r
        );\r
\r
        const s = g.summary;\r
        const pMin = toValPos(s.min);\r
        const pQ1 = toValPos(s.q1);\r
        const pMed = toValPos(s.median);\r
        const pQ3 = toValPos(s.q3);\r
        const pMax = toValPos(s.max);\r
        const pMean = toValPos(s.mean);\r
\r
        const animQ1 = pMed + (pQ1 - pMed) * boxProgress;\r
        const animQ3 = pMed + (pQ3 - pMed) * boxProgress;\r
        const animMin = animQ1 + (pMin - animQ1) * whiskerProgress;\r
        const animMax = animQ3 + (pMax - animQ3) * whiskerProgress;\r
\r
        const isFocused = !hasHighlight || highlightGroupId === g.id;\r
        const groupOpacity = isFocused ? 1 : 0.35;\r
\r
        if (orientation === 'vertical') {\r
          const slotW = plotW / Math.max(1, resolvedGroups.length);\r
          const cx = padLeft + slotW * (idx + 0.5);\r
          const boxW = Math.min(110, slotW * 0.44);\r
          const capW = boxW * 0.56;\r
          const boxTop = Math.min(animQ1, animQ3);\r
          const boxHeight = Math.max(2, Math.abs(animQ1 - animQ3));\r
\r
          return (\r
            <g key={g.id} opacity={groupOpacity}>\r
              {/* Whiskers */}\r
              <line\r
                x1={cx}\r
                y1={animQ3}\r
                x2={cx}\r
                y2={animMax}\r
                stroke={g.color}\r
                strokeWidth={2.5}\r
                strokeDasharray="6 4"\r
              />\r
              <line\r
                x1={cx}\r
                y1={animQ1}\r
                x2={cx}\r
                y2={animMin}\r
                stroke={g.color}\r
                strokeWidth={2.5}\r
                strokeDasharray="6 4"\r
              />\r
              {/* Caps */}\r
              <line\r
                x1={cx - capW / 2}\r
                y1={animMax}\r
                x2={cx + capW / 2}\r
                y2={animMax}\r
                stroke={g.color}\r
                strokeWidth={3}\r
                strokeLinecap="round"\r
              />\r
              <line\r
                x1={cx - capW / 2}\r
                y1={animMin}\r
                x2={cx + capW / 2}\r
                y2={animMin}\r
                stroke={g.color}\r
                strokeWidth={3}\r
                strokeLinecap="round"\r
              />\r
              {/* IQR Box */}\r
              <rect\r
                x={cx - boxW / 2}\r
                y={boxTop}\r
                width={boxW}\r
                height={boxHeight}\r
                rx={6}\r
                fill={g.color}\r
                fillOpacity={0.24}\r
                stroke={g.color}\r
                strokeWidth={3}\r
              />\r
              {/* Median Line */}\r
              <line\r
                x1={cx - boxW / 2}\r
                y1={pMed}\r
                x2={cx + boxW / 2}\r
                y2={pMed}\r
                stroke={theme.colors.textPrimary}\r
                strokeWidth={4}\r
                opacity={Math.min(1, boxProgress * 2)}\r
              />\r
              {/* Mean Diamond */}\r
              {showMean && (\r
                <polygon\r
                  points={\`\${cx},\${pMean - 7} \${cx + 7},\${pMean} \${cx},\${pMean + 7} \${cx - 7},\${pMean}\`}\r
                  fill={theme.colors.warning}\r
                  stroke={theme.colors.background}\r
                  strokeWidth={1.5}\r
                  opacity={whiskerProgress}\r
                />\r
              )}\r
              {/* Outliers */}\r
              {showOutliers &&\r
                s.outliers.map((ov, oIdx) => {\r
                  const oy = toValPos(ov);\r
                  return (\r
                    <circle\r
                      key={\`\${g.id}-out-\${oIdx}\`}\r
                      cx={cx}\r
                      cy={oy}\r
                      r={5.5}\r
                      fill={theme.colors.background}\r
                      stroke={theme.colors.danger}\r
                      strokeWidth={2.5}\r
                      opacity={whiskerProgress}\r
                    />\r
                  );\r
                })}\r
              {/* Value Annotations */}\r
              {showAnnotations && (\r
                <g opacity={Math.min(1, whiskerProgress * 1.4)}>\r
                  <SvgLatex\r
                    latex={\`Q_3 = \${formatStat(s.q3, decimalPlaces)}\`}\r
                    x={cx + boxW / 2 + 10}\r
                    y={pQ3}\r
                    fontSize={15}\r
                    anchor="start"\r
                    color={g.color}\r
                  />\r
                  <SvgLatex\r
                    latex={\`M_e = \${formatStat(s.median, decimalPlaces)}\`}\r
                    x={cx + boxW / 2 + 10}\r
                    y={pMed}\r
                    fontSize={15}\r
                    anchor="start"\r
                    color={theme.colors.textPrimary}\r
                  />\r
                  <SvgLatex\r
                    latex={\`Q_1 = \${formatStat(s.q1, decimalPlaces)}\`}\r
                    x={cx + boxW / 2 + 10}\r
                    y={pQ1}\r
                    fontSize={15}\r
                    anchor="start"\r
                    color={g.color}\r
                  />\r
                </g>\r
              )}\r
              {/* IQR Bracket */}\r
              {showIqrBracket && (\r
                <g opacity={whiskerProgress}>\r
                  <path\r
                    d={\`M \${cx - boxW / 2 - 12} \${pQ3} L \${cx - boxW / 2 - 22} \${pQ3} L \${cx - boxW / 2 - 22} \${pQ1} L \${cx - boxW / 2 - 12} \${pQ1}\`}\r
                    fill="none"\r
                    stroke={theme.colors.textMuted}\r
                    strokeWidth={1.8}\r
                  />\r
                  <SvgLatex\r
                    latex={\`\\\\Delta_Q=\${formatStat(s.iqr, decimalPlaces)}\`}\r
                    x={cx - boxW / 2 - 30}\r
                    y={(pQ1 + pQ3) / 2}\r
                    fontSize={15}\r
                    anchor="end"\r
                    color={theme.colors.textSecondary}\r
                  />\r
                </g>\r
              )}\r
              {/* Group Label */}\r
              {g.labelLatex ? (\r
                <SvgLatex\r
                  latex={g.labelLatex}\r
                  x={cx}\r
                  y={padTop + plotH + 34}\r
                  fontSize={20}\r
                  color={theme.colors.textPrimary}\r
                />\r
              ) : (\r
                <text\r
                  x={cx}\r
                  y={padTop + plotH + 34}\r
                  fill={theme.colors.textPrimary}\r
                  fontSize={20}\r
                  fontWeight={600}\r
                  textAnchor="middle"\r
                >\r
                  {g.label ?? g.id}\r
                </text>\r
              )}\r
            </g>\r
          );\r
        }\r
\r
        // Horizontal Orientation\r
        const slotH = plotH / Math.max(1, resolvedGroups.length);\r
        const cy = padTop + slotH * (idx + 0.5);\r
        const boxH = Math.min(68, slotH * 0.48);\r
        const capH = boxH * 0.56;\r
        const boxLeft = Math.min(animQ1, animQ3);\r
        const boxWidth = Math.max(2, Math.abs(animQ3 - animQ1));\r
\r
        return (\r
          <g key={g.id} opacity={groupOpacity}>\r
            <line\r
              x1={animMin}\r
              y1={cy}\r
              x2={animQ1}\r
              y2={cy}\r
              stroke={g.color}\r
              strokeWidth={2.5}\r
              strokeDasharray="6 4"\r
            />\r
            <line\r
              x1={animQ3}\r
              y1={cy}\r
              x2={animMax}\r
              y2={cy}\r
              stroke={g.color}\r
              strokeWidth={2.5}\r
              strokeDasharray="6 4"\r
            />\r
            <line\r
              x1={animMin}\r
              y1={cy - capH / 2}\r
              x2={animMin}\r
              y2={cy + capH / 2}\r
              stroke={g.color}\r
              strokeWidth={3}\r
              strokeLinecap="round"\r
            />\r
            <line\r
              x1={animMax}\r
              y1={cy - capH / 2}\r
              x2={animMax}\r
              y2={cy + capH / 2}\r
              stroke={g.color}\r
              strokeWidth={3}\r
              strokeLinecap="round"\r
            />\r
            <rect\r
              x={boxLeft}\r
              y={cy - boxH / 2}\r
              width={boxWidth}\r
              height={boxH}\r
              rx={6}\r
              fill={g.color}\r
              fillOpacity={0.24}\r
              stroke={g.color}\r
              strokeWidth={3}\r
            />\r
            <line\r
              x1={pMed}\r
              y1={cy - boxH / 2}\r
              x2={pMed}\r
              y2={cy + boxH / 2}\r
              stroke={theme.colors.textPrimary}\r
              strokeWidth={4}\r
              opacity={Math.min(1, boxProgress * 2)}\r
            />\r
            {showMean && (\r
              <polygon\r
                points={\`\${pMean},\${cy - 7} \${pMean + 7},\${cy} \${pMean},\${cy + 7} \${pMean - 7},\${cy}\`}\r
                fill={theme.colors.warning}\r
                stroke={theme.colors.background}\r
                strokeWidth={1.5}\r
                opacity={whiskerProgress}\r
              />\r
            )}\r
            {showOutliers &&\r
              s.outliers.map((ov, oIdx) => (\r
                <circle\r
                  key={\`\${g.id}-hout-\${oIdx}\`}\r
                  cx={toValPos(ov)}\r
                  cy={cy}\r
                  r={5.5}\r
                  fill={theme.colors.background}\r
                  stroke={theme.colors.danger}\r
                  strokeWidth={2.5}\r
                  opacity={whiskerProgress}\r
                />\r
              ))}\r
            {showAnnotations && (\r
              <g opacity={Math.min(1, whiskerProgress * 1.4)}>\r
                <SvgLatex\r
                  latex={\`M_e=\${formatStat(s.median, decimalPlaces)},\\\\;\\\\Delta_Q=\${formatStat(s.iqr, decimalPlaces)}\`}\r
                  x={pMed}\r
                  y={cy - boxH / 2 - 16}\r
                  fontSize={15}\r
                  anchor="center"\r
                  color={theme.colors.textPrimary}\r
                />\r
              </g>\r
            )}\r
            {g.labelLatex ? (\r
              <SvgLatex\r
                latex={g.labelLatex}\r
                x={padLeft - 16}\r
                y={cy}\r
                fontSize={20}\r
                anchor="end"\r
                color={theme.colors.textPrimary}\r
              />\r
            ) : (\r
              <text\r
                x={padLeft - 16}\r
                y={cy + 6}\r
                fill={theme.colors.textPrimary}\r
                fontSize={20}\r
                fontWeight={600}\r
                textAnchor="end"\r
              >\r
                {g.label ?? g.id}\r
              </text>\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Numeric Axis Label */}\r
      {valueLabelLatex ? (\r
        orientation === 'vertical' ? (\r
          <SvgLatex\r
            latex={valueLabelLatex}\r
            x={26}\r
            y={padTop + plotH / 2}\r
            fontSize={20}\r
            color={theme.colors.textSecondary}\r
            rotation={-90}\r
          />\r
        ) : (\r
          <SvgLatex\r
            latex={valueLabelLatex}\r
            x={padLeft + plotW / 2}\r
            y={height - 22}\r
            fontSize={20}\r
            color={theme.colors.textSecondary}\r
          />\r
        )\r
      ) : (\r
        valueLabel &&\r
        (orientation === 'vertical' ? (\r
          <text\r
            x={26}\r
            y={padTop + plotH / 2}\r
            fill={theme.colors.textSecondary}\r
            fontSize={20}\r
            fontWeight={600}\r
            textAnchor="middle"\r
            transform={\`rotate(-90 26 \${padTop + plotH / 2})\`}\r
          >\r
            {valueLabel}\r
          </text>\r
        ) : (\r
          <text\r
            x={padLeft + plotW / 2}\r
            y={height - 18}\r
            fill={theme.colors.textSecondary}\r
            fontSize={20}\r
            fontWeight={600}\r
            textAnchor="middle"\r
          >\r
            {valueLabel}\r
          </text>\r
        ))\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};