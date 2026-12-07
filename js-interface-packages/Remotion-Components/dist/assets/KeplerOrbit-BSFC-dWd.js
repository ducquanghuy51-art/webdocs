var e=`import React, {useMemo} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useSvgId, useVideoTheme} from '@lib/core';\r
\r
export interface KeplerOrbitProps {\r
  /** Orbital eccentricity e in [0.05, 0.78] */\r
  eccentricity?: number;\r
  /** Semi-major axis a in SVG pixels */\r
  semiMajorPx?: number;\r
  /** Period T in seconds */\r
  orbitalPeriodSec?: number;\r
  /** Highlight two equal-area swept sectors near perihelion and aphelion */\r
  showEqualAreaSectors?: boolean;\r
  /** Draw dynamic orbital velocity vector tangent to ellipse */\r
  showVelocity?: boolean;\r
  /** Draw empty second focus F2 */\r
  showSecondFocus?: boolean;\r
  sunLabel?: string;\r
  planetLabel?: string;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
/** Deterministic Newton-Raphson solver for Kepler's equation M = E - e*sin(E) */\r
const solveKepler = (meanAnomaly: number, e: number): number => {\r
  const twoPi = Math.PI * 2;\r
  let M = ((meanAnomaly % twoPi) + twoPi) % twoPi;\r
  if (M > Math.PI) M -= twoPi;\r
\r
  let E = e > 0.65 ? (M >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5) : M + e * Math.sin(M);\r
  for (let i = 0; i < 6; i++) {\r
    const f = E - e * Math.sin(E) - M;\r
    const fp = 1 - e * Math.cos(E);\r
    E -= f / Math.max(1e-5, fp);\r
  }\r
  return E;\r
};\r
\r
export const KeplerOrbit: React.FC<KeplerOrbitProps> = ({\r
  eccentricity = 0.52,\r
  semiMajorPx = 265,\r
  orbitalPeriodSec = 6,\r
  showEqualAreaSectors = true,\r
  showVelocity = true,\r
  showSecondFocus = true,\r
  sunLabel = 'F_1',\r
  planetLabel = 'm',\r
  halo = true,\r
  delayFrames = 0,\r
  width = 960,\r
  height = 620,\r
  ariaLabel = 'Kepler elliptical orbit and equal-area law simulation',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const sunGlowId = useSvgId('kepler-sun');\r
\r
  const e = Math.max(0.05, Math.min(0.78, eccentricity));\r
  const a = Math.max(120, Math.min(width * 0.42, semiMajorPx));\r
  const b = a * Math.sqrt(1 - e * e);\r
  const c = a * e;\r
  const T = Math.max(1, orbitalPeriodSec);\r
\r
  const cx = width * 0.5;\r
  const cy = height * 0.53;\r
  const sunX = cx - c;\r
  const sunY = cy;\r
  const f2X = cx + c;\r
  const f2Y = cy;\r
\r
  const t = Math.max(0, frame - delayFrames) / fps;\r
  const M = ((Math.PI * 2) / T) * t;\r
  const E = solveKepler(M, e);\r
\r
  const px = cx + a * Math.cos(E);\r
  const py = cy - b * Math.sin(E);\r
\r
  // Derivative dr/dM normalized so velocity arrow is longest at perihelion and shortest at aphelion\r
  const denom = Math.max(0.15, 1 - e * Math.cos(E));\r
  const vxRaw = (-a * Math.sin(E)) / denom;\r
  const vyRaw = (-b * Math.cos(E)) / denom;\r
  const vNormScale = 0.34;\r
  const vxPx = vxRaw * vNormScale;\r
  const vyPx = vyRaw * vNormScale;\r
  const vTipX = px + vxPx;\r
  const vTipY = py + vyPx;\r
  const vAngle = Math.atan2(vyPx, vxPx);\r
  const vLen = Math.hypot(vxPx, vyPx);\r
\r
  // Build two equal-time sectors (dM = 0.56 rad): around perihelion (M near 0) and aphelion (M near pi)\r
  const {periPath, aphPath, periMid, aphMid} = useMemo(() => {\r
    const buildSector = (mStart: number, mEnd: number) => {\r
      const steps = 22;\r
      const pts: Array<[number, number]> = [];\r
      for (let i = 0; i <= steps; i++) {\r
        const mVal = mStart + ((mEnd - mStart) * i) / steps;\r
        const eVal = solveKepler(mVal, e);\r
        pts.push([cx + a * Math.cos(eVal), cy - b * Math.sin(eVal)]);\r
      }\r
      const d =\r
        \`M \${sunX.toFixed(1)} \${sunY.toFixed(1)} \` +\r
        pts.map((pt) => \`L \${pt[0].toFixed(1)} \${pt[1].toFixed(1)}\`).join(' ') +\r
        ' Z';\r
      const midE = solveKepler((mStart + mEnd) / 2, e);\r
      const mx = sunX + 0.62 * (cx + a * Math.cos(midE) - sunX);\r
      const my = sunY + 0.62 * (cy - b * Math.sin(midE) - sunY);\r
      return {d, mid: [mx, my] as [number, number]};\r
    };\r
\r
    const halfSpan = 0.28;\r
    const peri = buildSector(-halfSpan, halfSpan);\r
    const aph = buildSector(Math.PI - halfSpan, Math.PI + halfSpan);\r
    return {\r
      periPath: peri.d,\r
      aphPath: aph.d,\r
      periMid: peri.mid,\r
      aphMid: aph.mid,\r
    };\r
  }, [a, b, cx, cy, e, sunX, sunY]);\r
\r
  const headSize = 11;\r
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
        <radialGradient id={sunGlowId} cx="50%" cy="50%" r="50%">\r
          <stop offset="0%" stopColor={theme.colors.warning} stopOpacity={0.95} />\r
          <stop offset="55%" stopColor={theme.colors.warning} stopOpacity={0.35} />\r
          <stop offset="100%" stopColor={theme.colors.warning} stopOpacity={0} />\r
        </radialGradient>\r
      </defs>\r
\r
      {/* Major & minor reference axes */}\r
      <line\r
        x1={cx - a - 28}\r
        y1={cy}\r
        x2={cx + a + 28}\r
        y2={cy}\r
        stroke={theme.colors.borderSubtle}\r
        strokeWidth={1.6}\r
        strokeDasharray="6 6"\r
      />\r
      <line\r
        x1={cx}\r
        y1={cy - b - 24}\r
        x2={cx}\r
        y2={cy + b + 24}\r
        stroke={theme.colors.borderSubtle}\r
        strokeWidth={1.6}\r
        strokeDasharray="6 6"\r
      />\r
\r
      {/* Equal-area swept sectors (Kepler II) */}\r
      {showEqualAreaSectors && (\r
        <g>\r
          <path\r
            d={periPath}\r
            fill={theme.colors.success}\r
            fillOpacity={0.22}\r
            stroke={theme.colors.success}\r
            strokeOpacity={0.65}\r
            strokeWidth={1.8}\r
          />\r
          <path\r
            d={aphPath}\r
            fill={theme.colors.accent}\r
            fillOpacity={0.2}\r
            stroke={theme.colors.accent}\r
            strokeOpacity={0.65}\r
            strokeWidth={1.8}\r
          />\r
          <SvgLatex\r
            latex="S_1"\r
            x={periMid[0]}\r
            y={periMid[1] - 14}\r
            fontSize={20}\r
            color={theme.colors.success}\r
            halo={halo}\r
          />\r
          <SvgLatex\r
            latex="S_2"\r
            x={aphMid[0]}\r
            y={aphMid[1] - 14}\r
            fontSize={20}\r
            color={theme.colors.accent}\r
            halo={halo}\r
          />\r
        </g>\r
      )}\r
\r
      {/* Elliptical trajectory */}\r
      <ellipse\r
        cx={cx}\r
        cy={cy}\r
        rx={a}\r
        ry={b}\r
        fill="none"\r
        stroke={theme.colors.textSecondary}\r
        strokeWidth={2.5}\r
      />\r
\r
      {/* Radius vector from F1 to planet */}\r
      <line\r
        x1={sunX}\r
        y1={sunY}\r
        x2={px}\r
        y2={py}\r
        stroke={theme.colors.warning}\r
        strokeWidth={2.2}\r
        strokeDasharray="5 5"\r
      />\r
\r
      {/* Second focus F2 */}\r
      {showSecondFocus && (\r
        <g>\r
          <circle cx={f2X} cy={f2Y} r={4.5} fill={theme.colors.textMuted} />\r
          <SvgLatex\r
            latex="F_2"\r
            x={f2X}\r
            y={f2Y + 24}\r
            fontSize={19}\r
            color={theme.colors.textMuted}\r
            halo={halo}\r
          />\r
        </g>\r
      )}\r
\r
      {/* Sun at Focus F1 */}\r
      <circle cx={sunX} cy={sunY} r={34} fill={\`url(#\${sunGlowId})\`} />\r
      <circle\r
        cx={sunX}\r
        cy={sunY}\r
        r={14}\r
        fill={theme.colors.warning}\r
        stroke={theme.colors.background}\r
        strokeWidth={2}\r
      />\r
      <SvgLatex\r
        latex={sunLabel}\r
        x={sunX}\r
        y={sunY + 32}\r
        fontSize={21}\r
        color={theme.colors.warning}\r
        halo={halo}\r
      />\r
\r
      {/* Orbital velocity vector */}\r
      {showVelocity && vLen > 6 && (\r
        <g>\r
          <line\r
            x1={px}\r
            y1={py}\r
            x2={vTipX}\r
            y2={vTipY}\r
            stroke={theme.colors.danger}\r
            strokeWidth={3.2}\r
            strokeLinecap="round"\r
          />\r
          <polygon\r
            points={\`\${vTipX},\${vTipY} \${vTipX - headSize * Math.cos(vAngle - Math.PI / 6)},\${vTipY - headSize * Math.sin(vAngle - Math.PI / 6)} \${vTipX - headSize * Math.cos(vAngle + Math.PI / 6)},\${vTipY - headSize * Math.sin(vAngle + Math.PI / 6)}\`}\r
            fill={theme.colors.danger}\r
          />\r
          <SvgLatex\r
            latex="\\vec{v}"\r
            x={vTipX + 20 * Math.cos(vAngle)}\r
            y={vTipY + 20 * Math.sin(vAngle)}\r
            fontSize={21}\r
            color={theme.colors.danger}\r
            halo={halo}\r
          />\r
        </g>\r
      )}\r
\r
      {/* Orbiting planet */}\r
      <circle\r
        cx={px}\r
        cy={py}\r
        r={11}\r
        fill={theme.colors.accent}\r
        stroke={theme.colors.textPrimary}\r
        strokeWidth={2}\r
      />\r
      <SvgLatex\r
        latex={planetLabel}\r
        x={px + 18}\r
        y={py - 18}\r
        fontSize={20}\r
        color={theme.colors.accent}\r
        halo={halo}\r
      />\r
\r
      {/* Kepler II formula HUD */}\r
      <g transform="translate(26, 20)">\r
        <rect\r
          x={0}\r
          y={0}\r
          width={335}\r
          height={64}\r
          rx={12}\r
          fill={theme.colors.surfaceOverlay}\r
          stroke={theme.colors.border}\r
          strokeWidth={1.8}\r
        />\r
        <SvgLatex\r
          latex={\`e = \${e.toFixed(2)},\\\\;\\\\; S_1 = S_2 \\\\; (\\\\Delta t_1 = \\\\Delta t_2)\`}\r
          x={167}\r
          y={32}\r
          fontSize={20}\r
          color={theme.colors.textPrimary}\r
        />\r
      </g>\r
    </svg>\r
  );\r
};\r
`;export{e as default};