var e=`import React from 'react';\r
import {spring} from 'remotion';\r
import {mapDomainToSvg, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
\r
export interface BarChartDatum {\r
  label: string;\r
  value: number;\r
  color?: string;\r
}\r
\r
export interface BarChartProps {\r
  data: BarChartDatum[];\r
  orientation?: 'vertical' | 'horizontal';\r
  maxValue?: number;\r
  width?: number;\r
  height?: number;\r
  staggerFrames?: number;\r
  delayFrames?: number;\r
  showValues?: boolean;\r
  unit?: string;\r
  defaultColor?: string;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const BarChart: React.FC<BarChartProps> = ({\r
  data,\r
  orientation = 'vertical',\r
  maxValue,\r
  width = 1040,\r
  height = 620,\r
  staggerFrames = 6,\r
  delayFrames = 0,\r
  showValues = true,\r
  unit = '',\r
  defaultColor,\r
  ariaLabel = 'Animated bar chart',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedDefaultColor = defaultColor ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const resolvedMax =\r
    maxValue ?? Math.max(1, ...data.map((d) => d.value)) * 1.15;\r
\r
  const padLeft = orientation === 'vertical' ? 84 : 180;\r
  const padRight = orientation === 'vertical' ? 48 : 96;\r
  const padTop = 56;\r
  const padBottom = orientation === 'vertical' ? 76 : 48;\r
\r
  const plotW = width - padLeft - padRight;\r
  const plotH = height - padTop - padBottom;\r
\r
  const tickCount = 4;\r
  const ticks = Array.from({length: tickCount + 1}, (_, i) =>\r
    Math.round((resolvedMax * i) / tickCount)\r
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
      {/* Grid & Axis Ticks */}\r
      {orientation === 'vertical' ? (\r
        <g>\r
          {ticks.map((tv) => {\r
            const y = mapDomainToSvg(tv, [0, resolvedMax], [padTop + plotH, padTop]);\r
            return (\r
              <g key={\`vt-\${tv}\`}>\r
                <line\r
                  x1={padLeft}\r
                  y1={y}\r
                  x2={padLeft + plotW}\r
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
                  {tv}\r
                </text>\r
              </g>\r
            );\r
          })}\r
          <line\r
            x1={padLeft}\r
            y1={padTop + plotH}\r
            x2={padLeft + plotW}\r
            y2={padTop + plotH}\r
            stroke={theme.colors.axis}\r
            strokeWidth={2.5}\r
          />\r
        </g>\r
      ) : (\r
        <g>\r
          {ticks.map((tv) => {\r
            const x = mapDomainToSvg(tv, [0, resolvedMax], [padLeft, padLeft + plotW]);\r
            return (\r
              <g key={\`ht-\${tv}\`}>\r
                <line\r
                  x1={x}\r
                  y1={padTop}\r
                  x2={x}\r
                  y2={padTop + plotH}\r
                  stroke={theme.colors.grid}\r
                  strokeWidth={2}\r
                />\r
                <text\r
                  x={x}\r
                  y={padTop + plotH + 30}\r
                  fill={theme.colors.textMuted}\r
                  fontSize={20}\r
                  textAnchor="middle"\r
                  style={{fontVariantNumeric: 'tabular-nums'}}\r
                >\r
                  {tv}\r
                </text>\r
              </g>\r
            );\r
          })}\r
          <line\r
            x1={padLeft}\r
            y1={padTop}\r
            x2={padLeft}\r
            y2={padTop + plotH}\r
            stroke={theme.colors.axis}\r
            strokeWidth={2.5}\r
          />\r
        </g>\r
      )}\r
\r
      {/* Bars */}\r
      {data.map((datum, idx) => {\r
        const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);\r
        const progress = Math.max(\r
          0,\r
          spring({\r
            frame: localFrame,\r
            fps,\r
            config: {damping: 18, stiffness: 120},\r
          })\r
        );\r
        const barColor = datum.color ?? resolvedDefaultColor;\r
        const displayValue = Math.round(datum.value * Math.min(1, progress));\r
\r
        if (orientation === 'vertical') {\r
          const slotW = plotW / Math.max(1, data.length);\r
          const barW = Math.min(96, slotW * 0.58);\r
          const cx = padLeft + slotW * (idx + 0.5);\r
          const fullBarH = mapDomainToSvg(datum.value, [0, resolvedMax], [0, plotH]);\r
          const barH = Math.max(0, fullBarH * progress);\r
          const barY = padTop + plotH - barH;\r
\r
          return (\r
            <g key={\`vbar-\${datum.label}-\${idx}\`}>\r
              <rect\r
                x={cx - barW / 2}\r
                y={barY}\r
                width={barW}\r
                height={barH}\r
                rx={6}\r
                fill={barColor}\r
              />\r
              {showValues && (\r
                <text\r
                  x={cx}\r
                  y={barY - 12}\r
                  fill={theme.colors.textPrimary}\r
                  fontSize={22}\r
                  fontWeight={600}\r
                  textAnchor="middle"\r
                  opacity={Math.min(1, progress * 2)}\r
                  style={{fontVariantNumeric: 'tabular-nums'}}\r
                >\r
                  {displayValue}\r
                  {unit}\r
                </text>\r
              )}\r
              <text\r
                x={cx}\r
                y={padTop + plotH + 36}\r
                fill={theme.colors.textMuted}\r
                fontSize={22}\r
                textAnchor="middle"\r
              >\r
                {datum.label}\r
              </text>\r
            </g>\r
          );\r
        }\r
\r
        const slotH = plotH / Math.max(1, data.length);\r
        const barH = Math.min(54, slotH * 0.58);\r
        const cy = padTop + slotH * (idx + 0.5);\r
        const fullBarW = mapDomainToSvg(datum.value, [0, resolvedMax], [0, plotW]);\r
        const barW = Math.max(0, fullBarW * progress);\r
\r
        return (\r
          <g key={\`hbar-\${datum.label}-\${idx}\`}>\r
            <rect\r
              x={padLeft}\r
              y={cy - barH / 2}\r
              width={barW}\r
              height={barH}\r
              rx={6}\r
              fill={barColor}\r
            />\r
            <text\r
              x={padLeft - 16}\r
              y={cy + 7}\r
              fill={theme.colors.textMuted}\r
              fontSize={22}\r
              textAnchor="end"\r
            >\r
              {datum.label}\r
            </text>\r
            {showValues && (\r
              <text\r
                x={padLeft + barW + 14}\r
                y={cy + 7}\r
                fill={theme.colors.textPrimary}\r
                fontSize={22}\r
                fontWeight={600}\r
                textAnchor="start"\r
                opacity={Math.min(1, progress * 2)}\r
                style={{fontVariantNumeric: 'tabular-nums'}}\r
              >\r
                {displayValue}\r
                {unit}\r
              </text>\r
            )}\r
          </g>\r
        );\r
      })}\r
    </svg>\r
  );\r
};\r
`;export{e as default};