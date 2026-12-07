var e=`import React, {useContext} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface EnergyBarGaugeProps {\r
  omega?: number;\r
  amplitude?: number;\r
  phase?: number;\r
  kineticFn?: (t: number) => number;\r
  potentialFn?: (t: number) => number;\r
  maxEnergy?: number;\r
  x?: number;\r
  y?: number;\r
  width?: number;\r
  height?: number;\r
  title?: string;\r
  kineticLabel?: string;\r
  potentialLabel?: string;\r
  totalLabel?: string;\r
  delayFrames?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const EnergyBarGauge: React.FC<EnergyBarGaugeProps> = ({\r
  omega = Math.PI,\r
  amplitude = 1,\r
  phase = 0,\r
  kineticFn,\r
  potentialFn,\r
  maxEnergy,\r
  x = 0,\r
  y = 0,\r
  width = 230,\r
  height = 250,\r
  title = 'Cơ năng',\r
  kineticLabel = 'W_{\\\\text{đ}}',\r
  potentialLabel = 'W_t',\r
  totalLabel = 'W',\r
  delayFrames = 0,\r
  ariaLabel = 'Mechanical energy bar gauge',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const stageCtx = useContext(PhysicsContext);\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const timeScale = stageCtx ? stageCtx.timeScale : 1;\r
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;\r
\r
  let kinetic = 0;\r
  let potential = 0;\r
\r
  if (kineticFn || potentialFn) {\r
    kinetic = Math.max(0, kineticFn ? kineticFn(t) : 0);\r
    potential = Math.max(0, potentialFn ? potentialFn(t) : 0);\r
  } else {\r
    const theta = omega * t + phase;\r
    const totalNorm = Math.max(1e-6, 0.5 * Math.pow(omega * amplitude, 2));\r
    potential = totalNorm * Math.pow(Math.cos(theta), 2);\r
    kinetic = totalNorm * Math.pow(Math.sin(theta), 2);\r
  }\r
\r
  const total = kinetic + potential;\r
  const scaleMax = Math.max(1e-6, maxEnergy ?? total);\r
\r
  const headerH = title ? 36 : 16;\r
  const footerH = 44;\r
  const padX = 24;\r
  const plotH = Math.max(60, height - headerH - footerH - 12);\r
  const baseY = headerH + plotH;\r
  const innerW = width - padX * 2;\r
  const barW = Math.min(34, innerW / 4.2);\r
  const gap = (innerW - barW * 3) / 2;\r
\r
  const bars = [\r
    {key: 'ke', value: kinetic, label: kineticLabel, color: theme.colors.success},\r
    {key: 'pe', value: potential, label: potentialLabel, color: theme.colors.warning},\r
    {key: 'tot', value: total, label: totalLabel, color: theme.colors.accent},\r
  ];\r
\r
  const gaugeContent = (\r
    <g transform={stageCtx ? \`translate(\${x}, \${y})\` : undefined} style={stageCtx ? style : undefined}>\r
      <rect\r
        x={0}\r
        y={0}\r
        width={width}\r
        height={height}\r
        rx={12}\r
        fill={theme.colors.surfaceOverlay}\r
        stroke={theme.colors.border}\r
        strokeWidth={1.8}\r
      />\r
\r
      {title && (\r
        <text\r
          x={width / 2}\r
          y={24}\r
          textAnchor="middle"\r
          fill={theme.colors.textSecondary}\r
          fontSize={16}\r
          fontWeight={600}\r
          fontFamily={theme.typography.fontFamily}\r
        >\r
          {title}\r
        </text>\r
      )}\r
\r
      {/* Baseline */}\r
      <line\r
        x1={padX - 6}\r
        y1={baseY}\r
        x2={width - padX + 6}\r
        y2={baseY}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2}\r
      />\r
\r
      {bars.map((bar, idx) => {\r
        const bx = padX + idx * (barW + gap);\r
        const ratio = Math.max(0, Math.min(1, bar.value / scaleMax));\r
        const bh = ratio * plotH;\r
        const by = baseY - bh;\r
\r
        return (\r
          <g key={bar.key}>\r
            <rect\r
              x={bx}\r
              y={headerH}\r
              width={barW}\r
              height={plotH}\r
              rx={5}\r
              fill={theme.colors.grid}\r
              fillOpacity={0.4}\r
            />\r
            {bh > 1 && (\r
              <rect\r
                x={bx}\r
                y={by}\r
                width={barW}\r
                height={bh}\r
                rx={5}\r
                fill={bar.color}\r
              />\r
            )}\r
            <SvgLatex\r
              latex={bar.label}\r
              x={bx + barW / 2}\r
              y={baseY + 23}\r
              fontSize={19}\r
              color={bar.color}\r
            />\r
          </g>\r
        );\r
      })}\r
    </g>\r
  );\r
\r
  if (stageCtx) {\r
    return gaugeContent;\r
  }\r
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
      {gaugeContent}\r
    </svg>\r
  );\r
};\r
`;export{e as default};