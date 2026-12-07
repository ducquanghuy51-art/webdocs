var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {\r
  mapDomainToSvg,\r
  Point2D,\r
  SvgLatex,\r
  useSafeFrame,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export interface HessStateNode {\r
  id: string;\r
  latex: string;\r
  /** Normalized coordinate in [0..100] */\r
  x: number;\r
  /** Normalized coordinate in [0..100] */\r
  y: number;\r
  role?: 'initial' | 'intermediate' | 'final';\r
  boxWidth?: number;\r
}\r
\r
export interface HessStepEdge {\r
  from: string;\r
  to: string;\r
  labelLatex: string;\r
  deltaHKJ?: number;\r
  route?: 'direct' | 'indirect';\r
  color?: string;\r
}\r
\r
export interface HessCycleDiagramProps {\r
  variant?: 'hess' | 'born-haber';\r
  titleLatex?: string;\r
  states?: HessStateNode[];\r
  steps?: HessStepEdge[];\r
  summaryFormulaLatex?: string;\r
  highlightRoute?: 'auto' | 'direct' | 'indirect' | 'both';\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const HESS_PRESET: {\r
  titleLatex: string;\r
  states: HessStateNode[];\r
  steps: HessStepEdge[];\r
  summaryFormulaLatex: string;\r
} = {\r
  titleLatex: '\\\\text{Định luật Hess: Biến thiên enthalpy không phụ thuộc vào đường đi}',\r
  states: [\r
    {id: 'A', latex: '\\\\text{C}(s) + \\\\text{O}_2(g)', x: 20, y: 26, role: 'initial', boxWidth: 230},\r
    {id: 'B', latex: '\\\\text{CO}(g) + \\\\tfrac{1}{2}\\\\text{O}_2(g)', x: 50, y: 78, role: 'intermediate', boxWidth: 250},\r
    {id: 'C', latex: '\\\\text{CO}_2(g)', x: 82, y: 26, role: 'final', boxWidth: 180},\r
  ],\r
  steps: [\r
    {\r
      from: 'A',\r
      to: 'C',\r
      labelLatex: '\\\\Delta_r H = -393.5\\\\text{ kJ}',\r
      deltaHKJ: -393.5,\r
      route: 'direct',\r
    },\r
    {\r
      from: 'A',\r
      to: 'B',\r
      labelLatex: '\\\\Delta H_1 = -110.5\\\\text{ kJ}',\r
      deltaHKJ: -110.5,\r
      route: 'indirect',\r
    },\r
    {\r
      from: 'B',\r
      to: 'C',\r
      labelLatex: '\\\\Delta H_2 = -283.0\\\\text{ kJ}',\r
      deltaHKJ: -283.0,\r
      route: 'indirect',\r
    },\r
  ],\r
  summaryFormulaLatex:\r
    '\\\\Delta_r H = \\\\Delta H_1 + \\\\Delta H_2 = -110.5 + (-283.0) = -393.5\\\\text{ kJ}',\r
};\r
\r
const BORN_HABER_PRESET: {\r
  titleLatex: string;\r
  states: HessStateNode[];\r
  steps: HessStepEdge[];\r
  summaryFormulaLatex: string;\r
} = {\r
  titleLatex: '\\\\text{Chu trình Born–Haber cho tinh thể ion } \\\\text{NaCl}(s)',\r
  states: [\r
    {id: 'S0', latex: '\\\\text{Na}(s) + \\\\tfrac{1}{2}\\\\text{Cl}_2(g)', x: 19, y: 56, role: 'initial', boxWidth: 240},\r
    {id: 'S1', latex: '\\\\text{Na}(g) + \\\\text{Cl}(g)', x: 19, y: 18, role: 'intermediate', boxWidth: 220},\r
    {id: 'S2', latex: '\\\\text{Na}^+(g) + e^- + \\\\text{Cl}(g)', x: 56, y: 18, role: 'intermediate', boxWidth: 265},\r
    {id: 'S3', latex: '\\\\text{Na}^+(g) + \\\\text{Cl}^-(g)', x: 84, y: 48, role: 'intermediate', boxWidth: 225},\r
    {id: 'S4', latex: '\\\\text{NaCl}(s)', x: 52, y: 84, role: 'final', boxWidth: 185},\r
  ],\r
  steps: [\r
    {\r
      from: 'S0',\r
      to: 'S4',\r
      labelLatex: '\\\\Delta_f H^\\\\circ = -411\\\\text{ kJ}',\r
      deltaHKJ: -411,\r
      route: 'direct',\r
    },\r
    {\r
      from: 'S0',\r
      to: 'S1',\r
      labelLatex: '\\\\Delta H_{\\\\text{th}} + \\\\tfrac{1}{2}E = +229',\r
      deltaHKJ: 229,\r
      route: 'indirect',\r
    },\r
    {\r
      from: 'S1',\r
      to: 'S2',\r
      labelLatex: 'I_1(\\\\text{Na}) = +496',\r
      deltaHKJ: 496,\r
      route: 'indirect',\r
    },\r
    {\r
      from: 'S2',\r
      to: 'S3',\r
      labelLatex: 'EA(\\\\text{Cl}) = -349',\r
      deltaHKJ: -349,\r
      route: 'indirect',\r
    },\r
    {\r
      from: 'S3',\r
      to: 'S4',\r
      labelLatex: 'U_{\\\\text{mạng}} = -787\\\\text{ kJ}',\r
      deltaHKJ: -787,\r
      route: 'indirect',\r
    },\r
  ],\r
  summaryFormulaLatex:\r
    '\\\\Delta_f H^\\\\circ = 229 + 496 - 349 - 787 = -411\\\\text{ kJ/mol}',\r
};\r
\r
const clipSegmentToBoxPerimeter = (\r
  p1: Point2D,\r
  p2: Point2D,\r
  w1: number,\r
  h1: number,\r
  w2: number,\r
  h2: number\r
): [Point2D, Point2D] => {\r
  const dx = p2.x - p1.x;\r
  const dy = p2.y - p1.y;\r
  const dist = Math.hypot(dx, dy);\r
  if (dist < 1e-3) return [p1, p2];\r
\r
  const tEnter = (hw: number, hh: number): number => {\r
    const tx = Math.abs(dx) > 1e-6 ? hw / Math.abs(dx) : 1;\r
    const ty = Math.abs(dy) > 1e-6 ? hh / Math.abs(dy) : 1;\r
    return Math.min(0.42, Math.min(tx, ty) + 10 / dist);\r
  };\r
\r
  const t1 = tEnter(w1 * 0.5, h1 * 0.5);\r
  const t2 = tEnter(w2 * 0.5, h2 * 0.5);\r
\r
  return [\r
    {x: p1.x + dx * t1, y: p1.y + dy * t1},\r
    {x: p2.x - dx * t2, y: p2.y - dy * t2},\r
  ];\r
};\r
\r
export const HessCycleDiagram: React.FC<HessCycleDiagramProps> = ({\r
  variant = 'hess',\r
  titleLatex,\r
  states,\r
  steps,\r
  summaryFormulaLatex,\r
  highlightRoute = 'auto',\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1080,\r
  height = 640,\r
  ariaLabel = 'Thermochemical Hess and Born-Haber cycle diagram',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const localFrame = Math.max(0, frame - delayFrames);\r
\r
  const preset = variant === 'born-haber' ? BORN_HABER_PRESET : HESS_PRESET;\r
  const effStates = states ?? preset.states;\r
  const effSteps = steps ?? preset.steps;\r
  const effTitle = titleLatex ?? preset.titleLatex;\r
  const effSummary = summaryFormulaLatex ?? preset.summaryFormulaLatex;\r
\r
  const areaLeft = 72;\r
  const areaRight = width - 72;\r
  const areaTop = 94;\r
  const areaBottom = height - 104;\r
\r
  const toX = (nx: number) => mapDomainToSvg(nx, [0, 100], [areaLeft, areaRight]);\r
  const toY = (ny: number) => mapDomainToSvg(ny, [0, 100], [areaTop, areaBottom]);\r
\r
  const boxHeight = 58;\r
\r
  const stateMap = useMemo(() => {\r
    const m = new Map<string, HessStateNode & {svgX: number; svgY: number; boxW: number}>();\r
    for (const st of effStates) {\r
      m.set(st.id, {\r
        ...st,\r
        svgX: toX(st.x),\r
        svgY: toY(st.y),\r
        boxW: st.boxWidth ?? 210,\r
      });\r
    }\r
    return m;\r
  }, [effStates, areaLeft, areaRight, areaTop, areaBottom]);\r
\r
  // Animation phases:\r
  // 0..24: states appear\r
  // 24..54: direct route traces\r
  // 54..96: indirect route traces\r
  const baseReveal = interpolate(localFrame, [0, 24], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
  const directPhase = interpolate(localFrame, [18, 52], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
  const indirectPhase = interpolate(localFrame, [46, 94], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
\r
  const directOpacity =\r
    highlightRoute === 'indirect' ? 0.35 : 1;\r
  const indirectOpacity =\r
    highlightRoute === 'direct' ? 0.35 : 1;\r
\r
  const indirectSteps = effSteps.filter((s) => s.route !== 'direct');\r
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
      {/* Title Banner */}\r
      <g transform="translate(56, 20)">\r
        <rect\r
          x={0}\r
          y={0}\r
          width={width - 112}\r
          height={46}\r
          rx={11}\r
          fill={theme.colors.surfaceOverlay}\r
          stroke={theme.colors.border}\r
          strokeWidth={1.6}\r
        />\r
        <SvgLatex\r
          latex={effTitle}\r
          x={(width - 112) / 2}\r
          y={23}\r
          fontSize={21}\r
          color={theme.colors.textPrimary}\r
          boxWidth={width - 140}\r
        />\r
      </g>\r
\r
      {/* Route Legend Pills (top-right inside stage) */}\r
      <g transform={\`translate(\${width - 314}, 78)\`}>\r
        <line x1={0} y1={10} x2={28} y2={10} stroke={theme.colors.accent} strokeWidth={3.6} />\r
        <text x={36} y={14} fontSize={14} fontWeight={700} fill={theme.colors.accent}>\r
          Đường trực tiếp\r
        </text>\r
        <line\r
          x1={144}\r
          y1={10}\r
          x2={172}\r
          y2={10}\r
          stroke={theme.colors.warning}\r
          strokeWidth={3.6}\r
          strokeDasharray="6 4"\r
        />\r
        <text x={180} y={14} fontSize={14} fontWeight={700} fill={theme.colors.warning}>\r
          Đường gián tiếp\r
        </text>\r
      </g>\r
\r
      {/* Cycle Step Arrows */}\r
      {effSteps.map((step, idx) => {\r
        const sFrom = stateMap.get(step.from);\r
        const sTo = stateMap.get(step.to);\r
        if (!sFrom || !sTo) return null;\r
\r
        const isDirect = step.route === 'direct';\r
        const [pStart, pEnd] = clipSegmentToBoxPerimeter(\r
          {x: sFrom.svgX, y: sFrom.svgY},\r
          {x: sTo.svgX, y: sTo.svgY},\r
          sFrom.boxW,\r
          boxHeight,\r
          sTo.boxW,\r
          boxHeight\r
        );\r
\r
        let segProgress = 1;\r
        if (isDirect) {\r
          segProgress = Math.max(0.15, directPhase);\r
        } else {\r
          const indIdx = Math.max(0, indirectSteps.indexOf(step));\r
          const count = Math.max(1, indirectSteps.length);\r
          const localStart = indIdx / count;\r
          const localEnd = (indIdx + 1) / count;\r
          segProgress = Math.max(\r
            0.12,\r
            interpolate(indirectPhase, [localStart, localEnd], [0, 1], {\r
              extrapolateLeft: 'clamp',\r
              extrapolateRight: 'clamp',\r
            })\r
          );\r
        }\r
\r
        const curEndX = pStart.x + (pEnd.x - pStart.x) * segProgress;\r
        const curEndY = pStart.y + (pEnd.y - pStart.y) * segProgress;\r
        const angleDeg =\r
          (Math.atan2(pEnd.y - pStart.y, pEnd.x - pStart.x) * 180) / Math.PI;\r
        const color =\r
          step.color ?? (isDirect ? theme.colors.accent : theme.colors.warning);\r
        const midX = 0.5 * (pStart.x + pEnd.x);\r
        const midY = 0.5 * (pStart.y + pEnd.y);\r
        const dx = pEnd.x - pStart.x;\r
        const dy = pEnd.y - pStart.y;\r
        const len = Math.max(1, Math.hypot(dx, dy));\r
        const nx = -dy / len;\r
        const ny = dx / len;\r
        const labelOffset = isDirect ? -24 : 24;\r
\r
        return (\r
          <g\r
            key={\`step-\${idx}\`}\r
            opacity={isDirect ? directOpacity : indirectOpacity}\r
          >\r
            <line\r
              x1={pStart.x}\r
              y1={pStart.y}\r
              x2={curEndX}\r
              y2={curEndY}\r
              stroke={color}\r
              strokeWidth={isDirect ? 4 : 3.4}\r
              strokeDasharray={isDirect ? undefined : '8 5'}\r
              strokeLinecap="round"\r
            />\r
            <polygon\r
              points="10,0 -6,-5.5 -6,5.5"\r
              fill={color}\r
              transform={\`translate(\${curEndX.toFixed(1)}, \${curEndY.toFixed(1)}) rotate(\${angleDeg.toFixed(1)})\`}\r
            />\r
            <SvgLatex\r
              latex={step.labelLatex}\r
              x={midX + nx * labelOffset}\r
              y={midY + ny * labelOffset}\r
              fontSize={17}\r
              color={color}\r
              halo={halo}\r
              boxWidth={230}\r
            />\r
          </g>\r
        );\r
      })}\r
\r
      {/* State Node Cards */}\r
      {effStates.map((st) => {\r
        const node = stateMap.get(st.id)!;\r
        const roleColor =\r
          st.role === 'initial'\r
            ? theme.colors.accent\r
            : st.role === 'final'\r
              ? theme.colors.success\r
              : theme.colors.border;\r
\r
        return (\r
          <g\r
            key={\`node-\${st.id}\`}\r
            transform={\`translate(\${node.svgX}, \${node.svgY})\`}\r
            opacity={0.35 + 0.65 * baseReveal}\r
          >\r
            <rect\r
              x={-node.boxW / 2}\r
              y={-boxHeight / 2}\r
              width={node.boxW}\r
              height={boxHeight}\r
              rx={12}\r
              fill={theme.colors.surface}\r
              stroke={roleColor}\r
              strokeWidth={st.role === 'intermediate' ? 2 : 2.8}\r
            />\r
            <SvgLatex\r
              latex={st.latex}\r
              x={0}\r
              y={0}\r
              fontSize={20}\r
              color={theme.colors.textPrimary}\r
              boxWidth={node.boxW - 18}\r
            />\r
          </g>\r
        );\r
      })}\r
\r
      {/* Bottom Hess Summary Equality Card */}\r
      <g transform={\`translate(96, \${height - 76})\`}>\r
        <rect\r
          x={0}\r
          y={0}\r
          width={width - 192}\r
          height={54}\r
          rx={12}\r
          fill={theme.colors.surfaceOverlay}\r
          stroke={theme.colors.success}\r
          strokeWidth={2}\r
        />\r
        <SvgLatex\r
          latex={effSummary}\r
          x={(width - 192) / 2}\r
          y={27}\r
          fontSize={21}\r
          color={theme.colors.success}\r
          boxWidth={width - 220}\r
        />\r
      </g>\r
    </svg>\r
  );\r
};\r
`;export{e as default};