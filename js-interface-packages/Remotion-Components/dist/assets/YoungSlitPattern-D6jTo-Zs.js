var e=`import React, {useMemo} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
\r
export interface YoungSlitPatternProps {\r
  mode?: 'monochromatic' | 'white-light';\r
  /** Wavelength in nanometers (380..750 nm) used when mode === 'monochromatic' */\r
  wavelengthNm?: number;\r
  /** Slit separation a in mm (display value) */\r
  slitSeparationMm?: number;\r
  /** Screen distance D in meters (display value) */\r
  screenDistanceM?: number;\r
  /** Probe coordinate on screen expressed in fringe spacing units x / i (default 1.5 -> dark/bright contrast) */\r
  probeFringeOrder?: number | ((t: number) => number);\r
  probeLabel?: string;\r
  showFormulaCard?: boolean;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const wavelengthToRgb = (nm: number): [number, number, number] => {\r
  let r = 0;\r
  let g = 0;\r
  let b = 0;\r
  if (nm >= 380 && nm < 440) {\r
    r = -(nm - 440) / (440 - 380);\r
    b = 1;\r
  } else if (nm >= 440 && nm < 490) {\r
    g = (nm - 440) / (490 - 440);\r
    b = 1;\r
  } else if (nm >= 490 && nm < 510) {\r
    g = 1;\r
    b = -(nm - 510) / (510 - 490);\r
  } else if (nm >= 510 && nm < 580) {\r
    r = (nm - 510) / (580 - 510);\r
    g = 1;\r
  } else if (nm >= 580 && nm < 645) {\r
    r = 1;\r
    g = -(nm - 645) / (645 - 580);\r
  } else if (nm >= 645 && nm <= 760) {\r
    r = 1;\r
  }\r
  const factor =\r
    nm < 420\r
      ? 0.4 + (0.6 * (nm - 380)) / 40\r
      : nm > 700\r
        ? 0.4 + (0.6 * (760 - nm)) / 60\r
        : 1;\r
  return [\r
    Math.round(255 * Math.pow(r * factor, 0.85)),\r
    Math.round(255 * Math.pow(g * factor, 0.85)),\r
    Math.round(255 * Math.pow(b * factor, 0.85)),\r
  ];\r
};\r
\r
const WHITE_BANDS = [670, 610, 575, 532, 485, 450, 415];\r
\r
export const YoungSlitPattern: React.FC<YoungSlitPatternProps> = ({\r
  mode = 'monochromatic',\r
  wavelengthNm = 632,\r
  slitSeparationMm = 1.0,\r
  screenDistanceM = 2.0,\r
  probeFringeOrder = 2.0,\r
  probeLabel = 'M',\r
  showFormulaCard = true,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1040,\r
  height = 620,\r
  ariaLabel = 'Young double-slit light interference pattern',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const t = Math.max(0, frame - delayFrames) / fps;\r
\r
  const slitX = width * 0.2;\r
  const screenX = width * 0.68;\r
  const midY = height * 0.5;\r
  const halfSlitPx = 68;\r
  const s1Y = midY - halfSlitPx;\r
  const s2Y = midY + halfSlitPx;\r
\r
  const fringePx = 56;\r
  const probeOrder =\r
    typeof probeFringeOrder === 'function' ? probeFringeOrder(t) : probeFringeOrder;\r
  const clampedOrder = Math.max(-3.2, Math.min(3.2, probeOrder));\r
  const probeY = midY - clampedOrder * fringePx;\r
\r
  const bandLeft = screenX + 46;\r
  const bandW = 154;\r
  const bandTop = 64;\r
  const bandH = height - 128;\r
\r
  const monoRgb = wavelengthToRgb(wavelengthNm);\r
\r
  // Sample crisp horizontal interference strips on magnified screen panel\r
  const strips = useMemo(() => {\r
    const count = 92;\r
    const stepH = bandH / count;\r
    const refNm = Math.max(380, Math.min(750, wavelengthNm));\r
    const items: Array<{y: number; h: number; fill: string}> = [];\r
\r
    for (let i = 0; i < count; i++) {\r
      const cy = bandTop + (i + 0.5) * stepH;\r
      const orderCoord = (midY - cy) / fringePx; // signed k\r
\r
      if (mode === 'monochromatic') {\r
        const intensity = Math.pow(Math.cos(Math.PI * orderCoord), 2);\r
        const [r, g, b] = monoRgb;\r
        items.push({\r
          y: bandTop + i * stepH,\r
          h: stepH + 0.8,\r
          fill: \`rgba(\${r}, \${g}, \${b}, \${(0.06 + 0.92 * intensity).toFixed(3)})\`,\r
        });\r
      } else {\r
        let sumR = 0;\r
        let sumG = 0;\r
        let sumB = 0;\r
        for (const nm of WHITE_BANDS) {\r
          const localOrder = orderCoord * (550 / nm);\r
          const inten = Math.pow(Math.cos(Math.PI * localOrder), 2);\r
          const [r, g, b] = wavelengthToRgb(nm);\r
          sumR += r * inten;\r
          sumG += g * inten;\r
          sumB += b * inten;\r
        }\r
        const norm = 2.6;\r
        const rr = Math.min(255, Math.round(sumR / norm));\r
        const gg = Math.min(255, Math.round(sumG / norm));\r
        const bb = Math.min(255, Math.round(sumB / norm));\r
        items.push({\r
          y: bandTop + i * stepH,\r
          h: stepH + 0.8,\r
          fill: \`rgb(\${rr}, \${gg}, \${bb})\`,\r
        });\r
      }\r
    }\r
    return {items, refNm};\r
  }, [mode, wavelengthNm, monoRgb, bandTop, bandH, midY, fringePx]);\r
\r
  const rayColor =\r
    mode === 'monochromatic'\r
      ? \`rgb(\${monoRgb[0]}, \${monoRgb[1]}, \${monoRgb[2]})\`\r
      : theme.colors.warning;\r
\r
  const isBright = Math.abs(clampedOrder - Math.round(clampedOrder)) < 0.18;\r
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
      {/* Principal optical centerline S1S2 -> O */}\r
      <line\r
        x1={slitX - 90}\r
        y1={midY}\r
        x2={screenX}\r
        y2={midY}\r
        stroke={theme.colors.border}\r
        strokeWidth={2}\r
        strokeDasharray="6 6"\r
      />\r
\r
      {/* Double-slit barrier screen */}\r
      <line x1={slitX} y1={72} x2={slitX} y2={s1Y - 11} stroke={theme.colors.textSecondary} strokeWidth={6} strokeLinecap="round" />\r
      <line x1={slitX} y1={s1Y + 11} x2={slitX} y2={s2Y - 11} stroke={theme.colors.textSecondary} strokeWidth={6} strokeLinecap="round" />\r
      <line x1={slitX} y1={s2Y + 11} x2={slitX} y2={height - 72} stroke={theme.colors.textSecondary} strokeWidth={6} strokeLinecap="round" />\r
\r
      <SvgLatex latex="S_1" x={slitX - 28} y={s1Y} fontSize={21} color={theme.colors.textPrimary} halo={halo} />\r
      <SvgLatex latex="S_2" x={slitX - 28} y={s2Y} fontSize={21} color={theme.colors.textPrimary} halo={halo} />\r
\r
      {/* Slit separation bracket a */}\r
      <line x1={slitX - 66} y1={s1Y} x2={slitX - 66} y2={s2Y} stroke={theme.colors.textMuted} strokeWidth={1.8} />\r
      <line x1={slitX - 73} y1={s1Y} x2={slitX - 59} y2={s1Y} stroke={theme.colors.textMuted} strokeWidth={1.8} />\r
      <line x1={slitX - 73} y1={s2Y} x2={slitX - 59} y2={s2Y} stroke={theme.colors.textMuted} strokeWidth={1.8} />\r
      <SvgLatex latex="a" x={slitX - 84} y={midY} fontSize={21} color={theme.colors.textSecondary} halo={halo} />\r
\r
      {/* Distance D bracket */}\r
      <line x1={slitX} y1={height - 46} x2={screenX} y2={height - 46} stroke={theme.colors.textMuted} strokeWidth={1.8} />\r
      <line x1={slitX} y1={height - 54} x2={slitX} y2={height - 38} stroke={theme.colors.textMuted} strokeWidth={1.8} />\r
      <line x1={screenX} y1={height - 54} x2={screenX} y2={height - 38} stroke={theme.colors.textMuted} strokeWidth={1.8} />\r
      <SvgLatex\r
        latex={\`D = \${screenDistanceM.toFixed(1)}\\\\,\\\\text{m}\`}\r
        x={(slitX + screenX) / 2}\r
        y={height - 26}\r
        fontSize={20}\r
        color={theme.colors.textSecondary}\r
        halo={halo}\r
      />\r
\r
      {/* Observation screen axis E */}\r
      <line x1={screenX} y1={bandTop} x2={screenX} y2={bandTop + bandH} stroke={theme.colors.axis} strokeWidth={3} />\r
      <SvgLatex latex="O" x={screenX - 18} y={midY + 20} fontSize={20} color={theme.colors.textMuted} halo={halo} />\r
      <SvgLatex latex="E" x={screenX} y={bandTop - 22} fontSize={22} color={theme.colors.textPrimary} />\r
\r
      {/* Coherent rays S1->M and S2->M */}\r
      <line x1={slitX} y1={s1Y} x2={screenX} y2={probeY} stroke={rayColor} strokeWidth={2.5} />\r
      <line x1={slitX} y1={s2Y} x2={screenX} y2={probeY} stroke={rayColor} strokeWidth={2.5} />\r
\r
      {/* Horizontal dashed link from screen point M to fringe band */}\r
      <line\r
        x1={screenX}\r
        y1={probeY}\r
        x2={bandLeft + bandW}\r
        y2={probeY}\r
        stroke={theme.colors.accent}\r
        strokeWidth={1.8}\r
        strokeDasharray="5 4"\r
      />\r
      <circle\r
        cx={screenX}\r
        cy={probeY}\r
        r={6.5}\r
        fill={isBright ? theme.colors.success : theme.colors.warning}\r
        stroke={theme.colors.background}\r
        strokeWidth={2}\r
      />\r
      <SvgLatex\r
        latex={probeLabel}\r
        x={screenX - 22}\r
        y={probeY - 14}\r
        fontSize={22}\r
        color={theme.colors.textPrimary}\r
        halo={halo}\r
      />\r
\r
      {/* Magnified Interference Fringe Panel */}\r
      <rect\r
        x={bandLeft}\r
        y={bandTop}\r
        width={bandW}\r
        height={bandH}\r
        rx={8}\r
        fill="#050811"\r
        stroke={theme.colors.border}\r
        strokeWidth={2}\r
      />\r
      {strips.items.map((st, idx) => (\r
        <rect key={\`fr-\${idx}\`} x={bandLeft + 2} y={st.y} width={bandW - 4} height={st.h} fill={st.fill} />\r
      ))}\r
\r
      {/* Bright fringe order ticks along right side of fringe panel */}\r
      {[-3, -2, -1, 0, 1, 2, 3].map((k) => {\r
        const yk = midY - k * fringePx;\r
        if (yk < bandTop + 12 || yk > bandTop + bandH - 12) return null;\r
        return (\r
          <g key={\`k-\${k}\`}>\r
            <line\r
              x1={bandLeft + bandW}\r
              y1={yk}\r
              x2={bandLeft + bandW + 10}\r
              y2={yk}\r
              stroke={theme.colors.textMuted}\r
              strokeWidth={1.8}\r
            />\r
            <SvgLatex\r
              latex={k === 0 ? '0' : \`\${k > 0 ? '+' : ''}\${k}\`}\r
              x={bandLeft + bandW + 28}\r
              y={yk}\r
              fontSize={18}\r
              color={k === 0 ? theme.colors.textPrimary : theme.colors.textMuted}\r
            />\r
          </g>\r
        );\r
      })}\r
\r
      {/* Formula & parameters card */}\r
      {showFormulaCard && (\r
        <g transform={\`translate(28, 28)\`}>\r
          <rect\r
            x={0}\r
            y={0}\r
            width={340}\r
            height={92}\r
            rx={10}\r
            fill={theme.colors.surfaceOverlay}\r
            stroke={theme.colors.border}\r
            strokeWidth={1.6}\r
          />\r
          <SvgLatex\r
            latex={\`i = \\\\frac{\\\\lambda D}{a}\\\\quad(\\\\lambda = \${mode === 'white-light' ? '\\\\text{trắng}' : \`\${wavelengthNm}\\\\,\\\\text{nm}\`})\`}\r
            x={170}\r
            y={30}\r
            fontSize={19}\r
            color={theme.colors.textPrimary}\r
            boxWidth={320}\r
          />\r
          <SvgLatex\r
            latex={\`a = \${slitSeparationMm.toFixed(1)}\\\\,\\\\text{mm},\\\\quad x_M = \${clampedOrder.toFixed(2)}\\\\,i\`}\r
            x={170}\r
            y={66}\r
            fontSize={18}\r
            color={theme.colors.accent}\r
            boxWidth={320}\r
          />\r
        </g>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};