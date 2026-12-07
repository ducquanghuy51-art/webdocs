var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, useSafeFrame, useVideoTheme} from '@lib/core';\r
\r
export interface PieSlice {\r
  label: string;\r
  value: number;\r
  color: string;\r
}\r
\r
export interface PieDonutChartProps extends MotionTimingProps {\r
  slices: PieSlice[];\r
  radius?: number;\r
  innerRadius?: number;\r
  centerLabel?: string;\r
  showLegend?: boolean;\r
  legendPlacement?: 'right' | 'bottom';\r
  style?: React.CSSProperties;\r
}\r
\r
export const PieDonutChart: React.FC<PieDonutChartProps> = ({\r
  slices,\r
  radius = 200,\r
  innerRadius = 110,\r
  durationFrames = 42,\r
  delayFrames = 0,\r
  centerLabel,\r
  showLegend = true,\r
  legendPlacement = 'right',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const localFrame = frame - delayFrames;\r
\r
  const progress =\r
    durationFrames > 0\r
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : localFrame >= 0\r
        ? 1\r
        : 0;\r
\r
  const total = slices.reduce((acc, s) => acc + Math.max(0, s.value), 0) || 1;\r
  const clampedInner = Math.max(0, Math.min(radius - 4, innerRadius));\r
  const strokeWidth = radius - clampedInner;\r
  const ringRadius = clampedInner + strokeWidth / 2;\r
  const circumference = 2 * Math.PI * ringRadius;\r
  const svgSize = radius * 2 + 32;\r
  const cx = svgSize / 2;\r
  const cy = svgSize / 2;\r
\r
  let cumulativeFraction = 0;\r
  const computedSlices = slices.map((slice) => {\r
    const fraction = Math.max(0, slice.value) / total;\r
    const startAngleDeg = -90 + cumulativeFraction * 360;\r
    cumulativeFraction += fraction;\r
    const arcLength = fraction * circumference * progress;\r
    return {\r
      ...slice,\r
      fraction,\r
      startAngleDeg,\r
      arcLength,\r
    };\r
  });\r
\r
  const isBottomLegend = legendPlacement === 'bottom';\r
\r
  return (\r
    <div\r
      style={{\r
        display: 'flex',\r
        flexDirection: isBottomLegend ? 'column' : 'row',\r
        alignItems: 'center',\r
        gap: isBottomLegend ? 32 : 64,\r
        maxWidth: '100%',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      <svg\r
        width={svgSize}\r
        height={svgSize}\r
        viewBox={\`0 0 \${svgSize} \${svgSize}\`}\r
        aria-label="Pie and donut chart"\r
        style={{\r
          display: 'block',\r
          maxWidth: '100%',\r
          height: 'auto',\r
          flexShrink: 0,\r
        }}\r
      >\r
        <circle\r
          cx={cx}\r
          cy={cy}\r
          r={ringRadius}\r
          fill="none"\r
          stroke={theme.colors.grid}\r
          strokeWidth={strokeWidth}\r
        />\r
\r
        {computedSlices.map((slice, idx) => (\r
          <circle\r
            key={\`slice-\${slice.label}-\${idx}\`}\r
            cx={cx}\r
            cy={cy}\r
            r={ringRadius}\r
            fill="none"\r
            stroke={slice.color}\r
            strokeWidth={strokeWidth}\r
            strokeDasharray={\`\${slice.arcLength.toFixed(2)} \${circumference.toFixed(2)}\`}\r
            transform={\`rotate(\${slice.startAngleDeg.toFixed(2)} \${cx} \${cy})\`}\r
          />\r
        ))}\r
\r
        {centerLabel && clampedInner > 40 && (\r
          <text\r
            x={cx}\r
            y={cy + 10}\r
            fill={theme.colors.textPrimary}\r
            fontSize={32}\r
            fontWeight={700}\r
            textAnchor="middle"\r
            style={{fontVariantNumeric: 'tabular-nums'}}\r
          >\r
            {centerLabel}\r
          </text>\r
        )}\r
      </svg>\r
\r
      {showLegend && (\r
        <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>\r
          {computedSlices.map((slice, idx) => (\r
            <div\r
              key={\`legend-\${slice.label}-\${idx}\`}\r
              style={{\r
                display: 'flex',\r
                alignItems: 'center',\r
                gap: 16,\r
                opacity: progress,\r
              }}\r
            >\r
              <div\r
                style={{\r
                  width: 18,\r
                  height: 18,\r
                  borderRadius: 4,\r
                  backgroundColor: slice.color,\r
                  flexShrink: 0,\r
                }}\r
              />\r
              <span\r
                style={{\r
                  fontSize: 26,\r
                  fontWeight: 500,\r
                  color: theme.colors.textPrimary,\r
                  minWidth: 160,\r
                }}\r
              >\r
                {slice.label}\r
              </span>\r
              <span\r
                style={{\r
                  fontSize: 26,\r
                  fontWeight: 700,\r
                  color: theme.colors.textMuted,\r
                  fontVariantNumeric: 'tabular-nums',\r
                }}\r
              >\r
                {Math.round(slice.fraction * 100)}%\r
              </span>\r
            </div>\r
          ))}\r
        </div>\r
      )}\r
    </div>\r
  );\r
};\r
`;export{e as default};