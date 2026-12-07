var e=`import React, {useMemo} from 'react';\r
import {interpolate, random} from 'remotion';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useSvgId, useVideoTheme} from '@lib/core';\r
\r
export interface GalvanicElectrodeConfig {\r
  metal: string;\r
  ion: string;\r
  standardPotential: number;\r
  color?: string;\r
}\r
\r
export interface ElectrochemicalCellProps {\r
  cellType?: 'galvanic' | 'electrolysis';\r
  anode?: GalvanicElectrodeConfig;\r
  cathode?: GalvanicElectrodeConfig;\r
  saltBridge?: string;\r
  showElectronFlow?: boolean;\r
  showVoltmeter?: boolean;\r
  /** Electrolysis mode props */\r
  electrolyteFormula?: string;\r
  currentAmps?: number;\r
  molarMassA?: number;\r
  valenceN?: number;\r
  anodeReaction?: string;\r
  cathodeReaction?: string;\r
  anodeGas?: boolean;\r
  cathodeGas?: boolean;\r
  seed?: string;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const ElectrochemicalCell: React.FC<ElectrochemicalCellProps> = ({\r
  cellType = 'galvanic',\r
  anode = {metal: 'Zn', ion: 'Zn^{2+}', standardPotential: -0.76, color: '#94a3b8'},\r
  cathode = {metal: 'Cu', ion: 'Cu^{2+}', standardPotential: 0.34, color: '#d97706'},\r
  saltBridge = 'KCl',\r
  showElectronFlow = true,\r
  showVoltmeter = true,\r
  electrolyteFormula = '\\\\text{CuSO}_4\\\\text{ (dd)}',\r
  currentAmps = 5.0,\r
  molarMassA = 64,\r
  valenceN = 2,\r
  anodeReaction = '2\\\\text{H}_2\\\\text{O} \\\\to \\\\text{O}_2\\\\uparrow + 4\\\\text{H}^+ + 4e',\r
  cathodeReaction = '\\\\text{Cu}^{2+} + 2e \\\\to \\\\text{Cu}',\r
  anodeGas = true,\r
  cathodeGas = false,\r
  seed = 'electrochem',\r
  delayFrames = 0,\r
  width = 1040,\r
  height = 640,\r
  ariaLabel = 'Electrochemical galvanic or Faraday electrolysis cell',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const tankClipId = useSvgId('echem-clip');\r
\r
  const t = Math.max(0, frame - delayFrames) / fps;\r
  const reactionProg = interpolate(frame - delayFrames, [10, 100], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
\r
  const bubbles = useMemo(() => {\r
    const out: Array<{xOff: number; phase: number; speed: number; r: number}> = [];\r
    for (let i = 0; i < 12; i++) {\r
      out.push({\r
        xOff: (random(\`\${seed}-gx-\${i}\`) - 0.5) * 32,\r
        phase: random(\`\${seed}-gp-\${i}\`),\r
        speed: 0.4 + 0.4 * random(\`\${seed}-gs-\${i}\`),\r
        r: 3 + 3.5 * random(\`\${seed}-gr-\${i}\`),\r
      });\r
    }\r
    return out;\r
  }, [seed]);\r
\r
  if (cellType === 'galvanic') {\r
    const eCell = cathode.standardPotential - anode.standardPotential;\r
    const leftBeakerX = 115;\r
    const rightBeakerX = 635;\r
    const beakerW = 290;\r
    const beakerTop = 275;\r
    const beakerBottom = 520;\r
    const liqTop = 328;\r
\r
    const anodeCenterX = leftBeakerX + 100;\r
    const cathodeCenterX = rightBeakerX + 190;\r
    const wireY = 122;\r
\r
    // Anode corrodes (thins), cathode accumulates metal plating\r
    const anodeW = 32 - 8 * reactionProg;\r
    const cathodeW = 32 + 10 * reactionProg;\r
\r
    return (\r
      <svg\r
        width={width}\r
        height={height}\r
        viewBox={\`0 0 \${width} \${height}\`}\r
        aria-label={ariaLabel}\r
        style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.typography.fontFamily, ...style}}\r
      >\r
        {/* Top external circuit wire & voltmeter */}\r
        <polyline\r
          points={\`\${anodeCenterX},230 \${anodeCenterX},\${wireY} \${cathodeCenterX},\${wireY} \${cathodeCenterX},230\`}\r
          fill="none"\r
          stroke={theme.colors.textSecondary}\r
          strokeWidth={4}\r
          strokeLinejoin="round"\r
        />\r
\r
        {/* Animated electron stream from Anode (-) to Cathode (+) */}\r
        {showElectronFlow &&\r
          Array.from({length: 6}, (_, idx) => {\r
            const u = ((idx / 6) + t * 0.28) % 1;\r
            const ex = anodeCenterX + u * (cathodeCenterX - anodeCenterX);\r
            return (\r
              <g key={\`el-\${idx}\`}>\r
                <circle cx={ex} cy={wireY} r={6.5} fill={theme.colors.warning} />\r
                <text\r
                  x={ex}\r
                  y={wireY - 14}\r
                  textAnchor="middle"\r
                  fontSize={13}\r
                  fontWeight={700}\r
                  fill={theme.colors.warning}\r
                  fontFamily={theme.typography.fontFamily}\r
                >\r
                  e⁻\r
                </text>\r
              </g>\r
            );\r
          })}\r
\r
        {showVoltmeter && (\r
          <g transform={\`translate(\${width / 2}, \${wireY})\`}>\r
            <circle cx={0} cy={0} r={46} fill={theme.colors.surfaceOverlay} stroke={theme.colors.accent} strokeWidth={3.2} />\r
            <SvgLatex\r
              latex={\`\${eCell.toFixed(2)}\\\\,\\\\text{V}\`}\r
              x={0}\r
              y={-6}\r
              fontSize={19}\r
              color={theme.colors.accent}\r
            />\r
            <text\r
              x={0}\r
              y={22}\r
              textAnchor="middle"\r
              fontSize={12}\r
              fontWeight={700}\r
              fill={theme.colors.textMuted}\r
              fontFamily={theme.typography.fontFamily}\r
            >\r
              VOLTMETER\r
            </text>\r
          </g>\r
        )}\r
\r
        {/* Salt bridge U-tube between beakers */}\r
        <path\r
          d={\`M \${leftBeakerX + beakerW - 64} 382 L \${leftBeakerX + beakerW - 64} 232 Q \${leftBeakerX + beakerW - 64} 198 \${leftBeakerX + beakerW - 30} 198 L \${rightBeakerX + 30} 198 Q \${rightBeakerX + 64} 198 \${rightBeakerX + 64} 232 L \${rightBeakerX + 64} 382\`}\r
          fill="none"\r
          stroke={theme.colors.surfaceElevated}\r
          strokeWidth={26}\r
          strokeLinecap="round"\r
        />\r
        <path\r
          d={\`M \${leftBeakerX + beakerW - 64} 382 L \${leftBeakerX + beakerW - 64} 232 Q \${leftBeakerX + beakerW - 64} 198 \${leftBeakerX + beakerW - 30} 198 L \${rightBeakerX + 30} 198 Q \${rightBeakerX + 64} 198 \${rightBeakerX + 64} 232 L \${rightBeakerX + 64} 382\`}\r
          fill="none"\r
          stroke={theme.colors.border}\r
          strokeWidth={28}\r
          strokeOpacity={0.35}\r
          strokeLinecap="round"\r
        />\r
        <SvgLatex\r
          latex={\`\\\\text{Cầu muối } \${saltBridge}\`}\r
          x={width / 2}\r
          y={198}\r
          fontSize={18}\r
          color={theme.colors.textPrimary}\r
          halo\r
        />\r
\r
        {/* Left Anode Half-Cell */}\r
        <rect x={leftBeakerX} y={liqTop} width={beakerW} height={beakerBottom - liqTop} fill={theme.colors.accent} fillOpacity={0.18} />\r
        <polyline\r
          points={\`\${leftBeakerX},\${beakerTop} \${leftBeakerX},\${beakerBottom} \${leftBeakerX + beakerW},\${beakerBottom} \${leftBeakerX + beakerW},\${beakerTop}\`}\r
          fill="none"\r
          stroke={theme.colors.textSecondary}\r
          strokeWidth={3.5}\r
        />\r
        <rect\r
          x={anodeCenterX - anodeW / 2}\r
          y={228}\r
          width={anodeW}\r
          height={240}\r
          rx={4}\r
          fill={anode.color ?? '#94a3b8'}\r
        />\r
        <SvgLatex latex={\`(-) \${anode.metal}\`} x={anodeCenterX - 38} y={248} fontSize={20} color={theme.colors.danger} halo />\r
        <SvgLatex latex={anode.ion} x={leftBeakerX + 185} y={428} fontSize={22} color={theme.colors.accent} />\r
\r
        {/* Right Cathode Half-Cell */}\r
        <rect x={rightBeakerX} y={liqTop} width={beakerW} height={beakerBottom - liqTop} fill="#0ea5e9" fillOpacity={0.22} />\r
        <polyline\r
          points={\`\${rightBeakerX},\${beakerTop} \${rightBeakerX},\${beakerBottom} \${rightBeakerX + beakerW},\${beakerBottom} \${rightBeakerX + beakerW},\${beakerTop}\`}\r
          fill="none"\r
          stroke={theme.colors.textSecondary}\r
          strokeWidth={3.5}\r
        />\r
        <rect\r
          x={cathodeCenterX - cathodeW / 2}\r
          y={228}\r
          width={cathodeW}\r
          height={240}\r
          rx={4}\r
          fill={cathode.color ?? '#d97706'}\r
        />\r
        <SvgLatex latex={\`(+) \${cathode.metal}\`} x={cathodeCenterX + 42} y={248} fontSize={20} color={theme.colors.success} halo />\r
        <SvgLatex latex={cathode.ion} x={rightBeakerX + 105} y={428} fontSize={22} color={theme.colors.warning} />\r
\r
        {/* Half-reactions footer */}\r
        <SvgLatex\r
          latex={\`\\\\text{Anode } (-):\\\\; \${anode.metal} \\\\to \${anode.ion} + ne\`}\r
          x={leftBeakerX + beakerW / 2}\r
          y={568}\r
          fontSize={21}\r
          color={theme.colors.danger}\r
        />\r
        <SvgLatex\r
          latex={\`\\\\text{Cathode } (+):\\\\; \${cathode.ion} + me \\\\to \${cathode.metal}\`}\r
          x={rightBeakerX + beakerW / 2}\r
          y={568}\r
          fontSize={21}\r
          color={theme.colors.success}\r
        />\r
      </svg>\r
    );\r
  }\r
\r
  // 'electrolysis': Single-tank electrolysis cell illustrating Faraday's Law\r
  const tankLeft = 220;\r
  const tankRight = width - 220;\r
  const tankW = tankRight - tankLeft;\r
  const tankTop = 215;\r
  const tankBottom = 485;\r
  const liqTop = 270;\r
  const anodeX = tankLeft + 150;\r
  const cathodeX = tankRight - 150;\r
  const faradayMass = (molarMassA * currentAmps * t) / (valenceN * 96500);\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label={ariaLabel}\r
      style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.typography.fontFamily, ...style}}\r
    >\r
      <defs>\r
        <clipPath id={tankClipId}>\r
          <rect x={tankLeft} y={liqTop} width={tankW} height={tankBottom - liqTop} />\r
        </clipPath>\r
      </defs>\r
\r
      {/* DC Power Source & Wires */}\r
      <polyline\r
        points={\`\${anodeX},215 \${anodeX},96 \${width / 2 - 22},96\`}\r
        fill="none"\r
        stroke={theme.colors.danger}\r
        strokeWidth={3.5}\r
      />\r
      <polyline\r
        points={\`\${cathodeX},215 \${cathodeX},96 \${width / 2 + 22},96\`}\r
        fill="none"\r
        stroke={theme.colors.accent}\r
        strokeWidth={3.5}\r
      />\r
      <line x1={width / 2 - 18} y1={72} x2={width / 2 - 18} y2={120} stroke={theme.colors.danger} strokeWidth={4.5} />\r
      <line x1={width / 2 + 18} y1={82} x2={width / 2 + 18} y2={110} stroke={theme.colors.accent} strokeWidth={7} />\r
      <SvgLatex latex="+" x={width / 2 - 36} y={72} fontSize={22} color={theme.colors.danger} />\r
      <SvgLatex latex="-" x={width / 2 + 36} y={72} fontSize={22} color={theme.colors.accent} />\r
\r
      {/* Tank solution */}\r
      <g clipPath={\`url(#\${tankClipId})\`}>\r
        <rect x={tankLeft} y={liqTop} width={tankW} height={tankBottom - liqTop} fill="#0ea5e9" fillOpacity={0.22} />\r
\r
        {/* Anode & Cathode bars inside solution */}\r
        <rect x={anodeX - 14} y={205} width={28} height={220} rx={4} fill={theme.colors.textMuted} />\r
        <rect\r
          x={cathodeX - 14 - 4 * reactionProg}\r
          y={205}\r
          width={28 + 8 * reactionProg}\r
          height={220}\r
          rx={4}\r
          fill={cathode.color ?? '#d97706'}\r
        />\r
\r
        {anodeGas &&\r
          bubbles.map((b, idx) => {\r
            const prog = (b.phase + t * b.speed) % 1;\r
            const by = 415 - prog * (415 - liqTop - 6);\r
            return (\r
              <circle\r
                key={\`ag-\${idx}\`}\r
                cx={anodeX + b.xOff}\r
                cy={by}\r
                r={b.r}\r
                fill={theme.colors.textPrimary}\r
                fillOpacity={0.45}\r
              />\r
            );\r
          })}\r
\r
        {cathodeGas &&\r
          bubbles.map((b, idx) => {\r
            const prog = (b.phase + t * b.speed) % 1;\r
            const by = 415 - prog * (415 - liqTop - 6);\r
            return (\r
              <circle\r
                key={\`cg-\${idx}\`}\r
                cx={cathodeX + b.xOff}\r
                cy={by}\r
                r={b.r}\r
                fill={theme.colors.textPrimary}\r
                fillOpacity={0.45}\r
              />\r
            );\r
          })}\r
      </g>\r
\r
      <polyline\r
        points={\`\${tankLeft},\${tankTop} \${tankLeft},\${tankBottom} \${tankRight},\${tankBottom} \${tankRight},\${tankTop}\`}\r
        fill="none"\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={4}\r
      />\r
\r
      <SvgLatex latex={electrolyteFormula} x={width / 2} y={448} fontSize={22} color={theme.colors.accent} halo />\r
      <SvgLatex latex={\`\\\\text{Anode } (+):\\\\; \${anodeReaction}\`} x={anodeX - 30} y={530} fontSize={18} color={theme.colors.danger} />\r
      <SvgLatex latex={\`\\\\text{Cathode } (-):\\\\; \${cathodeReaction}\`} x={cathodeX + 30} y={530} fontSize={18} color={theme.colors.success} />\r
\r
      {/* Faraday quantitative law HUD */}\r
      <g transform={\`translate(\${width / 2 - 310}, 562)\`}>\r
        <rect x={0} y={0} width={620} height={54} rx={10} fill={theme.colors.surfaceOverlay} stroke={theme.colors.border} strokeWidth={1.8} />\r
        <SvgLatex\r
          latex={\`m = \\\\frac{A I t}{n F} = \\\\frac{\${molarMassA} \\\\cdot \${currentAmps.toFixed(1)} \\\\cdot \${t.toFixed(1)}}{\${valenceN} \\\\cdot 96500} = \${(faradayMass * 1000).toFixed(2)}\\\\,\\\\text{mg}\`}\r
          x={310}\r
          y={27}\r
          fontSize={20}\r
          color={theme.colors.textPrimary}\r
        />\r
      </g>\r
    </svg>\r
  );\r
};\r
`;export{e as default};