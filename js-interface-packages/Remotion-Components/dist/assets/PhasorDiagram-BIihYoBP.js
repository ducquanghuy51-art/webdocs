var e=`import React, {useContext} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface PhasorVector {\r
  id: string;\r
  amplitude: number;\r
  omega: number;\r
  phase0: number;\r
  label?: string;\r
  color?: string;\r
}\r
\r
export interface PhasorDiagramProps {\r
  phasors: PhasorVector[];\r
  showResultant?: boolean;\r
  resultantLabel?: string;\r
  resultantColor?: string;\r
  showProjectionAxis?: boolean;\r
  axisLabel?: string;\r
  highlightSector?: [number, number];\r
  radiusPx?: number;\r
  cx?: number;\r
  cy?: number;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const renderPhasorArrow = (\r
  x1: number,\r
  y1: number,\r
  x2: number,\r
  y2: number,\r
  color: string,\r
  strokeWidth: number\r
) => {\r
  const len = Math.hypot(x2 - x1, y2 - y1);\r
  if (len < 3) return null;\r
  const ang = Math.atan2(y2 - y1, x2 - x1);\r
  const head = Math.min(14, len * 0.35);\r
  return (\r
    <>\r
      <line\r
        x1={x1}\r
        y1={y1}\r
        x2={x2}\r
        y2={y2}\r
        stroke={color}\r
        strokeWidth={strokeWidth}\r
        strokeLinecap="round"\r
      />\r
      <polygon\r
        points={\`\${x2},\${y2} \${x2 - head * Math.cos(ang - Math.PI / 6)},\${y2 - head * Math.sin(ang - Math.PI / 6)} \${x2 - head * Math.cos(ang + Math.PI / 6)},\${y2 - head * Math.sin(ang + Math.PI / 6)}\`}\r
        fill={color}\r
      />\r
    </>\r
  );\r
};\r
\r
export const PhasorDiagram: React.FC<PhasorDiagramProps> = ({\r
  phasors,\r
  showResultant = false,\r
  resultantLabel = 'A',\r
  resultantColor,\r
  showProjectionAxis = true,\r
  axisLabel = 'x',\r
  highlightSector,\r
  radiusPx = 175,\r
  cx,\r
  cy,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 620,\r
  height = 540,\r
  ariaLabel = 'Fresnel phasor diagram',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const stageCtx = useContext(PhysicsContext);\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const resolvedCx = cx ?? (stageCtx ? stageCtx.origin[0] : width / 2);\r
  const resolvedCy = cy ?? (stageCtx ? stageCtx.origin[1] : height / 2);\r
  const timeScale = stageCtx ? stageCtx.timeScale : 1;\r
\r
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;\r
\r
  const palette = [\r
    theme.colors.accent,\r
    theme.colors.warning,\r
    theme.colors.success,\r
    theme.colors.seriesPalette[1] ?? theme.colors.danger,\r
  ];\r
  const resolvedResColor = resultantColor ?? theme.colors.danger;\r
\r
  const phasorStates = phasors.map((p, idx) => {\r
    const angle = p.omega * t + p.phase0;\r
    return {\r
      ...p,\r
      angle,\r
      color: p.color ?? palette[idx % palette.length],\r
    };\r
  });\r
\r
  const sumXUnit = phasorStates.reduce((acc, p) => acc + p.amplitude * Math.cos(p.angle), 0);\r
  const sumYUnit = phasorStates.reduce((acc, p) => acc + p.amplitude * Math.sin(p.angle), 0);\r
  const resAmplitude = Math.hypot(sumXUnit, sumYUnit);\r
\r
  const maxAmp = Math.max(\r
    1e-6,\r
    ...phasorStates.map((p) => p.amplitude),\r
    showResultant ? resAmplitude : 0\r
  );\r
\r
  // Highlighted angular sector [phiStart, phiEnd] in standard CCW radians\r
  const renderSector = () => {\r
    if (!highlightSector) return null;\r
    const [a1, a2] = highlightSector;\r
    let sweep = a2 - a1;\r
    while (sweep < 0) sweep += 2 * Math.PI;\r
    while (sweep > 2 * Math.PI) sweep -= 2 * Math.PI;\r
    if (sweep < 0.01) return null;\r
\r
    const r = radiusPx;\r
    const x1 = resolvedCx + r * Math.cos(a1);\r
    const y1 = resolvedCy - r * Math.sin(a1);\r
    const x2 = resolvedCx + r * Math.cos(a1 + sweep);\r
    const y2 = resolvedCy - r * Math.sin(a1 + sweep);\r
    const largeArc = sweep > Math.PI ? 1 : 0;\r
    // CCW in math corresponds to sweepFlag=0 in SVG (since y is flipped)\r
    const d = \`M \${resolvedCx} \${resolvedCy} L \${x1.toFixed(2)} \${y1.toFixed(2)} A \${r} \${r} 0 \${largeArc} 0 \${x2.toFixed(2)} \${y2.toFixed(2)} Z\`;\r
\r
    return (\r
      <path\r
        d={d}\r
        fill={theme.colors.accent}\r
        fillOpacity={0.16}\r
        stroke={theme.colors.accent}\r
        strokeOpacity={0.45}\r
        strokeWidth={1.6}\r
      />\r
    );\r
  };\r
\r
  const axisExtent = radiusPx + 56;\r
  const resTipX = resolvedCx + (sumXUnit / maxAmp) * radiusPx;\r
  const resTipY = resolvedCy - (sumYUnit / maxAmp) * radiusPx;\r
\r
  const innerContent = (\r
    <g style={stageCtx ? style : undefined}>\r
      {renderSector()}\r
\r
      {/* Outer circle */}\r
      <circle\r
        cx={resolvedCx}\r
        cy={resolvedCy}\r
        r={radiusPx}\r
        fill="none"\r
        stroke={theme.colors.border}\r
        strokeWidth={2.5}\r
      />\r
\r
      {/* Concentric amplitude circles for secondary phasors */}\r
      {phasorStates.map((p) => {\r
        const r = (p.amplitude / maxAmp) * radiusPx;\r
        if (Math.abs(r - radiusPx) < 6 || r < 14) return null;\r
        return (\r
          <circle\r
            key={\`circle-\${p.id}\`}\r
            cx={resolvedCx}\r
            cy={resolvedCy}\r
            r={r}\r
            fill="none"\r
            stroke={p.color}\r
            strokeOpacity={0.25}\r
            strokeWidth={1.5}\r
            strokeDasharray="4 4"\r
          />\r
        );\r
      })}\r
\r
      {/* Vertical reference axis */}\r
      <line\r
        x1={resolvedCx}\r
        y1={resolvedCy + radiusPx + 24}\r
        x2={resolvedCx}\r
        y2={resolvedCy - radiusPx - 28}\r
        stroke={theme.colors.grid}\r
        strokeWidth={1.8}\r
        strokeDasharray="5 5"\r
      />\r
\r
      {/* Horizontal Ox axis */}\r
      <line\r
        x1={resolvedCx - axisExtent}\r
        y1={resolvedCy}\r
        x2={resolvedCx + axisExtent}\r
        y2={resolvedCy}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.5}\r
      />\r
      <polygon\r
        points={\`\${resolvedCx + axisExtent + 10},\${resolvedCy} \${resolvedCx + axisExtent - 4},\${resolvedCy - 6} \${resolvedCx + axisExtent - 4},\${resolvedCy + 6}\`}\r
        fill={theme.colors.axis}\r
      />\r
\r
      <SvgLatex\r
        latex="O"\r
        x={resolvedCx - 16}\r
        y={resolvedCy + 20}\r
        fontSize={20}\r
        color={theme.colors.textMuted}\r
        halo={halo}\r
      />\r
      <SvgLatex\r
        latex="-A"\r
        x={resolvedCx - radiusPx - 20}\r
        y={resolvedCy + 22}\r
        fontSize={19}\r
        color={theme.colors.textMuted}\r
        halo={halo}\r
      />\r
      <SvgLatex\r
        latex="A"\r
        x={resolvedCx + radiusPx + 14}\r
        y={resolvedCy + 22}\r
        fontSize={19}\r
        color={theme.colors.textMuted}\r
        halo={halo}\r
      />\r
      {axisLabel && (\r
        <SvgLatex\r
          latex={axisLabel}\r
          x={resolvedCx + axisExtent + 22}\r
          y={resolvedCy + 4}\r
          fontSize={23}\r
          color={theme.colors.textPrimary}\r
          halo={halo}\r
        />\r
      )}\r
\r
      {/* Parallelogram guides when summing 2 phasors */}\r
      {showResultant && phasorStates.length === 2 && (\r
        <g opacity={0.75}>\r
          {phasorStates.map((p) => {\r
            const r = (p.amplitude / maxAmp) * radiusPx;\r
            const px = resolvedCx + r * Math.cos(p.angle);\r
            const py = resolvedCy - r * Math.sin(p.angle);\r
            return (\r
              <line\r
                key={\`p-guide-\${p.id}\`}\r
                x1={px}\r
                y1={py}\r
                x2={resTipX}\r
                y2={resTipY}\r
                stroke={theme.colors.textMuted}\r
                strokeWidth={1.8}\r
                strokeDasharray="6 5"\r
              />\r
            );\r
          })}\r
        </g>\r
      )}\r
\r
      {/* Individual rotating phasors */}\r
      {phasorStates.map((p) => {\r
        const r = (p.amplitude / maxAmp) * radiusPx;\r
        const tipX = resolvedCx + r * Math.cos(p.angle);\r
        const tipY = resolvedCy - r * Math.sin(p.angle);\r
        const labelR = r + 24;\r
        const labelX = resolvedCx + labelR * Math.cos(p.angle);\r
        const labelY = resolvedCy - labelR * Math.sin(p.angle);\r
\r
        return (\r
          <g key={\`phasor-\${p.id}\`}>\r
            {showProjectionAxis && (\r
              <>\r
                <line\r
                  x1={tipX}\r
                  y1={tipY}\r
                  x2={tipX}\r
                  y2={resolvedCy}\r
                  stroke={p.color}\r
                  strokeOpacity={0.7}\r
                  strokeWidth={2}\r
                  strokeDasharray="5 5"\r
                />\r
                <circle\r
                  cx={tipX}\r
                  cy={resolvedCy}\r
                  r={6}\r
                  fill={p.color}\r
                  stroke={theme.colors.background}\r
                  strokeWidth={2}\r
                />\r
              </>\r
            )}\r
\r
            {renderPhasorArrow(resolvedCx, resolvedCy, tipX, tipY, p.color, 3.8)}\r
\r
            {p.label && (\r
              <SvgLatex\r
                latex={p.label}\r
                x={labelX}\r
                y={labelY}\r
                fontSize={22}\r
                color={p.color}\r
                halo={halo}\r
              />\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Resultant phasor */}\r
      {showResultant && phasorStates.length >= 2 && resAmplitude > 1e-4 && (\r
        <g>\r
          {showProjectionAxis && (\r
            <>\r
              <line\r
                x1={resTipX}\r
                y1={resTipY}\r
                x2={resTipX}\r
                y2={resolvedCy}\r
                stroke={resolvedResColor}\r
                strokeWidth={2.2}\r
                strokeDasharray="6 5"\r
              />\r
              <circle\r
                cx={resTipX}\r
                cy={resolvedCy}\r
                r={7}\r
                fill={resolvedResColor}\r
                stroke={theme.colors.background}\r
                strokeWidth={2}\r
              />\r
            </>\r
          )}\r
          {renderPhasorArrow(resolvedCx, resolvedCy, resTipX, resTipY, resolvedResColor, 4.6)}\r
          {resultantLabel && (\r
            <SvgLatex\r
              latex={resultantLabel}\r
              x={resolvedCx + ((sumXUnit / maxAmp) * radiusPx) * 1.15}\r
              y={resolvedCy - ((sumYUnit / maxAmp) * radiusPx) * 1.15}\r
              fontSize={24}\r
              color={resolvedResColor}\r
              halo={halo}\r
            />\r
          )}\r
        </g>\r
      )}\r
\r
      {/* Center pivot */}\r
      <circle cx={resolvedCx} cy={resolvedCy} r={5} fill={theme.colors.textPrimary} />\r
    </g>\r
  );\r
\r
  if (stageCtx) {\r
    return innerContent;\r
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
      {innerContent}\r
    </svg>\r
  );\r
};\r
`;export{e as default};