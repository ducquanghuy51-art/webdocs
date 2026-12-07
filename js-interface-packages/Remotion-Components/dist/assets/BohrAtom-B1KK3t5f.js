var e=`import React from 'react';\r
import {interpolate, spring} from 'remotion';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
\r
export interface BohrAtomElectronTransition {\r
  fromShell: number;\r
  toShell: number;\r
  delayFrames?: number;\r
}\r
\r
export interface BohrAtomProps {\r
  symbol: string;\r
  protons?: number;\r
  shells: number[];\r
  angularSpeed?: number;\r
  size?: number;\r
  nucleusColor?: string;\r
  electronColor?: string;\r
  delayFrames?: number;\r
  /** Highlight outermost valence electron shell */\r
  highlightValenceShell?: boolean;\r
  /** Ionization state: +1 ejects 1 outer electron; -1 captures 1 incoming electron */\r
  ionCharge?: number;\r
  /** Optional quantum jump between shells accompanied by photon emission/absorption */\r
  electronTransition?: BohrAtomElectronTransition;\r
  style?: React.CSSProperties;\r
}\r
\r
export const BohrAtom: React.FC<BohrAtomProps> = ({\r
  symbol,\r
  protons,\r
  shells,\r
  angularSpeed = 0.85,\r
  size = 640,\r
  nucleusColor,\r
  electronColor,\r
  delayFrames = 0,\r
  highlightValenceShell = false,\r
  ionCharge = 0,\r
  electronTransition,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedNucleusColor = nucleusColor ?? theme.colors.accent;\r
  const resolvedElectronColor = electronColor ?? theme.colors.warning;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const localFrame = Math.max(0, frame - delayFrames);\r
  const t = localFrame / fps;\r
  const cx = size / 2;\r
  const cy = size / 2;\r
  const nucleusRadius = Math.max(36, size * 0.085);\r
  const maxShellRadius = size * 0.43;\r
  const shellStep =\r
    shells.length > 0 ? (maxShellRadius - nucleusRadius - 24) / shells.length : 0;\r
\r
  const enterScale = spring({\r
    frame: localFrame,\r
    fps,\r
    config: {damping: 18, stiffness: 120},\r
  });\r
\r
  const getShellRadius = (idxZeroBased: number) =>\r
    nucleusRadius + 24 + (idxZeroBased + 1) * shellStep;\r
\r
  const ionProgress =\r
    ionCharge !== 0\r
      ? interpolate(localFrame, [15, 50], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : 0;\r
\r
  // Format ion symbol e.g. Na^+, Mg^{2+}, Cl^-\r
  const chargeAbs = Math.abs(Math.round(ionCharge));\r
  const chargeSign = ionCharge > 0 ? '+' : '-';\r
  const showIonBadge = ionCharge !== 0 && ionProgress > 0.45;\r
  const nucleusSymbolLatex = showIonBadge\r
    ? \`\\\\text{\${symbol}}^{\${chargeAbs > 1 ? chargeAbs : ''}\${chargeSign}}\`\r
    : \`\\\\text{\${symbol}}\`;\r
\r
  return (\r
    <svg\r
      width={size}\r
      height={size}\r
      viewBox={\`0 0 \${size} \${size}\`}\r
      aria-label={\`Bohr model of \${symbol}\`}\r
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      <g transform={\`translate(\${cx}, \${cy}) scale(\${enterScale.toFixed(3)})\`}>\r
        {/* Electron shells and orbiting electrons */}\r
        {shells.map((electronCount, sIdx) => {\r
          const r = getShellRadius(sIdx);\r
          const isValence = highlightValenceShell && sIdx === shells.length - 1;\r
          const speed = angularSpeed / (1 + sIdx * 0.35);\r
          const direction = sIdx % 2 === 0 ? 1 : -1;\r
\r
          const electrons: React.ReactNode[] = [];\r
          for (let eIdx = 0; eIdx < electronCount; eIdx++) {\r
            const baseAngle = (2 * Math.PI * eIdx) / Math.max(1, electronCount);\r
            const angle = baseAngle + direction * speed * t;\r
            const isEjectedOuter =\r
              ionCharge > 0 &&\r
              sIdx === shells.length - 1 &&\r
              eIdx < Math.min(electronCount, Math.round(ionCharge));\r
\r
            const radialBoost = isEjectedOuter ? ionProgress * (size * 0.16) : 0;\r
            const eRadius = r + radialBoost;\r
            const ex = eRadius * Math.cos(angle);\r
            const ey = eRadius * Math.sin(angle);\r
            const eOpacity = isEjectedOuter ? Math.max(0.22, 1 - ionProgress * 0.75) : 1;\r
\r
            electrons.push(\r
              <g key={\`e-\${sIdx}-\${eIdx}\`} opacity={eOpacity}>\r
                <circle\r
                  cx={ex}\r
                  cy={ey}\r
                  r={isValence ? 10.5 : 9}\r
                  fill={isValence ? theme.colors.accent : resolvedElectronColor}\r
                />\r
                <circle\r
                  cx={ex}\r
                  cy={ey}\r
                  r={isValence ? 16 : 14}\r
                  fill="none"\r
                  stroke={isValence ? theme.colors.accent : resolvedElectronColor}\r
                  opacity={isValence ? 0.55 : 0.35}\r
                  strokeWidth={2}\r
                />\r
              </g>\r
            );\r
          }\r
\r
          return (\r
            <g key={\`shell-\${sIdx}\`}>\r
              <circle\r
                cx={0}\r
                cy={0}\r
                r={r}\r
                fill="none"\r
                stroke={isValence ? theme.colors.accent : theme.colors.border}\r
                strokeWidth={isValence ? 2.8 : 2}\r
                strokeDasharray={isValence ? undefined : '6 6'}\r
                strokeOpacity={isValence ? 0.85 : 1}\r
              />\r
              {electrons}\r
            </g>\r
          );\r
        })}\r
\r
        {/* Captured incoming electron for anions (ionCharge < 0) */}\r
        {ionCharge < 0 &&\r
          shells.length > 0 &&\r
          Array.from({length: Math.min(3, Math.abs(Math.round(ionCharge)))}, (_, k) => {\r
            const targetR = getShellRadius(shells.length - 1);\r
            const rNow = targetR + (1 - ionProgress) * (size * 0.17);\r
            const ang = -Math.PI / 4 + k * 0.45 + 0.5 * t;\r
            return (\r
              <g key={\`cap-\${k}\`} opacity={0.35 + 0.65 * ionProgress}>\r
                <circle cx={rNow * Math.cos(ang)} cy={rNow * Math.sin(ang)} r={10} fill={theme.colors.success} />\r
                <circle\r
                  cx={rNow * Math.cos(ang)}\r
                  cy={rNow * Math.sin(ang)}\r
                  r={15}\r
                  fill="none"\r
                  stroke={theme.colors.success}\r
                  strokeWidth={2}\r
                />\r
              </g>\r
            );\r
          })}\r
\r
        {/* Optional quantum jump + emitted/absorbed photon wave */}\r
        {electronTransition &&\r
          electronTransition.fromShell >= 1 &&\r
          electronTransition.toShell >= 1 &&\r
          electronTransition.fromShell <= shells.length &&\r
          electronTransition.toShell <= shells.length &&\r
          (() => {\r
            const rFrom = getShellRadius(electronTransition.fromShell - 1);\r
            const rTo = getShellRadius(electronTransition.toShell - 1);\r
            const tDelay = electronTransition.delayFrames ?? 18;\r
            const jumpProg = interpolate(localFrame - tDelay, [0, 24], [0, 1], {\r
              extrapolateLeft: 'clamp',\r
              extrapolateRight: 'clamp',\r
            });\r
            const jAng = -Math.PI / 6;\r
            const rCur = rFrom + (rTo - rFrom) * jumpProg;\r
            const jx = rCur * Math.cos(jAng);\r
            const jy = rCur * Math.sin(jAng);\r
            const photonProg = interpolate(localFrame - (tDelay + 14), [0, 28], [0, 1], {\r
              extrapolateLeft: 'clamp',\r
              extrapolateRight: 'clamp',\r
            });\r
            const wavePts: string[] = [];\r
            if (photonProg > 0.05) {\r
              const steps = 20;\r
              const startX = rTo * Math.cos(jAng) + 12;\r
              const startY = rTo * Math.sin(jAng) - 8;\r
              const len = 72 * photonProg;\r
              for (let s = 0; s <= steps; s++) {\r
                const u = s / steps;\r
                wavePts.push(\r
                  \`\${(startX + u * len).toFixed(1)},\${(startY + Math.sin(u * Math.PI * 4) * 6).toFixed(1)}\`\r
                );\r
              }\r
            }\r
            return (\r
              <g>\r
                <line\r
                  x1={rFrom * Math.cos(jAng)}\r
                  y1={rFrom * Math.sin(jAng)}\r
                  x2={jx}\r
                  y2={jy}\r
                  stroke={theme.colors.danger}\r
                  strokeWidth={2.5}\r
                  strokeDasharray="4 4"\r
                />\r
                <circle cx={jx} cy={jy} r={10} fill={theme.colors.danger} />\r
                {wavePts.length > 2 && (\r
                  <g>\r
                    <polyline\r
                      points={wavePts.join(' ')}\r
                      fill="none"\r
                      stroke={theme.colors.danger}\r
                      strokeWidth={2.4}\r
                    />\r
                    {photonProg > 0.6 && (\r
                      <SvgLatex\r
                        latex="hf"\r
                        x={rTo * Math.cos(jAng) + 104}\r
                        y={rTo * Math.sin(jAng) - 10}\r
                        fontSize={18}\r
                        color={theme.colors.danger}\r
                        halo\r
                      />\r
                    )}\r
                  </g>\r
                )}\r
              </g>\r
            );\r
          })()}\r
\r
        {/* Nucleus */}\r
        <circle cx={0} cy={0} r={nucleusRadius} fill={resolvedNucleusColor} />\r
        <SvgLatex\r
          latex={nucleusSymbolLatex}\r
          x={0}\r
          y={protons !== undefined ? -10 : 0}\r
          fontSize={30}\r
          color={theme.colors.textOnAccent}\r
          anchor="center"\r
          boxWidth={nucleusRadius * 2.2}\r
          boxHeight={40}\r
        />\r
        {protons !== undefined && (\r
          <SvgLatex\r
            latex={\`\${protons}p^+\`}\r
            x={0}\r
            y={18}\r
            fontSize={18}\r
            color={theme.colors.textOnAccent}\r
            anchor="center"\r
            boxWidth={nucleusRadius * 2}\r
            boxHeight={32}\r
          />\r
        )}\r
      </g>\r
    </svg>\r
  );\r
};\r
`;export{e as default};