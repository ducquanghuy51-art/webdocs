var e=`import React, {useMemo} from 'react';\r
import {spring} from 'remotion';\r
import {isBrightColor, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
\r
export interface FunnelStage {\r
  id: string;\r
  label: string;\r
  value: number;\r
  sublabel?: string;\r
  color?: string;\r
}\r
\r
export interface FunnelChartProps {\r
  stages: FunnelStage[];\r
  title?: string;\r
  shape?: 'trapezoid' | 'bar-centered';\r
  unit?: string;\r
  showPercentages?: boolean;\r
  showStepConversion?: boolean;\r
  decimalPlaces?: number;\r
  width?: number;\r
  height?: number;\r
  staggerFrames?: number;\r
  delayFrames?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const fmtFunnelNum = (val: number, decimals: number): string => {\r
  if (!Number.isFinite(val)) return '0';\r
  if (decimals > 0) return val.toFixed(decimals);\r
  return Math.round(val).toLocaleString('en-US');\r
};\r
\r
export const FunnelChart: React.FC<FunnelChartProps> = ({\r
  stages,\r
  title,\r
  shape = 'trapezoid',\r
  unit = '',\r
  showPercentages = true,\r
  showStepConversion = true,\r
  decimalPlaces = 0,\r
  width = 1040,\r
  height = 640,\r
  staggerFrames = 6,\r
  delayFrames = 0,\r
  ariaLabel = 'Conversion funnel stage chart',\r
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
  const resolvedStages = useMemo(() => {\r
    const topValue = Math.max(1e-6, stages[0]?.value ?? 1);\r
    return stages.map((st, idx) => {\r
      const prevValue = idx > 0 ? Math.max(1e-6, stages[idx - 1].value) : topValue;\r
      const overallPct = (st.value / topValue) * 100;\r
      const stepPct = idx > 0 ? (st.value / prevValue) * 100 : 100;\r
      const nextVal = idx < stages.length - 1 ? stages[idx + 1].value : st.value * 0.72;\r
      return {\r
        ...st,\r
        color: st.color ?? palette[idx % palette.length],\r
        topFrac: Math.max(0.14, Math.min(1, st.value / topValue)),\r
        bottomFrac:\r
          shape === 'trapezoid'\r
            ? Math.max(0.12, Math.min(1, nextVal / topValue))\r
            : Math.max(0.14, Math.min(1, st.value / topValue)),\r
        overallPct,\r
        stepPct,\r
      };\r
    });\r
  }, [stages, shape, theme.colors]);\r
\r
  const hasTitle = Boolean(title);\r
  const padTop = hasTitle ? 72 : 34;\r
  const padBottom = 34;\r
  const padLeft = 260;\r
  const padRight = showPercentages ? 240 : 60;\r
  const funnelW = Math.max(200, width - padLeft - padRight);\r
  const funnelH = Math.max(160, height - padTop - padBottom);\r
  const cx = padLeft + funnelW / 2;\r
\r
  const n = Math.max(1, resolvedStages.length);\r
  const gap = shape === 'trapezoid' ? 6 : 12;\r
  const rowH = (funnelH - gap * Math.max(0, n - 1)) / n;\r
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
      {resolvedStages.map((stage, idx) => {\r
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
        const y1 = padTop + idx * (rowH + gap);\r
        const y2 = y1 + rowH;\r
        const cy = (y1 + y2) / 2;\r
        const topHalf = (funnelW * stage.topFrac * prog) / 2;\r
        const botHalf = (funnelW * stage.bottomFrac * prog) / 2;\r
\r
        return (\r
          <g key={\`fn-\${stage.id}\`} opacity={Math.min(1, prog * 1.5)}>\r
            {/* Left Stage Label */}\r
            <text\r
              x={padLeft - 24}\r
              y={stage.sublabel ? cy - 4 : cy + 6}\r
              fill={theme.colors.textPrimary}\r
              fontSize={20}\r
              fontWeight={700}\r
              textAnchor="end"\r
            >\r
              {stage.label}\r
            </text>\r
            {stage.sublabel && (\r
              <text\r
                x={padLeft - 24}\r
                y={cy + 20}\r
                fill={theme.colors.textMuted}\r
                fontSize={15}\r
                textAnchor="end"\r
              >\r
                {stage.sublabel}\r
              </text>\r
            )}\r
\r
            {/* Funnel Geometry */}\r
            {shape === 'trapezoid' ? (\r
              <polygon\r
                points={\`\${cx - topHalf},\${y1} \${cx + topHalf},\${y1} \${cx + botHalf},\${y2} \${cx - botHalf},\${y2}\`}\r
                fill={stage.color}\r
                fillOpacity={0.9}\r
              />\r
            ) : (\r
              <rect\r
                x={cx - topHalf}\r
                y={y1}\r
                width={Math.max(4, topHalf * 2)}\r
                height={rowH}\r
                rx={10}\r
                fill={stage.color}\r
                fillOpacity={0.9}\r
              />\r
            )}\r
\r
            {/* Centered Stage Value */}\r
            <text\r
              x={cx}\r
              y={cy + 7}\r
              fill={\r
                isBrightColor(stage.color)\r
                  ? theme.mode === 'light'\r
                    ? theme.colors.textPrimary\r
                    : theme.colors.textOnAccent\r
                  : theme.mode === 'dark'\r
                    ? theme.colors.textPrimary\r
                    : theme.colors.textOnAccent\r
              }\r
              fontSize={22}\r
              fontWeight={800}\r
              textAnchor="middle"\r
              style={{fontVariantNumeric: 'tabular-nums'}}\r
            >\r
              {fmtFunnelNum(stage.value * Math.min(1, prog), decimalPlaces)}\r
              {unit}\r
            </text>\r
\r
            {/* Right-side Percentages & Step Conversion */}\r
            {showPercentages && (\r
              <g style={{fontVariantNumeric: 'tabular-nums'}}>\r
                <text\r
                  x={padLeft + funnelW + 24}\r
                  y={showStepConversion && idx > 0 ? cy - 2 : cy + 6}\r
                  fill={theme.colors.textPrimary}\r
                  fontSize={20}\r
                  fontWeight={700}\r
                  textAnchor="start"\r
                >\r
                  {stage.overallPct.toFixed(1)}% tổng\r
                </text>\r
                {showStepConversion && idx > 0 && (\r
                  <text\r
                    x={padLeft + funnelW + 24}\r
                    y={cy + 20}\r
                    fill={stage.stepPct >= 50 ? theme.colors.success : theme.colors.warning}\r
                    fontSize={15}\r
                    fontWeight={600}\r
                    textAnchor="start"\r
                  >\r
                    ↳ {stage.stepPct.toFixed(1)}% so với tầng trước\r
                  </text>\r
                )}\r
              </g>\r
            )}\r
          </g>\r
        );\r
      })}\r
    </svg>\r
  );\r
};\r
`;export{e as default};