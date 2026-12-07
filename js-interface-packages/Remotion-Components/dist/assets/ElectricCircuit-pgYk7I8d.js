var e=`import React, {useContext, useMemo} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export type CircuitElementType =\r
  | 'battery'\r
  | 'ac-source'\r
  | 'resistor'\r
  | 'capacitor'\r
  | 'inductor'\r
  | 'ammeter'\r
  | 'voltmeter'\r
  | 'bulb'\r
  | 'switch'\r
  | 'wire';\r
\r
export interface CircuitBranch {\r
  id: string;\r
  from: [number, number];\r
  to: [number, number];\r
  type: CircuitElementType;\r
  label?: string;\r
  /** Scalar DC current or time-varying I(t); non-zero values animate charge flow along this branch */\r
  current?: number | ((t: number) => number);\r
  /** Switch state when type === 'switch' */\r
  switchClosed?: boolean | ((t: number) => boolean);\r
  /** Reading displayed beside 'ammeter' or 'voltmeter' */\r
  meterReading?: string;\r
  resistorStyle?: 'iec' | 'zigzag';\r
  color?: string;\r
}\r
\r
export interface ElectricCircuitProps {\r
  branches: CircuitBranch[];\r
  cellSize?: number;\r
  resistorStyle?: 'iec' | 'zigzag';\r
  showChargeFlow?: boolean;\r
  showJunctions?: boolean;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const ElectricCircuit: React.FC<ElectricCircuitProps> = ({\r
  branches,\r
  cellSize = 160,\r
  resistorStyle = 'iec',\r
  showChargeFlow = true,\r
  showJunctions = true,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1040,\r
  height = 640,\r
  ariaLabel = 'Electrical circuit schematic',\r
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
  const {mapX, mapY} = useMemo(() => {\r
    if (stageCtx) {\r
      return {mapX: stageCtx.toSvgX, mapY: stageCtx.toSvgY};\r
    }\r
\r
    let minX = Infinity;\r
    let maxX = -Infinity;\r
    let minY = Infinity;\r
    let maxY = -Infinity;\r
    for (const b of branches) {\r
      minX = Math.min(minX, b.from[0], b.to[0]);\r
      maxX = Math.max(maxX, b.from[0], b.to[0]);\r
      minY = Math.min(minY, b.from[1], b.to[1]);\r
      maxY = Math.max(maxY, b.from[1], b.to[1]);\r
    }\r
    if (!Number.isFinite(minX)) {\r
      return {mapX: (x: number) => width / 2 + x * cellSize, mapY: (y: number) => height / 2 - y * cellSize};\r
    }\r
    const spanX = Math.max(1, maxX - minX);\r
    const spanY = Math.max(1, maxY - minY);\r
    const scale = Math.min((width - 240) / spanX, (height - 200) / spanY, cellSize);\r
    const midX = (minX + maxX) / 2;\r
    const midY = (minY + maxY) / 2;\r
\r
    return {\r
      mapX: (x: number) => width / 2 + (x - midX) * scale,\r
      mapY: (y: number) => height / 2 - (y - midY) * scale,\r
    };\r
  }, [stageCtx, branches, width, height, cellSize]);\r
\r
  // Count node degrees so junctions (>= 3 connected branches) render crisp solder dots\r
  const junctions = useMemo(() => {\r
    const counts = new Map<string, {coord: [number, number]; count: number}>();\r
    for (const b of branches) {\r
      for (const pt of [b.from, b.to]) {\r
        const key = \`\${pt[0].toFixed(3)},\${pt[1].toFixed(3)}\`;\r
        const entry = counts.get(key);\r
        if (entry) {\r
          entry.count += 1;\r
        } else {\r
          counts.set(key, {coord: pt, count: 1});\r
        }\r
      }\r
    }\r
    return Array.from(counts.values()).filter((item) => item.count >= 3);\r
  }, [branches]);\r
\r
  const computeFlowPhase = (cur: number | ((tau: number) => number) | undefined): {val: number; phase: number} => {\r
    if (cur === undefined) return {val: 0, phase: 0};\r
    if (typeof cur === 'number') {\r
      return {val: cur, phase: cur * t * 0.35};\r
    }\r
    const curVal = cur(t);\r
    const steps = 20;\r
    const dt = t / steps;\r
    let integral = 0;\r
    for (let i = 0; i < steps; i++) {\r
      integral += cur((i + 0.5) * dt) * dt;\r
    }\r
    return {val: curVal, phase: integral * 0.35};\r
  };\r
\r
  const innerContent = (\r
    <g style={stageCtx ? style : undefined}>\r
      {branches.map((b) => {\r
        const x1 = mapX(b.from[0]);\r
        const y1 = mapY(b.from[1]);\r
        const x2 = mapX(b.to[0]);\r
        const y2 = mapY(b.to[1]);\r
        const dx = x2 - x1;\r
        const dy = y2 - y1;\r
        const len = Math.hypot(dx, dy);\r
        if (len < 2) return null;\r
\r
        const ux = dx / len;\r
        const uy = dy / len;\r
        const nx = -uy;\r
        const ny = ux;\r
        const mx = (x1 + x2) / 2;\r
        const my = (y1 + y2) / 2;\r
        const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;\r
\r
        const wireColor = b.color ?? theme.colors.textPrimary;\r
        const gap = b.type === 'wire' ? 0 : Math.min(58, len * 0.44);\r
        const halfGap = gap / 2;\r
        const leftEnd = {x: mx - ux * halfGap, y: my - uy * halfGap};\r
        const rightStart = {x: mx + ux * halfGap, y: my + uy * halfGap};\r
\r
        const isClosed =\r
          b.type === 'switch'\r
            ? typeof b.switchClosed === 'function'\r
              ? b.switchClosed(t)\r
              : (b.switchClosed ?? true)\r
            : true;\r
\r
        const {val: curVal, phase: flowPhase} = computeFlowPhase(b.current);\r
        const effResStyle = b.resistorStyle ?? resistorStyle;\r
\r
        // Place charge carrier dots along wires when current flows\r
        const dotCount = Math.max(2, Math.floor(len / 48));\r
        const normalizedShift = ((flowPhase % 1) + 1) % 1;\r
\r
        const renderElementBody = () => {\r
          switch (b.type) {\r
            case 'wire':\r
              return null;\r
            case 'battery':\r
              return (\r
                <>\r
                  <line x1={-halfGap} y1={0} x2={-8} y2={0} stroke={wireColor} strokeWidth={3} />\r
                  <line x1={8} y1={0} x2={halfGap} y2={0} stroke={wireColor} strokeWidth={3} />\r
                  {/* Positive long thin plate */}\r
                  <line x1={-8} y1={-22} x2={-8} y2={22} stroke={theme.colors.danger} strokeWidth={3} />\r
                  {/* Negative short thick plate */}\r
                  <line x1={8} y1={-12} x2={8} y2={12} stroke={wireColor} strokeWidth={5.5} />\r
                  <text\r
                    x={-18}\r
                    y={-15}\r
                    textAnchor="middle"\r
                    fill={theme.colors.danger}\r
                    fontSize={14}\r
                    fontWeight={700}\r
                  >\r
                    +\r
                  </text>\r
                </>\r
              );\r
            case 'ac-source':\r
              return (\r
                <>\r
                  <circle\r
                    cx={0}\r
                    cy={0}\r
                    r={22}\r
                    fill={theme.colors.background}\r
                    stroke={wireColor}\r
                    strokeWidth={3}\r
                  />\r
                  <path\r
                    d="M -11 0 Q -5.5 -10 0 0 T 11 0"\r
                    fill="none"\r
                    stroke={theme.colors.accent}\r
                    strokeWidth={2.5}\r
                    strokeLinecap="round"\r
                  />\r
                </>\r
              );\r
            case 'resistor':\r
              if (effResStyle === 'zigzag') {\r
                return (\r
                  <path\r
                    d={\`M \${-halfGap} 0 L -21 0 L -15 -11 L -5 11 L 5 -11 L 15 11 L 21 0 L \${halfGap} 0\`}\r
                    fill="none"\r
                    stroke={wireColor}\r
                    strokeWidth={3}\r
                    strokeLinejoin="round"\r
                  />\r
                );\r
              }\r
              return (\r
                <rect\r
                  x={-26}\r
                  y={-11}\r
                  width={52}\r
                  height={22}\r
                  rx={2}\r
                  fill={theme.colors.background}\r
                  stroke={wireColor}\r
                  strokeWidth={3}\r
                />\r
              );\r
            case 'capacitor':\r
              return (\r
                <>\r
                  <line x1={-halfGap} y1={0} x2={-7} y2={0} stroke={wireColor} strokeWidth={3} />\r
                  <line x1={7} y1={0} x2={halfGap} y2={0} stroke={wireColor} strokeWidth={3} />\r
                  <line x1={-7} y1={-20} x2={-7} y2={20} stroke={theme.colors.accent} strokeWidth={3.5} />\r
                  <line x1={7} y1={-20} x2={7} y2={20} stroke={theme.colors.accent} strokeWidth={3.5} />\r
                </>\r
              );\r
            case 'inductor':\r
              return (\r
                <path\r
                  d={\`M \${-halfGap} 0 L -24 0 A 6 9 0 0 1 -12 0 A 6 9 0 0 1 0 0 A 6 9 0 0 1 12 0 A 6 9 0 0 1 24 0 L \${halfGap} 0\`}\r
                  fill="none"\r
                  stroke={wireColor}\r
                  strokeWidth={3}\r
                />\r
              );\r
            case 'ammeter':\r
            case 'voltmeter':\r
              return (\r
                <>\r
                  <circle\r
                    cx={0}\r
                    cy={0}\r
                    r={21}\r
                    fill={theme.colors.background}\r
                    stroke={b.type === 'ammeter' ? theme.colors.success : theme.colors.warning}\r
                    strokeWidth={3}\r
                  />\r
                  <g transform={\`rotate(\${-angleDeg})\`}>\r
                    <text\r
                      x={0}\r
                      y={6}\r
                      textAnchor="middle"\r
                      fill={b.type === 'ammeter' ? theme.colors.success : theme.colors.warning}\r
                      fontSize={20}\r
                      fontWeight={700}\r
                      fontFamily={theme.typography.fontFamily}\r
                    >\r
                      {b.type === 'ammeter' ? 'A' : 'V'}\r
                    </text>\r
                  </g>\r
                </>\r
              );\r
            case 'bulb': {\r
              const glow = Math.min(1, Math.abs(curVal) / 1.2);\r
              return (\r
                <>\r
                  {glow > 0.05 && (\r
                    <circle\r
                      cx={0}\r
                      cy={0}\r
                      r={32}\r
                      fill={theme.colors.warning}\r
                      fillOpacity={0.28 * glow}\r
                    />\r
                  )}\r
                  <circle\r
                    cx={0}\r
                    cy={0}\r
                    r={20}\r
                    fill={glow > 0.1 ? theme.colors.warning : theme.colors.background}\r
                    fillOpacity={glow > 0.1 ? 0.2 + 0.55 * glow : 1}\r
                    stroke={wireColor}\r
                    strokeWidth={3}\r
                  />\r
                  <line x1={-12} y1={-12} x2={12} y2={12} stroke={wireColor} strokeWidth={2.4} />\r
                  <line x1={-12} y1={12} x2={12} y2={-12} stroke={wireColor} strokeWidth={2.4} />\r
                </>\r
              );\r
            }\r
            case 'switch':\r
              return (\r
                <>\r
                  <circle cx={-20} cy={0} r={4.5} fill={wireColor} />\r
                  <circle cx={20} cy={0} r={4.5} fill={wireColor} />\r
                  <line\r
                    x1={-20}\r
                    y1={0}\r
                    x2={isClosed ? 20 : 16}\r
                    y2={isClosed ? 0 : -20}\r
                    stroke={isClosed ? theme.colors.success : theme.colors.danger}\r
                    strokeWidth={3.5}\r
                    strokeLinecap="round"\r
                  />\r
                </>\r
              );\r
          }\r
        };\r
\r
        // Choose perpendicular label side leaning away from center of figure when obvious\r
        const labelOffsetDist = b.type === 'wire' ? 24 : 42;\r
        const labelX = mx + nx * labelOffsetDist;\r
        const labelY = my + ny * labelOffsetDist;\r
\r
        return (\r
          <g key={b.id}>\r
            {b.type === 'wire' ? (\r
              <line\r
                x1={x1}\r
                y1={y1}\r
                x2={x2}\r
                y2={y2}\r
                stroke={wireColor}\r
                strokeWidth={3}\r
                strokeLinecap="round"\r
              />\r
            ) : (\r
              <>\r
                <line\r
                  x1={x1}\r
                  y1={y1}\r
                  x2={leftEnd.x}\r
                  y2={leftEnd.y}\r
                  stroke={wireColor}\r
                  strokeWidth={3}\r
                  strokeLinecap="round"\r
                />\r
                <line\r
                  x1={rightStart.x}\r
                  y1={rightStart.y}\r
                  x2={x2}\r
                  y2={y2}\r
                  stroke={wireColor}\r
                  strokeWidth={3}\r
                  strokeLinecap="round"\r
                />\r
              </>\r
            )}\r
\r
            {/* Charge carrier flow dots */}\r
            {showChargeFlow &&\r
              isClosed &&\r
              Math.abs(curVal) > 1e-4 &&\r
              Array.from({length: dotCount}, (_, i) => {\r
                const sNorm = (((i / dotCount) + normalizedShift) % 1 + 1) % 1;\r
                const dist = sNorm * len;\r
                if (b.type !== 'wire' && Math.abs(dist - len / 2) < halfGap + 4) {\r
                  return null;\r
                }\r
                return (\r
                  <circle\r
                    key={\`q-\${b.id}-\${i}\`}\r
                    cx={x1 + ux * dist}\r
                    cy={y1 + uy * dist}\r
                    r={4.2}\r
                    fill={theme.colors.accent}\r
                  />\r
                );\r
              })}\r
\r
            {/* Component schematic symbol */}\r
            {b.type !== 'wire' && (\r
              <g transform={\`translate(\${mx}, \${my}) rotate(\${angleDeg})\`}>\r
                {renderElementBody()}\r
              </g>\r
            )}\r
\r
            {b.label && (\r
              <SvgLatex\r
                latex={b.label}\r
                x={labelX}\r
                y={labelY}\r
                fontSize={22}\r
                color={theme.colors.textPrimary}\r
                halo={halo}\r
              />\r
            )}\r
\r
            {b.meterReading && (\r
              <text\r
                x={mx - nx * 36}\r
                y={my - ny * 36 + 5}\r
                textAnchor="middle"\r
                fill={theme.colors.accent}\r
                fontSize={16}\r
                fontWeight={600}\r
                fontFamily={theme.typography.monoFamily}\r
              >\r
                {b.meterReading}\r
              </text>\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Node junction solder dots */}\r
      {showJunctions &&\r
        junctions.map((j, idx) => (\r
          <circle\r
            key={\`j-\${idx}\`}\r
            cx={mapX(j.coord[0])}\r
            cy={mapY(j.coord[1])}\r
            r={5.5}\r
            fill={theme.colors.textPrimary}\r
          />\r
        ))}\r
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