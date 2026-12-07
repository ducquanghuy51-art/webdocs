var e=`import React, {useContext, useMemo} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface StandingWaveProps {\r
  boundary?: 'fixed-fixed' | 'fixed-free';\r
  /** Number of loops for fixed-fixed (k >= 1), or harmonic order for fixed-free ((2k - 1) * lambda / 4) */\r
  harmonics?: number;\r
  amplitude?: number;\r
  omega?: number;\r
  length?: number;\r
  origin?: [number, number];\r
  showEnvelope?: boolean;\r
  showNodes?: boolean;\r
  showWavelengthMarkers?: boolean;\r
  samples?: number;\r
  color?: string;\r
  label?: string;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  pixelsPerMeter?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const StandingWave: React.FC<StandingWaveProps> = ({\r
  boundary = 'fixed-fixed',\r
  harmonics = 3,\r
  amplitude = 1.2,\r
  omega = 4.0,\r
  length = 8.4,\r
  origin = [0, 0],\r
  showEnvelope = true,\r
  showNodes = true,\r
  showWavelengthMarkers = true,\r
  samples = 160,\r
  color,\r
  label,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1040,\r
  height = 560,\r
  pixelsPerMeter = 100,\r
  ariaLabel = 'Standing wave simulation',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const stageCtx = useContext(PhysicsContext);\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const resolvedColor = color ?? theme.colors.accent;\r
  const effectivePpm = stageCtx ? stageCtx.pixelsPerMeter : pixelsPerMeter;\r
  const timeScale = stageCtx ? stageCtx.timeScale : 1;\r
  const toSvgX = stageCtx\r
    ? stageCtx.toSvgX\r
    : (mx: number) => (width - length * effectivePpm) / 2 + mx * effectivePpm;\r
  const toSvgY = stageCtx ? stageCtx.toSvgY : (my: number) => height * 0.5 - my * effectivePpm;\r
\r
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;\r
  const kOrder = Math.max(1, Math.round(harmonics));\r
  const quarterCount = boundary === 'fixed-fixed' ? kOrder * 2 : kOrder * 2 - 1;\r
  const kappa = (quarterCount * Math.PI) / (2 * length);\r
  const cosTime = Math.cos(omega * t);\r
\r
  const [ox, oy] = origin;\r
\r
  const {wavePath, envelopeTopPath, envelopeBottomPath, envelopeFillPath} = useMemo(() => {\r
    const safeSamples = Math.max(24, samples);\r
    const wavePts: string[] = [];\r
    const envTopPts: string[] = [];\r
    const envBotPts: string[] = [];\r
    const envBotRevPts: string[] = [];\r
\r
    for (let i = 0; i <= safeSamples; i++) {\r
      const s = (length * i) / safeSamples;\r
      const sx = toSvgX(ox + s);\r
      const spatial = Math.sin(kappa * s);\r
      const yWave = oy + amplitude * spatial * cosTime;\r
      const syWave = toSvgY(yWave);\r
      wavePts.push(\`\${i === 0 ? 'M' : 'L'} \${sx.toFixed(2)} \${syWave.toFixed(2)}\`);\r
\r
      const envMag = amplitude * Math.abs(spatial);\r
      const syTop = toSvgY(oy + envMag);\r
      const syBot = toSvgY(oy - envMag);\r
      envTopPts.push(\`\${i === 0 ? 'M' : 'L'} \${sx.toFixed(2)} \${syTop.toFixed(2)}\`);\r
      envBotPts.push(\`\${i === 0 ? 'M' : 'L'} \${sx.toFixed(2)} \${syBot.toFixed(2)}\`);\r
      envBotRevPts.unshift(\`L \${sx.toFixed(2)} \${syBot.toFixed(2)}\`);\r
    }\r
\r
    return {\r
      wavePath: wavePts.join(' '),\r
      envelopeTopPath: envTopPts.join(' '),\r
      envelopeBottomPath: envBotPts.join(' '),\r
      envelopeFillPath: \`\${envTopPts.join(' ')} \${envBotRevPts.join(' ')} Z\`,\r
    };\r
  }, [samples, length, kappa, ox, oy, amplitude, cosTime, toSvgX, toSvgY]);\r
\r
  const nodes = useMemo(() => {\r
    const out: number[] = [];\r
    for (let q = 0; q <= quarterCount; q += 2) {\r
      out.push((q / quarterCount) * length);\r
    }\r
    return out;\r
  }, [quarterCount, length]);\r
\r
  const antinodes = useMemo(() => {\r
    const out: number[] = [];\r
    for (let q = 1; q <= quarterCount; q += 2) {\r
      out.push((q / quarterCount) * length);\r
    }\r
    return out;\r
  }, [quarterCount, length]);\r
\r
  const startX = toSvgX(ox);\r
  const endX = toSvgX(ox + length);\r
  const baseY = toSvgY(oy);\r
  const freeEndY = toSvgY(oy + amplitude * Math.sin(kappa * length) * cosTime);\r
  const markerY = toSvgY(oy - amplitude) + 46;\r
\r
  // Wavelength markers along bottom\r
  const firstNodeX = toSvgX(ox + (nodes[0] ?? 0));\r
  const secondNodeX = nodes.length > 1 ? toSvgX(ox + nodes[1]) : null;\r
  const firstAntiX = antinodes.length > 0 ? toSvgX(ox + antinodes[0]) : null;\r
\r
  const innerContent = (\r
    <g style={stageCtx ? style : undefined}>\r
      {/* Equilibrium dashed line */}\r
      <line\r
        x1={startX}\r
        y1={baseY}\r
        x2={endX}\r
        y2={baseY}\r
        stroke={theme.colors.border}\r
        strokeWidth={2}\r
        strokeDasharray="6 6"\r
      />\r
\r
      {/* Amplitude envelope */}\r
      {showEnvelope && (\r
        <g>\r
          <path d={envelopeFillPath} fill={resolvedColor} fillOpacity={0.08} stroke="none" />\r
          <path\r
            d={envelopeTopPath}\r
            fill="none"\r
            stroke={resolvedColor}\r
            strokeOpacity={0.45}\r
            strokeWidth={2.2}\r
            strokeDasharray="7 6"\r
          />\r
          <path\r
            d={envelopeBottomPath}\r
            fill="none"\r
            stroke={resolvedColor}\r
            strokeOpacity={0.45}\r
            strokeWidth={2.2}\r
            strokeDasharray="7 6"\r
          />\r
        </g>\r
      )}\r
\r
      {/* Main oscillating standing wave string */}\r
      <path\r
        d={wavePath}\r
        fill="none"\r
        stroke={resolvedColor}\r
        strokeWidth={4.2}\r
        strokeLinecap="round"\r
        strokeLinejoin="round"\r
      />\r
\r
      {/* Left fixed wall clamp */}\r
      <line\r
        x1={startX}\r
        y1={toSvgY(oy + amplitude) - 22}\r
        x2={startX}\r
        y2={toSvgY(oy - amplitude) + 22}\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={5}\r
        strokeLinecap="round"\r
      />\r
\r
      {/* Right end: either fixed wall clamp or free ring on vertical rod */}\r
      {boundary === 'fixed-fixed' ? (\r
        <line\r
          x1={endX}\r
          y1={toSvgY(oy + amplitude) - 22}\r
          x2={endX}\r
          y2={toSvgY(oy - amplitude) + 22}\r
          stroke={theme.colors.textSecondary}\r
          strokeWidth={5}\r
          strokeLinecap="round"\r
        />\r
      ) : (\r
        <g>\r
          <line\r
            x1={endX}\r
            y1={toSvgY(oy + amplitude) - 26}\r
            x2={endX}\r
            y2={toSvgY(oy - amplitude) + 26}\r
            stroke={theme.colors.textMuted}\r
            strokeWidth={2.5}\r
          />\r
          <circle\r
            cx={endX}\r
            cy={freeEndY}\r
            r={8}\r
            fill={theme.colors.background}\r
            stroke={theme.colors.warning}\r
            strokeWidth={3.5}\r
          />\r
        </g>\r
      )}\r
\r
      {/* Antinode markers (Bụng sóng) */}\r
      {showNodes &&\r
        antinodes.map((s, idx) => {\r
          const ax = toSvgX(ox + s);\r
          const ayTop = toSvgY(oy + amplitude);\r
          const ayCur = toSvgY(oy + amplitude * Math.sin(kappa * s) * cosTime);\r
          return (\r
            <g key={\`anti-\${idx}\`}>\r
              <line\r
                x1={ax}\r
                y1={toSvgY(oy - amplitude)}\r
                x2={ax}\r
                y2={ayTop}\r
                stroke={theme.colors.warning}\r
                strokeOpacity={0.32}\r
                strokeWidth={1.6}\r
                strokeDasharray="4 4"\r
              />\r
              <circle cx={ax} cy={ayCur} r={6.5} fill={theme.colors.warning} />\r
              {idx === 0 && (\r
                <SvgLatex\r
                  latex="B"\r
                  x={ax}\r
                  y={ayTop - 22}\r
                  fontSize={20}\r
                  color={theme.colors.warning}\r
                  halo={halo}\r
                />\r
              )}\r
            </g>\r
          );\r
        })}\r
\r
      {/* Node markers (Nút sóng) */}\r
      {showNodes &&\r
        nodes.map((s, idx) => {\r
          const nx = toSvgX(ox + s);\r
          return (\r
            <g key={\`node-\${idx}\`}>\r
              <circle\r
                cx={nx}\r
                cy={baseY}\r
                r={6.5}\r
                fill={theme.colors.background}\r
                stroke={theme.colors.danger}\r
                strokeWidth={3}\r
              />\r
              {idx > 0 && idx < nodes.length && (\r
                <SvgLatex\r
                  latex={\`N_\${idx}\`}\r
                  x={nx}\r
                  y={baseY + 24}\r
                  fontSize={18}\r
                  color={theme.colors.danger}\r
                  halo={halo}\r
                />\r
              )}\r
            </g>\r
          );\r
        })}\r
\r
      {/* λ/2 and λ/4 distance brackets */}\r
      {showWavelengthMarkers && secondNodeX !== null && (\r
        <g>\r
          <line\r
            x1={firstNodeX}\r
            y1={markerY}\r
            x2={secondNodeX}\r
            y2={markerY}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={2}\r
          />\r
          <line\r
            x1={firstNodeX}\r
            y1={markerY - 8}\r
            x2={firstNodeX}\r
            y2={markerY + 8}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={2}\r
          />\r
          <line\r
            x1={secondNodeX}\r
            y1={markerY - 8}\r
            x2={secondNodeX}\r
            y2={markerY + 8}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={2}\r
          />\r
          <SvgLatex\r
            latex="\\frac{\\lambda}{2}"\r
            x={(firstNodeX + secondNodeX) / 2}\r
            y={markerY + 24}\r
            fontSize={22}\r
            color={theme.colors.textPrimary}\r
            halo={halo}\r
          />\r
        </g>\r
      )}\r
\r
      {showWavelengthMarkers && secondNodeX === null && firstAntiX !== null && (\r
        <g>\r
          <line\r
            x1={firstNodeX}\r
            y1={markerY}\r
            x2={firstAntiX}\r
            y2={markerY}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={2}\r
          />\r
          <line\r
            x1={firstNodeX}\r
            y1={markerY - 8}\r
            x2={firstNodeX}\r
            y2={markerY + 8}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={2}\r
          />\r
          <line\r
            x1={firstAntiX}\r
            y1={markerY - 8}\r
            x2={firstAntiX}\r
            y2={markerY + 8}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={2}\r
          />\r
          <SvgLatex\r
            latex="\\frac{\\lambda}{4}"\r
            x={(firstNodeX + firstAntiX) / 2}\r
            y={markerY + 24}\r
            fontSize={22}\r
            color={theme.colors.textPrimary}\r
            halo={halo}\r
          />\r
        </g>\r
      )}\r
\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={(startX + endX) / 2}\r
          y={toSvgY(oy + amplitude) - 48}\r
          fontSize={25}\r
          color={resolvedColor}\r
          halo={halo}\r
        />\r
      )}\r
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