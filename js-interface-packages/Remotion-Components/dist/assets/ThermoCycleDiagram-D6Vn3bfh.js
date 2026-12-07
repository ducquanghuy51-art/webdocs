var e=`import React, {useContext, useMemo} from 'react';\r
import {\r
  niceTickValues,\r
  Point2D,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface ThermoStateNode {\r
  id: string;\r
  label: string;\r
  /** Horizontal coordinate (V for p-V, T for p-T and V-T) */\r
  x: number;\r
  /** Vertical coordinate (p for p-V and p-T, V for V-T) */\r
  y: number;\r
}\r
\r
export type ThermoProcessKind = 'isothermal' | 'adiabatic' | 'isobaric' | 'isochoric' | 'linear';\r
\r
export interface ThermoProcessEdge {\r
  from: string;\r
  to: string;\r
  kind: ThermoProcessKind;\r
  gamma?: number;\r
  label?: string;\r
  color?: string;\r
}\r
\r
export interface ThermoCycleDiagramProps {\r
  diagramType?: 'pV' | 'pT' | 'VT';\r
  states: ThermoStateNode[];\r
  processes: ThermoProcessEdge[];\r
  xDomain?: [number, number];\r
  yDomain?: [number, number];\r
  xLabel?: string;\r
  yLabel?: string;\r
  showWorkArea?: boolean;\r
  workLabel?: string;\r
  animateTracer?: boolean;\r
  cyclePeriodSec?: number;\r
  /** @deprecated Use cyclePeriodSec instead. */\r
  cyclePeriodSeconds?: number;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const sampleProcessPoints = (\r
  s1: ThermoStateNode,\r
  s2: ThermoStateNode,\r
  kind: ThermoProcessKind,\r
  gamma = 1.4,\r
  samples = 36\r
): Point2D[] => {\r
  if (kind === 'isobaric' || kind === 'isochoric' || kind === 'linear') {\r
    const pts: Point2D[] = [];\r
    for (let i = 0; i <= samples; i++) {\r
      const u = i / samples;\r
      pts.push({\r
        x: s1.x + (s2.x - s1.x) * u,\r
        y: s1.y + (s2.y - s1.y) * u,\r
      });\r
    }\r
    return pts;\r
  }\r
\r
  const power = kind === 'adiabatic' ? gamma : 1;\r
  const invX1 = Math.pow(Math.max(1e-4, s1.x), -power);\r
  const invX2 = Math.pow(Math.max(1e-4, s2.x), -power);\r
  const denom = invX1 - invX2;\r
\r
  const pts: Point2D[] = [];\r
  if (Math.abs(denom) < 1e-6) {\r
    for (let i = 0; i <= samples; i++) {\r
      const u = i / samples;\r
      pts.push({x: s1.x + (s2.x - s1.x) * u, y: s1.y + (s2.y - s1.y) * u});\r
    }\r
    return pts;\r
  }\r
\r
  const a = (s1.y - s2.y) / denom;\r
  const b = s1.y - a * invX1;\r
\r
  for (let i = 0; i <= samples; i++) {\r
    const u = i / samples;\r
    const x = s1.x + (s2.x - s1.x) * u;\r
    const y = a * Math.pow(Math.max(1e-4, x), -power) + b;\r
    pts.push({x, y});\r
  }\r
  return pts;\r
};\r
\r
export const ThermoCycleDiagram: React.FC<ThermoCycleDiagramProps> = ({\r
  diagramType = 'pV',\r
  states,\r
  processes,\r
  xDomain,\r
  yDomain,\r
  xLabel,\r
  yLabel,\r
  showWorkArea = true,\r
  workLabel = 'A',\r
  animateTracer = true,\r
  cyclePeriodSec,\r
  cyclePeriodSeconds,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 920,\r
  height = 620,\r
  ariaLabel = 'Thermodynamic cycle diagram',\r
  style,\r
}) => {\r
  const effCyclePeriodSec = cyclePeriodSec ?? cyclePeriodSeconds ?? 4;\r
  const theme = useVideoTheme();\r
  const stageCtx = useContext(PhysicsContext);\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const timeScale = stageCtx ? stageCtx.timeScale : 1;\r
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;\r
\r
  const resolvedXLabel =\r
    xLabel ?? (diagramType === 'pV' ? 'V\\\\,(\\\\text{lít})' : 'T\\\\,(\\\\text{K})');\r
  const resolvedYLabel =\r
    yLabel ?? (diagramType === 'VT' ? 'V\\\\,(\\\\text{lít})' : 'p\\\\,(\\\\text{atm})');\r
\r
  const padLeft = 104;\r
  const padRight = 64;\r
  const padTop = 58;\r
  const padBottom = 86;\r
  const plotW = width - padLeft - padRight;\r
  const plotH = height - padTop - padBottom;\r
\r
  const {effXDomain, effYDomain} = useMemo(() => {\r
    const xs = states.map((s) => s.x);\r
    const ys = states.map((s) => s.y);\r
    const maxX = Math.max(1, ...xs) * 1.2;\r
    const maxY = Math.max(1, ...ys) * 1.2;\r
    return {\r
      effXDomain: xDomain ?? ([0, Number(maxX.toFixed(2))] as [number, number]),\r
      effYDomain: yDomain ?? ([0, Number(maxY.toFixed(2))] as [number, number]),\r
    };\r
  }, [states, xDomain, yDomain]);\r
\r
  const toX = (mx: number) =>\r
    padLeft + ((mx - effXDomain[0]) / Math.max(1e-6, effXDomain[1] - effXDomain[0])) * plotW;\r
  const toY = (my: number) =>\r
    padTop + plotH - ((my - effYDomain[0]) / Math.max(1e-6, effYDomain[1] - effYDomain[0])) * plotH;\r
\r
  const stateMap = useMemo(() => new Map(states.map((s) => [s.id, s])), [states]);\r
\r
  const palette = [\r
    theme.colors.danger,\r
    theme.colors.accent,\r
    theme.colors.warning,\r
    theme.colors.success,\r
  ];\r
\r
  const {edgesData, polygonPath, centroidSvg, allTracePts} = useMemo(() => {\r
    const edges: Array<{\r
      edge: ThermoProcessEdge;\r
      d: string;\r
      ptsSvg: Point2D[];\r
      arrow: {x: number; y: number; angleDeg: number};\r
      color: string;\r
    }> = [];\r
    const loopPts: Point2D[] = [];\r
\r
    processes.forEach((edge, idx) => {\r
      const s1 = stateMap.get(edge.from);\r
      const s2 = stateMap.get(edge.to);\r
      if (!s1 || !s2) return;\r
\r
      const ptsDomain = sampleProcessPoints(s1, s2, edge.kind, edge.gamma ?? 1.4, 34);\r
      const ptsSvg = ptsDomain.map((pt) => ({x: toX(pt.x), y: toY(pt.y)}));\r
      const d = ptsSvg\r
        .map((pt, i) => \`\${i === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`)\r
        .join(' ');\r
      const mid = Math.floor(ptsSvg.length / 2);\r
      const pA = ptsSvg[Math.max(0, mid - 1)];\r
      const pB = ptsSvg[Math.min(ptsSvg.length - 1, mid + 1)];\r
      const angleDeg = (Math.atan2(pB.y - pA.y, pB.x - pA.x) * 180) / Math.PI;\r
      const color = edge.color ?? palette[idx % palette.length];\r
