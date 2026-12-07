var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {\r
  computePolylineLength,\r
  mapDomainToSvg,\r
  MotionTimingProps,\r
  Point2D,\r
  useSafeFrame,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export interface LineChartSeries {\r
  id: string;\r
  label: string;\r
  points: Point2D[];\r
  color: string;\r
}\r
\r
export interface LineChartProps extends MotionTimingProps {\r
  series: LineChartSeries[];\r
  xDomain?: [number, number];\r
  yDomain?: [number, number];\r
  width?: number;\r
  height?: number;\r
  /** @deprecated Use \`durationFrames\` instead. */\r
  drawDuration?: number;\r
  showMarkers?: boolean;\r
  showLegend?: boolean;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const LineChart: React.FC<LineChartProps> = ({\r
  series,\r
  xDomain,\r
  yDomain,\r
  width = 1040,\r
  height = 620,\r
  durationFrames,\r
  drawDuration = 45,\r
  delayFrames = 0,\r
  showMarkers = true,\r
  showLegend = true,\r
  ariaLabel = 'Multi-series line chart',\r
  style,\r
}) => {\r
  const resolvedDuration = durationFrames ?? drawDuration;\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
\r
  const allPoints = series.flatMap((s) => s.points);\r
  const resolvedXDomain: [number, number] = xDomain ?? [\r
    Math.min(...allPoints.map((p) => p.x), 0),\r
    Math.max(...allPoints.map((p) => p.x), 1),\r
  ];\r
  const resolvedYDomain: [number, number] = yDomain ?? [\r
    Math.min(...allPoints.map((p) => p.y), 0),\r
    Math.max(...allPoints.map((p) => p.y), 1) * 1.1,\r
  ];\r
\r
  const padLeft = 84;\r
  const padRight = 56;\r
  const padTop = showLegend ? 78 : 48;\r
  const padBottom = 72;\r
\r
  const toSvgX = (x: number) =>\r
    mapDomainToSvg(x, resolvedXDomain, [padLeft, width - padRight]);\r
  const toSvgY = (y: number) =>\r
    mapDomainToSvg(y, resolvedYDomain, [height - padBottom, padTop]);\r
\r
  const preparedSeries = useMemo(() => {\r
    return series.map((s) => {\r
      const svgPts = s.points.map((p) => ({\r
        x: toSvgX(p.x),\r
        y: toSvgY(p.y),\r
        rawX: p.x,\r
      }));\r
      const pathData = svgPts\r
        .map((pt, idx) => \`\${idx === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`)\r
        .join(' ');\r
      return {\r
        ...s,\r
        svgPts,\r
        pathData,\r
        length: computePolylineLength(svgPts),\r
      };\r
    });\r
  }, [series, resolvedXDomain, resolvedYDomain, width, height, padTop]);\r
\r
  const localFrame = frame - delayFrames;\r
  const progress =\r
    resolvedDuration > 0\r
      ? interpolate(localFrame, [0, resolvedDuration], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : localFrame >= 0\r
        ? 1\r
        : 0;\r
\r
  const xTicks = 5;\r
  const yTicks = 4;\r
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
      {/* Legend */}\r
      {showLegend && (\r
        <g>\r
          {series.map((s, idx) => {\r
            const lx = padLeft + idx * 200;\r
            return (\r
              <g key={\`leg-\${s.id}\`}>\r
                <rect x={lx} y={18} width={18} height={6} rx={3} fill={s.color} />\r
                <text\r
                  x={lx + 28}\r
                  y={27}\r
                  fill={theme.colors.textPrimary}\r
                  fontSize={20}\r
                  fontWeight={600}\r
                >\r
                  {s.label}\r
                </text>\r
              </g>\r
            );\r
          })}\r
        </g>\r
      )}\r
\r
      {/* Y Grid & Ticks */}\r
      {Array.from({length: yTicks + 1}, (_, i) => {\r
        const val =\r
          resolvedYDomain[0] + ((resolvedYDomain[1] - resolvedYDomain[0]) * i) / yTicks;\r
        const y = toSvgY(val);\r
        return (\r
          <g key={\`ly-\${i}\`}>\r
            <line\r
              x1={padLeft}\r
              y1={y}\r
              x2={width - padRight}\r
              y2={y}\r
              stroke={theme.colors.grid}\r
              strokeWidth={2}\r
            />\r
            <text\r
              x={padLeft - 14}\r
              y={y + 7}\r
              fill={theme.colors.textMuted}\r
              fontSize={20}\r
              textAnchor="end"\r
              style={{fontVariantNumeric: 'tabular-nums'}}\r
            >\r
              {Math.round(val)}\r
            </text>\r
          </g>\r
        );\r
      })}\r
\r
      {/* X Ticks */}\r
      {Array.from({length: xTicks + 1}, (_, i) => {\r
        const val =\r
          resolvedXDomain[0] + ((resolvedXDomain[1] - resolvedXDomain[0]) * i) / xTicks;\r
        const x = toSvgX(val);\r
        return (\r
          <text\r
            key={\`lx-\${i}\`}\r
            x={x}\r
            y={height - padBottom + 34}\r
            fill={theme.colors.textMuted}\r
            fontSize={20}\r
            textAnchor="middle"\r
            style={{fontVariantNumeric: 'tabular-nums'}}\r
          >\r
            {Math.round(val)}\r
          </text>\r
        );\r
      })}\r
\r
      {/* Axes */}\r
      <line\r
        x1={padLeft}\r
        y1={padTop}\r
        x2={padLeft}\r
        y2={height - padBottom}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.5}\r
      />\r
      <line\r
        x1={padLeft}\r
        y1={height - padBottom}\r
        x2={width - padRight}\r
        y2={height - padBottom}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.5}\r
      />\r
\r
      {/* Lines and Markers */}\r
      {preparedSeries.map((s) => (\r
        <g key={s.id}>\r
          <path\r
            d={s.pathData}\r
            fill="none"\r
            stroke={s.color}\r
            strokeWidth={4.5}\r
            strokeLinecap="round"\r
            strokeLinejoin="round"\r
            strokeDasharray={s.length}\r
            strokeDashoffset={s.length * (1 - progress)}\r
          />\r
          {showMarkers &&\r
            s.svgPts.map((pt, pIdx) => {\r
              const xNorm =\r
                (pt.rawX - resolvedXDomain[0]) /\r
                Math.max(1e-6, resolvedXDomain[1] - resolvedXDomain[0]);\r
              const visible = progress >= xNorm;\r
              return (\r
                <circle\r
                  key={\`\${s.id}-pt-\${pIdx}\`}\r
                  cx={pt.x}\r
                  cy={pt.y}\r
                  r={6}\r
                  fill={s.color}\r
                  stroke={theme.colors.background}\r
                  strokeWidth={2}\r
                  opacity={visible ? 1 : 0}\r
                />\r
              );\r
            })}\r
        </g>\r
      ))}\r
    </svg>\r
  );\r
};\r
`;export{e as default};