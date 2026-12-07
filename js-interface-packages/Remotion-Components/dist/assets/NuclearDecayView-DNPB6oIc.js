var e=`import React, {useMemo} from 'react';\r
import {random} from 'remotion';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
\r
export interface NuclearDecayViewProps {\r
  rows?: number;\r
  cols?: number;\r
  /** Half-life T in seconds */\r
  halfLifeSec?: number;\r
  seed?: string;\r
  parentLabel?: string;\r
  daughterLabel?: string;\r
  showCurve?: boolean;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const NuclearDecayView: React.FC<NuclearDecayViewProps> = ({\r
  rows = 8,\r
  cols = 12,\r
  halfLifeSec = 2.2,\r
  seed = 'nuclear-decay',\r
  parentLabel = '\\\\text{Mẹ } (N)',\r
  daughterLabel = '\\\\text{Con } (N_c)',\r
  showCurve = true,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1040,\r
  height = 620,\r
  ariaLabel = 'Radioactive nuclear decay lattice and exponential curve',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const safeRows = Math.max(2, Math.min(14, Math.round(rows)));\r
  const safeCols = Math.max(2, Math.min(18, Math.round(cols)));\r
  const N0 = safeRows * safeCols;\r
  const T = Math.max(0.4, halfLifeSec);\r
\r
  const t = Math.max(0, frame - delayFrames) / fps;\r
\r
  // Assign deterministic decay instants following exponential distribution N0 * 2^(-t/T)\r
  const decayTimes = useMemo(() => {\r
    const arr: number[] = [];\r
    for (let i = 0; i < N0; i++) {\r
      const u = 0.015 + 0.98 * random(\`\${seed}-decay-\${i}\`);\r
      arr.push(-T * Math.log2(u));\r
    }\r
    return arr;\r
  }, [N0, T, seed]);\r
\r
  let remainingCount = 0;\r
  for (let i = 0; i < N0; i++) {\r
    if (t < decayTimes[i]) remainingCount++;\r
  }\r
  const decayedCount = N0 - remainingCount;\r
  const theoreticalRemaining = N0 * Math.pow(2, -t / T);\r
\r
  // Left lattice panel geometry\r
  const gridLeft = 58;\r
  const gridTop = 106;\r
  const gridW = showCurve ? 430 : width - 120;\r
  const gridH = 380;\r
  const cellW = gridW / safeCols;\r
  const cellH = gridH / safeRows;\r
  const nucR = Math.max(6, Math.min(15, Math.min(cellW, cellH) * 0.34));\r
\r
  // Right exponential decay plot geometry\r
  const plotLeft = 575;\r
  const plotTop = 108;\r
  const plotW = width - plotLeft - 52;\r
  const plotH = 372;\r
  const maxRatio = 3.2; // t up to 3.2 * T\r
  const ratioNow = Math.min(maxRatio, t / T);\r
\r
  const curvePts: string[] = [];\r
  const fillPts: string[] = [];\r
  const curveSteps = 64;\r
  for (let i = 0; i <= curveSteps; i++) {\r
    const tr = (maxRatio * i) / curveSteps;\r
    const nFrac = Math.pow(2, -tr);\r
    const x = plotLeft + (tr / maxRatio) * plotW;\r
    const y = plotTop + (1 - nFrac) * plotH;\r
    curvePts.push(\`\${x.toFixed(1)},\${y.toFixed(1)}\`);\r
    if (tr <= ratioNow) {\r
      fillPts.push(\`\${x.toFixed(1)},\${y.toFixed(1)}\`);\r
    }\r
  }\r
\r
  const curPlotX = plotLeft + (ratioNow / maxRatio) * plotW;\r
  const curTheoryY = plotTop + (1 - Math.pow(2, -ratioNow)) * plotH;\r
  const curSampleY = plotTop + (1 - remainingCount / N0) * plotH;\r
\r
  if (fillPts.length === 0) {\r
    fillPts.push(\`\${plotLeft.toFixed(1)},\${plotTop.toFixed(1)}\`);\r
  }\r
  const areaPath =\r
    \`M \${plotLeft.toFixed(1)} \${(plotTop + plotH).toFixed(1)} \` +\r
    \`L \${fillPts.map((p) => p.replace(',', ' ')).join(' L ')} \` +\r
    \`L \${curPlotX.toFixed(1)} \${curTheoryY.toFixed(1)} \` +\r
    \`L \${curPlotX.toFixed(1)} \${(plotTop + plotH).toFixed(1)} Z\`;\r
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
      {/* Top HUD Readout */}\r
      <g transform="translate(52, 22)">\r
        <rect\r
          x={0}\r
          y={0}\r
          width={width - 104}\r
          height={58}\r
          rx={12}\r
          fill={theme.colors.surfaceOverlay}\r
          stroke={theme.colors.border}\r
          strokeWidth={1.8}\r
        />\r
        <SvgLatex\r
          latex={\`t = \${t.toFixed(2)}\\\\,\\\\text{s} = \${(t / T).toFixed(2)}T\`}\r
          x={145}\r
          y={29}\r
          fontSize={21}\r
          color={theme.colors.textPrimary}\r
        />\r
        <SvgLatex\r
          latex={\`\${parentLabel}:\\\\; \${remainingCount}/\${N0}\`}\r
          x={(width - 104) * 0.5}\r
          y={29}\r
          fontSize={21}\r
          color={theme.colors.accent}\r
        />\r
        <SvgLatex\r
          latex={\`\${daughterLabel}:\\\\; \${decayedCount}\`}\r
          x={width - 255}\r
          y={29}\r
          fontSize={21}\r
          color={theme.colors.warning}\r
        />\r
      </g>\r
\r
      {/* Lattice container */}\r
      <rect\r
        x={gridLeft - 14}\r
        y={gridTop - 12}\r
        width={gridW + 28}\r
        height={gridH + 24}\r
        rx={14}\r
        fill={theme.colors.surfaceElevated}\r
        fillOpacity={0.55}\r
        stroke={theme.colors.borderSubtle}\r
        strokeWidth={1.8}\r
      />\r
\r
      {decayTimes.map((tDec, idx) => {\r
        const r = Math.floor(idx / safeCols);\r
        const c = idx % safeCols;\r
        const cx = gridLeft + (c + 0.5) * cellW;\r
        const cy = gridTop + (r + 0.5) * cellH;\r
        const decayed = t >= tDec;\r
        const justDecayed = decayed && t - tDec < 0.25;\r
        return (\r
          <g key={\`nuc-\${idx}\`}>\r
            {justDecayed && (\r
              <circle\r
                cx={cx}\r
                cy={cy}\r
                r={nucR + 6}\r
                fill="none"\r
                stroke={theme.colors.warning}\r
                strokeWidth={2.2}\r
                strokeOpacity={Math.max(0, 1 - (t - tDec) / 0.25)}\r
              />\r
            )}\r
            <circle\r
              cx={cx}\r
              cy={cy}\r
              r={nucR}\r
              fill={decayed ? theme.colors.warning : theme.colors.accent}\r
              fillOpacity={decayed ? 0.85 : 0.95}\r
              stroke={theme.colors.background}\r
              strokeWidth={1.5}\r
            />\r
          </g>\r
        );\r
      })}\r
\r
      {/* Legend below lattice */}\r
      <g transform={\`translate(\${gridLeft + 10}, \${gridTop + gridH + 46})\`}>\r
        <circle cx={12} cy={0} r={9} fill={theme.colors.accent} />\r
        <SvgLatex\r
          latex={parentLabel}\r
          x={90}\r
          y={0}\r
          fontSize={19}\r
          color={theme.colors.accent}\r
          halo={halo}\r
        />\r
        <circle cx={230} cy={0} r={9} fill={theme.colors.warning} />\r
        <SvgLatex\r
          latex={daughterLabel}\r
          x={312}\r
          y={0}\r
          fontSize={19}\r
          color={theme.colors.warning}\r
          halo={halo}\r
        />\r
      </g>\r
\r
      {/* Exponential N(t) = N0 * 2^(-t/T) curve */}\r
      {showCurve && (\r
        <g>\r
          {/* Half-life reference grid */}\r
          {[1, 2, 3].map((k) => {\r
            const gx = plotLeft + (k / maxRatio) * plotW;\r
            const gy = plotTop + (1 - Math.pow(2, -k)) * plotH;\r
            return (\r
              <g key={\`hl-\${k}\`}>\r
                <line\r
                  x1={gx}\r
                  y1={plotTop}\r
                  x2={gx}\r
                  y2={plotTop + plotH}\r
                  stroke={theme.colors.borderSubtle}\r
                  strokeWidth={1.4}\r
                  strokeDasharray="5 5"\r
                />\r
                <line\r
                  x1={plotLeft}\r
                  y1={gy}\r
                  x2={gx}\r
                  y2={gy}\r
                  stroke={theme.colors.borderSubtle}\r
                  strokeWidth={1.4}\r
                  strokeDasharray="5 5"\r
                />\r
                <SvgLatex\r
                  latex={k === 1 ? 'T' : \`\${k}T\`}\r
                  x={gx}\r
                  y={plotTop + plotH + 26}\r
                  fontSize={18}\r
                  color={theme.colors.textMuted}\r
                  halo={halo}\r
                />\r
                <SvgLatex\r
                  latex={\`\\\\frac{N_0}{\${Math.pow(2, k)}}\`}\r
                  x={plotLeft - 32}\r
                  y={gy}\r
                  fontSize={17}\r
                  color={theme.colors.textMuted}\r
                  halo={halo}\r
                />\r
              </g>\r
            );\r
          })}\r
\r
          {/* Shaded area under curve up to current t */}\r
          <path d={areaPath} fill={theme.colors.accent} fillOpacity={0.14} />\r
\r
          {/* Axes */}\r
          <line\r
            x1={plotLeft}\r
            y1={plotTop + plotH}\r
            x2={plotLeft + plotW + 18}\r
            y2={plotTop + plotH}\r
            stroke={theme.colors.axis}\r
            strokeWidth={2.5}\r
          />\r
          <line\r
            x1={plotLeft}\r
            y1={plotTop + plotH}\r
            x2={plotLeft}\r
            y2={plotTop - 22}\r
            stroke={theme.colors.axis}\r
            strokeWidth={2.5}\r
          />\r
\r
          <SvgLatex\r
            latex="N_0"\r
            x={plotLeft - 28}\r
            y={plotTop}\r
            fontSize={19}\r
            color={theme.colors.textPrimary}\r
            halo={halo}\r
          />\r
          <SvgLatex\r
            latex="t"\r
            x={plotLeft + plotW + 24}\r
            y={plotTop + plotH + 4}\r
            fontSize={20}\r
            color={theme.colors.textPrimary}\r
            halo={halo}\r
          />\r
\r
          {/* Theoretical curve */}\r
          <polyline\r
            points={curvePts.join(' ')}\r
            fill="none"\r
            stroke={theme.colors.accent}\r
            strokeWidth={3.4}\r
            strokeLinecap="round"\r
          />\r
\r
          {/* Current time guide & markers */}\r
          <line\r
            x1={curPlotX}\r
            y1={plotTop}\r
            x2={curPlotX}\r
            y2={plotTop + plotH}\r
            stroke={theme.colors.danger}\r
            strokeWidth={1.8}\r
            strokeDasharray="4 4"\r
          />\r
          <circle\r
            cx={curPlotX}\r
            cy={curTheoryY}\r
            r={7}\r
            fill={theme.colors.accent}\r
            stroke={theme.colors.textPrimary}\r
            strokeWidth={2}\r
          />\r
          <circle\r
            cx={curPlotX}\r
            cy={curSampleY}\r
            r={5.5}\r
            fill={theme.colors.success}\r
            stroke={theme.colors.background}\r
            strokeWidth={1.5}\r
          />\r
\r
          <SvgLatex\r
            latex={\`N(t)=N_0\\\\,2^{-t/T}\\\\approx \${theoreticalRemaining.toFixed(1)}\`}\r
            x={plotLeft + plotW * 0.58}\r
            y={plotTop + 26}\r
            fontSize={20}\r
            color={theme.colors.accent}\r
            halo={halo}\r
          />\r
        </g>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};