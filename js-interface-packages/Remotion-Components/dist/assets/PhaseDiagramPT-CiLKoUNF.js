var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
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
export interface PhaseStatePoint {\r
  /** Pressure in atm */\r
  p: number;\r
  /** Temperature in Kelvin */\r
  t: number;\r
  /** Optional LaTeX state label (e.g. 'A', 'B') */\r
  label?: string;\r
}\r
\r
export interface PhaseDiagramPTProps {\r
  substance?: 'H2O' | 'CO2' | 'custom';\r
  triplePoint?: {t: number; p: number; label?: string};\r
  criticalPoint?: {t: number; p: number; label?: string};\r
  solidLiquidSlope?: 'negative' | 'positive';\r
  tDomain?: [number, number];\r
  pDomain?: [number, number];\r
  showRegions?: boolean;\r
  showSpecialPoints?: boolean;\r
  showReferenceLine1Atm?: boolean;\r
  stateTrajectory?: PhaseStatePoint[];\r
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
interface SubstancePreset {\r
  formulaLatex: string;\r
  tDomain: [number, number];\r
  pDomain: [number, number];\r
  triple: {t: number; p: number};\r
  critical: {t: number; p: number};\r
  /** Visual solid-liquid top endpoint temperature at top of pDomain */\r
  meltTopT: number;\r
  /** Mid-point on vapor-liquid curve (e.g. normal boiling point) */\r
  vaporMid?: {t: number; p: number};\r
  slope: 'negative' | 'positive';\r
  noteLatex: string;\r
  pTicks: number[];\r
}\r
\r
const PRESETS: Record<'H2O' | 'CO2' | 'custom', SubstancePreset> = {\r
  H2O: {\r
    formulaLatex: '\\\\text{H}_2\\\\text{O}',\r
    tDomain: [190, 720],\r
    pDomain: [0.001, 500],\r
    triple: {t: 273.16, p: 0.006},\r
    critical: {t: 647.1, p: 217.7},\r
    meltTopT: 248,\r
    vaporMid: {t: 373.15, p: 1.0},\r
    slope: 'negative',\r
    noteLatex: '\\\\text{Nước: Đường nóng chảy nghiêng trái } (dp/dT < 0)',\r
    pTicks: [0.001, 0.01, 0.1, 1, 10, 100],\r
  },\r
  CO2: {\r
    formulaLatex: '\\\\text{CO}_2',\r
    tDomain: [150, 350],\r
    pDomain: [0.2, 160],\r
    triple: {t: 216.6, p: 5.11},\r
    critical: {t: 304.1, p: 72.8},\r
    meltTopT: 238,\r
    vaporMid: {t: 255, p: 21},\r
    slope: 'positive',\r
    noteLatex: '\\\\text{CO}_2\\\\text{: } 1\\\\text{ atm thấp hơn điểm ba} \\\\rightarrow \\\\text{Thăng hoa trực tiếp}',\r
    pTicks: [0.5, 1, 5, 20, 100],\r
  },\r
  custom: {\r
    formulaLatex: '\\\\text{Chất X}',\r
    tDomain: [150, 550],\r
    pDomain: [0.01, 200],\r
    triple: {t: 260, p: 0.5},\r
    critical: {t: 470, p: 80},\r
    meltTopT: 286,\r
    vaporMid: {t: 350, p: 10},\r
    slope: 'positive',\r
    noteLatex: '\\\\text{Giản đồ pha } p\\\\text{--}T \\\\text{ tổng quát}',\r
    pTicks: [0.01, 0.1, 1, 10, 100],\r
  },\r
};\r
\r
const formatPressureTick = (p: number): string => {\r
  if (p >= 1) return String(p);\r
  if (p >= 0.01) return String(p);\r
  return '10^{-3}';\r
};\r
\r
export const PhaseDiagramPT: React.FC<PhaseDiagramPTProps> = ({\r
  substance = 'H2O',\r
  triplePoint,\r
  criticalPoint,\r
  solidLiquidSlope,\r
  tDomain,\r
  pDomain,\r
  showRegions = true,\r
  showSpecialPoints = true,\r
  showReferenceLine1Atm = true,\r
  stateTrajectory,\r
  animateTracer = true,\r
  cyclePeriodSec,\r
  cyclePeriodSeconds,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1040,\r
  height = 640,\r
  ariaLabel = 'Pressure-temperature phase diagram',\r
  style,\r
}) => {\r
  const effCyclePeriodSec = cyclePeriodSec ?? cyclePeriodSeconds ?? 4;\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const clipId = useSvgId('phase-clip');\r
\r
  const preset = PRESETS[substance];\r
  const effTDomain = tDomain ?? preset.tDomain;\r
  const effPDomain = pDomain ?? preset.pDomain;\r
  const triple = triplePoint ?? preset.triple;\r
  const critical = criticalPoint ?? preset.critical;\r
  const slope = solidLiquidSlope ?? preset.slope;\r
  const meltTopT =\r
    substance === 'custom'\r
      ? slope === 'negative'\r
        ? triple.t - 28\r
        : triple.t + 28\r
      : preset.meltTopT;\r
\r
  const padLeft = 112;\r
  const padRight = 54;\r
  const padTop = 76;\r
  const padBottom = 86;\r
  const plotW = width - padLeft - padRight;\r
  const plotH = height - padTop - padBottom;\r
\r
  const logMin = Math.log10(Math.max(1e-6, effPDomain[0]));\r
  const logMax = Math.log10(Math.max(1e-5, effPDomain[1]));\r
\r
  const toX = (tempK: number) => mapDomainToSvg(tempK, effTDomain, [padLeft, padLeft + plotW]);\r
  const toY = (pressAtm: number) => {\r
    const lp = Math.log10(Math.max(effPDomain[0] * 0.5, pressAtm));\r
    return mapDomainToSvg(lp, [logMin, logMax], [padTop + plotH, padTop]);\r
  };\r
\r
  const revealProgress = interpolate(frame - delayFrames, [0, 26], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
\r
  const {\r
    sublimationPts,\r
    vaporizationPts,\r
    meltingPts,\r
    solidRegionD,\r
    liquidRegionD,\r
    gasRegionD,\r
    supercriticalRect,\r
    tTicks,\r
  } = useMemo(() => {\r
    const subLeftT = effTDomain[0];\r
    const subLeftP = Math.max(effPDomain[0], triple.p * 0.08);\r
    const subPts: Point2D[] = [];\r
    const subSteps = 28;\r
    for (let i = 0; i <= subSteps; i++) {\r
      const u = i / subSteps;\r
      const tVal = subLeftT + (triple.t - subLeftT) * u;\r
      // Smooth Clausius-Clapeyron interpolation in log(P) vs u\r
      const lp =\r
        Math.log10(subLeftP) +\r
        (Math.log10(triple.p) - Math.log10(subLeftP)) * Math.pow(u, 1.15);\r
      subPts.push({x: toX(tVal), y: toY(Math.pow(10, lp))});\r
    }\r
\r
    const vapPts: Point2D[] = [];\r
    const vapSteps = 42;\r
    const lpTr = Math.log10(triple.p);\r
    const lpCr = Math.log10(critical.p);\r
    const mid = preset.vaporMid;\r
    for (let i = 0; i <= vapSteps; i++) {\r
      const u = i / vapSteps;\r
      const tVal = triple.t + (critical.t - triple.t) * u;\r
      let lp: number;\r
      if (mid && mid.t > triple.t && mid.t < critical.t) {\r
        // Quadratic Lagrange interpolation in log10(p) through (triple, mid, critical)\r
        const uMid = (mid.t - triple.t) / (critical.t - triple.t);\r
        const lpMid = Math.log10(mid.p);\r
        const l0 = ((u - uMid) * (u - 1)) / ((0 - uMid) * (0 - 1));\r
        const l1 = (u * (u - 1)) / (uMid * (uMid - 1));\r
        const l2 = (u * (u - uMid)) / ((1 - 0) * (1 - uMid));\r
        lp = lpTr * l0 + lpMid * l1 + lpCr * l2;\r
      } else {\r
        lp = lpTr + (lpCr - lpTr) * Math.pow(u, 0.85);\r
      }\r
      vapPts.push({x: toX(tVal), y: toY(Math.pow(10, lp))});\r
    }\r
\r
    const meltPts: Point2D[] = [];\r
    const meltSteps = 24;\r
    const lpTop = logMax;\r
    for (let i = 0; i <= meltSteps; i++) {\r
      const u = i / meltSteps;\r
      const lp = lpTr + (lpTop - lpTr) * u;\r
      const tVal = triple.t + (meltTopT - triple.t) * Math.pow(u, 1.15);\r
      meltPts.push({x: toX(tVal), y: toY(Math.pow(10, lp))});\r
    }\r
\r
    const ptListToSegs = (pts: Point2D[]) =>\r
      pts.map((pt) => \`\${pt.x.toFixed(1)},\${pt.y.toFixed(1)}\`).join(' ');\r
\r
    const xLeft = padLeft;\r
    const xRight = padLeft + plotW;\r
    const yTop = padTop;\r
    const yBottom = padTop + plotH;\r
\r
    // Region polygons clipped inside plot area\r
    const solidD = [\r
      \`M \${xLeft} \${yTop}\`,\r
      \`L \${meltPts[meltPts.length - 1].x.toFixed(1)} \${yTop}\`,\r
      ...meltPts\r
        .slice()\r
        .reverse()\r
        .map((p) => \`L \${p.x.toFixed(1)} \${p.y.toFixed(1)}\`),\r
      ...subPts\r
        .slice()\r
        .reverse()\r
        .map((p) => \`L \${p.x.toFixed(1)} \${p.y.toFixed(1)}\`),\r
      \`L \${xLeft} \${yTop}\`,\r
      'Z',\r
    ].join(' ');\r
\r
    const critX = toX(critical.t);\r
    const critY = toY(critical.p);\r
\r
    const liquidD = [\r
      \`M \${meltPts[meltPts.length - 1].x.toFixed(1)} \${yTop}\`,\r
      \`L \${critX.toFixed(1)} \${yTop}\`,\r
      \`L \${critX.toFixed(1)} \${critY.toFixed(1)}\`,\r
      ...vapPts\r
        .slice()\r
        .reverse()\r
        .map((p) => \`L \${p.x.toFixed(1)} \${p.y.toFixed(1)}\`),\r
      ...meltPts.map((p) => \`L \${p.x.toFixed(1)} \${p.y.toFixed(1)}\`),\r
      'Z',\r
    ].join(' ');\r
\r
    const gasD = [\r
      \`M \${xLeft} \${yBottom}\`,\r
      \`L \${xLeft} \${subPts[0].y.toFixed(1)}\`,\r
      ...subPts.map((p) => \`L \${p.x.toFixed(1)} \${p.y.toFixed(1)}\`),\r
      ...vapPts.map((p) => \`L \${p.x.toFixed(1)} \${p.y.toFixed(1)}\`),\r
      \`L \${xRight} \${critY.toFixed(1)}\`,\r
      \`L \${xRight} \${yBottom}\`,\r
      'Z',\r
    ].join(' ');\r
\r
    void ptListToSegs;\r
\r
    return {\r
      sublimationPts: subPts,\r
      vaporizationPts: vapPts,\r
      meltingPts: meltPts,\r
      solidRegionD: solidD,\r
      liquidRegionD: liquidD,\r
      gasRegionD: gasD,\r
      supercriticalRect: {\r
        x: critX,\r
        y: yTop,\r
        w: Math.max(0, xRight - critX),\r
        h: Math.max(0, critY - yTop),\r
      },\r
      tTicks: niceTickValues(effTDomain, 6),\r
    };\r
  }, [effTDomain, effPDomain, triple, critical, meltTopT, preset.vaporMid, logMin, logMax, plotW, plotH]);\r
\r
  const toPolylineD = (pts: Point2D[]) =>\r
    pts.map((p, idx) => \`\${idx === 0 ? 'M' : 'L'} \${p.x.toFixed(1)} \${p.y.toFixed(1)}\`).join(' ');\r
\r
  const tripleSvg = {x: toX(triple.t), y: toY(triple.p)};\r
  const critSvg = {x: toX(critical.t), y: toY(critical.p)};\r
  const ref1AtmY = toY(1.0);\r
  const show1Atm =\r
    showReferenceLine1Atm && 1.0 >= effPDomain[0] && 1.0 <= effPDomain[1];\r
\r
  // Trajectory animation\r
  const trajSvgPts = useMemo(() => {\r
    if (!stateTrajectory || stateTrajectory.length === 0) return [];\r
    return stateTrajectory.map((st) => ({\r
      ...st,\r
      svg: {x: toX(st.t), y: toY(st.p)},\r
    }));\r
  }, [stateTrajectory, effTDomain, logMin, logMax]);\r
\r
  let tracerPos: Point2D | null = null;\r
  let tracerData: {t: number; p: number} | null = null;\r
  if (animateTracer && trajSvgPts.length >= 2) {\r
    const tSec = Math.max(0, frame - delayFrames) / fps;\r
    const progress =\r
      frame >= 90\r
        ? Math.min(1, (tSec / Math.max(0.5, effCyclePeriodSec)) % 1.0)\r
        : tSec / Math.max(0.5, effCyclePeriodSec);\r
    const clampedProg = Math.min(1, progress);\r
    const segCount = trajSvgPts.length - 1;\r
    const scaled = clampedProg * segCount;\r
    const segIdx = Math.min(segCount - 1, Math.floor(scaled));\r
    const localU = scaled - segIdx;\r
    const pA = trajSvgPts[segIdx];\r
    const pB = trajSvgPts[segIdx + 1];\r
    tracerPos = {\r
      x: pA.svg.x + (pB.svg.x - pA.svg.x) * localU,\r
      y: pA.svg.y + (pB.svg.y - pA.svg.y) * localU,\r
    };\r
    tracerData = {\r
      t: pA.t + (pB.t - pA.t) * localU,\r
      p: Math.pow(\r
        10,\r
        Math.log10(pA.p) + (Math.log10(pB.p) - Math.log10(pA.p)) * localU\r
      ),\r
    };\r
  } else if (trajSvgPts.length === 1) {\r
    tracerPos = trajSvgPts[0].svg;\r
    tracerData = {t: trajSvgPts[0].t, p: trajSvgPts[0].p};\r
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
      <defs>\r
        <clipPath id={clipId}>\r
          <rect x={padLeft} y={padTop} width={plotW} height={plotH} />\r
        </clipPath>\r
      </defs>\r
\r
      {/* Title & Substance Banner */}\r
      <g transform={\`translate(\${padLeft}, 20)\`}>\r
        <rect\r
          x={0}\r
          y={0}\r
          width={plotW}\r
          height={42}\r
          rx={10}\r
          fill={theme.colors.surfaceOverlay}\r
          stroke={theme.colors.border}\r
          strokeWidth={1.5}\r
        />\r
        <SvgLatex\r
          latex={\`\\\\text{Giản đồ pha } (p - T)\\\\text{ của } \${preset.formulaLatex}\`}\r
          x={18}\r
          y={21}\r
          fontSize={20}\r
          color={theme.colors.textPrimary}\r
          anchor="start"\r
          boxWidth={360}\r
        />\r
        <SvgLatex\r
          latex={preset.noteLatex}\r
          x={plotW - 16}\r
          y={21}\r
          fontSize={15}\r
          color={theme.colors.accent}\r
          anchor="end"\r
          boxWidth={Math.max(240, plotW - 386)}\r
        />\r
      </g>\r
\r
      {/* Clipped Phase Regions & Curves */}\r
      <g clipPath={\`url(#\${clipId})\`}>\r
        {showRegions && (\r
          <g>\r
            <path\r
              d={solidRegionD}\r
              fill={theme.colors.seriesPalette[1] ?? theme.colors.accent}\r
              fillOpacity={0.14}\r
            />\r
            <path d={liquidRegionD} fill={theme.colors.accent} fillOpacity={0.16} />\r
            <path d={gasRegionD} fill={theme.colors.warning} fillOpacity={0.12} />\r
            {supercriticalRect.w > 8 && supercriticalRect.h > 8 && (\r
              <rect\r
                x={supercriticalRect.x}\r
                y={supercriticalRect.y}\r
                width={supercriticalRect.w}\r
                height={supercriticalRect.h}\r
                fill={theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent}\r
                fillOpacity={0.16}\r
              />\r
            )}\r
          </g>\r
        )}\r
\r
        {/* Grid lines */}\r
        {tTicks.map((tv) => (\r
          <line\r
            key={\`gx-\${tv}\`}\r
            x1={toX(tv)}\r
            y1={padTop}\r
            x2={toX(tv)}\r
            y2={padTop + plotH}\r
            stroke={theme.colors.grid}\r
            strokeWidth={1.2}\r
          />\r
        ))}\r
        {preset.pTicks.map((pv) => {\r
          if (pv < effPDomain[0] || pv > effPDomain[1]) return null;\r
          return (\r
            <line\r
              key={\`gy-\${pv}\`}\r
              x1={padLeft}\r
              y1={toY(pv)}\r
              x2={padLeft + plotW}\r
              y2={toY(pv)}\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.2}\r
            />\r
          );\r
        })}\r
\r
        {/* Normal 1 atm reference line */}\r
        {show1Atm && (\r
          <g>\r
            <line\r
              x1={padLeft}\r
              y1={ref1AtmY}\r
              x2={padLeft + plotW}\r
              y2={ref1AtmY}\r
              stroke={theme.colors.success}\r
              strokeWidth={1.8}\r
              strokeDasharray="7 5"\r
              opacity={0.75}\r
            />\r
            <text\r
              x={padLeft + plotW - 12}\r
              y={ref1AtmY - 8}\r
              textAnchor="end"\r
              fontSize={14}\r
              fontWeight={700}\r
              fill={theme.colors.success}\r
              fontFamily={theme.typography.fontFamily}\r
            >\r
              p = 1 atm\r
            </text>\r
          </g>\r
        )}\r
\r
        {/* Supercritical dashed guide lines from Critical point C */}\r
        <line\r
          x1={critSvg.x}\r
          y1={critSvg.y}\r
          x2={critSvg.x}\r
          y2={padTop}\r
          stroke={theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent}\r
          strokeWidth={1.8}\r
          strokeDasharray="5 5"\r
        />\r
        <line\r
          x1={critSvg.x}\r
          y1={critSvg.y}\r
          x2={padLeft + plotW}\r
          y2={critSvg.y}\r
          stroke={theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent}\r
          strokeWidth={1.8}\r
          strokeDasharray="5 5"\r
        />\r
\r
        {/* Phase boundary curves */}\r
        <g opacity={0.25 + 0.75 * revealProgress}>\r
          <path\r
            d={toPolylineD(sublimationPts)}\r
            fill="none"\r
            stroke={theme.colors.seriesPalette[1] ?? theme.colors.accent}\r
            strokeWidth={3.6}\r
            strokeLinecap="round"\r
          />\r
          <path\r
            d={toPolylineD(vaporizationPts)}\r
            fill="none"\r
            stroke={theme.colors.warning}\r
            strokeWidth={3.8}\r
            strokeLinecap="round"\r
          />\r
          <path\r
            d={toPolylineD(meltingPts)}\r
            fill="none"\r
            stroke={theme.colors.accent}\r
            strokeWidth={3.8}\r
            strokeLinecap="round"\r
          />\r
        </g>\r
\r
        {/* Region labels */}\r
        {showRegions && (\r
          <g>\r
            <text\r
              x={padLeft + (tripleSvg.x - padLeft) * 0.48}\r
              y={padTop + plotH * 0.36}\r
              textAnchor="middle"\r
              fontSize={22}\r
              fontWeight={700}\r
              fill={theme.colors.textPrimary}\r
              fontFamily={theme.typography.fontFamily}\r
            >\r
              RẮN (Solid)\r
            </text>\r
            <text\r
              x={(tripleSvg.x + critSvg.x) * 0.46}\r
              y={padTop + plotH * 0.28}\r
              textAnchor="middle"\r
              fontSize={22}\r
              fontWeight={700}\r
              fill={theme.colors.accent}\r
              fontFamily={theme.typography.fontFamily}\r
            >\r
              LỎNG (Liquid)\r
            </text>\r
            <text\r
              x={padLeft + plotW * 0.64}\r
              y={padTop + plotH * 0.76}\r
              textAnchor="middle"\r
              fontSize={22}\r
              fontWeight={700}\r
              fill={theme.colors.warning}\r
              fontFamily={theme.typography.fontFamily}\r
            >\r
              KHÍ / HƠI (Gas)\r
            </text>\r
            {supercriticalRect.w > 90 && supercriticalRect.h > 45 && (\r
              <text\r
                x={critSvg.x + supercriticalRect.w * 0.5}\r
                y={padTop + supercriticalRect.h * 0.52}\r
                textAnchor="middle"\r
                fontSize={16}\r
                fontWeight={700}\r
                fill={theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent}\r
                fontFamily={theme.typography.fontFamily}\r
              >\r
                Siêu tới hạn\r
              </text>\r
            )}\r
          </g>\r
        )}\r
\r
        {/* Trajectory path & points */}\r
        {trajSvgPts.length >= 2 && (\r
          <path\r
            d={toPolylineD(trajSvgPts.map((pt) => pt.svg))}\r
            fill="none"\r
            stroke={theme.colors.danger}\r
            strokeWidth={2.8}\r
            strokeDasharray="6 4"\r
          />\r
        )}\r
        {trajSvgPts.map((st, idx) => (\r
          <g key={\`traj-\${idx}\`}>\r
            <circle\r
              cx={st.svg.x}\r
              cy={st.svg.y}\r
              r={5.5}\r
              fill={theme.colors.danger}\r
              stroke={theme.colors.background}\r
              strokeWidth={2}\r
            />\r
            {st.label && (\r
              <SvgLatex\r
                latex={st.label}\r
                x={st.svg.x + 14}\r
                y={st.svg.y - 16}\r
                fontSize={18}\r
                color={theme.colors.danger}\r
                halo={halo}\r
              />\r
            )}\r
          </g>\r
        ))}\r
\r
        {/* Special points: Triple point O & Critical point C */}\r
        {showSpecialPoints && (\r
          <g>\r
            <circle\r
              cx={tripleSvg.x}\r
              cy={tripleSvg.y}\r
              r={7.5}\r
              fill={theme.colors.success}\r
              stroke={theme.colors.background}\r
              strokeWidth={2.5}\r
            />\r
            <SvgLatex\r
              latex={\r
                triplePoint?.label ??\r
                \`O\\\\,(\\\\text{Điểm ba}: \${triple.t.toFixed(1)}\\\\text{ K},\\\\,\${triple.p}\\\\text{ atm})\`\r
              }\r
              x={tripleSvg.x + 14}\r
              y={tripleSvg.y + 22}\r
              fontSize={16}\r
              color={theme.colors.success}\r
              anchor="start"\r
              boxWidth={300}\r
              halo={halo}\r
            />\r
\r
            <circle\r
              cx={critSvg.x}\r
              cy={critSvg.y}\r
              r={7.5}\r
              fill={theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent}\r
              stroke={theme.colors.background}\r
              strokeWidth={2.5}\r
            />\r
            <SvgLatex\r
              latex={\r
                criticalPoint?.label ??\r
                \`C\\\\,(\\\\text{Tới hạn}: \${critical.t.toFixed(0)}\\\\text{ K},\\\\,\${critical.p}\\\\text{ atm})\`\r
              }\r
              x={critSvg.x - 14}\r
              y={critSvg.y - 22}\r
              fontSize={16}\r
              color={theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent}\r
              anchor="end"\r
              boxWidth={280}\r
              halo={halo}\r
            />\r
          </g>\r
        )}\r
\r
        {/* Animated state tracer dot */}\r
        {tracerPos && (\r
          <circle\r
            cx={tracerPos.x}\r
            cy={tracerPos.y}\r
            r={8.5}\r
            fill={theme.colors.warning}\r
            stroke={theme.colors.textPrimary}\r
            strokeWidth={2.5}\r
          />\r
        )}\r
      </g>\r
\r
      {/* Plot box border & axes */}\r
      <line\r
        x1={padLeft}\r
        y1={padTop + plotH}\r
        x2={padLeft + plotW + 14}\r
        y2={padTop + plotH}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.6}\r
      />\r
      <polygon\r
        points={\`\${padLeft + plotW + 24},\${padTop + plotH} \${padLeft + plotW + 10},\${padTop + plotH - 6} \${padLeft + plotW + 10},\${padTop + plotH + 6}\`}\r
        fill={theme.colors.axis}\r
      />\r
      <line\r
        x1={padLeft}\r
        y1={padTop + plotH}\r
        x2={padLeft}\r
        y2={padTop - 12}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.6}\r
      />\r
      <polygon\r
        points={\`\${padLeft},\${padTop - 22} \${padLeft - 6},\${padTop - 8} \${padLeft + 6},\${padTop - 8}\`}\r
        fill={theme.colors.axis}\r
      />\r
\r
      {/* Axis ticks & labels */}\r
      {tTicks.map((tv) => (\r
        <g key={\`tx-\${tv}\`}>\r
          <line\r
            x1={toX(tv)}\r
            y1={padTop + plotH}\r
            x2={toX(tv)}\r
            y2={padTop + plotH + 7}\r
            stroke={theme.colors.axis}\r
            strokeWidth={2}\r
          />\r
          <SvgLatex\r
            latex={String(tv)}\r
            x={toX(tv)}\r
            y={padTop + plotH + 24}\r
            fontSize={16}\r
            color={theme.colors.textMuted}\r
          />\r
        </g>\r
      ))}\r
      {preset.pTicks.map((pv) => {\r
        if (pv < effPDomain[0] || pv > effPDomain[1]) return null;\r
        return (\r
          <g key={\`py-\${pv}\`}>\r
            <line\r
              x1={padLeft - 7}\r
              y1={toY(pv)}\r
              x2={padLeft}\r
              y2={toY(pv)}\r
              stroke={theme.colors.axis}\r
              strokeWidth={2}\r
            />\r
            <SvgLatex\r
              latex={formatPressureTick(pv)}\r
              x={padLeft - 14}\r
              y={toY(pv)}\r
              fontSize={16}\r
              color={theme.colors.textMuted}\r
              anchor="end"\r
            />\r
          </g>\r
        );\r
      })}\r
\r
      <SvgLatex\r
        latex="T\\,(\\text{K})"\r
        x={padLeft + plotW / 2}\r
        y={padTop + plotH + 54}\r
        fontSize={20}\r
        color={theme.colors.textPrimary}\r
      />\r
      <SvgLatex\r
        latex="p\\,(\\text{atm})"\r
        x={padLeft - 14}\r
        y={padTop - 18}\r
        fontSize={20}\r
        color={theme.colors.textPrimary}\r
        anchor="end"\r
      />\r
\r
      {/* Live Tracer HUD if trajectory exists */}\r
      {tracerData && (\r
        <g transform={\`translate(\${padLeft + 16}, \${padTop + 14})\`}>\r
          <rect\r
            x={0}\r
            y={0}\r
            width={250}\r
            height={36}\r
            rx={8}\r
            fill={theme.colors.surfaceOverlay}\r
            stroke={theme.colors.border}\r
            strokeWidth={1.4}\r
          />\r
          <SvgLatex\r
            latex={\`T = \${tracerData.t.toFixed(0)}\\\\text{ K},\\\\; p = \${tracerData.p < 0.1 ? tracerData.p.toFixed(3) : tracerData.p.toFixed(2)}\\\\text{ atm}\`}\r
            x={125}\r
            y={18}\r
            fontSize={16}\r
            color={theme.colors.textPrimary}\r
            boxWidth={236}\r
          />\r
        </g>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};