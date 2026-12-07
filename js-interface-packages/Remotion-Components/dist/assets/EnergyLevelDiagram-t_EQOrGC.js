var e=`import React from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
\r
export interface EnergyLevelItem {\r
  n: number;\r
  label?: string;\r
  energyEv: number;\r
}\r
\r
export interface EnergyTransitionItem {\r
  id?: string;\r
  fromN: number;\r
  toN: number;\r
  label?: string;\r
  color?: string;\r
  showPhoton?: boolean;\r
  delayFrames?: number;\r
}\r
\r
export interface EnergyLevelDiagramProps {\r
  levels?: EnergyLevelItem[];\r
  transitions?: EnergyTransitionItem[];\r
  /** Non-linear visual spacing so high shells (M, N, O, P) stay legible */\r
  useVisualSpacing?: boolean;\r
  halo?: boolean;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const DEFAULT_HYDROGEN_LEVELS: EnergyLevelItem[] = [\r
  {n: 1, label: 'K', energyEv: -13.6},\r
  {n: 2, label: 'L', energyEv: -3.4},\r
  {n: 3, label: 'M', energyEv: -1.51},\r
  {n: 4, label: 'N', energyEv: -0.85},\r
  {n: 5, label: 'O', energyEv: -0.54},\r
  {n: 6, label: 'P', energyEv: -0.38},\r
];\r
\r
const DEFAULT_TRANSITIONS: EnergyTransitionItem[] = [\r
  {id: 'lyman-alpha', fromN: 2, toN: 1, label: 'L_\\\\alpha', showPhoton: true},\r
  {id: 'balmer-alpha', fromN: 3, toN: 2, label: 'H_\\\\alpha', color: '#ef4444', showPhoton: true},\r
  {id: 'balmer-beta', fromN: 4, toN: 2, label: 'H_\\\\beta', color: '#06b6d4', showPhoton: true},\r
  {id: 'paschen-alpha', fromN: 4, toN: 3, label: 'P_\\\\alpha', color: '#f59e0b', showPhoton: true},\r
];\r
\r
const defaultTransitionColor = (\r
  fromN: number,\r
  toN: number,\r
  accent: string,\r
  warning: string\r
): string => {\r
  if (toN > fromN) return accent; // Absorption\r
  if (toN === 1) return '#a78bfa'; // Lyman (UV)\r
  if (toN === 2) {\r
    if (fromN === 3) return '#ef4444'; // H-alpha red\r
    if (fromN === 4) return '#06b6d4'; // H-beta cyan\r
    return '#8b5cf6'; // H-gamma/delta violet\r
  }\r
  if (toN === 3) return warning; // Paschen (IR)\r
  return accent;\r
};\r
\r
export const EnergyLevelDiagram: React.FC<EnergyLevelDiagramProps> = ({\r
  levels = DEFAULT_HYDROGEN_LEVELS,\r
  transitions = DEFAULT_TRANSITIONS,\r
  useVisualSpacing = true,\r
  halo = true,\r
  width = 920,\r
  height = 640,\r
  ariaLabel = 'Bohr atomic energy levels and photon transition diagram',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const sortedLevels = [...levels].sort((a, b) => a.n - b.n);\r
  const minEnergy = Math.min(...sortedLevels.map((l) => l.energyEv), -13.6);\r
  const topY = 92;\r
  const bottomY = height - 68;\r
  const spanY = bottomY - topY;\r
  const maxN = Math.max(...sortedLevels.map((l) => l.n), 2);\r
\r
  const lineLeft = 175;\r
  const lineRight = width - 210;\r
  const lineW = lineRight - lineLeft;\r
\r
  const getY = (level: EnergyLevelItem): number => {\r
    if (useVisualSpacing) {\r
      const norm = Math.max(0, Math.min(1, (level.n - 1) / Math.max(1, maxN - 1)));\r
      const visualNorm = Math.pow(norm, 0.72);\r
      return bottomY - visualNorm * (spanY - 38);\r
    }\r
    const eNorm = (level.energyEv - minEnergy) / Math.max(0.1, 0 - minEnergy);\r
    return bottomY - eNorm * spanY;\r
  };\r
\r
  const levelMap = new Map<number, {y: number; item: EnergyLevelItem}>();\r
  sortedLevels.forEach((lvl) => {\r
    levelMap.set(lvl.n, {y: getY(lvl), item: lvl});\r
  });\r
\r
  const ionizationY = topY - 34;\r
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
      {/* Ionization continuum line E_inf = 0 */}\r
      <line\r
        x1={lineLeft}\r
        y1={ionizationY}\r
        x2={lineRight}\r
        y2={ionizationY}\r
        stroke={theme.colors.textMuted}\r
        strokeWidth={1.8}\r
        strokeDasharray="7 6"\r
      />\r
      <SvgLatex\r
        latex="n = \\infty"\r
        x={lineLeft - 68}\r
        y={ionizationY}\r
        fontSize={18}\r
        color={theme.colors.textMuted}\r
        halo={halo}\r
      />\r
      <SvgLatex\r
        latex="0\\;\\text{eV}"\r
        x={lineRight + 82}\r
        y={ionizationY}\r
        fontSize={18}\r
        color={theme.colors.textMuted}\r
        halo={halo}\r
      />\r
\r
      {/* Energy level bars */}\r
      {sortedLevels.map((lvl) => {\r
        const yPos = getY(lvl);\r
        const shell = lvl.label ? \`\${lvl.label}\\\\,(n=\${lvl.n})\` : \`n=\${lvl.n}\`;\r
        return (\r
          <g key={\`lvl-\${lvl.n}\`}>\r
            <line\r
              x1={lineLeft}\r
              y1={yPos}\r
              x2={lineRight}\r
              y2={yPos}\r
              stroke={lvl.n === 1 ? theme.colors.textPrimary : theme.colors.textSecondary}\r
              strokeWidth={lvl.n === 1 ? 3.2 : 2.2}\r
            />\r
            <SvgLatex\r
              latex={shell}\r
              x={lineLeft - 78}\r
              y={yPos}\r
              fontSize={19}\r
              color={theme.colors.textPrimary}\r
              halo={halo}\r
            />\r
            <SvgLatex\r
              latex={\`\${lvl.energyEv.toFixed(2)}\\\\;\\\\text{eV}\`}\r
              x={lineRight + 86}\r
              y={yPos}\r
              fontSize={19}\r
              color={theme.colors.textSecondary}\r
              halo={halo}\r
            />\r
          </g>\r
        );\r
      })}\r
\r
      {/* Animated quantum transitions + sinusoidal emitted/absorbed photon wave */}\r
      {transitions.map((tr, idx) => {\r
        const fromEntry = levelMap.get(tr.fromN);\r
        const toEntry = levelMap.get(tr.toN);\r
        if (!fromEntry || !toEntry) return null;\r
\r
        const y1 = fromEntry.y;\r
        const y2 = toEntry.y;\r
        const tDelay = tr.delayFrames ?? idx * 12;\r
        const localT = Math.max(0, frame - tDelay) / fps;\r
        const progress = Math.max(0.08, Math.min(1, localT / 0.65));\r
\r
        const xPos =\r
          lineLeft + ((idx + 1) / (transitions.length + 1)) * (lineW - 90) + 25;\r
        const curY2 = y1 + (y2 - y1) * progress;\r
        const color =\r
          tr.color ?? defaultTransitionColor(tr.fromN, tr.toN, theme.colors.accent, theme.colors.warning);\r
        const isEmission = tr.toN < tr.fromN;\r
        const arrowDir = curY2 >= y1 ? 1 : -1;\r
        const head = 10;\r
\r
        // Outgoing photon wave emitted near transition midpoint\r
        const midY = (y1 + y2) / 2;\r
        const photonProg = Math.max(0, Math.min(1, (localT - 0.3) / 0.7));\r
        const waveLen = 78 * photonProg;\r
        const waveAmp = 7.5;\r
        const wavePoints: string[] = [];\r
        if (tr.showPhoton !== false && waveLen > 8) {\r
          const steps = 28;\r
          for (let s = 0; s <= steps; s++) {\r
            const u = s / steps;\r
            const wx = xPos + 8 + u * waveLen;\r
            const wy = midY + Math.sin(u * Math.PI * 5 - localT * 12) * waveAmp;\r
            wavePoints.push(\`\${wx.toFixed(1)},\${wy.toFixed(1)}\`);\r
          }\r
        }\r
        const waveEndX = xPos + 8 + waveLen;\r
\r
        return (\r
          <g key={tr.id ?? \`tr-\${idx}\`}>\r
            <line\r
              x1={xPos}\r
              y1={y1}\r
              x2={xPos}\r
              y2={curY2}\r
              stroke={color}\r
              strokeWidth={3.4}\r
              strokeLinecap="round"\r
            />\r
            <polygon\r
              points={\`\${xPos},\${curY2} \${xPos - 6.5},\${curY2 - arrowDir * head} \${xPos + 6.5},\${curY2 - arrowDir * head}\`}\r
              fill={color}\r
            />\r
\r
            {tr.label && (\r
              <SvgLatex\r
                latex={tr.label}\r
                x={xPos}\r
                y={isEmission ? y1 - 20 : y1 + 22}\r
                fontSize={19}\r
                color={color}\r
                halo={halo}\r
              />\r
            )}\r
\r
            {tr.showPhoton !== false && wavePoints.length > 2 && (\r
              <g>\r
                <polyline\r
                  points={wavePoints.join(' ')}\r
                  fill="none"\r
                  stroke={color}\r
                  strokeWidth={2.4}\r
                  strokeLinecap="round"\r
                  strokeLinejoin="round"\r
                />\r
                <polygon\r
                  points={\`\${waveEndX + 8},\${midY} \${waveEndX - 2},\${midY - 5.5} \${waveEndX - 2},\${midY + 5.5}\`}\r
                  fill={color}\r
                />\r
                {photonProg > 0.55 && (\r
                  <SvgLatex\r
                    latex="\\varepsilon=hf"\r
                    x={waveEndX + 38}\r
                    y={midY - 2}\r
                    fontSize={16}\r
                    color={color}\r
                    halo={halo}\r
                  />\r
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