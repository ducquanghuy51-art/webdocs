var e=`import React, {useMemo} from 'react';\r
import {random} from 'remotion';\r
import {\r
  mapDomainToSvg,\r
  niceTickValues,\r
  Point2D,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useSvgId,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export interface ReactionKineticsViewProps {\r
  reactantALabel?: string;\r
  reactantBLabel?: string;\r
  productLabel?: string;\r
  temperatureK?: number;\r
  compareTemperatureK?: number;\r
  activationEnergyKJ?: number;\r
  catalystActivationKJ?: number;\r
  particleCount?: number;\r
  showCollisionChamber?: boolean;\r
  showMaxwellBoltzmann?: boolean;\r
  seed?: string;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
interface SimParticle {\r
  id: number;\r
  kind: 'A' | 'B' | 'C';\r
  x: number;\r
  y: number;\r
  vx: number;\r
  vy: number;\r
  radius: number;\r
}\r
\r
interface CollisionSpark {\r
  x: number;\r
  y: number;\r
  t: number;\r
}\r
\r
interface ChamberSnapshot {\r
  particles: Array<{id: number; kind: 'A' | 'B' | 'C'; x: number; y: number; radius: number}>;\r
  reactedCount: number;\r
}\r
\r
const maxwellBoltzmannPdf = (E: number, tempK: number, thermalScale: number): number => {\r
  if (E <= 0) return 0;\r
  const kT = Math.max(2, (tempK / 300) * thermalScale);\r
  const norm = (2 / Math.sqrt(Math.PI)) * Math.pow(kT, -1.5);\r
  return norm * Math.sqrt(E) * Math.exp(-E / kT);\r
};\r
\r
export const ReactionKineticsView: React.FC<ReactionKineticsViewProps> = ({\r
  reactantALabel = 'A',\r
  reactantBLabel = 'B',\r
  productLabel = 'C',\r
  temperatureK = 480,\r
  compareTemperatureK = 300,\r
  activationEnergyKJ = 50,\r
  catalystActivationKJ,\r
  particleCount = 12,\r
  showCollisionChamber = true,\r
  showMaxwellBoltzmann = true,\r
  seed = 'kinetics-v1',\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1120,\r
  height = 640,\r
  ariaLabel = 'Reaction kinetics collision chamber and Maxwell-Boltzmann distribution',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const chamberClipId = useSvgId('chamber-clip');\r
\r
  const t = Math.max(0, frame - delayFrames) / fps;\r
  const effectiveEa = catalystActivationKJ ?? activationEnergyKJ;\r
\r
  // Layout\r
  const hasBoth = showCollisionChamber && showMaxwellBoltzmann;\r
  const chamberBox = {\r
    x: 42,\r
    y: 86,\r
    w: hasBoth ? 420 : width - 84,\r
    h: height - 168,\r
  };\r
\r
  const plotLeft = showCollisionChamber ? 544 : 108;\r
  const plotRight = width - 52;\r
  const plotTop = 86;\r
  const plotBottom = height - 88;\r
  const plotW = plotRight - plotLeft;\r
  const plotH = plotBottom - plotTop;\r
\r
  // Deterministic hard-sphere collision simulation over 0..8s at 30 steps/sec\r
  const simData = useMemo(() => {\r
    const dt = 1 / 30;\r
    const totalSteps = 240;\r
    const speedScale = Math.sqrt(Math.max(150, temperatureK) / 300) * 105;\r
    const margin = 20;\r
    const w = chamberBox.w;\r
    const h = chamberBox.h;\r
    const pairs = Math.max(4, Math.min(20, Math.round(particleCount)));\r
\r
    const state: SimParticle[] = [];\r
    for (let i = 0; i < pairs * 2; i++) {\r
      const kind: 'A' | 'B' = i % 2 === 0 ? 'A' : 'B';\r
      const angle = random(\`\${seed}-ang-\${i}\`) * Math.PI * 2;\r
      const spdVar = 0.68 + random(\`\${seed}-spd-\${i}\`) * 0.72;\r
      const radius = kind === 'A' ? 11 : 10;\r
      const px = margin + random(\`\${seed}-px-\${i}\`) * (w - 2 * margin);\r
      const py = margin + random(\`\${seed}-py-\${i}\`) * (h - 2 * margin);\r
      state.push({\r
        id: i,\r
        kind,\r
        x: px,\r
        y: py,\r
        vx: Math.cos(angle) * speedScale * spdVar,\r
        vy: Math.sin(angle) * speedScale * spdVar,\r
        radius,\r
      });\r
    }\r
\r
    // Threshold speed squared needed for an effective collision (scales with Ea)\r
    const effectiveThreshRatio = Math.max(0.15, (effectiveEa / 55) * 0.75);\r
    const refSpeed2 = Math.pow(105 * 1.45, 2) * effectiveThreshRatio;\r
\r
    const snapshots: ChamberSnapshot[] = [];\r
    const sparks: CollisionSpark[] = [];\r
    let reactedCount = 0;\r
\r
    for (let step = 0; step <= totalSteps; step++) {\r
      snapshots.push({\r
        particles: state.map((p) => ({\r
          id: p.id,\r
          kind: p.kind,\r
          x: p.x,\r
          y: p.y,\r
          radius: p.radius,\r
        })),\r
        reactedCount,\r
      });\r
\r
      // Advance positions\r
      for (const p of state) {\r
        p.x += p.vx * dt;\r
        p.y += p.vy * dt;\r
        if (p.x < p.radius + 4) {\r
          p.x = p.radius + 4;\r
          p.vx = Math.abs(p.vx);\r
        } else if (p.x > w - p.radius - 4) {\r
          p.x = w - p.radius - 4;\r
          p.vx = -Math.abs(p.vx);\r
        }\r
        if (p.y < p.radius + 4) {\r
          p.y = p.radius + 4;\r
          p.vy = Math.abs(p.vy);\r
        } else if (p.y > h - p.radius - 4) {\r
          p.y = h - p.radius - 4;\r
          p.vy = -Math.abs(p.vy);\r
        }\r
      }\r
\r
      // Pairwise collision check\r
      for (let i = 0; i < state.length; i++) {\r
        for (let j = i + 1; j < state.length; j++) {\r
          const p1 = state[i];\r
          const p2 = state[j];\r
          const dx = p2.x - p1.x;\r
          const dy = p2.y - p1.y;\r
          const dist = Math.hypot(dx, dy);\r
          const minDist = p1.radius + p2.radius;\r
\r
          if (dist > 0 && dist < minDist) {\r
            const nx = dx / dist;\r
            const ny = dy / dist;\r
            const overlap = 0.5 * (minDist - dist);\r
            p1.x -= nx * overlap;\r
            p1.y -= ny * overlap;\r
            p2.x += nx * overlap;\r
            p2.y += ny * overlap;\r
\r
            const rvx = p2.vx - p1.vx;\r
            const rvy = p2.vy - p1.vy;\r
            const vn = rvx * nx + rvy * ny;\r
            if (vn < 0) {\r
              p1.vx += vn * nx;\r
              p1.vy += vn * ny;\r
              p2.vx -= vn * nx;\r
              p2.vy -= vn * ny;\r
\r
              const isABPair =\r
                (p1.kind === 'A' && p2.kind === 'B') ||\r
                (p1.kind === 'B' && p2.kind === 'A');\r
              const relEnergy2 = rvx * rvx + rvy * rvy;\r
              if (isABPair && relEnergy2 >= refSpeed2 && step > 6) {\r
                p1.kind = 'C';\r
                p2.kind = 'C';\r
                p1.radius = 12;\r
                p2.radius = 12;\r
                reactedCount += 1;\r
                sparks.push({\r
                  x: 0.5 * (p1.x + p2.x),\r
                  y: 0.5 * (p1.y + p2.y),\r
                  t: step * dt,\r
                });\r
              }\r
            }\r
          }\r
        }\r
      }\r
    }\r
\r
    return {snapshots, sparks, dt};\r
  }, [chamberBox.w, chamberBox.h, temperatureK, particleCount, effectiveEa, seed]);\r
\r
  const snapIdx = Math.min(\r
    simData.snapshots.length - 1,\r
    Math.max(0, Math.round(t / simData.dt))\r
  );\r
  const currentSnap = simData.snapshots[snapIdx];\r
  const activeSparks = simData.sparks.filter(\r
    (sp) => t >= sp.t && t - sp.t <= 0.45\r
  );\r
\r
  // Maxwell-Boltzmann curves\r
  const maxE = Math.max(100, activationEnergyKJ * 2.1);\r
  const thermalScale = Math.max(10, activationEnergyKJ * 0.42);\r
  const tLow = Math.min(compareTemperatureK, temperatureK);\r
  const tHigh = Math.max(compareTemperatureK, temperatureK);\r
\r
  const mbData = useMemo(() => {\r
    const samples = 130;\r
    const ptsLow: Point2D[] = [];\r
    const ptsHigh: Point2D[] = [];\r
    let peakY = 0;\r
\r
    for (let i = 0; i <= samples; i++) {\r
      const e = (maxE * i) / samples;\r
      const y1 = maxwellBoltzmannPdf(e, tLow, thermalScale);\r
      const y2 = maxwellBoltzmannPdf(e, tHigh, thermalScale);\r
      peakY = Math.max(peakY, y1, y2);\r
      ptsLow.push({x: e, y: y1});\r
      ptsHigh.push({x: e, y: y2});\r
    }\r
\r
    const maxPlotY = Math.max(1e-4, peakY * 1.18);\r
    const toSvgX = (e: number) => mapDomainToSvg(e, [0, maxE], [plotLeft, plotRight]);\r
    const toSvgY = (f: number) => mapDomainToSvg(f, [0, maxPlotY], [plotBottom, plotTop]);\r
\r
    const buildLine = (pts: Point2D[]) =>\r
      pts\r
        .map((p, idx) => \`\${idx === 0 ? 'M' : 'L'} \${toSvgX(p.x).toFixed(1)} \${toSvgY(p.y).toFixed(1)}\`)\r
        .join(' ');\r
\r
    const buildTail = (pts: Point2D[], thresholdE: number) => {\r
      const filtered = pts.filter((p) => p.x >= thresholdE);\r
      if (filtered.length < 2) return '';\r
      const xStart = toSvgX(thresholdE);\r
      const yStart = toSvgY(maxwellBoltzmannPdf(thresholdE, pts === ptsLow ? tLow : tHigh, thermalScale));\r
      return [\r
        \`M \${xStart.toFixed(1)} \${plotBottom}\`,\r
        \`L \${xStart.toFixed(1)} \${yStart.toFixed(1)}\`,\r
        ...filtered.map((p) => \`L \${toSvgX(p.x).toFixed(1)} \${toSvgY(p.y).toFixed(1)}\`),\r
        \`L \${toSvgX(filtered[filtered.length - 1].x).toFixed(1)} \${plotBottom}\`,\r
        'Z',\r
      ].join(' ');\r
    };\r
\r
    // Approximate tail fractions (%) by trapezoidal integration\r
    const integrateTail = (tempK: number, thresholdE: number) => {\r
      const n = 80;\r
      let area = 0;\r
      const step = (maxE * 2 - thresholdE) / n;\r
      for (let i = 0; i < n; i++) {\r
        const e1 = thresholdE + i * step;\r
        const e2 = thresholdE + (i + 1) * step;\r
        area +=\r
          0.5 *\r
          (maxwellBoltzmannPdf(e1, tempK, thermalScale) +\r
            maxwellBoltzmannPdf(e2, tempK, thermalScale)) *\r
          step;\r
      }\r
      return Math.min(99, Math.max(0.5, area * 100));\r
    };\r
\r
    return {\r
      lineLow: buildLine(ptsLow),\r
      lineHigh: buildLine(ptsHigh),\r
      tailLow: buildTail(ptsLow, activationEnergyKJ),\r
      tailHigh: buildTail(ptsHigh, effectiveEa),\r
      fracLow: integrateTail(tLow, activationEnergyKJ),\r
      fracHigh: integrateTail(tHigh, effectiveEa),\r
      toSvgX,\r
      toSvgY,\r
      eTicks: niceTickValues([0, maxE], 5),\r
    };\r
  }, [maxE, thermalScale, tLow, tHigh, activationEnergyKJ, effectiveEa, plotLeft, plotRight, plotTop, plotBottom]);\r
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
      <defs>\r
        <clipPath id={chamberClipId}>\r
          <rect\r
            x={chamberBox.x}\r
            y={chamberBox.y}\r
            width={chamberBox.w}\r
            height={chamberBox.h}\r
            rx={14}\r
          />\r
        </clipPath>\r
      </defs>\r
\r
      {/* Top equation & conditions bar */}\r
      <g transform="translate(42, 20)">\r
        <rect\r
          x={0}\r
          y={0}\r
          width={width - 84}\r
          height={44}\r
          rx={10}\r
          fill={theme.colors.surfaceOverlay}\r
          stroke={theme.colors.border}\r
          strokeWidth={1.5}\r
        />\r
        <SvgLatex\r
          latex={\`\${reactantALabel} + \${reactantBLabel} \\\\longrightarrow \${productLabel}\\\\qquad (T = \${temperatureK}\\\\text{ K},\\\\; E_a = \${activationEnergyKJ}\\\\text{ kJ/mol}\${catalystActivationKJ !== undefined ? \`,\\\\; E_a' = \${catalystActivationKJ}\\\\text{ kJ/mol}\` : ''})\`}\r
          x={(width - 84) / 2}\r
          y={22}\r
          fontSize={20}\r
          color={theme.colors.textPrimary}\r
          boxWidth={width - 120}\r
        />\r
      </g>\r
\r
      {/* Left Panel: 2D Collision Chamber */}\r
      {showCollisionChamber && (\r
        <g>\r
          <rect\r
            x={chamberBox.x}\r
            y={chamberBox.y}\r
            width={chamberBox.w}\r
            height={chamberBox.h}\r
            rx={14}\r
            fill={theme.colors.surface}\r
            stroke={theme.colors.border}\r
            strokeWidth={2.2}\r
          />\r
          <g clipPath={\`url(#\${chamberClipId})\`}>\r
            {currentSnap.particles.map((pt) => {\r
              const fill =\r
                pt.kind === 'A'\r
                  ? theme.colors.accent\r
                  : pt.kind === 'B'\r
                    ? theme.colors.warning\r
                    : theme.colors.success;\r
              const label =\r
                pt.kind === 'A'\r
                  ? reactantALabel\r
                  : pt.kind === 'B'\r
                    ? reactantBLabel\r
                    : productLabel;\r
              return (\r
                <g key={\`p-\${pt.id}\`}>\r
                  <circle\r
                    cx={chamberBox.x + pt.x}\r
                    cy={chamberBox.y + pt.y}\r
                    r={pt.radius}\r
                    fill={fill}\r
                    stroke={theme.colors.background}\r
                    strokeWidth={1.6}\r
                  />\r
                  <text\r
                    x={chamberBox.x + pt.x}\r
                    y={chamberBox.y + pt.y + 4}\r
                    textAnchor="middle"\r
                    fontSize={11}\r
                    fontWeight={700}\r
                    fill={theme.colors.textOnAccent}\r
                    fontFamily={theme.typography.fontFamily}\r
                  >\r
                    {label}\r
                  </text>\r
                </g>\r
              );\r
            })}\r
\r
            {/* Effective collision sparks */}\r
            {activeSparks.map((sp, idx) => {\r
              const age = (t - sp.t) / 0.45;\r
              const r = 12 + age * 22;\r
              const op = Math.max(0, 1 - age);\r
              return (\r
                <g key={\`sp-\${idx}\`} opacity={op}>\r
                  <circle\r
                    cx={chamberBox.x + sp.x}\r
                    cy={chamberBox.y + sp.y}\r
                    r={r}\r
                    fill="none"\r
                    stroke={theme.colors.danger}\r
                    strokeWidth={2.5}\r
                  />\r
                  <circle\r
                    cx={chamberBox.x + sp.x}\r
                    cy={chamberBox.y + sp.y}\r
                    r={r * 0.45}\r
                    fill={theme.colors.warning}\r
                    fillOpacity={0.55}\r
                  />\r
                </g>\r
              );\r
            })}\r
          </g>\r
\r
          {/* Chamber Legend & Reaction Counter HUD */}\r
          <g transform={\`translate(\${chamberBox.x}, \${chamberBox.y + chamberBox.h + 16})\`}>\r
            <rect\r
              x={0}\r
              y={0}\r
              width={chamberBox.w}\r
              height={46}\r
              rx={10}\r
              fill={theme.colors.surfaceOverlay}\r
              stroke={theme.colors.border}\r
              strokeWidth={1.4}\r
            />\r
            <circle cx={22} cy={23} r={7} fill={theme.colors.accent} />\r
            <text x={35} y={28} fontSize={14} fontWeight={600} fill={theme.colors.textPrimary}>\r
              {reactantALabel}\r
            </text>\r
            <circle cx={78} cy={23} r={7} fill={theme.colors.warning} />\r
            <text x={91} y={28} fontSize={14} fontWeight={600} fill={theme.colors.textPrimary}>\r
              {reactantBLabel}\r
            </text>\r
            <circle cx={134} cy={23} r={7.5} fill={theme.colors.success} />\r
            <text x={147} y={28} fontSize={14} fontWeight={600} fill={theme.colors.success}>\r
              {productLabel}\r
            </text>\r
            <text\r
              x={chamberBox.w - 16}\r
              y={28}\r
              textAnchor="end"\r
              fontSize={14}\r
              fontWeight={700}\r
              fill={theme.colors.textPrimary}\r
            >\r
              Va chạm hiệu quả: {currentSnap.reactedCount}\r
            </text>\r
          </g>\r
        </g>\r
      )}\r
\r
      {/* Right Panel: Maxwell-Boltzmann Energy Distribution */}\r
      {showMaxwellBoltzmann && (\r
        <g>\r
          {/* Grid lines */}\r
          {mbData.eTicks.map((ev) => (\r
            <line\r
              key={\`eg-\${ev}\`}\r
              x1={mbData.toSvgX(ev)}\r
              y1={plotTop}\r
              x2={mbData.toSvgX(ev)}\r
              y2={plotBottom}\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.2}\r
            />\r
          ))}\r
\r
          {/* Shaded reactive tail areas */}\r
          {mbData.tailHigh && (\r
            <path d={mbData.tailHigh} fill={theme.colors.danger} fillOpacity={0.28} />\r
          )}\r
          {mbData.tailLow && (\r
            <path d={mbData.tailLow} fill={theme.colors.accent} fillOpacity={0.32} />\r
          )}\r
\r
          {/* Distribution curves */}\r
          <path\r
            d={mbData.lineLow}\r
            fill="none"\r
            stroke={theme.colors.accent}\r
            strokeWidth={3.4}\r
            strokeLinecap="round"\r
          />\r
          {tHigh !== tLow && (\r
            <path\r
              d={mbData.lineHigh}\r
              fill="none"\r
              stroke={theme.colors.danger}\r
              strokeWidth={3.4}\r
              strokeLinecap="round"\r
            />\r
          )}\r
\r
          {/* Activation energy barrier line Ea */}\r
          <line\r
            x1={mbData.toSvgX(activationEnergyKJ)}\r
            y1={plotTop + 10}\r
            x2={mbData.toSvgX(activationEnergyKJ)}\r
            y2={plotBottom}\r
            stroke={theme.colors.warning}\r
            strokeWidth={2.6}\r
            strokeDasharray="7 5"\r
          />\r
          <SvgLatex\r
            latex="E_a"\r
            x={mbData.toSvgX(activationEnergyKJ)}\r
            y={plotTop - 4}\r
            fontSize={20}\r
            color={theme.colors.warning}\r
            halo={halo}\r
          />\r
\r
          {/* Catalyzed activation energy line Ea' */}\r
          {catalystActivationKJ !== undefined && (\r
            <g>\r
              <line\r
                x1={mbData.toSvgX(catalystActivationKJ)}\r
                y1={plotTop + 18}\r
                x2={mbData.toSvgX(catalystActivationKJ)}\r
                y2={plotBottom}\r
                stroke={theme.colors.success}\r
                strokeWidth={2.6}\r
                strokeDasharray="6 4"\r
              />\r
              <SvgLatex\r
                latex="E_a'"\r
                x={mbData.toSvgX(catalystActivationKJ)}\r
                y={plotTop + 6}\r
                fontSize={19}\r
                color={theme.colors.success}\r
                halo={halo}\r
              />\r
            </g>\r
          )}\r
\r
          {/* Axes */}\r
          <line\r
            x1={plotLeft}\r
            y1={plotBottom}\r
            x2={plotRight + 14}\r
            y2={plotBottom}\r
            stroke={theme.colors.axis}\r
            strokeWidth={2.5}\r
          />\r
          <polygon\r
            points={\`\${plotRight + 22},\${plotBottom} \${plotRight + 9},\${plotBottom - 5.5} \${plotRight + 9},\${plotBottom + 5.5}\`}\r
            fill={theme.colors.axis}\r
          />\r
          <line\r
            x1={plotLeft}\r
            y1={plotBottom}\r
            x2={plotLeft}\r
            y2={plotTop - 14}\r
            stroke={theme.colors.axis}\r
            strokeWidth={2.5}\r
          />\r
          <polygon\r
            points={\`\${plotLeft},\${plotTop - 22} \${plotLeft - 5.5},\${plotTop - 9} \${plotLeft + 5.5},\${plotTop - 9}\`}\r
            fill={theme.colors.axis}\r
          />\r
\r
          {mbData.eTicks.map((ev) => (\r
            <g key={\`et-\${ev}\`}>\r
              <line\r
                x1={mbData.toSvgX(ev)}\r
                y1={plotBottom}\r
                x2={mbData.toSvgX(ev)}\r
                y2={plotBottom + 6}\r
                stroke={theme.colors.axis}\r
                strokeWidth={2}\r
              />\r
              <SvgLatex\r
                latex={String(ev)}\r
                x={mbData.toSvgX(ev)}\r
                y={plotBottom + 23}\r
                fontSize={16}\r
                color={theme.colors.textMuted}\r
              />\r
            </g>\r
          ))}\r
\r
          <SvgLatex\r
            latex="E\\,(\\text{kJ/mol})"\r
            x={(plotLeft + plotRight) / 2}\r
            y={plotBottom + 52}\r
            fontSize={19}\r
            color={theme.colors.textPrimary}\r
          />\r
          <SvgLatex\r
            latex="f(E)"\r
            x={plotLeft - 14}\r
            y={plotTop - 16}\r
            fontSize={20}\r
            color={theme.colors.textPrimary}\r
            anchor="end"\r
          />\r
\r
          {/* Legend & Effective Fraction Card */}\r
          <g transform={\`translate(\${plotRight - 266}, \${plotTop + 14})\`}>\r
            <rect\r
              x={0}\r
              y={0}\r
              width={254}\r
              height={tHigh !== tLow ? 88 : 52}\r
              rx={10}\r
              fill={theme.colors.surfaceOverlay}\r
              stroke={theme.colors.border}\r
              strokeWidth={1.4}\r
            />\r
            <line x1={14} y1={24} x2={38} y2={24} stroke={theme.colors.accent} strokeWidth={3.2} />\r
            <SvgLatex\r
              latex={\`T_1 = \${tLow}\\\\text{ K}\\\\;(\${mbData.fracLow.toFixed(1)}\\\\% \\\\ge E_a)\`}\r
              x={46}\r
              y={24}\r
              fontSize={15}\r
              color={theme.colors.textPrimary}\r
              anchor="start"\r
              boxWidth={200}\r
            />\r
            {tHigh !== tLow && (\r
              <>\r
                <line x1={14} y1={58} x2={38} y2={58} stroke={theme.colors.danger} strokeWidth={3.2} />\r
                <SvgLatex\r
                  latex={\`T_2 = \${tHigh}\\\\text{ K}\\\\;(\${mbData.fracHigh.toFixed(1)}\\\\% \\\\ge E_{\\\\text{eff}})\`}\r
                  x={46}\r
                  y={58}\r
                  fontSize={15}\r
                  color={theme.colors.danger}\r
                  anchor="start"\r
                  boxWidth={200}\r
                />\r
              </>\r
            )}\r
          </g>\r
        </g>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};