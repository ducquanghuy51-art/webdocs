var e=`import React, {useMemo} from 'react';\r
import {spring} from 'remotion';\r
import {\r
  generatePolygonVertices,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export interface RadarAxis {\r
  key: string;\r
  label?: string;\r
  labelLatex?: string;\r
  min?: number;\r
  max?: number;\r
}\r
\r
export interface RadarSeries {\r
  id: string;\r
  label: string;\r
  color?: string;\r
  values: Record<string, number> | number[];\r
  fillOpacity?: number;\r
  dashed?: boolean;\r
}\r
\r
export interface RadarChartProps {\r
  axes: RadarAxis[];\r
  series: RadarSeries[];\r
  title?: string;\r
  gridShape?: 'polygon' | 'circle';\r
  levels?: number;\r
  maxValue?: number;\r
  showLevelValues?: boolean;\r
  showPoints?: boolean;\r
  showValues?: boolean;\r
  showLegend?: boolean;\r
  width?: number;\r
  height?: number;\r
  staggerFrames?: number;\r
  delayFrames?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const getSeriesValue = (\r
  values: Record<string, number> | number[],\r
  axis: RadarAxis,\r
  axisIdx: number\r
): number => {\r
  if (Array.isArray(values)) {\r
    return values[axisIdx] ?? 0;\r
  }\r
  return values[axis.key] ?? 0;\r
};\r
\r
export const RadarChart: React.FC<RadarChartProps> = ({\r
  axes,\r
  series,\r
  title,\r
  gridShape = 'polygon',\r
  levels = 4,\r
  maxValue = 100,\r
  showLevelValues = true,\r
  showPoints = true,\r
  showValues = false,\r
  showLegend = true,\r
  width = 960,\r
  height = 660,\r
  staggerFrames = 8,\r
  delayFrames = 0,\r
  ariaLabel = 'Multi-axis radar spider chart',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const palette =\r
    theme.colors.seriesPalette.length > 0\r
      ? theme.colors.seriesPalette\r
      : [theme.colors.accent, theme.colors.success, theme.colors.warning];\r
\r
  const resolvedSeries = useMemo(\r
    () =>\r
      series.map((s, idx) => ({\r
        ...s,\r
        color: s.color ?? palette[idx % palette.length],\r
        fillOpacity: s.fillOpacity ?? 0.22,\r
      })),\r
    [series, theme.colors]\r
  );\r
\r
  const safeAxes: RadarAxis[] =\r
    axes.length >= 3\r
      ? axes\r
      : [\r
          ...axes,\r
          ...Array.from({length: Math.max(0, 3 - axes.length)}, (_, i) => ({\r
            key: \`pad-\${i}\`,\r
            label: \`Axis \${axes.length + i + 1}\`,\r
          })),\r
        ];\r
\r
  const numAxes = safeAxes.length;\r
  const hasTitle = Boolean(title);\r
  const hasLegend = showLegend && resolvedSeries.length > 0;\r
  const legendSpace = hasLegend ? 46 : 0;\r
  const titleSpace = hasTitle ? 48 : 16;\r
  const cx = width / 2;\r
  const cy = titleSpace + (height - titleSpace - legendSpace) / 2;\r
  const radius = Math.max(80, Math.min(width * 0.34, (height - titleSpace - legendSpace) * 0.36));\r
\r
  const ringLevels = Array.from({length: Math.max(1, levels)}, (_, i) => (i + 1) / levels);\r
\r
  const axisAngles = useMemo(\r
    () =>\r
      safeAxes.map((_, idx) => -Math.PI / 2 + (2 * Math.PI * idx) / numAxes),\r
    [numAxes]\r
  );\r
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
      {/* Concentric Grid Rings */}\r
      {ringLevels.map((frac, rIdx) => {\r
        const ringR = radius * frac;\r
        if (gridShape === 'circle') {\r
          return (\r
            <circle\r
              key={\`rring-\${rIdx}\`}\r
              cx={cx}\r
              cy={cy}\r
              r={ringR}\r
              fill="none"\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.6}\r
            />\r
          );\r
        }\r
        const verts = generatePolygonVertices(cx, cy, numAxes, ringR, -90);\r
        const ptsAttr = verts.map((v) => \`\${v.x.toFixed(1)},\${v.y.toFixed(1)}\`).join(' ');\r
        return (\r
          <polygon\r
            key={\`rring-\${rIdx}\`}\r
            points={ptsAttr}\r
            fill="none"\r
            stroke={theme.colors.grid}\r
            strokeWidth={1.6}\r
          />\r
        );\r
      })}\r
\r
      {/* Radial Spoke Axes & Labels */}\r
      {safeAxes.map((axis, idx) => {\r
        const theta = axisAngles[idx];\r
        const endX = cx + radius * Math.cos(theta);\r
        const endY = cy + radius * Math.sin(theta);\r
        const labelR = radius + 28;\r
        const lx = cx + labelR * Math.cos(theta);\r
        const ly = cy + labelR * Math.sin(theta);\r
        const cosVal = Math.cos(theta);\r
        const anchor: 'start' | 'middle' | 'end' =\r
          cosVal > 0.2 ? 'start' : cosVal < -0.2 ? 'end' : 'middle';\r
        const latexAnchor: 'start' | 'center' | 'end' =\r
          anchor === 'middle' ? 'center' : anchor;\r
\r
        return (\r
          <g key={\`raxis-\${axis.key}\`}>\r
            <line\r
              x1={cx}\r
              y1={cy}\r
              x2={endX}\r
              y2={endY}\r
              stroke={theme.colors.axis}\r
              strokeOpacity={0.45}\r
              strokeWidth={1.6}\r
            />\r
            {axis.labelLatex ? (\r
              <SvgLatex\r
                latex={axis.labelLatex}\r
                x={lx}\r
                y={ly}\r
                fontSize={19}\r
                anchor={latexAnchor}\r
                color={theme.colors.textPrimary}\r
              />\r
            ) : (\r
              <text\r
                x={lx}\r
                y={ly + 6}\r
                fill={theme.colors.textPrimary}\r
                fontSize={18}\r
                fontWeight={600}\r
                textAnchor={anchor}\r
              >\r
                {axis.label ?? axis.key}\r
              </text>\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Concentric Level Labels along top axis */}\r
      {showLevelValues &&\r
        ringLevels.map((frac, rIdx) => {\r
          const val = Math.round((safeAxes[0]?.max ?? maxValue) * frac);\r
          return (\r
            <text\r
              key={\`rlvl-\${rIdx}\`}\r
              x={cx + 8}\r
              y={cy - radius * frac + 5}\r
              fill={theme.colors.textMuted}\r
              fontSize={14}\r
              fontWeight={600}\r
              style={{fontVariantNumeric: 'tabular-nums'}}\r
            >\r
              {val}\r
            </text>\r
          );\r
        })}\r
\r
      {/* Radar Polygons */}\r
      {resolvedSeries.map((s, sIdx) => {\r
        const localFrame = Math.max(0, frame - delayFrames - sIdx * staggerFrames);\r
        const prog = Math.max(\r
          0,\r
          spring({\r
            frame: localFrame,\r
            fps,\r
            config: {damping: 17, stiffness: 115},\r
          })\r
        );\r
\r
        const polyVerts = safeAxes.map((axis, aIdx) => {\r
          const minA = axis.min ?? 0;\r
          const maxA = axis.max ?? maxValue;\r
          const rawVal = getSeriesValue(s.values, axis, aIdx);\r
          const norm = Math.max(0, Math.min(1, (rawVal - minA) / Math.max(1e-6, maxA - minA)));\r
          const r = radius * norm * prog;\r
          const theta = axisAngles[aIdx];\r
          return {\r
            x: cx + r * Math.cos(theta),\r
            y: cy + r * Math.sin(theta),\r
            rawVal,\r
          };\r
        });\r
\r
        const pointsAttr = polyVerts\r
          .map((p) => \`\${p.x.toFixed(2)},\${p.y.toFixed(2)}\`)\r
          .join(' ');\r
\r
        return (\r
          <g key={\`rseries-\${s.id}\`}>\r
            <polygon\r
              points={pointsAttr}\r
              fill={s.color}\r
              fillOpacity={s.fillOpacity}\r
              stroke={s.color}\r
              strokeWidth={3.5}\r
              strokeDasharray={s.dashed ? '8 5' : undefined}\r
              strokeLinejoin="round"\r
            />\r
            {showPoints &&\r
              polyVerts.map((pt, pIdx) => (\r
                <g key={\`rpt-\${s.id}-\${pIdx}\`}>\r
                  <circle\r
                    cx={pt.x}\r
                    cy={pt.y}\r
                    r={5.5}\r
                    fill={s.color}\r
                    stroke={theme.colors.background}\r
                    strokeWidth={2}\r
                    opacity={Math.min(1, prog * 2)}\r
                  />\r
                  {showValues && (\r
                    <text\r
                      x={pt.x + 8}\r
                      y={pt.y - 8}\r
                      fill={s.color}\r
                      fontSize={14}\r
                      fontWeight={700}\r
                      opacity={Math.min(1, prog * 1.5)}\r
                      style={{fontVariantNumeric: 'tabular-nums'}}\r
                    >\r
                      {Number.isInteger(pt.rawVal) ? pt.rawVal : pt.rawVal.toFixed(1)}\r
                    </text>\r
                  )}\r
                </g>\r
              ))}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Bottom Legend */}\r
      {hasLegend && (\r
        <g transform={\`translate(\${width / 2}, \${height - 28})\`}>\r
          {resolvedSeries.map((s, idx) => {\r
            const totalW = resolvedSeries.length * 200;\r
            const lx = -totalW / 2 + idx * 200 + 20;\r
            return (\r
              <g key={\`rleg-\${s.id}\`} transform={\`translate(\${lx}, 0)\`}>\r
                <rect x={0} y={-8} width={16} height={16} rx={4} fill={s.color} />\r
                <text\r
                  x={24}\r
                  y={6}\r
                  fill={theme.colors.textPrimary}\r
                  fontSize={18}\r
                  fontWeight={600}\r
                >\r
                  {s.label}\r
                </text>\r
              </g>\r
            );\r
          })}\r
        </g>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};