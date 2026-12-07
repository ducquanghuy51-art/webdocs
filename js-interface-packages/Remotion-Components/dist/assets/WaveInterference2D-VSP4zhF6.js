var e=`import React, {useContext, useMemo} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useSvgId, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface WaveInterference2DProps {\r
  sourceDistance?: number;\r
  wavelength?: number;\r
  frequency?: number;\r
  /** Phase difference deltaPhi = phi2 - phi1 in radians (default 0: in-phase sources) */\r
  phaseDiffRad?: number;\r
  maxRadius?: number;\r
  showHyperbolas?: boolean;\r
  showWavefronts?: boolean;\r
  probePoint?: [number, number];\r
  probeLabel?: string;\r
  sourceLabels?: [string, string];\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  pixelsPerMeter?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const WaveInterference2D: React.FC<WaveInterference2DProps> = ({\r
  sourceDistance = 4.4,\r
  wavelength = 1.0,\r
  frequency = 0.75,\r
  phaseDiffRad = 0,\r
  maxRadius = 4.8,\r
  showHyperbolas = true,\r
  showWavefronts = true,\r
  probePoint,\r
  probeLabel = 'M',\r
  sourceLabels = ['S_1', 'S_2'],\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1040,\r
  height = 660,\r
  pixelsPerMeter = 86,\r
  ariaLabel = '2D two-source wave interference diagram',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const stageCtx = useContext(PhysicsContext);\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const clipId = useSvgId('interference-clip');\r
\r
  const effectivePpm = stageCtx ? stageCtx.pixelsPerMeter : pixelsPerMeter;\r
  const timeScale = stageCtx ? stageCtx.timeScale : 1;\r
  const toSvgX = stageCtx ? stageCtx.toSvgX : (mx: number) => width * 0.5 + mx * effectivePpm;\r
  const toSvgY = stageCtx ? stageCtx.toSvgY : (my: number) => height * 0.52 - my * effectivePpm;\r
\r
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;\r
  const a = Math.max(0.2, sourceDistance / 2);\r
  const lambda = Math.max(0.15, wavelength);\r
  const omega = 2 * Math.PI * frequency;\r
\r
  const s1x = -a;\r
  const s2x = a;\r
\r
  const fieldW = stageCtx ? stageCtx.width : width;\r
  const fieldH = stageCtx ? stageCtx.height : height;\r
\r
  // Build exact analytical hyperbolic interference loci (|d2 - d1| = const)\r
  const hyperbolas = useMemo(() => {\r
    if (!showHyperbolas) return {maxima: [] as string[], minima: [] as string[]};\r
\r
    const phaseCycles = phaseDiffRad / (2 * Math.PI);\r
    const maxK = Math.floor(sourceDistance / lambda) + 1;\r
    const maxima: string[] = [];\r
    const minima: string[] = [];\r
\r
    const buildBranch = (delta: number): string | null => {\r
      if (Math.abs(delta) >= sourceDistance - 0.04) return null;\r
\r
      if (Math.abs(delta) < 1e-4) {\r
        const x0 = toSvgX(0);\r
        return \`M \${x0.toFixed(2)} \${toSvgY(maxRadius).toFixed(2)} L \${x0.toFixed(2)} \${toSvgY(-maxRadius).toFixed(2)}\`;\r
      }\r
\r
      const ah = Math.abs(delta) / 2;\r
      const bh = Math.sqrt(Math.max(1e-6, a * a - ah * ah));\r
      const sign = delta < 0 ? -1 : 1; // d1 - d2 = delta -> closer to S1 if negative\r
      const uMax = Math.acosh(Math.max(1, (maxRadius + a) / ah));\r
      const steps = 42;\r
      const pts: string[] = [];\r
      for (let i = 0; i <= steps; i++) {\r
        const u = -uMax + (2 * uMax * i) / steps;\r
        const x = sign * ah * Math.cosh(u);\r
        const y = bh * Math.sinh(u);\r
        pts.push(\`\${i === 0 ? 'M' : 'L'} \${toSvgX(x).toFixed(2)} \${toSvgY(y).toFixed(2)}\`);\r
      }\r
      return pts.join(' ');\r
    };\r
\r
    for (let k = -maxK; k <= maxK; k++) {\r
      const maxPath = buildBranch((k + phaseCycles) * lambda);\r
      if (maxPath) maxima.push(maxPath);\r
\r
      const minPath = buildBranch((k + 0.5 + phaseCycles) * lambda);\r
      if (minPath) minima.push(minPath);\r
    }\r
\r
    return {maxima, minima};\r
  }, [showHyperbolas, phaseDiffRad, sourceDistance, lambda, a, maxRadius, toSvgX, toSvgY]);\r
\r
  // Traveling concentric wavefronts from S1 and S2\r
  const ringCount = Math.ceil(maxRadius / lambda) + 1;\r
  const phaseFrac1 = (((omega * t) / (2 * Math.PI)) % 1 + 1) % 1;\r
  const phaseFrac2 = ((((omega * t + phaseDiffRad) / (2 * Math.PI)) % 1) + 1) % 1;\r
\r
  const s1Svg = {x: toSvgX(s1x), y: toSvgY(0)};\r
  const s2Svg = {x: toSvgX(s2x), y: toSvgY(0)};\r
  const probeSvg = probePoint ? {x: toSvgX(probePoint[0]), y: toSvgY(probePoint[1])} : null;\r
\r
  const innerContent = (\r
    <g style={stageCtx ? style : undefined}>\r
      <defs>\r
        <clipPath id={clipId}>\r
          <rect x={16} y={16} width={fieldW - 32} height={fieldH - 32} rx={14} />\r
        </clipPath>\r
      </defs>\r
\r
      <rect\r
        x={16}\r
        y={16}\r
        width={fieldW - 32}\r
        height={fieldH - 32}\r
        rx={14}\r
        fill={theme.colors.surface}\r
        fillOpacity={0.45}\r
        stroke={theme.colors.border}\r
        strokeWidth={2}\r
      />\r
\r
      <g clipPath={\`url(#\${clipId})\`}>\r
        {/* Animated circular wavefronts */}\r
        {showWavefronts &&\r
          Array.from({length: ringCount}, (_, n) => {\r
            const r1 = (n + phaseFrac1) * lambda * effectivePpm;\r
            const r2 = (n + phaseFrac2) * lambda * effectivePpm;\r
            const rt1 = (n + ((phaseFrac1 + 0.5) % 1)) * lambda * effectivePpm;\r
            const rt2 = (n + ((phaseFrac2 + 0.5) % 1)) * lambda * effectivePpm;\r
            return (\r
              <g key={\`wf-\${n}\`}>\r
                <circle\r
                  cx={s1Svg.x}\r
                  cy={s1Svg.y}\r
                  r={r1}\r
                  fill="none"\r
                  stroke={theme.colors.accent}\r
                  strokeOpacity={0.34}\r
                  strokeWidth={2}\r
                />\r
                <circle\r
                  cx={s2Svg.x}\r
                  cy={s2Svg.y}\r
                  r={r2}\r
                  fill="none"\r
                  stroke={theme.colors.accent}\r
                  strokeOpacity={0.34}\r
                  strokeWidth={2}\r
                />\r
                <circle\r
                  cx={s1Svg.x}\r
                  cy={s1Svg.y}\r
                  r={rt1}\r
                  fill="none"\r
                  stroke={theme.colors.textMuted}\r
                  strokeOpacity={0.2}\r
                  strokeWidth={1.3}\r
                  strokeDasharray="4 5"\r
                />\r
                <circle\r
                  cx={s2Svg.x}\r
                  cy={s2Svg.y}\r
                  r={rt2}\r
                  fill="none"\r
                  stroke={theme.colors.textMuted}\r
                  strokeOpacity={0.2}\r
                  strokeWidth={1.3}\r
                  strokeDasharray="4 5"\r
                />\r
              </g>\r
            );\r
          })}\r
\r
        {/* Destructive minima hyperbolas */}\r
        {hyperbolas.minima.map((d, idx) => (\r
          <path\r
            key={\`hyp-min-\${idx}\`}\r
            d={d}\r
            fill="none"\r
            stroke={theme.colors.warning}\r
            strokeOpacity={0.65}\r
            strokeWidth={2}\r
            strokeDasharray="7 6"\r
          />\r
        ))}\r
\r
        {/* Constructive maxima hyperbolas */}\r
        {hyperbolas.maxima.map((d, idx) => (\r
          <path\r
            key={\`hyp-max-\${idx}\`}\r
            d={d}\r
            fill="none"\r
            stroke={theme.colors.danger}\r
            strokeOpacity={0.85}\r
            strokeWidth={2.6}\r
          />\r
        ))}\r
      </g>\r
\r
      {/* Segment S1 S2 */}\r
      <line\r
        x1={s1Svg.x}\r
        y1={s1Svg.y}\r
        x2={s2Svg.x}\r
        y2={s2Svg.y}\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={2.2}\r
      />\r
\r
      {/* Optional observation probe M */}\r
      {probeSvg && (\r
        <g>\r
          <line\r
            x1={s1Svg.x}\r
            y1={s1Svg.y}\r
            x2={probeSvg.x}\r
            y2={probeSvg.y}\r
            stroke={theme.colors.success}\r
            strokeWidth={2.5}\r
            strokeDasharray="6 4"\r
          />\r
          <line\r
            x1={s2Svg.x}\r
            y1={s2Svg.y}\r
            x2={probeSvg.x}\r
            y2={probeSvg.y}\r
            stroke={theme.colors.success}\r
            strokeWidth={2.5}\r
            strokeDasharray="6 4"\r
          />\r
          <SvgLatex\r
            latex="d_1"\r
            x={(s1Svg.x + probeSvg.x) / 2 - 16}\r
            y={(s1Svg.y + probeSvg.y) / 2}\r
            fontSize={20}\r
            color={theme.colors.success}\r
            halo={halo}\r
          />\r
          <SvgLatex\r
            latex="d_2"\r
            x={(s2Svg.x + probeSvg.x) / 2 + 16}\r
            y={(s2Svg.y + probeSvg.y) / 2}\r
            fontSize={20}\r
            color={theme.colors.success}\r
            halo={halo}\r
          />\r
          <circle\r
            cx={probeSvg.x}\r
            cy={probeSvg.y}\r
            r={7}\r
            fill={theme.colors.success}\r
            stroke={theme.colors.background}\r
            strokeWidth={2}\r
          />\r
          <SvgLatex\r
            latex={probeLabel}\r
            x={probeSvg.x}\r
            y={probeSvg.y - 24}\r
            fontSize={22}\r
            color={theme.colors.success}\r
            halo={halo}\r
          />\r
        </g>\r
      )}\r
\r
      {/* Source S1 & S2 dots and labels */}\r
      <circle\r
        cx={s1Svg.x}\r
        cy={s1Svg.y}\r
        r={8}\r
        fill={theme.colors.accent}\r
        stroke={theme.colors.background}\r
        strokeWidth={2.5}\r
      />\r
      <SvgLatex\r
        latex={sourceLabels[0]}\r
        x={s1Svg.x - 12}\r
        y={s1Svg.y + 28}\r
        fontSize={22}\r
        color={theme.colors.textPrimary}\r
        halo={halo}\r
      />\r
\r
      <circle\r
        cx={s2Svg.x}\r
        cy={s2Svg.y}\r
        r={8}\r
        fill={theme.colors.accent}\r
        stroke={theme.colors.background}\r
        strokeWidth={2.5}\r
      />\r
      <SvgLatex\r
        latex={sourceLabels[1]}\r
        x={s2Svg.x + 12}\r
        y={s2Svg.y + 28}\r
        fontSize={22}\r
        color={theme.colors.textPrimary}\r
        halo={halo}\r
      />\r
    </g>\r
  );\r
\r
  if (stageCtx) {\r
    return innerContent;\r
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
      {innerContent}\r
    </svg>\r
  );\r
};\r
`;export{e as default};