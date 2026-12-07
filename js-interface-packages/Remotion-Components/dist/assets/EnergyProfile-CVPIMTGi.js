var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {\r
  computePolylineLength,\r
  mapDomainToSvg,\r
  MotionTimingProps,\r
  Point2D,\r
  SvgLatex,\r
  useSafeFrame,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export interface EnergyIntermediateStep {\r
  energy: number;\r
  peakBefore: number;\r
  label?: string;\r
}\r
\r
export interface EnergyProfileProps extends MotionTimingProps {\r
  reactantEnergy: number;\r
  activationPeak: number;\r
  productEnergy: number;\r
  /** Optional catalyzed activation peak rendered as dashed comparison curve */\r
  catalystActivationPeak?: number;\r
  catalystLabel?: string;\r
  /** Optional intermediate valleys creating multi-step reaction coordinate profile */\r
  intermediates?: EnergyIntermediateStep[];\r
  unit?: string;\r
  width?: number;\r
  height?: number;\r
  /** @deprecated Use \`durationFrames\` instead. */\r
  drawDuration?: number;\r
  showLabels?: boolean;\r
  labels?: {\r
    yAxis?: string;\r
    xAxis?: string;\r
    reactants?: string;\r
    products?: string;\r
  };\r
  curveColor?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const buildMultiNodeCurve = (\r
  nodes: Array<{u: number; e: number}>,\r
  toX: (u: number) => number,\r
  toY: (e: number) => number\r
): {pathData: string; length: number} => {\r
  const samples = 120;\r
  const pts: Point2D[] = [];\r
  for (let i = 0; i <= samples; i++) {\r
    const u = i / samples;\r
    // Piecewise cosine-eased interpolation between stationary points & transition peaks\r
    let segIdx = 0;\r
    while (segIdx < nodes.length - 2 && u > nodes[segIdx + 1].u) {\r
      segIdx++;\r
    }\r
    const n0 = nodes[segIdx];\r
    const n1 = nodes[segIdx + 1];\r
    const localU =\r
      n1.u > n0.u ? Math.max(0, Math.min(1, (u - n0.u) / (n1.u - n0.u))) : 0;\r
    const ease = 0.5 - 0.5 * Math.cos(Math.PI * localU);\r
    const e = n0.e + (n1.e - n0.e) * ease;\r
    pts.push({x: toX(u), y: toY(e)});\r
  }\r
  const pathData = pts\r
    .map((pt, idx) => \`\${idx === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`)\r
    .join(' ');\r
  return {pathData, length: computePolylineLength(pts)};\r
};\r
\r
export const EnergyProfile: React.FC<EnergyProfileProps> = ({\r
  reactantEnergy,\r
  activationPeak,\r
  productEnergy,\r
  catalystActivationPeak,\r
  catalystLabel = 'E_a\\'',\r
  intermediates,\r
  unit = 'kJ/mol',\r
  width = 960,\r
  height = 640,\r
  durationFrames,\r
  drawDuration = 45,\r
  showLabels = true,\r
  labels,\r
  delayFrames = 0,\r
  curveColor,\r
  style,\r
}) => {\r
  const resolvedDuration = durationFrames ?? drawDuration;\r
  const theme = useVideoTheme();\r
  const resolvedCurveColor = curveColor ?? theme.colors.accent;\r
  const resolvedLabels = {\r
    yAxis: labels?.yAxis ?? 'Potential Energy',\r
    xAxis: labels?.xAxis ?? 'Reaction Coordinate',\r
    reactants: labels?.reactants ?? 'Reactants',\r
    products: labels?.products ?? 'Products',\r
  };\r
  const labelFontSize = Math.round(theme.typography.bodySize * 0.786);\r
  const frame = useSafeFrame();\r
\r
  const padLeft = 120;\r
  const padRight = 70;\r
  const padTop = 76;\r
  const padBottom = 90;\r
\r
  const extraEnergies = [\r
    reactantEnergy,\r
    activationPeak,\r
    productEnergy,\r
    ...(catalystActivationPeak !== undefined ? [catalystActivationPeak] : []),\r
    ...(intermediates?.flatMap((s) => [s.energy, s.peakBefore]) ?? []),\r
  ];\r
  const minE = Math.min(...extraEnergies) - 20;\r
  const maxE = Math.max(...extraEnergies) + 22;\r
\r
  const toX = (u: number) => mapDomainToSvg(u, [0, 1], [padLeft, width - padRight]);\r
  const toY = (e: number) => mapDomainToSvg(e, [minE, maxE], [height - padBottom, padTop]);\r
\r
  const {pathData, length, peakX, peakY, catPath, intermediateMarkers} = useMemo(() => {\r
    const hasIntermediates = Boolean(intermediates && intermediates.length > 0);\r
    if (!hasIntermediates) {\r
      const pts: Point2D[] = [];\r
      const samples = 100;\r
      const peakCenter = 0.48;\r
      const sigma = 0.14;\r
\r
      for (let i = 0; i <= samples; i++) {\r
        const u = i / samples;\r
        const sigmoid = 1 / (1 + Math.exp(-(u - peakCenter) / 0.08));\r
        const base = reactantEnergy + (productEnergy - reactantEnergy) * sigmoid;\r
        const baseAtPeak = reactantEnergy + (productEnergy - reactantEnergy) * 0.5;\r
        const bumpHeight = activationPeak - baseAtPeak;\r
        const bump = bumpHeight * Math.exp(-Math.pow((u - peakCenter) / sigma, 2));\r
        pts.push({x: toX(u), y: toY(base + bump)});\r
      }\r
\r
      const d = pts\r
        .map((pt, idx) => \`\${idx === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`)\r
        .join(' ');\r
\r
      let catD: string | null = null;\r
      if (catalystActivationPeak !== undefined) {\r
        const cPts: Point2D[] = [];\r
        for (let i = 0; i <= samples; i++) {\r
          const u = i / samples;\r
          const sigmoid = 1 / (1 + Math.exp(-(u - peakCenter) / 0.08));\r
          const base = reactantEnergy + (productEnergy - reactantEnergy) * sigmoid;\r
          const baseAtPeak = reactantEnergy + (productEnergy - reactantEnergy) * 0.5;\r
          const bumpHeight = catalystActivationPeak - baseAtPeak;\r
          const bump = bumpHeight * Math.exp(-Math.pow((u - peakCenter) / sigma, 2));\r
          cPts.push({x: toX(u), y: toY(base + bump)});\r
        }\r
        catD = cPts\r
          .map((pt, idx) => \`\${idx === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`)\r
          .join(' ');\r
      }\r
\r
      return {\r
        pathData: d,\r
        length: computePolylineLength(pts),\r
        peakX: toX(peakCenter),\r
        peakY: toY(activationPeak),\r
        catPath: catD,\r
        intermediateMarkers: [] as Array<{x: number; y: number; label: string}>,\r
      };\r
    }\r
\r
    // Build multi-step reaction path nodes\r
    const stepCount = intermediates!.length + 1;\r
    const nodes: Array<{u: number; e: number}> = [{u: 0, e: reactantEnergy}, {u: 0.12, e: reactantEnergy}];\r
    const markers: Array<{x: number; y: number; label: string}> = [];\r
    const spanU = 0.76;\r
    const segSpan = spanU / stepCount;\r
\r
    intermediates!.forEach((item, idx) => {\r
      const peakU = 0.12 + idx * segSpan + segSpan * 0.45;\r
      const valleyU = 0.12 + (idx + 1) * segSpan;\r
      nodes.push({u: peakU, e: item.peakBefore});\r
      nodes.push({u: valleyU, e: item.energy});\r
      markers.push({\r
        x: toX(valleyU),\r
        y: toY(item.energy),\r
        label: item.label ?? \`I_\${idx + 1}\`,\r
      });\r
    });\r
\r
    const lastPeakU = 0.12 + (stepCount - 1) * segSpan + segSpan * 0.45;\r
    nodes.push({u: lastPeakU, e: activationPeak});\r
    nodes.push({u: 0.88, e: productEnergy});\r
    nodes.push({u: 1.0, e: productEnergy});\r
\r
    const built = buildMultiNodeCurve(nodes, toX, toY);\r
    let catBuiltPath: string | null = null;\r
    if (catalystActivationPeak !== undefined) {\r
      const catNodes = nodes.map((nd, nIdx) =>\r
        nIdx === nodes.length - 3 ? {...nd, e: catalystActivationPeak} : nd\r
      );\r
      catBuiltPath = buildMultiNodeCurve(catNodes, toX, toY).pathData;\r
    }\r
\r
    return {\r
      pathData: built.pathData,\r
      length: built.length,\r
      peakX: toX(lastPeakU),\r
      peakY: toY(activationPeak),\r
      catPath: catBuiltPath,\r
      intermediateMarkers: markers,\r
    };\r
  }, [\r
    reactantEnergy,\r
    activationPeak,\r
    productEnergy,\r
    catalystActivationPeak,\r
    intermediates,\r
    width,\r
    height,\r
    minE,\r
    maxE,\r
  ]);\r
\r
  const localFrame = frame - delayFrames;\r
  const curveProgress =\r
    resolvedDuration > 0\r
      ? interpolate(localFrame, [0, resolvedDuration], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : localFrame >= 0\r
        ? 1\r
        : 0;\r
\r
  const labelOpacity = interpolate(localFrame, [resolvedDuration, resolvedDuration + 16], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
\r
  const yR = toY(reactantEnergy);\r
  const yP = toY(productEnergy);\r
  const xStart = toX(0);\r
  const xEnd = toX(1);\r
  const deltaH = productEnergy - reactantEnergy;\r
  const eaVal = activationPeak - reactantEnergy;\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label="Reaction energy profile diagram"\r
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      {/* Axes */}\r
      <line\r
        x1={padLeft}\r
        y1={padTop - 20}\r
        x2={padLeft}\r
        y2={height - padBottom}\r
        stroke={theme.colors.axis}\r
        strokeWidth={3}\r
      />\r
      <line\r
        x1={padLeft}\r
        y1={height - padBottom}\r
        x2={width - padRight + 20}\r
        y2={height - padBottom}\r
        stroke={theme.colors.axis}\r
        strokeWidth={3}\r
      />\r
\r
      <text\r
        x={padLeft - 14}\r
        y={padTop - 32}\r
        fontSize={labelFontSize}\r
        fontWeight={600}\r
        fontFamily={theme.typography.fontFamily}\r
        fill={theme.colors.textMuted}\r
        textAnchor="start"\r
      >\r
        {resolvedLabels.yAxis}\r
      </text>\r
      <text\r
        x={(xStart + xEnd) / 2}\r
        y={height - padBottom + 46}\r
        fontSize={labelFontSize}\r
        fontWeight={600}\r
        fontFamily={theme.typography.fontFamily}\r
        fill={theme.colors.textMuted}\r
        textAnchor="middle"\r
      >\r
        {resolvedLabels.xAxis}\r
      </text>\r
\r
      {/* Reference horizontal energy levels */}\r
      <line\r
        x1={xStart}\r
        y1={yR}\r
        x2={peakX + 60}\r
        y2={yR}\r
        stroke={theme.colors.textMuted}\r
        strokeWidth={2}\r
        strokeDasharray="6 6"\r
        opacity={labelOpacity}\r
      />\r
      <line\r
        x1={peakX - 40}\r
        y1={peakY}\r
        x2={peakX + 60}\r
        y2={peakY}\r
        stroke={theme.colors.textMuted}\r
        strokeWidth={2}\r
        strokeDasharray="6 6"\r
        opacity={labelOpacity}\r
      />\r
      <line\r
        x1={xStart + (xEnd - xStart) * 0.56}\r
        y1={yP}\r
        x2={xEnd}\r
        y2={yP}\r
        stroke={theme.colors.textMuted}\r
        strokeWidth={2}\r
        strokeDasharray="6 6"\r
        opacity={labelOpacity}\r
      />\r
\r
      {/* Catalyzed comparison pathway */}\r
      {catPath && (\r
        <path\r
          d={catPath}\r
          fill="none"\r
          stroke={theme.colors.success}\r
          strokeWidth={3.5}\r
          strokeDasharray="9 7"\r
          opacity={labelOpacity * 0.92}\r
        />\r
      )}\r
\r
      {/* Main Energy curve */}\r
      <path\r
        d={pathData}\r
        fill="none"\r
        stroke={resolvedCurveColor}\r
        strokeWidth={5}\r
        strokeLinecap="round"\r
        strokeDasharray={length}\r
        strokeDashoffset={length * (1 - curveProgress)}\r
      />\r
\r
      {/* Intermediate markers */}\r
      {intermediateMarkers.map((im, iIdx) => (\r
        <g key={\`im-\${iIdx}\`} opacity={labelOpacity}>\r
          <circle cx={im.x} cy={im.y} r={5.5} fill={theme.colors.warning} />\r
          <SvgLatex\r
            latex={im.label}\r
            x={im.x}\r
            y={im.y + 24}\r
            fontSize={20}\r
            color={theme.colors.warning}\r
            halo\r
          />\r
        </g>\r
      ))}\r
\r
      {/* Ea and Delta H annotations */}\r
      {showLabels && (\r
        <g opacity={labelOpacity}>\r
          {/* Ea vertical indicator */}\r
          <line\r
            x1={peakX + 36}\r
            y1={peakY}\r
            x2={peakX + 36}\r
            y2={yR}\r
            stroke={theme.colors.warning}\r
            strokeWidth={2.5}\r
          />\r
          <SvgLatex\r
            latex={\`E_a = \${eaVal.toFixed(0)}\\\\;\\\\text{\${unit}}\`}\r
            x={peakX + 48}\r
            y={(peakY + yR) / 2}\r
            fontSize={21}\r
            color={theme.colors.warning}\r
            anchor="start"\r
            halo\r
          />\r
\r
          {catalystActivationPeak !== undefined && (\r
            <g>\r
              <line\r
                x1={peakX - 32}\r
                y1={toY(catalystActivationPeak)}\r
                x2={peakX - 32}\r
                y2={yR}\r
                stroke={theme.colors.success}\r
                strokeWidth={2.4}\r
              />\r
              <SvgLatex\r
                latex={\`\${catalystLabel} = \${(catalystActivationPeak - reactantEnergy).toFixed(0)}\`}\r
                x={peakX - 42}\r
                y={(toY(catalystActivationPeak) + yR) / 2}\r
                fontSize={20}\r
                color={theme.colors.success}\r
                anchor="end"\r
                halo\r
              />\r
            </g>\r
          )}\r
\r
          {/* Delta H vertical indicator */}\r
          <line\r
            x1={xEnd - 44}\r
            y1={yR}\r
            x2={xEnd - 44}\r
            y2={yP}\r
            stroke={deltaH < 0 ? theme.colors.danger : theme.colors.accent}\r
            strokeWidth={2.5}\r
          />\r
          <SvgLatex\r
            latex={\`\\\\Delta H = \${deltaH >= 0 ? '+' : ''}\${deltaH.toFixed(0)}\\\\;\\\\text{\${unit}}\`}\r
            x={xEnd - 58}\r
            y={(yR + yP) / 2}\r
            fontSize={21}\r
            color={deltaH < 0 ? theme.colors.danger : theme.colors.accent}\r
            anchor="end"\r
            halo\r
          />\r
\r
          <text\r
            x={xStart + 20}\r
            y={yR - 18}\r
            fontSize={labelFontSize}\r
            fontWeight={600}\r
            fontFamily={theme.typography.fontFamily}\r
            fill={theme.colors.textPrimary}\r
            textAnchor="start"\r
          >\r
            {resolvedLabels.reactants}\r
          </text>\r
          <text\r
            x={xEnd - 16}\r
            y={yP - 18}\r
            fontSize={labelFontSize}\r
            fontWeight={600}\r
            fontFamily={theme.typography.fontFamily}\r
            fill={theme.colors.textPrimary}\r
            textAnchor="end"\r
          >\r
            {resolvedLabels.products}\r
          </text>\r
        </g>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};