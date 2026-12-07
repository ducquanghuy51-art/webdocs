var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
\r
export type ModularStepMode = 'add' | 'multiply' | 'power' | 'custom';\r
\r
export interface ModularEdge {\r
  from: number;\r
  to: number;\r
  label?: string;\r
  color?: string;\r
  highlight?: boolean;\r
}\r
\r
export interface ModularCircleProps {\r
  modulus: number;\r
  stepMode?: ModularStepMode;\r
  multiplier?: number;\r
  startValue?: number;\r
  steps?: number;\r
  edges?: ModularEdge[];\r
  highlightResidues?: number[];\r
  showArrows?: boolean;\r
  centerLabel?: string;\r
  radius?: number;\r
  width?: number;\r
  height?: number;\r
  delayFrames?: number;\r
  /** Stagger interval between edges in frames. */\r
  staggerFrames?: number;\r
  /** @deprecated Use \`staggerFrames\` instead. */\r
  stepStaggerFrames?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const normalizeMod = (n: number, m: number): number => ((n % m) + m) % m;\r
\r
export const ModularCircle: React.FC<ModularCircleProps> = ({\r
  modulus,\r
  stepMode = 'power',\r
  multiplier = 3,\r
  startValue,\r
  steps,\r
  edges: customEdges,\r
  highlightResidues = [],\r
  showArrows = true,\r
  centerLabel,\r
  radius,\r
  width = 720,\r
  height = 720,\r
  delayFrames = 0,\r
  staggerFrames,\r
  stepStaggerFrames = 10,\r
  ariaLabel = 'Modular arithmetic residue circle',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const resolvedStagger = staggerFrames ?? stepStaggerFrames;\r
\r
  const m = Math.max(2, Math.round(modulus));\r
  const cx = width / 2;\r
  const cy = height / 2;\r
  const r = radius ?? Math.min(width, height) * 0.36;\r
\r
  const computedEdges = useMemo<ModularEdge[]>(() => {\r
    if (stepMode === 'custom' && customEdges) {\r
      return customEdges.map((e) => ({\r
        ...e,\r
        from: normalizeMod(e.from, m),\r
        to: normalizeMod(e.to, m),\r
      }));\r
    }\r
\r
    if (stepMode === 'multiply') {\r
      const k = Math.round(multiplier);\r
      return Array.from({length: m}).map((_, i) => ({\r
        from: i,\r
        to: normalizeMod(i * k, m),\r
      }));\r
    }\r
\r
    if (stepMode === 'add') {\r
      const k = Math.round(multiplier);\r
      if (startValue !== undefined) {\r
        const out: ModularEdge[] = [];\r
        const maxSteps = steps ?? m;\r
        let cur = normalizeMod(startValue, m);\r
        const seen = new Set<number>();\r
        for (let s = 0; s < maxSteps; s++) {\r
          if (seen.has(cur)) break;\r
          seen.add(cur);\r
          const next = normalizeMod(cur + k, m);\r
          out.push({from: cur, to: next, highlight: true});\r
          cur = next;\r
        }\r
        return out;\r
      }\r
      return Array.from({length: m}).map((_, i) => ({\r
        from: i,\r
        to: normalizeMod(i + k, m),\r
      }));\r
    }\r
\r
    // Default: 'power' -> trace x_{n+1} = (x_n * a) mod m\r
    const a = Math.round(multiplier);\r
    const out: ModularEdge[] = [];\r
    const maxSteps = steps ?? m;\r
    let cur = normalizeMod(startValue ?? 1, m);\r
    const visitedEdges = new Set<string>();\r
    for (let s = 0; s < maxSteps; s++) {\r
      const next = normalizeMod(cur * a, m);\r
      const key = \`\${cur}->\${next}\`;\r
      if (visitedEdges.has(key)) break;\r
      visitedEdges.add(key);\r
      out.push({\r
        from: cur,\r
        to: next,\r
        highlight: true,\r
        label: s === 0 ? \`\\\\times \${a}\` : undefined,\r
      });\r
      cur = next;\r
      if (cur === normalizeMod(startValue ?? 1, m)) {\r
        break;\r
      }\r
    }\r
    return out;\r
  }, [stepMode, customEdges, m, multiplier, startValue, steps]);\r
\r
  const localFrame = frame - delayFrames;\r
  const circleProgress = interpolate(localFrame, [0, 20], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
\r
  if (circleProgress <= 0.01) {\r
    return null;\r
  }\r
\r
  const nodePositions = Array.from({length: m}).map((_, i) => {\r
    const theta = -Math.PI / 2 + (2 * Math.PI * i) / m;\r
    return {\r
      index: i,\r
      x: cx + r * Math.cos(theta),\r
      y: cy + r * Math.sin(theta),\r
      lx: cx + (r + 36) * Math.cos(theta),\r
      ly: cy + (r + 36) * Math.sin(theta),\r
    };\r
  });\r
\r
  const highlightSet = new Set<number>(highlightResidues.map((v) => normalizeMod(v, m)));\r
  const activeChainNodes = new Set<number>();\r
  computedEdges.forEach((e) => {\r
    if (e.highlight) {\r
      activeChainNodes.add(e.from);\r
      activeChainNodes.add(e.to);\r
    }\r
  });\r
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
      {/* Outer modular ring */}\r
      <circle\r
        cx={cx}\r
        cy={cy}\r
        r={r}\r
        fill="none"\r
        stroke={theme.colors.border}\r
        strokeWidth={2.5}\r
        opacity={circleProgress}\r
      />\r
\r
      {centerLabel && (\r
        <SvgLatex\r
          latex={centerLabel}\r
          x={cx}\r
          y={cy}\r
          fontSize={24}\r
          color={theme.colors.textMuted}\r
          opacity={circleProgress * 0.9}\r
          halo\r
        />\r
      )}\r
\r
      {/* Chords / Transitions */}\r
      {computedEdges.map((edge, idx) => {\r
        const edgeDelay = 14 + idx * resolvedStagger;\r
        const p = interpolate(localFrame - edgeDelay, [0, 14], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        });\r
        if (p <= 0.01) {\r
          return null;\r
        }\r
        const fromPt = nodePositions[edge.from];\r
        const toPt = nodePositions[edge.to];\r
        const edgeColor =\r
          edge.color ?? (edge.highlight ? theme.colors.accent : theme.colors.textSecondary);\r
\r
        if (edge.from === edge.to) {\r
          // Fixed point small loop outside node\r
          const dx = fromPt.x - cx;\r
          const dy = fromPt.y - cy;\r
          const len = Math.hypot(dx, dy) || 1;\r
          const loopCx = fromPt.x + (dx / len) * 16;\r
          const loopCy = fromPt.y + (dy / len) * 16;\r
          return (\r
            <circle\r
              key={\`e-\${idx}\`}\r
              cx={loopCx}\r
              cy={loopCy}\r
              r={14}\r
              fill="none"\r
              stroke={edgeColor}\r
              strokeWidth={2.4}\r
              opacity={p}\r
            />\r
          );\r
        }\r
\r
        // Slight quadratic curve inward so opposite arrows do not overlap\r
        const midX = (fromPt.x + toPt.x) / 2;\r
        const midY = (fromPt.y + toPt.y) / 2;\r
        const vx = toPt.x - fromPt.x;\r
        const vy = toPt.y - fromPt.y;\r
        const vLen = Math.hypot(vx, vy) || 1;\r
        // Perpendicular offset for direction separation\r
        const nx = -vy / vLen;\r
        const ny = vx / vLen;\r
        const bend = Math.min(34, vLen * 0.14);\r
        const ctrlX = midX * 0.88 + cx * 0.12 + nx * bend;\r
        const ctrlY = midY * 0.88 + cy * 0.12 + ny * bend;\r
\r
        // Approximate quadratic Bezier points up to p for partial draw\r
        const segs = 16;\r
        const pts: Array<{x: number; y: number}> = [];\r
        for (let s = 0; s <= segs; s++) {\r
          const t = (s / segs) * p;\r
          const mt = 1 - t;\r
          pts.push({\r
            x: mt * mt * fromPt.x + 2 * mt * t * ctrlX + t * t * toPt.x,\r
            y: mt * mt * fromPt.y + 2 * mt * t * ctrlY + t * t * toPt.y,\r
          });\r
        }\r
        const d = pts\r
          .map((pt, i) => \`\${i === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`)\r
          .join(' ');\r
\r
        const tip = pts[pts.length - 1];\r
        const pre = pts[Math.max(0, pts.length - 2)];\r
        const angle = Math.atan2(tip.y - pre.y, tip.x - pre.x);\r
        const headSize = 10;\r
\r
        // Pull arrowhead slightly back from node circle radius (12px)\r
        const arrowX = tip.x - Math.cos(angle) * 11;\r
        const arrowY = tip.y - Math.sin(angle) * 11;\r
\r
        return (\r
          <g key={\`e-\${idx}\`}>\r
            <path\r
              d={d}\r
              fill="none"\r
              stroke={edgeColor}\r
              strokeWidth={edge.highlight ? 3 : 2}\r
              strokeOpacity={edge.highlight ? 0.92 : 0.65}\r
              strokeLinecap="round"\r
            />\r
            {showArrows && p > 0.85 && (\r
              <polygon\r
                points={\`\${arrowX},\${arrowY} \${arrowX - headSize * Math.cos(angle - Math.PI / 6)},\${arrowY - headSize * Math.sin(angle - Math.PI / 6)} \${arrowX - headSize * Math.cos(angle + Math.PI / 6)},\${arrowY - headSize * Math.sin(angle + Math.PI / 6)}\`}\r
                fill={edgeColor}\r
              />\r
            )}\r
            {edge.label && p > 0.5 && (\r
              <SvgLatex\r
                latex={edge.label}\r
                x={ctrlX}\r
                y={ctrlY}\r
                fontSize={19}\r
                color={edgeColor}\r
                opacity={p}\r
                halo\r
              />\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Residue nodes 0..m-1 */}\r
      {nodePositions.map((np) => {\r
        const isHi = highlightSet.has(np.index) || activeChainNodes.has(np.index);\r
        const nodeColor = highlightSet.has(np.index)\r
          ? theme.colors.warning\r
          : isHi\r
            ? theme.colors.accent\r
            : theme.colors.textPrimary;\r
        return (\r
          <g key={\`n-\${np.index}\`} opacity={circleProgress}>\r
            <circle\r
              cx={np.x}\r
              cy={np.y}\r
              r={isHi ? 10 : 7.5}\r
              fill={isHi ? nodeColor : theme.colors.surface}\r
              stroke={nodeColor}\r
              strokeWidth={2.6}\r
            />\r
            <SvgLatex\r
              latex={String(np.index)}\r
              x={np.lx}\r
              y={np.ly}\r
              fontSize={22}\r
              color={isHi ? nodeColor : theme.colors.textPrimary}\r
              halo\r
            />\r
          </g>\r
        );\r
      })}\r
    </svg>\r
  );\r
};\r
`;export{e as default};