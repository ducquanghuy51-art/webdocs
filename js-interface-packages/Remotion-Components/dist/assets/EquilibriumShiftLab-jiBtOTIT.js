var e=`import React, {useMemo} from 'react';\r
import {\r
  mapDomainToSvg,\r
  niceTickValues,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export type EquilibriumDisturbance =\r
  | 'add-reactant'\r
  | 'remove-product'\r
  | 'increase-pressure'\r
  | 'increase-temp'\r
  | 'decrease-temp'\r
  | 'catalyst';\r
\r
export interface EquilibriumSpeciesConfig {\r
  labelLatex: string;\r
  coeff: number;\r
  initialConc: number;\r
  color?: string;\r
}\r
\r
export interface EquilibriumShiftLabProps {\r
  reactants?: EquilibriumSpeciesConfig[];\r
  products?: EquilibriumSpeciesConfig[];\r
  enthalpySign?: 'exothermic' | 'endothermic';\r
  disturbance?: EquilibriumDisturbance;\r
  disturbanceTimeSec?: number;\r
  maxTimeSec?: number;\r
  showMoleBars?: boolean;\r
  showLeChatelierBanner?: boolean;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
interface InternalSpecies {\r
  id: string;\r
  side: 'reactant' | 'product';\r
  labelLatex: string;\r
  coeff: number;\r
  c0: number;\r
  cEq1: number;\r
  cJump: number;\r
  cEq2: number;\r
  color: string;\r
}\r
\r
const DEFAULT_REACTANTS: EquilibriumSpeciesConfig[] = [\r
  {labelLatex: '\\\\text{N}_2', coeff: 1, initialConc: 1.6},\r
  {labelLatex: '\\\\text{H}_2', coeff: 3, initialConc: 2.8},\r
];\r
\r
const DEFAULT_PRODUCTS: EquilibriumSpeciesConfig[] = [\r
  {labelLatex: '\\\\text{NH}_3', coeff: 2, initialConc: 0.2},\r
];\r
\r
export const EquilibriumShiftLab: React.FC<EquilibriumShiftLabProps> = ({\r
  reactants = DEFAULT_REACTANTS,\r
  products = DEFAULT_PRODUCTS,\r
  enthalpySign = 'exothermic',\r
  disturbance = 'add-reactant',\r
  disturbanceTimeSec = 2.0,\r
  maxTimeSec = 5.0,\r
  showMoleBars = true,\r
  showLeChatelierBanner = true,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1120,\r
  height = 640,\r
  ariaLabel = 'Le Chatelier chemical equilibrium shift concentration lab',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const tNow = Math.min(maxTimeSec, Math.max(0, frame - delayFrames) / fps);\r
  const t1 = Math.max(0.5, Math.min(maxTimeSec - 0.8, disturbanceTimeSec));\r
\r
  const palette = [\r
    theme.colors.accent,\r
    theme.colors.warning,\r
    theme.colors.success,\r
    theme.colors.seriesPalette[1] ?? theme.colors.accent,\r
    theme.colors.danger,\r
  ];\r
\r
  const {speciesList, maxConc, shiftSummary} = useMemo(() => {\r
    const reactMoles = reactants.reduce((acc, r) => acc + r.coeff, 0);\r
    const prodMoles = products.reduce((acc, p) => acc + p.coeff, 0);\r
\r
    // Phase 1 reaction extent xi1 so reactants drop & products rise smoothly\r
    const maxForwardXi = Math.min(\r
      ...reactants.map((r) => (r.initialConc * 0.72) / Math.max(1, r.coeff))\r
    );\r
    const xi1 = Math.max(0.1, maxForwardXi * 0.6);\r
\r
    const list: InternalSpecies[] = [\r
      ...reactants.map((r, idx) => ({\r
        id: \`r-\${idx}\`,\r
        side: 'reactant' as const,\r
        labelLatex: r.labelLatex,\r
        coeff: r.coeff,\r
        c0: r.initialConc,\r
        cEq1: Math.max(0.12, r.initialConc - r.coeff * xi1),\r
        cJump: Math.max(0.12, r.initialConc - r.coeff * xi1),\r
        cEq2: Math.max(0.12, r.initialConc - r.coeff * xi1),\r
        color: r.color ?? palette[idx % palette.length],\r
      })),\r
      ...products.map((p, idx) => ({\r
        id: \`p-\${idx}\`,\r
        side: 'product' as const,\r
        labelLatex: p.labelLatex,\r
        coeff: p.coeff,\r
        c0: p.initialConc,\r
        cEq1: p.initialConc + p.coeff * xi1,\r
        cJump: p.initialConc + p.coeff * xi1,\r
        cEq2: p.initialConc + p.coeff * xi1,\r
        color: p.color ?? palette[(reactants.length + idx) % palette.length],\r
      })),\r
    ];\r
\r
    let summary = '';\r
    let xi2 = 0; // positive => shifts forward (right), negative => shifts reverse (left)\r
\r
    if (disturbance === 'add-reactant') {\r
      const jump = 0.85;\r
      list[0].cJump = list[0].cEq1 + jump;\r
      const maxXi = Math.min(\r
        ...list\r
          .filter((s) => s.side === 'reactant')\r
          .map((s) => (s.cJump * 0.6) / Math.max(1, s.coeff))\r
      );\r
      xi2 = Math.min(0.32, Math.max(0.12, maxXi * 0.7));\r
      summary = 'Thêm chất tham gia → Cân bằng chuyển dịch theo chiều thuận';\r
    } else if (disturbance === 'remove-product') {\r
      const firstProd = list.find((s) => s.side === 'product');\r
      if (firstProd) {\r
        firstProd.cJump = Math.max(0.08, firstProd.cEq1 * 0.35);\r
      }\r
      const maxXi = Math.min(\r
        ...list\r
          .filter((s) => s.side === 'reactant')\r
          .map((s) => (s.cJump * 0.55) / Math.max(1, s.coeff))\r
      );\r
      xi2 = Math.min(0.28, Math.max(0.1, maxXi * 0.65));\r
      summary = 'Giảm nồng độ sản phẩm → Cân bằng chuyển dịch theo chiều thuận';\r
    } else if (disturbance === 'increase-pressure') {\r
      for (const s of list) {\r
        s.cJump = s.cEq1 * 1.42;\r
      }\r
      if (prodMoles < reactMoles) {\r
        const maxXi = Math.min(\r
          ...list\r
            .filter((s) => s.side === 'reactant')\r
            .map((s) => (s.cJump * 0.45) / Math.max(1, s.coeff))\r
        );\r
        xi2 = Math.min(0.24, maxXi * 0.55);\r
        summary = 'Tăng áp suất → Chuyển dịch về phía ít mol khí hơn (chiều thuận)';\r
      } else if (prodMoles > reactMoles) {\r
        const maxBack = Math.min(\r
          ...list\r
            .filter((s) => s.side === 'product')\r
            .map((s) => (s.cJump * 0.45) / Math.max(1, s.coeff))\r
        );\r
        xi2 = -Math.min(0.24, maxBack * 0.55);\r
        summary = 'Tăng áp suất → Chuyển dịch về phía ít mol khí hơn (chiều nghịch)';\r
      } else {\r
        xi2 = 0;\r
        summary = 'Tăng áp suất (Δn = 0) → Cân bằng không chuyển dịch';\r
      }\r
    } else if (disturbance === 'increase-temp') {\r
      if (enthalpySign === 'exothermic') {\r
        const maxBack = Math.min(\r
          ...list\r
            .filter((s) => s.side === 'product')\r
            .map((s) => (s.cJump * 0.6) / Math.max(1, s.coeff))\r
        );\r
        xi2 = -Math.min(0.28, maxBack * 0.65);\r
        summary = 'Tăng nhiệt độ (ΔH < 0) → Chuyển dịch theo chiều thu nhiệt (nghịch)';\r
      } else {\r
        const maxFwd = Math.min(\r
          ...list\r
            .filter((s) => s.side === 'reactant')\r
            .map((s) => (s.cJump * 0.6) / Math.max(1, s.coeff))\r
        );\r
        xi2 = Math.min(0.28, maxFwd * 0.65);\r
        summary = 'Tăng nhiệt độ (ΔH > 0) → Chuyển dịch theo chiều thu nhiệt (thuận)';\r
      }\r
    } else if (disturbance === 'decrease-temp') {\r
      if (enthalpySign === 'exothermic') {\r
        const maxFwd = Math.min(\r
          ...list\r
            .filter((s) => s.side === 'reactant')\r
            .map((s) => (s.cJump * 0.6) / Math.max(1, s.coeff))\r
        );\r
        xi2 = Math.min(0.28, maxFwd * 0.65);\r
        summary = 'Giảm nhiệt độ (ΔH < 0) → Chuyển dịch theo chiều tỏa nhiệt (thuận)';\r
      } else {\r
        const maxBack = Math.min(\r
          ...list\r
            .filter((s) => s.side === 'product')\r
            .map((s) => (s.cJump * 0.6) / Math.max(1, s.coeff))\r
        );\r
        xi2 = -Math.min(0.28, maxBack * 0.65);\r
        summary = 'Giảm nhiệt độ (ΔH > 0) → Chuyển dịch theo chiều tỏa nhiệt (nghịch)';\r
      }\r
    } else {\r
      xi2 = 0;\r
      summary = 'Thêm chất xúc tác → Tăng đều v_t, v_n; không làm chuyển dịch cân bằng';\r
    }\r
\r
    for (const s of list) {\r
      s.cEq2 =\r
        s.side === 'reactant'\r
          ? Math.max(0.05, s.cJump - s.coeff * xi2)\r
          : Math.max(0.05, s.cJump + s.coeff * xi2);\r
    }\r
\r
    const peak = Math.max(\r
      2.0,\r
      ...list.flatMap((s) => [s.c0, s.cEq1, s.cJump, s.cEq2])\r
    );\r
\r
    return {\r
      speciesList: list,\r
      maxConc: Math.ceil(peak * 1.15 * 2) / 2,\r
      shiftSummary: summary,\r
    };\r
  }, [reactants, products, enthalpySign, disturbance, theme.colors]);\r
\r
  const evalConc = (s: InternalSpecies, t: number): number => {\r
    const k1 = 2.6;\r
    const k2 = 2.1;\r
    if (t < t1) {\r
      return s.cEq1 + (s.c0 - s.cEq1) * Math.exp(-k1 * t);\r
    }\r
    return s.cEq2 + (s.cJump - s.cEq2) * Math.exp(-k2 * (t - t1));\r
  };\r
\r
  // Reaction Latex string\r
  const formatSide = (items: EquilibriumSpeciesConfig[]) =>\r
    items\r
      .map((item) => \`\${item.coeff > 1 ? item.coeff : ''}\${item.labelLatex}\`)\r
      .join(' + ');\r
  const eqLatex = \`\${formatSide(reactants)} \\\\rightleftharpoons \${formatSide(products)}\\\\quad (\\\\Delta_r H \${enthalpySign === 'exothermic' ? '< 0' : '> 0'})\`;\r
\r
  // Layout coordinates\r
  const barsBox = {x: 42, y: 108, w: 300, h: height - 196};\r
  const plotLeft = showMoleBars ? 426 : 106;\r
  const plotRight = width - 48;\r
  const plotTop = 112;\r
  const plotBottom = height - 86;\r
  const plotW = plotRight - plotLeft;\r
\r
  const toX = (t: number) => mapDomainToSvg(t, [0, maxTimeSec], [plotLeft, plotRight]);\r
  const toY = (c: number) => mapDomainToSvg(c, [0, maxConc], [plotBottom, plotTop]);\r
\r
  const curves = useMemo(() => {\r
    const preSamples = 48;\r
    const postSamples = 64;\r
    return speciesList.map((s) => {\r
      const pts: string[] = [];\r
      for (let i = 0; i <= preSamples; i++) {\r
        const t = ((t1 - 1e-4) * i) / preSamples;\r
        pts.push(\`\${toX(t).toFixed(1)},\${toY(evalConc(s, t)).toFixed(1)}\`);\r
      }\r
      for (let i = 0; i <= postSamples; i++) {\r
        const t = t1 + ((maxTimeSec - t1) * i) / postSamples;\r
        pts.push(\`\${toX(t).toFixed(1)},\${toY(evalConc(s, t)).toFixed(1)}\`);\r
      }\r
      return {species: s, polyline: pts.join(' ')};\r
    });\r
  }, [speciesList, t1, maxTimeSec, plotLeft, plotRight, plotTop, plotBottom, maxConc]);\r
\r
  const cTicks = useMemo(() => niceTickValues([0, maxConc], 5), [maxConc]);\r
  const tTicks = useMemo(() => niceTickValues([0, maxTimeSec], 5), [maxTimeSec]);\r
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
      {/* Top Reaction + Le Chatelier Banner */}\r
      <g transform="translate(42, 18)">\r
        <rect\r
          x={0}\r
          y={0}\r
          width={width - 84}\r
          height={showLeChatelierBanner ? 72 : 44}\r
          rx={12}\r
          fill={theme.colors.surfaceOverlay}\r
          stroke={theme.colors.border}\r
          strokeWidth={1.6}\r
        />\r
        <SvgLatex\r
          latex={eqLatex}\r
          x={(width - 84) / 2}\r
          y={22}\r
          fontSize={22}\r
          color={theme.colors.textPrimary}\r
          boxWidth={width - 140}\r
        />\r
        {showLeChatelierBanner && (\r
          <text\r
            x={(width - 84) / 2}\r
            y={56}\r
            textAnchor="middle"\r
            fontSize={16}\r
            fontWeight={700}\r
            fill={theme.colors.accent}\r
            fontFamily={theme.typography.fontFamily}\r
          >\r
            {shiftSummary}\r
          </text>\r
        )}\r
      </g>\r
\r
      {/* Left Panel: Live Concentration / Mole Bars */}\r
      {showMoleBars && (\r
        <g>\r
          <rect\r
            x={barsBox.x}\r
            y={barsBox.y}\r
            width={barsBox.w}\r
            height={barsBox.h}\r
            rx={14}\r
            fill={theme.colors.surface}\r
            stroke={theme.colors.border}\r
            strokeWidth={1.8}\r
          />\r
          <text\r
            x={barsBox.x + barsBox.w / 2}\r
            y={barsBox.y + 30}\r
            textAnchor="middle"\r
            fontSize={16}\r
            fontWeight={700}\r
            fill={theme.colors.textSecondary}\r
          >\r
            Nồng độ tức thời (M)\r
          </text>\r
\r
          {speciesList.map((s, idx) => {\r
            const conc = evalConc(s, tNow);\r
            const barAreaLeft = barsBox.x + 28;\r
            const barAreaW = barsBox.w - 56;\r
            const colW = barAreaW / speciesList.length;\r
            const barW = Math.min(54, colW * 0.58);\r
            const bx = barAreaLeft + colW * (idx + 0.5) - barW / 2;\r
            const baseBottom = barsBox.y + barsBox.h - 58;\r
            const maxBarH = barsBox.h - 126;\r
            const bh = Math.max(4, (conc / maxConc) * maxBarH);\r
            return (\r
              <g key={\`bar-\${s.id}\`}>\r
                <rect\r
                  x={bx}\r
                  y={baseBottom - bh}\r
                  width={barW}\r
                  height={bh}\r
                  rx={6}\r
                  fill={s.color}\r
                  fillOpacity={0.85}\r
                />\r
                <text\r
                  x={bx + barW / 2}\r
                  y={baseBottom - bh - 10}\r
                  textAnchor="middle"\r
                  fontSize={14}\r
                  fontWeight={700}\r
                  fill={theme.colors.textPrimary}\r
                >\r
                  {conc.toFixed(2)}\r
                </text>\r
                <SvgLatex\r
                  latex={s.labelLatex}\r
                  x={bx + barW / 2}\r
                  y={baseBottom + 24}\r
                  fontSize={18}\r
                  color={s.color}\r
                />\r
              </g>\r
            );\r
          })}\r
\r
          <line\r
            x1={barsBox.x + 22}\r
            y1={barsBox.y + barsBox.h - 58}\r
            x2={barsBox.x + barsBox.w - 22}\r
            y2={barsBox.y + barsBox.h - 58}\r
            stroke={theme.colors.axis}\r
            strokeWidth={2}\r
          />\r
        </g>\r
      )}\r
\r
      {/* Right Panel: C_M(t) Plot */}\r
      <g>\r
        {cTicks.map((cv) => (\r
          <g key={\`cg-\${cv}\`}>\r
            <line\r
              x1={plotLeft}\r
              y1={toY(cv)}\r
              x2={plotRight}\r
              y2={toY(cv)}\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.2}\r
            />\r
            <SvgLatex\r
              latex={cv.toFixed(1)}\r
              x={plotLeft - 14}\r
              y={toY(cv)}\r
              fontSize={16}\r
              color={theme.colors.textMuted}\r
              anchor="end"\r
            />\r
          </g>\r
        ))}\r
\r
        {tTicks.map((tv) => (\r
          <g key={\`tg-\${tv}\`}>\r
            <line\r
              x1={toX(tv)}\r
              y1={plotTop}\r
              x2={toX(tv)}\r
              y2={plotBottom}\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.2}\r
            />\r
            <SvgLatex\r
              latex={String(tv)}\r
              x={toX(tv)}\r
              y={plotBottom + 23}\r
              fontSize={16}\r
              color={theme.colors.textMuted}\r
            />\r
          </g>\r
        ))}\r
\r
        {/* Disturbance vertical marker t1 */}\r
        <line\r
          x1={toX(t1)}\r
          y1={plotTop}\r
          x2={toX(t1)}\r
          y2={plotBottom}\r
          stroke={theme.colors.danger}\r
          strokeWidth={2.2}\r
          strokeDasharray="6 5"\r
        />\r
        <SvgLatex\r
          latex="t_1\\,(\\text{Nhiễu loạn})"\r
          x={toX(t1) + 8}\r
          y={plotTop + 16}\r
          fontSize={15}\r
          color={theme.colors.danger}\r
          anchor="start"\r
          boxWidth={170}\r
          halo={halo}\r
        />\r
\r
        {/* Equilibrium Phase Shading */}\r
        <text\r
          x={(plotLeft + toX(t1)) / 2}\r
          y={plotTop + 16}\r
          textAnchor="middle"\r
          fontSize={13}\r
          fontWeight={600}\r
          fill={theme.colors.textMuted}\r
        >\r
          Cân bằng 1 (v_t = v_n)\r
        </text>\r
        <text\r
          x={(toX(t1) + plotRight) / 2}\r
          y={plotTop + 16}\r
          textAnchor="middle"\r
          fontSize={13}\r
          fontWeight={600}\r
          fill={theme.colors.textMuted}\r
        >\r
          Chuyển dịch → Cân bằng 2\r
        </text>\r
\r
        {/* Concentration curves */}\r
        {curves.map(({species, polyline}) => (\r
          <g key={\`curve-\${species.id}\`}>\r
            <polyline\r
              points={polyline}\r
              fill="none"\r
              stroke={species.color}\r
              strokeWidth={3.4}\r
              strokeLinecap="round"\r
              strokeLinejoin="round"\r
            />\r
            <SvgLatex\r
              latex={\`[\${species.labelLatex}]\`}\r
              x={plotRight - 8}\r
              y={toY(species.cEq2) - 14}\r
              fontSize={16}\r
              color={species.color}\r
              anchor="end"\r
              halo={halo}\r
            />\r
          </g>\r
        ))}\r
\r
        {/* Live time cursor & synced dots */}\r
        <line\r
          x1={toX(tNow)}\r
          y1={plotTop + 26}\r
          x2={toX(tNow)}\r
          y2={plotBottom}\r
          stroke={theme.colors.textSecondary}\r
          strokeWidth={1.6}\r
          strokeDasharray="3 3"\r
        />\r
        {speciesList.map((s) => (\r
          <circle\r
            key={\`dot-\${s.id}\`}\r
            cx={toX(tNow)}\r
            cy={toY(evalConc(s, tNow))}\r
            r={6.5}\r
            fill={s.color}\r
            stroke={theme.colors.background}\r
            strokeWidth={2}\r
          />\r
        ))}\r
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
          y2={plotTop - 12}\r
          stroke={theme.colors.axis}\r
          strokeWidth={2.5}\r
        />\r
        <polygon\r
          points={\`\${plotLeft},\${plotTop - 20} \${plotLeft - 5.5},\${plotTop - 7} \${plotLeft + 5.5},\${plotTop - 7}\`}\r
          fill={theme.colors.axis}\r
        />\r
\r
        <SvgLatex\r
          latex="t\\,(\\text{s})"\r
          x={(plotLeft + plotRight) / 2}\r
          y={plotBottom + 52}\r
          fontSize={19}\r
          color={theme.colors.textPrimary}\r
        />\r
        <SvgLatex\r
          latex="C_M\\,(\\text{mol/L})"\r
          x={plotLeft - 12}\r
          y={plotTop - 18}\r
          fontSize={18}\r
          color={theme.colors.textPrimary}\r
          anchor="end"\r
        />\r
      </g>\r
    </svg>\r
  );\r
};\r
`;export{e as default};