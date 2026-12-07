var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, SvgLatex, useSafeFrame, useSvgId, useVideoTheme} from '@lib/core';\r
\r
export interface VennSetInput {\r
  id: string;\r
  label: string;\r
  color?: string;\r
}\r
\r
export type VennHighlightRegion =\r
  | 'A'\r
  | 'B'\r
  | 'C'\r
  | 'A_AND_B'\r
  | 'A_OR_B'\r
  | 'A_MINUS_B'\r
  | 'B_MINUS_A'\r
  | 'A_AND_B_AND_C'\r
  | 'ALL';\r
\r
export interface VennDiagramProps extends MotionTimingProps {\r
  sets: VennSetInput[];\r
  highlightRegion?: VennHighlightRegion;\r
  regionLabels?: Record<string, string>;\r
  universeLabel?: string;\r
  width?: number;\r
  height?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
export const VennDiagram: React.FC<VennDiagramProps> = ({\r
  sets,\r
  highlightRegion,\r
  regionLabels = {},\r
  universeLabel = '\\\\Omega',\r
  width = 840,\r
  height = 540,\r
  delayFrames = 0,\r
  durationFrames = 28,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const clipA = useSvgId('venn-clip-a');\r
  const clipB = useSvgId('venn-clip-b');\r
  const clipC = useSvgId('venn-clip-c');\r
  const maskMinusB = useSvgId('venn-mask-minus-b');\r
  const maskMinusA = useSvgId('venn-mask-minus-a');\r
\r
  const localFrame = frame - delayFrames;\r
  const progress =\r
    durationFrames > 0\r
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : localFrame >= 0\r
        ? 1\r
        : 0;\r
\r
  const isThree = sets.length >= 3;\r
  const cx = width / 2;\r
  const cy = height / 2 + 10;\r
  const r = isThree ? Math.min(width, height) * 0.24 : Math.min(width, height) * 0.28;\r
\r
  const circleCenters = isThree\r
    ? [\r
        {x: cx - r * 0.56, y: cy - r * 0.34},\r
        {x: cx + r * 0.56, y: cy - r * 0.34},\r
        {x: cx, y: cy + r * 0.56},\r
      ]\r
    : [\r
        {x: cx - r * 0.58, y: cy},\r
        {x: cx + r * 0.58, y: cy},\r
      ];\r
\r
  const defaultColors = [theme.colors.accent, theme.colors.warning, theme.colors.success];\r
  const resolvedSets = sets.slice(0, 3).map((s, idx) => ({\r
    ...s,\r
    color: s.color ?? defaultColors[idx],\r
    center: circleCenters[idx],\r
  }));\r
\r
  const renderHighlight = () => {\r
    if (!highlightRegion || resolvedSets.length < 2) {\r
      return null;\r
    }\r
    const cA = resolvedSets[0].center;\r
    const cB = resolvedSets[1].center;\r
    const cC = resolvedSets[2]?.center;\r
    const hiFill = theme.colors.accent;\r
    const hiOp = 0.34 * progress;\r
\r
    switch (highlightRegion) {\r
      case 'A':\r
        return <circle cx={cA.x} cy={cA.y} r={r} fill={resolvedSets[0].color} fillOpacity={hiOp} />;\r
      case 'B':\r
        return <circle cx={cB.x} cy={cB.y} r={r} fill={resolvedSets[1].color} fillOpacity={hiOp} />;\r
      case 'C':\r
        return cC ? <circle cx={cC.x} cy={cC.y} r={r} fill={resolvedSets[2].color} fillOpacity={hiOp} /> : null;\r
      case 'A_OR_B':\r
        return (\r
          <g fill={hiFill} fillOpacity={hiOp}>\r
            <circle cx={cA.x} cy={cA.y} r={r} />\r
            <circle cx={cB.x} cy={cB.y} r={r} />\r
          </g>\r
        );\r
      case 'ALL':\r
        return (\r
          <g fill={hiFill} fillOpacity={hiOp}>\r
            {resolvedSets.map((s) => (\r
              <circle key={s.id} cx={s.center.x} cy={s.center.y} r={r} />\r
            ))}\r
          </g>\r
        );\r
      case 'A_AND_B':\r
        return (\r
          <circle\r
            cx={cA.x}\r
            cy={cA.y}\r
            r={r}\r
            fill={hiFill}\r
            fillOpacity={hiOp}\r
            clipPath={\`url(#\${clipB})\`}\r
          />\r
        );\r
      case 'A_AND_B_AND_C':\r
        return cC ? (\r
          <g clipPath={\`url(#\${clipC})\`}>\r
            <circle\r
              cx={cA.x}\r
              cy={cA.y}\r
              r={r}\r
              fill={hiFill}\r
              fillOpacity={hiOp}\r
              clipPath={\`url(#\${clipB})\`}\r
            />\r
          </g>\r
        ) : null;\r
      case 'A_MINUS_B':\r
        return (\r
          <circle\r
            cx={cA.x}\r
            cy={cA.y}\r
            r={r}\r
            fill={resolvedSets[0].color}\r
            fillOpacity={hiOp}\r
            mask={\`url(#\${maskMinusB})\`}\r
          />\r
        );\r
      case 'B_MINUS_A':\r
        return (\r
          <circle\r
            cx={cB.x}\r
            cy={cB.y}\r
            r={r}\r
            fill={resolvedSets[1].color}\r
            fillOpacity={hiOp}\r
            mask={\`url(#\${maskMinusA})\`}\r
          />\r
        );\r
      default:\r
        return null;\r
    }\r
  };\r
\r
  const regionPositions: Record<string, {x: number; y: number}> = isThree\r
    ? {\r
        onlyA: {x: cx - r * 0.95, y: cy - r * 0.55},\r
        onlyB: {x: cx + r * 0.95, y: cy - r * 0.55},\r
        onlyC: {x: cx, y: cy + r * 1.05},\r
        AandB: {x: cx, y: cy - r * 0.5},\r
        BandC: {x: cx + r * 0.45, y: cy + r * 0.25},\r
        CandA: {x: cx - r * 0.45, y: cy + r * 0.25},\r
        center: {x: cx, y: cy - r * 0.04},\r
        outside: {x: width - 92, y: height - 56},\r
      }\r
    : {\r
        onlyA: {x: cx - r * 0.88, y: cy},\r
        AandB: {x: cx, y: cy},\r
        onlyB: {x: cx + r * 0.88, y: cy},\r
        outside: {x: width - 92, y: height - 56},\r
      };\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label="Venn diagram"\r
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      <defs>\r
        {resolvedSets[0] && (\r
          <clipPath id={clipA}>\r
            <circle cx={resolvedSets[0].center.x} cy={resolvedSets[0].center.y} r={r} />\r
          </clipPath>\r
        )}\r
        {resolvedSets[1] && (\r
          <clipPath id={clipB}>\r
            <circle cx={resolvedSets[1].center.x} cy={resolvedSets[1].center.y} r={r} />\r
          </clipPath>\r
        )}\r
        {resolvedSets[2] && (\r
          <clipPath id={clipC}>\r
            <circle cx={resolvedSets[2].center.x} cy={resolvedSets[2].center.y} r={r} />\r
          </clipPath>\r
        )}\r
        {resolvedSets[1] && (\r
          <mask id={maskMinusB}>\r
            <rect x={0} y={0} width={width} height={height} fill="white" />\r
            <circle cx={resolvedSets[1].center.x} cy={resolvedSets[1].center.y} r={r} fill="black" />\r
          </mask>\r
        )}\r
        {resolvedSets[0] && (\r
          <mask id={maskMinusA}>\r
            <rect x={0} y={0} width={width} height={height} fill="white" />\r
            <circle cx={resolvedSets[0].center.x} cy={resolvedSets[0].center.y} r={r} fill="black" />\r
          </mask>\r
        )}\r
      </defs>\r
\r
      {/* Universe box */}\r
      <rect\r
        x={12}\r
        y={12}\r
        width={width - 24}\r
        height={height - 24}\r
        rx={16}\r
        fill={theme.colors.surface}\r
        stroke={theme.colors.border}\r
        strokeWidth={2}\r
      />\r
      {universeLabel && (\r
        <SvgLatex\r
          latex={universeLabel}\r
          x={46}\r
          y={46}\r
          fontSize={26}\r
          color={theme.colors.textMuted}\r
        />\r
      )}\r
\r
      {/* Highlighted set operation */}\r
      {renderHighlight()}\r
\r
      {/* Set outlines & labels */}\r
      {resolvedSets.map((s, idx) => {\r
        const setOp = interpolate(progress * resolvedSets.length - idx * 0.4, [0, 1], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        });\r
        const labelDx = idx === 0 ? -r * 0.85 : idx === 1 ? r * 0.85 : 0;\r
        const labelDy = idx === 2 ? r * 1.15 : -r * 0.96;\r
\r
        return (\r
          <g key={s.id} opacity={setOp}>\r
            <circle\r
              cx={s.center.x}\r
              cy={s.center.y}\r
              r={r}\r
              fill={s.color}\r
              fillOpacity={highlightRegion ? 0.05 : 0.14}\r
              stroke={s.color}\r
              strokeWidth={3.2}\r
            />\r
            <SvgLatex\r
              latex={s.label}\r
              x={s.center.x + labelDx}\r
              y={s.center.y + labelDy}\r
              fontSize={26}\r
              color={s.color}\r
              halo\r
            />\r
          </g>\r
        );\r
      })}\r
\r
      {/* Region value labels */}\r
      {Object.entries(regionLabels).map(([key, latexVal]) => {\r
        const pos = regionPositions[key];\r
        if (!pos) {\r
          return null;\r
        }\r
        return (\r
          <SvgLatex\r
            key={key}\r
            latex={latexVal}\r
            x={pos.x}\r
            y={pos.y}\r
            fontSize={24}\r
            color={theme.colors.textPrimary}\r
            opacity={progress}\r
            halo\r
          />\r
        );\r
      })}\r
    </svg>\r
  );\r
};\r
`;export{e as default};