var e=`import React, {useMemo} from 'react';\r
import {Point2D, SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {usePhysicsStage} from './PhysicsContext';\r
\r
export interface WaveVisualizerProps {\r
  amplitude: number;\r
  wavelength: number;\r
  frequency: number;\r
  xRange: [number, number];\r
  yOffset?: number;\r
  samples?: number;\r
  showParticles?: boolean;\r
  particleCount?: number;\r
  color?: string;\r
  label?: string;\r
  delayFrames?: number;\r
}\r
\r
export const WaveVisualizer: React.FC<WaveVisualizerProps> = ({\r
  amplitude,\r
  wavelength,\r
  frequency,\r
  xRange,\r
  yOffset = 0,\r
  samples = 140,\r
  showParticles = true,\r
  particleCount = 15,\r
  color,\r
  label,\r
  delayFrames = 0,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const {timeScale, toSvgX, toSvgY} = usePhysicsStage();\r
\r
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;\r
  const k = (2 * Math.PI) / wavelength;\r
  const omega = 2 * Math.PI * frequency;\r
\r
  const wavePath = useMemo(() => {\r
    const pts: Point2D[] = [];\r
    const safeSamples = Math.max(4, samples);\r
    const [xMin, xMax] = xRange;\r
    for (let i = 0; i <= safeSamples; i++) {\r
      const x = xMin + ((xMax - xMin) * i) / safeSamples;\r
      const y = yOffset + amplitude * Math.sin(k * x - omega * t);\r
      pts.push({x: toSvgX(x), y: toSvgY(y)});\r
    }\r
    return pts\r
      .map((pt, idx) => \`\${idx === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`)\r
      .join(' ');\r
  }, [xRange, samples, yOffset, amplitude, k, omega, t, toSvgX, toSvgY]);\r
\r
  const particles = useMemo(() => {\r
    if (!showParticles) {\r
      return [];\r
    }\r
    const items: Point2D[] = [];\r
    const [xMin, xMax] = xRange;\r
    const count = Math.max(2, particleCount);\r
    for (let i = 0; i < count; i++) {\r
      const x = xMin + ((xMax - xMin) * i) / (count - 1);\r
      const y = yOffset + amplitude * Math.sin(k * x - omega * t);\r
      items.push({x: toSvgX(x), y: toSvgY(y)});\r
    }\r
    return items;\r
  }, [showParticles, xRange, particleCount, yOffset, amplitude, k, omega, t, toSvgX, toSvgY]);\r
\r
  return (\r
    <g>\r
      <line\r
        x1={toSvgX(xRange[0])}\r
        y1={toSvgY(yOffset)}\r
        x2={toSvgX(xRange[1])}\r
        y2={toSvgY(yOffset)}\r
        stroke={theme.colors.border}\r
        strokeWidth={2}\r
        strokeDasharray="6 6"\r
      />\r
      <path d={wavePath} fill="none" stroke={resolvedColor} strokeWidth={4} strokeLinecap="round" />\r
      {particles.map((pt, idx) => (\r
        <circle key={\`wp-\${idx}\`} cx={pt.x} cy={pt.y} r={6} fill={theme.colors.warning} />\r
      ))}\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={toSvgX(xRange[0])}\r
          y={toSvgY(yOffset + amplitude) - 34}\r
          fontSize={26}\r
          color={resolvedColor}\r
          anchor="start"\r
          boxWidth={480}\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};