\r
      edges.push({edge, d, ptsSvg, arrow: {x: ptsSvg[mid].x, y: ptsSvg[mid].y, angleDeg}, color});\r
      loopPts.push(...ptsSvg.slice(0, -1));\r
    });\r
\r
    const polyD =\r
      loopPts.length >= 3\r
        ? \`\${loopPts.map((pt, i) => \`\${i === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`).join(' ')} Z\`\r
        : '';\r
\r
    let cx = padLeft + plotW / 2;\r
    let cy = padTop + plotH / 2;\r
    if (loopPts.length > 0) {\r
      cx = loopPts.reduce((acc, p) => acc + p.x, 0) / loopPts.length;\r
      cy = loopPts.reduce((acc, p) => acc + p.y, 0) / loopPts.length;\r
    }\r
\r
    return {edgesData: edges, polygonPath: polyD, centroidSvg: {x: cx, y: cy}, allTracePts: loopPts};\r
  }, [processes, stateMap, plotW, plotH, padLeft, padTop, effXDomain, effYDomain]);\r
\r
  const xTicks = useMemo(() => niceTickValues(effXDomain, 5).filter((v) => v > effXDomain[0]), [effXDomain]);\r
  const yTicks = useMemo(() => niceTickValues(effYDomain, 5).filter((v) => v > effYDomain[0]), [effYDomain]);\r
\r
  const ox = toX(effXDomain[0]);\r
  const oy = toY(effYDomain[0]);\r
\r
  let tracerSvg: Point2D | null = null;\r
  if (animateTracer && allTracePts.length > 1) {\r
    const cycleFrac = ((t / Math.max(0.5, effCyclePeriodSec)) % 1 + 1) % 1;\r
    const idxFloat = cycleFrac * allTracePts.length;\r
    const i0 = Math.floor(idxFloat) % allTracePts.length;\r
    const i1 = (i0 + 1) % allTracePts.length;\r
    const f = idxFloat - Math.floor(idxFloat);\r
    tracerSvg = {\r
      x: allTracePts[i0].x + (allTracePts[i1].x - allTracePts[i0].x) * f,\r
      y: allTracePts[i0].y + (allTracePts[i1].y - allTracePts[i0].y) * f,\r
    };\r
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
      {/* Subtle grid */}\r
      {xTicks.map((vx) => (\r
        <line\r
          key={\`tx-\${vx}\`}\r
          x1={toX(vx)}\r
          y1={padTop}\r
          x2={toX(vx)}\r
          y2={oy}\r
          stroke={theme.colors.grid}\r
          strokeWidth={1.4}\r
        />\r
      ))}\r
      {yTicks.map((vy) => (\r
        <line\r
          key={\`ty-\${vy}\`}\r
          x1={ox}\r
          y1={toY(vy)}\r
          x2={padLeft + plotW}\r
          y2={toY(vy)}\r
          stroke={theme.colors.grid}\r
          strokeWidth={1.4}\r
        />\r
      ))}\r
\r
      {/* Axes */}\r
      <line x1={ox} y1={oy} x2={padLeft + plotW + 18} y2={oy} stroke={theme.colors.axis} strokeWidth={2.6} />\r
      <polygon\r
        points={\`\${padLeft + plotW + 28},\${oy} \${padLeft + plotW + 14},\${oy - 6.5} \${padLeft + plotW + 14},\${oy + 6.5}\`}\r
        fill={theme.colors.axis}\r
      />\r
      <line x1={ox} y1={oy} x2={ox} y2={padTop - 16} stroke={theme.colors.axis} strokeWidth={2.6} />\r
      <polygon\r
        points={\`\${ox},\${padTop - 26} \${ox - 6.5},\${padTop - 12} \${ox + 6.5},\${padTop - 12}\`}\r
        fill={theme.colors.axis}\r
      />\r
\r
      <SvgLatex latex="O" x={ox - 16} y={oy + 22} fontSize={20} color={theme.colors.textMuted} />\r
      <SvgLatex\r
        latex={resolvedXLabel}\r
        x={padLeft + plotW + 10}\r
        y={oy + 34}\r
        fontSize={22}\r
        color={theme.colors.textPrimary}\r
        anchor="end"\r
        boxWidth={140}\r
      />\r
      <SvgLatex\r
        latex={resolvedYLabel}\r
        x={ox + 18}\r
        y={padTop - 10}\r
        fontSize={22}\r
        color={theme.colors.textPrimary}\r
        anchor="start"\r
        boxWidth={140}\r
      />\r
\r
      {xTicks.map((vx) => (\r
        <SvgLatex\r
          key={\`txl-\${vx}\`}\r
          latex={String(vx)}\r
          x={toX(vx)}\r
          y={oy + 22}\r
          fontSize={17}\r
          color={theme.colors.textMuted}\r
        />\r
      ))}\r
      {yTicks.map((vy) => (\r
        <SvgLatex\r
          key={\`tyl-\${vy}\`}\r
          latex={String(vy)}\r
          x={ox - 14}\r
          y={toY(vy)}\r
          fontSize={17}\r
          color={theme.colors.textMuted}\r
          anchor="end"\r
        />\r
      ))}\r
\r
      {/* Shaded thermodynamic work area */}\r
      {showWorkArea && polygonPath && (\r
        <g>\r
          <path d={polygonPath} fill={theme.colors.accent} fillOpacity={0.14} />\r
          {workLabel && (\r
            <SvgLatex\r
              latex={workLabel}\r
              x={centroidSvg.x}\r
              y={centroidSvg.y}\r
              fontSize={24}\r
              color={theme.colors.accent}\r
              halo={halo}\r
            />\r
          )}\r
        </g>\r
      )}\r
\r
      {/* Dashed state projections */}\r
      {states.map((st) => (\r
        <g key={\`proj-\${st.id}\`} opacity={0.45}>\r
          <line\r
            x1={toX(st.x)}\r
            y1={toY(st.y)}\r
            x2={toX(st.x)}\r
            y2={oy}\r
            stroke={theme.colors.textMuted}\r
            strokeWidth={1.4}\r
            strokeDasharray="4 4"\r
          />\r
          <line\r
            x1={toX(st.x)}\r
            y1={toY(st.y)}\r
            x2={ox}\r
            y2={toY(st.y)}\r
            stroke={theme.colors.textMuted}\r
            strokeWidth={1.4}\r
            strokeDasharray="4 4"\r
          />\r
        </g>\r
      ))}\r
\r
      {/* Cycle curve branches & mid-arrows */}\r
      {edgesData.map((ed, idx) => (\r
        <g key={\`edge-\${idx}\`}>\r
          <path\r
            d={ed.d}\r
            fill="none"\r
            stroke={ed.color}\r
            strokeWidth={3.8}\r
            strokeLinecap="round"\r
          />\r
          <polygon\r
            points="9,0 -6,-5.2 -6,5.2"\r
            fill={ed.color}\r
            transform={\`translate(\${ed.arrow.x.toFixed(1)}, \${ed.arrow.y.toFixed(1)}) rotate(\${ed.arrow.angleDeg.toFixed(1)})\`}\r
          />\r
          {ed.edge.label && (\r
            <SvgLatex\r
              latex={ed.edge.label}\r
              x={ed.arrow.x + (ed.arrow.x >= centroidSvg.x ? 26 : -26)}\r
              y={ed.arrow.y + (ed.arrow.y >= centroidSvg.y ? 22 : -22)}\r
              fontSize={19}\r
              color={ed.color}\r
              halo={halo}\r
            />\r
          )}\r
        </g>\r
      ))}\r
\r
      {/* State corner nodes */}\r
      {states.map((st) => {\r
        const sx = toX(st.x);\r
        const sy = toY(st.y);\r
        const outDx = sx >= centroidSvg.x ? 18 : -18;\r
        const outDy = sy >= centroidSvg.y ? 20 : -20;\r
        return (\r
          <g key={\`st-\${st.id}\`}>\r
            <circle\r
              cx={sx}\r
              cy={sy}\r
              r={6.5}\r
              fill={theme.colors.background}\r
              stroke={theme.colors.textPrimary}\r
              strokeWidth={3}\r
            />\r
            <SvgLatex\r
              latex={st.label}\r
              x={sx + outDx}\r
              y={sy + outDy}\r
              fontSize={22}\r
              color={theme.colors.textPrimary}\r
              halo={halo}\r
            />\r
          </g>\r
        );\r
      })}\r
\r
      {/* Animated cycling tracer dot */}\r
      {tracerSvg && (\r
        <circle\r
          cx={tracerSvg.x}\r
          cy={tracerSvg.y}\r
          r={7.5}\r
          fill={theme.colors.warning}\r
          stroke={theme.colors.background}\r
          strokeWidth={2.5}\r
        />\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};