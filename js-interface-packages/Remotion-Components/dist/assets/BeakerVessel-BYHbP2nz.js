var e=`import React, {useMemo} from 'react';\r
import {interpolate, interpolateColors, random} from 'remotion';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useSvgId, useVideoTheme} from '@lib/core';\r
\r
export interface BeakerPrecipitateConfig {\r
  color: string;\r
  heightRatio?: number;\r
  label?: string;\r
}\r
\r
export interface BeakerElectrodeStripConfig {\r
  label?: string;\r
  color?: string;\r
  coatingColor?: string;\r
}\r
\r
export interface BeakerVesselProps {\r
  fillLevel?: number;\r
  startColor?: string;\r
  endColor?: string;\r
  colorTransitionFrames?: [number, number];\r
  labelLatex?: string;\r
  /** Deterministic rising gas bubbles (e.g. H2, CO2) */\r
  effervescence?: boolean;\r
  bubbleColor?: string;\r
  seed?: string;\r
  /** Settling solid precipitate layer at beaker bottom */\r
  precipitate?: BeakerPrecipitateConfig;\r
  /** Dipped metal strip showing gradual surface coating/reaction */\r
  electrodeStrip?: BeakerElectrodeStripConfig;\r
  /** Alcohol burner flame underneath beaker */\r
  heating?: boolean;\r
  width?: number;\r
  height?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
export const BeakerVessel: React.FC<BeakerVesselProps> = ({\r
  fillLevel = 0.65,\r
  startColor,\r
  endColor = '#ec4899',\r
  colorTransitionFrames = [20, 65],\r
  labelLatex,\r
  effervescence = false,\r
  bubbleColor,\r
  seed = 'beaker',\r
  precipitate,\r
  electrodeStrip,\r
  heating = false,\r
  width = 360,\r
  height = 420,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedStartColor = startColor ?? theme.colors.accent;\r
  const resolvedBubbleColor = bubbleColor ?? theme.colors.textPrimary;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const clipId = useSvgId('beaker-clip');\r
\r
  const t = frame / fps;\r
  const clampedFill = Math.min(0.92, Math.max(0.08, fillLevel));\r
  const liquidColor = interpolateColors(frame, colorTransitionFrames, [\r
    resolvedStartColor,\r
    endColor,\r
  ]);\r
\r
  const innerLeft = 72;\r
  const innerRight = 288;\r
  const innerTop = 74;\r
  const innerBottom = heating ? 308 : 340;\r
  const innerHeight = innerBottom - innerTop;\r
  const liquidTop = innerBottom - innerHeight * clampedFill;\r
\r
  const bubbles = useMemo(() => {\r
    const out: Array<{xFrac: number; phase: number; speed: number; r: number}> = [];\r
    for (let i = 0; i < 16; i++) {\r
      out.push({\r
        xFrac: 0.1 + 0.8 * random(\`\${seed}-bx-\${i}\`),\r
        phase: random(\`\${seed}-bp-\${i}\`),\r
        speed: 0.35 + 0.45 * random(\`\${seed}-bs-\${i}\`),\r
        r: 3 + 4 * random(\`\${seed}-br-\${i}\`),\r
      });\r
    }\r
    return out;\r
  }, [seed]);\r
\r
  const reactionProg = interpolate(frame, [10, 75], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label="Laboratory beaker vessel"\r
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
          <path\r
            d={\`M \${innerLeft} \${innerTop} L \${innerLeft} \${innerBottom - 16} Q \${innerLeft} \${innerBottom} \${innerLeft + 16} \${innerBottom} L \${innerRight - 16} \${innerBottom} Q \${innerRight} \${innerBottom} \${innerRight} \${innerBottom - 16} L \${innerRight} \${innerTop} Z\`}\r
          />\r
        </clipPath>\r
      </defs>\r
\r
      {/* Liquid body + optional bubbles, precipitate, metal strip */}\r
      <g clipPath={\`url(#\${clipId})\`}>\r
        <rect\r
          x={innerLeft}\r
          y={liquidTop}\r
          width={innerRight - innerLeft}\r
          height={innerBottom - liquidTop + 4}\r
          fill={liquidColor}\r
          opacity={0.78}\r
        />\r
        <ellipse\r
          cx={(innerLeft + innerRight) / 2}\r
          cy={liquidTop}\r
          rx={(innerRight - innerLeft) / 2}\r
          ry={8}\r
          fill={liquidColor}\r
        />\r
\r
        {/* Dipped metal strip inside liquid */}\r
        {electrodeStrip && (\r
          <g>\r
            <line\r
              x1={innerLeft + 56}\r
              y1={innerTop - 10}\r
              x2={innerLeft + 114}\r
              y2={innerBottom - 20}\r
              stroke={electrodeStrip.color ?? theme.colors.textMuted}\r
              strokeWidth={18}\r
              strokeLinecap="round"\r
            />\r
            {electrodeStrip.coatingColor && (\r
              <line\r
                x1={innerLeft + 86}\r
                y1={(liquidTop + innerBottom) / 2 - 14}\r
                x2={innerLeft + 114}\r
                y2={innerBottom - 20}\r
                stroke={electrodeStrip.coatingColor}\r
                strokeWidth={19}\r
                strokeLinecap="round"\r
                opacity={0.25 + 0.75 * reactionProg}\r
              />\r
            )}\r
          </g>\r
        )}\r
\r
        {/* Deterministic rising effervescence bubbles */}\r
        {effervescence &&\r
          bubbles.map((b, idx) => {\r
            const travelSpan = Math.max(24, innerBottom - liquidTop - 12);\r
            const yProg = (b.phase + t * b.speed) % 1;\r
            const bx = innerLeft + b.xFrac * (innerRight - innerLeft);\r
            const by = innerBottom - 8 - yProg * travelSpan;\r
            return (\r
              <circle\r
                key={\`bub-\${idx}\`}\r
                cx={bx}\r
                cy={by}\r
                r={b.r}\r
                fill={resolvedBubbleColor}\r
                fillOpacity={0.35}\r
                stroke={resolvedBubbleColor}\r
                strokeOpacity={0.7}\r
                strokeWidth={1.2}\r
              />\r
            );\r
          })}\r
\r
        {/* Settling solid precipitate layer at bottom */}\r
        {precipitate && (\r
          <rect\r
            x={innerLeft}\r
            y={\r
              innerBottom -\r
              innerHeight * Math.min(0.35, precipitate.heightRatio ?? 0.14) * reactionProg\r
            }\r
            width={innerRight - innerLeft}\r
            height={innerHeight * Math.min(0.35, precipitate.heightRatio ?? 0.14) * reactionProg + 4}\r
            fill={precipitate.color}\r
            opacity={0.94}\r
          />\r
        )}\r
      </g>\r
\r
      {/* Exposed top tip of dipped metal strip above liquid */}\r
      {electrodeStrip && (\r
        <g>\r
          <line\r
            x1={innerLeft + 48}\r
            y1={innerTop - 32}\r
            x2={innerLeft + 62}\r
            y2={innerTop + 10}\r
            stroke={electrodeStrip.color ?? theme.colors.textMuted}\r
            strokeWidth={18}\r
            strokeLinecap="round"\r
          />\r
          {electrodeStrip.label && (\r
            <SvgLatex\r
              latex={electrodeStrip.label}\r
              x={innerLeft + 34}\r
              y={innerTop - 44}\r
              fontSize={19}\r
              color={theme.colors.textPrimary}\r
              halo\r
            />\r
          )}\r
        </g>\r
      )}\r
\r
      {/* Glass outline with pouring lip */}\r
      <path\r
        d={\`M \${innerLeft - 14} \${innerTop - 12} L \${innerLeft} \${innerTop} L \${innerLeft} \${innerBottom - 16} Q \${innerLeft} \${innerBottom} \${innerLeft + 16} \${innerBottom} L \${innerRight - 16} \${innerBottom} Q \${innerRight} \${innerBottom} \${innerRight} \${innerBottom - 16} L \${innerRight} \${innerTop} L \${innerRight + 8} \${innerTop - 12}\`}\r
        fill="none"\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={4}\r
        strokeLinecap="round"\r
        strokeLinejoin="round"\r
      />\r
\r
      {/* Volume graduation ticks */}\r
      {[0.25, 0.5, 0.75].map((ratio) => {\r
        const ty = innerBottom - innerHeight * ratio;\r
        return (\r
          <line\r
            key={\`tick-\${ratio}\`}\r
            x1={innerLeft + 14}\r
            y1={ty}\r
            x2={innerLeft + 44}\r
            y2={ty}\r
            stroke={theme.colors.border}\r
            strokeWidth={2.5}\r
          />\r
        );\r
      })}\r
\r
      {/* Optional alcohol burner flame underneath */}\r
      {heating && (\r
        <g transform={\`translate(\${(innerLeft + innerRight) / 2}, \${innerBottom + 18})\`}>\r
          <path\r
            d={\`M 0 \${-4 + Math.sin(t * 9) * 2} C 12 8, 10 24, 0 26 C -10 24, -12 8, 0 \${-4 + Math.sin(t * 9) * 2} Z\`}\r
            fill={theme.colors.warning}\r
          />\r
          <path\r
            d="M 0 6 C 6 12, 5 22, 0 24 C -5 22, -6 12, 0 6 Z"\r
            fill={theme.colors.danger}\r
          />\r
          <rect x={-26} y={26} width={52} height={14} rx={5} fill={theme.colors.surfaceElevated} stroke={theme.colors.border} strokeWidth={1.6} />\r
        </g>\r
      )}\r
\r
      {precipitate?.label && (\r
        <SvgLatex\r
          latex={precipitate.label}\r
          x={innerRight + 16}\r
          y={innerBottom - 16}\r
          fontSize={18}\r
          color={theme.colors.textSecondary}\r
          anchor="start"\r
          halo\r
        />\r
      )}\r
\r
      {labelLatex && (\r
        <SvgLatex\r
          latex={labelLatex}\r
          x={width / 2}\r
          y={height - 24}\r
          fontSize={23}\r
          color={theme.colors.textPrimary}\r
          anchor="center"\r
          boxWidth={width}\r
        />\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};