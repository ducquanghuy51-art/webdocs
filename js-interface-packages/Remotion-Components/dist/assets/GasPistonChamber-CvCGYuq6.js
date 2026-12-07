var e=`import React, {useContext, useMemo} from 'react';\r
import {random} from 'remotion';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useSvgId, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface GasPistonChamberProps {\r
  /** Normalized volume ratio inside cylinder (0.28..1.0), static or function of time t */\r
  volumeAt?: number | ((t: number) => number);\r
  /** Gas temperature in Kelvin (e.g. 200..900 K), controls molecule speeds */\r
  temperatureAt?: number | ((t: number) => number);\r
  /** Optional custom pressure readout function or ideal-gas ratio p ~ T / V */\r
  pressureAt?: (t: number, volume: number, temp: number) => number;\r
  moleculeCount?: number;\r
  thermalWall?: 'conductive' | 'adiabatic';\r
  heatFlux?: 'heating' | 'cooling' | 'none';\r
  showGauges?: boolean;\r
  seed?: string;\r
  x?: number;\r
  y?: number;\r
  width?: number;\r
  height?: number;\r
  delayFrames?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const pingPong = (val: number, span: number): number => {\r
  if (span <= 1e-6) return 0;\r
  const period = 2 * span;\r
  const mod = ((val % period) + period) % period;\r
  return mod <= span ? mod : period - mod;\r
};\r
\r
export const GasPistonChamber: React.FC<GasPistonChamberProps> = ({\r
  volumeAt = (t) => 0.72 - 0.24 * Math.sin(1.3 * t),\r
  temperatureAt = 320,\r
  pressureAt,\r
  moleculeCount = 26,\r
  thermalWall = 'conductive',\r
  heatFlux = 'none',\r
  showGauges = true,\r
  seed = 'gas-chamber',\r
  x = 0,\r
  y = 0,\r
  width = 860,\r
  height = 620,\r
  delayFrames = 0,\r
  ariaLabel = 'Ideal gas cylinder and piston simulation',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const stageCtx = useContext(PhysicsContext);\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const hatchId = useSvgId('piston-hatch');\r
\r
  const timeScale = stageCtx ? stageCtx.timeScale : 1;\r
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;\r
\r
  const volRaw = typeof volumeAt === 'function' ? volumeAt(t) : volumeAt;\r
  const volume = Math.max(0.28, Math.min(1.0, volRaw));\r
  const tempRaw = typeof temperatureAt === 'function' ? temperatureAt(t) : temperatureAt;\r
  const tempK = Math.max(100, tempRaw);\r
\r
  // Ideal gas baseline: at V = 0.72, T = 300 K -> p ≈ 1.00 atm\r
  const pressure = pressureAt\r
    ? pressureAt(t, volume, tempK)\r
    : (tempK / 300) * (0.72 / volume);\r
\r
  const wallW = 14;\r
  const chamberInnerW = 290;\r
  const chamberMaxH = 340;\r
  const chamberLeft = showGauges ? width * 0.2 : (width - chamberInnerW) / 2;\r
  const chamberBottom = height * 0.78;\r
  const chamberTop = chamberBottom - chamberMaxH;\r
\r
  const gasHeight = volume * chamberMaxH;\r
  const pistonBottomY = chamberBottom - gasHeight;\r
  const pistonThickness = 28;\r
\r
  // Compute deterministic gas molecules using Remotion's seeded PRNG\r
  const molecules = useMemo(() => {\r
    const count = Math.max(4, Math.min(60, Math.round(moleculeCount)));\r
    const out: Array<{\r
      u0: number;\r
      v0: number;\r
      vx: number;\r
      vy: number;\r
      hot: boolean;\r
    }> = [];\r
    for (let i = 0; i < count; i++) {\r
      const ang = random(\`\${seed}-ang-\${i}\`) * Math.PI * 2;\r
      const spd = 0.75 + 0.55 * random(\`\${seed}-spd-\${i}\`);\r
      out.push({\r
        u0: random(\`\${seed}-u-\${i}\`),\r
        v0: random(\`\${seed}-v-\${i}\`),\r
        vx: Math.cos(ang) * spd * 150,\r
        vy: Math.sin(ang) * spd * 150,\r
        hot: random(\`\${seed}-hot-\${i}\`) > 0.5,\r
      });\r
    }\r
    return out;\r
  }, [moleculeCount, seed]);\r
\r
  // Thermal speed boost proportional to sqrt(T / 300)\r
  const speedBoost = Math.sqrt(tempK / 300);\r
  const molR = 6.5;\r
  const usableW = Math.max(20, chamberInnerW - molR * 2 - 4);\r
  const usableH = Math.max(20, gasHeight - molR * 2 - 4);\r
\r
  // Subtle thermal background tint from cool blue (< 280 K) to warm orange (> 450 K)\r
  const warmth = Math.max(0, Math.min(1, (tempK - 260) / 340));\r
  const gasTint = warmth > 0.55 ? theme.colors.danger : warmth > 0.3 ? theme.colors.warning : theme.colors.accent;\r
\r
  const content = (\r
    <g transform={stageCtx ? \`translate(\${x}, \${y})\` : undefined} style={stageCtx ? style : undefined}>\r
      <defs>\r
        <pattern\r
          id={hatchId}\r
          width={10}\r
          height={10}\r
          patternUnits="userSpaceOnUse"\r
          patternTransform="rotate(45)"\r
        >\r
          <line\r
            x1={0}\r
            y1={0}\r
            x2={0}\r
            y2={10}\r
            stroke={theme.colors.textMuted}\r
            strokeWidth={1.6}\r
            strokeOpacity={0.5}\r
          />\r
        </pattern>\r
      </defs>\r
\r
      {/* Gas interior volume */}\r
      <rect\r
        x={chamberLeft}\r
        y={pistonBottomY}\r
        width={chamberInnerW}\r
        height={gasHeight}\r
        fill={gasTint}\r
        fillOpacity={0.1 + 0.1 * warmth}\r
      />\r
\r
      {/* Ideal gas molecules bouncing elastically inside current piston height */}\r
      {molecules.map((m, idx) => {\r
        const px = chamberLeft + molR + 2 + pingPong(m.u0 * usableW + m.vx * speedBoost * t, usableW);\r
        const py = pistonBottomY + molR + 2 + pingPong(m.v0 * usableH + m.vy * speedBoost * t, usableH);\r
        return (\r
          <circle\r
            key={\`mol-\${idx}\`}\r
            cx={px}\r
            cy={py}\r
            r={molR}\r
            fill={m.hot ? theme.colors.warning : theme.colors.accent}\r
            fillOpacity={0.92}\r
          />\r
        );\r
      })}\r
\r
      {/* Cylinder walls (left, right, bottom) */}\r
      {thermalWall === 'adiabatic' ? (\r
        <>\r
          <rect\r
            x={chamberLeft - wallW}\r
            y={chamberTop - 16}\r
            width={wallW}\r
            height={chamberMaxH + wallW + 16}\r
            fill={\`url(#\${hatchId})\`}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={2.2}\r
          />\r
          <rect\r
            x={chamberLeft + chamberInnerW}\r
            y={chamberTop - 16}\r
            width={wallW}\r
            height={chamberMaxH + wallW + 16}\r
            fill={\`url(#\${hatchId})\`}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={2.2}\r
          />\r
          <rect\r
            x={chamberLeft}\r
            y={chamberBottom}\r
            width={chamberInnerW}\r
            height={wallW}\r
            fill={\`url(#\${hatchId})\`}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={2.2}\r
          />\r
        </>\r
      ) : (\r
        <polyline\r
          points={\`\${chamberLeft},\${chamberTop - 16} \${chamberLeft},\${chamberBottom} \${chamberLeft + chamberInnerW},\${chamberBottom} \${chamberLeft + chamberInnerW},\${chamberTop - 16}\`}\r
          fill="none"\r
          stroke={theme.colors.textPrimary}\r
          strokeWidth={5}\r
          strokeLinejoin="round"\r
          strokeLinecap="round"\r
        />\r
      )}\r
\r
      {/* Movable Piston head + stem */}\r
      <rect\r
        x={chamberLeft + 2}\r
        y={pistonBottomY - pistonThickness}\r
        width={chamberInnerW - 4}\r
        height={pistonThickness}\r
        rx={3}\r
        fill={theme.colors.surfaceElevated}\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={2.5}\r
      />\r
      <rect\r
        x={chamberLeft + chamberInnerW / 2 - 12}\r
        y={chamberTop - 68}\r
        width={24}\r
        height={Math.max(12, pistonBottomY - pistonThickness - (chamberTop - 68))}\r
        fill={theme.colors.textMuted}\r
        fillOpacity={0.65}\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={2}\r
      />\r
      <rect\r
        x={chamberLeft + chamberInnerW / 2 - 42}\r
        y={chamberTop - 78}\r
        width={84}\r
        height={12}\r
        rx={4}\r
        fill={theme.colors.textSecondary}\r
      />\r
\r
      {/* Heat flux indicator underneath cylinder */}\r
      {heatFlux !== 'none' && (\r
        <g>\r
          {[-45, 0, 45].map((dx, i) => {\r
            const hx = chamberLeft + chamberInnerW / 2 + dx;\r
            const yBase = chamberBottom + (thermalWall === 'adiabatic' ? wallW + 16 : 16);\r
            const isHeating = heatFlux === 'heating';\r
            const arrowColor = isHeating ? theme.colors.danger : theme.colors.accent;\r
            const y1 = isHeating ? yBase + 34 : yBase;\r
            const y2 = isHeating ? yBase : yBase + 34;\r
            return (\r
              <g key={\`hf-\${i}\`}>\r
                <line\r
                  x1={hx}\r
                  y1={y1}\r
                  x2={hx}\r
                  y2={y2}\r
                  stroke={arrowColor}\r
                  strokeWidth={3}\r
                  strokeLinecap="round"\r
                />\r
                <polygon\r
                  points={\r
                    isHeating\r
                      ? \`\${hx},\${y2} \${hx - 6},\${y2 + 9} \${hx + 6},\${y2 + 9}\`\r
                      : \`\${hx},\${y2} \${hx - 6},\${y2 - 9} \${hx + 6},\${y2 - 9}\`\r
                  }\r
                  fill={arrowColor}\r
                />\r
              </g>\r
            );\r
          })}\r
          <SvgLatex\r
            latex={heatFlux === 'heating' ? 'Q > 0' : 'Q < 0'}\r
            x={chamberLeft + chamberInnerW / 2}\r
            y={chamberBottom + 74}\r
            fontSize={21}\r
            color={heatFlux === 'heating' ? theme.colors.danger : theme.colors.accent}\r
          />\r
        </g>\r
      )}\r
\r
      {/* Thermodynamic state gauge panel (p, V, T) */}\r
      {showGauges && (\r
        <g transform={\`translate(\${chamberLeft + chamberInnerW + 58}, \${chamberTop + 26})\`}>\r
          <rect\r
            x={0}\r
            y={0}\r
            width={280}\r
            height={230}\r
            rx={14}\r
            fill={theme.colors.surfaceOverlay}\r
            stroke={theme.colors.border}\r
            strokeWidth={2}\r
          />\r
          <text\r
            x={140}\r
            y={34}\r
            textAnchor="middle"\r
            fill={theme.colors.textSecondary}\r
            fontSize={18}\r
            fontWeight={600}\r
            fontFamily={theme.typography.fontFamily}\r
          >\r
            Trạng thái khí lý tưởng\r
          </text>\r
          <line\r
            x1={22}\r
            y1={48}\r
            x2={258}\r
            y2={48}\r
            stroke={theme.colors.borderSubtle}\r
            strokeWidth={1.5}\r
          />\r
\r
          <SvgLatex\r
            latex={\`p = \${pressure.toFixed(2)}\\\\,\\\\text{atm}\`}\r
            x={140}\r
            y={86}\r
            fontSize={23}\r
            color={theme.colors.danger}\r
          />\r
          <SvgLatex\r
            latex={\`V = \${(volume * 10).toFixed(2)}\\\\,\\\\text{lít}\`}\r
            x={140}\r
            y={136}\r
            fontSize={23}\r
            color={theme.colors.accent}\r
          />\r
          <SvgLatex\r
            latex={\`T = \${Math.round(tempK)}\\\\,\\\\text{K}\`}\r
            x={140}\r
            y={186}\r
            fontSize={23}\r
            color={theme.colors.warning}\r
          />\r
        </g>\r
      )}\r
    </g>\r
  );\r
\r
  if (stageCtx) {\r
    return content;\r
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
      {content}\r
    </svg>\r
  );\r
};\r
`;export{e as default};