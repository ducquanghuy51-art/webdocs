var e=`import React, {useMemo} from 'react';\r
import {interpolateColors} from 'remotion';\r
import {mapDomainToSvg, niceTickValues, SvgLatex, useSafeFrame, useSafeVideoConfig, useSvgId, useVideoTheme} from '@lib/core';\r
\r
export interface TitrationBenchProps {\r
  analyteFormula?: string;\r
  titrantFormula?: string;\r
  analyteVolumeMl?: number;\r
  analyteMolarity?: number;\r
  titrantMolarity?: number;\r
  mode?: 'strong-acid-strong-base' | 'weak-acid-strong-base';\r
  pKa?: number;\r
  indicator?: 'phenolphthalein' | 'methyl-orange' | 'bromothymol-blue';\r
  volumeAddedAt?: number | ((t: number) => number);\r
  width?: number;\r
  height?: number;\r
  delayFrames?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const computeTitrationPh = (\r
  vb: number,\r
  va: number,\r
  ca: number,\r
  cb: number,\r
  mode: 'strong-acid-strong-base' | 'weak-acid-strong-base',\r
  pKa: number\r
): number => {\r
  const kw = 1e-14;\r
  const vTot = Math.max(1e-6, va + Math.max(0, vb));\r
  const cNa = (cb * Math.max(0, vb)) / vTot;\r
  const cAcid = (ca * va) / vTot;\r
\r
  if (mode === 'strong-acid-strong-base') {\r
    const delta = cAcid - cNa;\r
    const hPlus = 0.5 * (delta + Math.sqrt(delta * delta + 4 * kw));\r
    return Math.max(0, Math.min(14, -Math.log10(Math.max(1e-14, hPlus))));\r
  }\r
\r
  // Exact charge balance for weak monoprotic acid HA + strong base NaOH via deterministic bisection\r
  const ka = Math.pow(10, -pKa);\r
  let lo = 0;\r
  let hi = 14;\r
  for (let i = 0; i < 28; i++) {\r
    const mid = 0.5 * (lo + hi);\r
    const h = Math.pow(10, -mid);\r
    const f = h + cNa - kw / h - (cAcid * ka) / (ka + h);\r
    if (f > 0) {\r
      lo = mid;\r
    } else {\r
      hi = mid;\r
    }\r
  }\r
  return 0.5 * (lo + hi);\r
};\r
\r
const getIndicatorColors = (\r
  indicator: 'phenolphthalein' | 'methyl-orange' | 'bromothymol-blue',\r
  ph: number\r
): {color: string; range: [number, number]; label: string} => {\r
  if (indicator === 'methyl-orange') {\r
    return {\r
      color: interpolateColors(ph, [3.1, 4.4], ['#ef4444', '#facc15']),\r
      range: [3.1, 4.4],\r
      label: 'Methyl da cam (3.1–4.4)',\r
    };\r
  }\r
  if (indicator === 'bromothymol-blue') {\r
    return {\r
      color: interpolateColors(ph, [6.0, 7.6], ['#facc15', '#2563eb']),\r
      range: [6.0, 7.6],\r
      label: 'Bromothymol xanh (6.0–7.6)',\r
    };\r
  }\r
  return {\r
    color: interpolateColors(ph, [8.2, 10.0], ['#bae6fd', '#ec4899']),\r
    range: [8.2, 10.0],\r
    label: 'Phenolphtalein (8.2–10.0)',\r
  };\r
};\r
\r
export const TitrationBench: React.FC<TitrationBenchProps> = ({\r
  analyteFormula = '\\\\text{HCl}',\r
  titrantFormula = '\\\\text{NaOH}',\r
  analyteVolumeMl = 25,\r
  analyteMolarity = 0.1,\r
  titrantMolarity = 0.1,\r
  mode = 'strong-acid-strong-base',\r
  pKa = 4.76,\r
  indicator = 'phenolphthalein',\r
  volumeAddedAt = (t) => Math.min(45, t * 11),\r
  width = 1080,\r
  height = 640,\r
  delayFrames = 0,\r
  ariaLabel = 'Acid-base titration bench and pH curve simulation',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const flaskClipId = useSvgId('flask-clip');\r
\r
  const t = Math.max(0, frame - delayFrames) / fps;\r
  const maxVol = Math.max(30, ((analyteVolumeMl * analyteMolarity) / Math.max(0.01, titrantMolarity)) * 1.8);\r
  const vAdded = Math.max(\r
    0,\r
    Math.min(maxVol, typeof volumeAddedAt === 'function' ? volumeAddedAt(t) : volumeAddedAt)\r
  );\r
\r
  const vEq = (analyteVolumeMl * analyteMolarity) / Math.max(0.01, titrantMolarity);\r
  const phEq = computeTitrationPh(vEq, analyteVolumeMl, analyteMolarity, titrantMolarity, mode, pKa);\r
  const curPh = computeTitrationPh(vAdded, analyteVolumeMl, analyteMolarity, titrantMolarity, mode, pKa);\r
  const indInfo = getIndicatorColors(indicator, curPh);\r
\r
  // Burette & Erlenmeyer flask layout (left panel)\r
  const benchCx = 230;\r
  const bTop = 64;\r
  const bBottom = 266;\r
  const bFillRatio = Math.max(0.08, 1 - vAdded / maxVol);\r
  const bLiquidTop = bBottom - (bBottom - bTop - 16) * bFillRatio;\r
  const dropPhase = (t * 2.4) % 1;\r
  const isDripping = typeof volumeAddedAt === 'function' && vAdded < maxVol - 0.1;\r
\r
  // Titration plot layout (right panel)\r
  const plotLeft = 490;\r
  const plotRight = width - 58;\r
  const plotTop = 76;\r
  const plotBottom = height - 92;\r
\r
  const toX = (v: number) => mapDomainToSvg(v, [0, maxVol], [plotLeft, plotRight]);\r
  const toY = (p: number) => mapDomainToSvg(p, [0, 14], [plotBottom, plotTop]);\r
\r
  const {curvePts, eqX, eqY, xTicks} = useMemo(() => {\r
    const pts: string[] = [];\r
    const steps = 110;\r
    for (let i = 0; i <= steps; i++) {\r
      const v = (maxVol * i) / steps;\r
      const p = computeTitrationPh(v, analyteVolumeMl, analyteMolarity, titrantMolarity, mode, pKa);\r
      pts.push(\`\${toX(v).toFixed(1)},\${toY(p).toFixed(1)}\`);\r
    }\r
    return {\r
      curvePts: pts,\r
      eqX: toX(vEq),\r
      eqY: toY(phEq),\r
      xTicks: niceTickValues([0, maxVol], 5),\r
    };\r
  }, [maxVol, analyteVolumeMl, analyteMolarity, titrantMolarity, mode, pKa, vEq, phEq]);\r
\r
  const curDotX = toX(vAdded);\r
  const curDotY = toY(curPh);\r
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
        <clipPath id={flaskClipId}>\r
          <path d={\`M \${benchCx - 22} 335 L \${benchCx - 22} 388 L \${benchCx - 92} 510 Q \${benchCx - 98} 524 \${benchCx - 80} 524 L \${benchCx + 80} 524 Q \${benchCx + 98} 524 \${benchCx + 92} 510 L \${benchCx + 22} 388 L \${benchCx + 22} 335 Z\`} />\r
        </clipPath>\r
      </defs>\r
\r
      {/* Stand rod & clamp */}\r
      <rect x={82} y={56} width={12} height={496} rx={4} fill={theme.colors.surfaceElevated} stroke={theme.colors.border} strokeWidth={1.6} />\r
      <rect x={58} y={548} width={250} height={16} rx={5} fill={theme.colors.surfaceElevated} stroke={theme.colors.border} strokeWidth={1.6} />\r
      <line x1={94} y1={142} x2={benchCx - 16} y2={142} stroke={theme.colors.textMuted} strokeWidth={6} />\r
\r
      {/* Burette glass tube + titrant */}\r
      <rect\r
        x={benchCx - 15}\r
        y={bLiquidTop}\r
        width={30}\r
        height={bBottom - bLiquidTop}\r
        fill={theme.colors.accent}\r
        fillOpacity={0.35}\r
      />\r
      <rect\r
        x={benchCx - 15}\r
        y={bTop}\r
        width={30}\r
        height={bBottom - bTop}\r
        fill="none"\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={3}\r
        rx={3}\r
      />\r
      {[0.2, 0.4, 0.6, 0.8].map((r) => (\r
        <line\r
          key={\`bt-\${r}\`}\r
          x1={benchCx - 14}\r
          y1={bTop + (bBottom - bTop) * r}\r
          x2={benchCx - 2}\r
          y2={bTop + (bBottom - bTop) * r}\r
          stroke={theme.colors.textMuted}\r
          strokeWidth={1.6}\r
        />\r
      ))}\r
      {/* Stopcock & nozzle */}\r
      <polygon\r
        points={\`\${benchCx - 10},\${bBottom} \${benchCx + 10},\${bBottom} \${benchCx + 3},\${bBottom + 44} \${benchCx - 3},\${bBottom + 44}\`}\r
        fill="none"\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={2.5}\r
      />\r
      <rect x={benchCx - 22} y={bBottom + 14} width={44} height={9} rx={3} fill={theme.colors.warning} />\r
      <SvgLatex\r
        latex={titrantFormula}\r
        x={benchCx + 42}\r
        y={104}\r
        fontSize={21}\r
        color={theme.colors.accent}\r
        anchor="start"\r
      />\r
\r
      {/* Falling titrant drop */}\r
      {isDripping && (\r
        <circle\r
          cx={benchCx}\r
          cy={bBottom + 48 + dropPhase * 92}\r
          r={4.2}\r
          fill={theme.colors.accent}\r
        />\r
      )}\r
\r
      {/* Erlenmeyer Flask liquid + glass outline */}\r
      <g clipPath={\`url(#\${flaskClipId})\`}>\r
        <rect\r
          x={benchCx - 100}\r
          y={442 - Math.min(34, (vAdded / maxVol) * 34)}\r
          width={200}\r
          height={120}\r
          fill={indInfo.color}\r
          fillOpacity={0.78}\r
        />\r
      </g>\r
      <path\r
        d={\`M \${benchCx - 28} 325 L \${benchCx - 22} 335 L \${benchCx - 22} 388 L \${benchCx - 92} 510 Q \${benchCx - 98} 524 \${benchCx - 80} 524 L \${benchCx + 80} 524 Q \${benchCx + 98} 524 \${benchCx + 92} 510 L \${benchCx + 22} 388 L \${benchCx + 22} 335 L \${benchCx + 28} 325\`}\r
        fill="none"\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={3.6}\r
        strokeLinejoin="round"\r
        strokeLinecap="round"\r
      />\r
      <SvgLatex\r
        latex={analyteFormula}\r
        x={benchCx}\r
        y={484}\r
        fontSize={22}\r
        color={theme.colors.textPrimary}\r
        halo\r
      />\r
\r
      {/* Live readout HUD */}\r
      <g transform="translate(52, 574)">\r
        <rect x={0} y={0} width={356} height={46} rx={10} fill={theme.colors.surfaceOverlay} stroke={theme.colors.border} strokeWidth={1.6} />\r
        <SvgLatex\r
          latex={\`V = \${vAdded.toFixed(1)}\\\\,\\\\text{mL},\\\\;\\\\; \\\\text{pH} = \${curPh.toFixed(2)}\`}\r
          x={178}\r
          y={23}\r
          fontSize={20}\r
          color={theme.colors.textPrimary}\r
        />\r
      </g>\r
\r
      {/* Right panel: pH = f(V) titration curve */}\r
      <rect\r
        x={plotLeft}\r
        y={toY(indInfo.range[1])}\r
        width={plotRight - plotLeft}\r
        height={toY(indInfo.range[0]) - toY(indInfo.range[1])}\r
        fill={theme.colors.warning}\r
        fillOpacity={0.12}\r
      />\r
      <text\r
        x={plotRight - 8}\r
        y={toY(indInfo.range[1]) + 18}\r
        textAnchor="end"\r
        fontSize={13}\r
        fontWeight={600}\r
        fill={theme.colors.warning}\r
        fontFamily={theme.typography.fontFamily}\r
      >\r
        {indInfo.label}\r
      </text>\r
\r
      {/* pH grid lines (pH 7 neutral) */}\r
      {[2, 4, 7, 10, 12].map((pv) => (\r
        <g key={\`phg-\${pv}\`}>\r
          <line\r
            x1={plotLeft}\r
            y1={toY(pv)}\r
            x2={plotRight}\r
            y2={toY(pv)}\r
            stroke={pv === 7 ? theme.colors.border : theme.colors.borderSubtle}\r
            strokeWidth={pv === 7 ? 1.8 : 1.2}\r
            strokeDasharray="5 5"\r
          />\r
          <SvgLatex latex={\`\${pv}\`} x={plotLeft - 22} y={toY(pv)} fontSize={16} color={theme.colors.textMuted} />\r
        </g>\r
      ))}\r
\r
      {xTicks.map((tv) => (\r
        <g key={\`vt-\${tv}\`}>\r
          <line x1={toX(tv)} y1={plotBottom} x2={toX(tv)} y2={plotBottom + 7} stroke={theme.colors.axis} strokeWidth={2} />\r
          <SvgLatex latex={\`\${tv}\`} x={toX(tv)} y={plotBottom + 24} fontSize={16} color={theme.colors.textMuted} />\r
        </g>\r
      ))}\r
\r
      {/* Axes */}\r
      <line x1={plotLeft} y1={plotBottom} x2={plotRight + 16} y2={plotBottom} stroke={theme.colors.axis} strokeWidth={2.6} />\r
      <line x1={plotLeft} y1={plotBottom} x2={plotLeft} y2={plotTop - 16} stroke={theme.colors.axis} strokeWidth={2.6} />\r
      <SvgLatex latex="\\text{pH}" x={plotLeft - 26} y={plotTop - 22} fontSize={20} color={theme.colors.textPrimary} />\r
      <SvgLatex latex="V_{\\text{NaOH}}\\,(\\text{mL})" x={(plotLeft + plotRight) / 2} y={plotBottom + 52} fontSize={19} color={theme.colors.textPrimary} />\r
\r
      {/* Titration curve */}\r
      <polyline\r
        points={curvePts.join(' ')}\r
        fill="none"\r
        stroke={theme.colors.accent}\r
        strokeWidth={3.8}\r
        strokeLinecap="round"\r
        strokeLinejoin="round"\r
      />\r
\r
      {/* Equivalence point crosshair */}\r
      <line x1={eqX} y1={plotBottom} x2={eqX} y2={eqY} stroke={theme.colors.success} strokeWidth={1.6} strokeDasharray="5 5" />\r
      <circle cx={eqX} cy={eqY} r={6} fill={theme.colors.success} />\r
      <SvgLatex\r
        latex={\`E(\${vEq.toFixed(1)};\\\\,\${phEq.toFixed(1)})\`}\r
        x={eqX + 54}\r
        y={eqY - 16}\r
        fontSize={17}\r
        color={theme.colors.success}\r
        halo\r
      />\r
\r
      {/* Live synced point */}\r
      <circle\r
        cx={curDotX}\r
        cy={curDotY}\r
        r={8.5}\r
        fill={indInfo.color}\r
        stroke={theme.colors.textPrimary}\r
        strokeWidth={2.5}\r
      />\r
    </svg>\r
  );\r
};\r
`;export{e as default};