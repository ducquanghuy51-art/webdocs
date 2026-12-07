var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
\r
export interface OrbitalSubshell {\r
  label: string;\r
  boxes: Array<'empty' | 'up' | 'down' | 'paired'>;\r
  highlight?: boolean;\r
}\r
\r
export interface OrbitalDiagramProps {\r
  mode?: 'boxes' | 'shapes' | 'both';\r
  subshells?: OrbitalSubshell[];\r
  aoShape?: 's' | 'px' | 'py' | 'pz' | 'dz2' | 'dx2y2';\r
  elementLabel?: string;\r
  showRulesCheck?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const DEFAULT_SUBSHELLS: OrbitalSubshell[] = [\r
  {label: '1s', boxes: ['paired']},\r
  {label: '2s', boxes: ['paired']},\r
  {label: '2p', boxes: ['up', 'up', 'up'], highlight: true},\r
];\r
\r
const renderSpinArrow = (\r
  x: number,\r
  yCenter: number,\r
  dir: 'up' | 'down',\r
  color: string,\r
  progress: number\r
) => {\r
  if (progress <= 0.05) return null;\r
  const h = 24 * progress;\r
  const y1 = dir === 'up' ? yCenter + h / 2 : yCenter - h / 2;\r
  const y2 = dir === 'up' ? yCenter - h / 2 : yCenter + h / 2;\r
  const tipDir = dir === 'up' ? -1 : 1;\r
  return (\r
    <g opacity={progress}>\r
      <line x1={x} y1={y1} x2={x} y2={y2} stroke={color} strokeWidth={2.8} strokeLinecap="round" />\r
      <polyline\r
        points={\`\${x - 4.5},\${y2 - tipDir * 6} \${x},\${y2} \${x + 4.5},\${y2 - tipDir * 6}\`}\r
        fill="none"\r
        stroke={color}\r
        strokeWidth={2.4}\r
        strokeLinecap="round"\r
        strokeLinejoin="round"\r
      />\r
    </g>\r
  );\r
};\r
\r
export const OrbitalDiagram: React.FC<OrbitalDiagramProps> = ({\r
  mode = 'both',\r
  subshells = DEFAULT_SUBSHELLS,\r
  aoShape = 'pz',\r
  elementLabel = '_{7}\\\\text{N}:\\\\; 1s^2\\\\,2s^2\\\\,2p^3',\r
  showRulesCheck = true,\r
  delayFrames = 0,\r
  width = 980,\r
  height = 560,\r
  ariaLabel = 'Atomic orbital box diagram and wavefunction shape',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const localFrame = Math.max(0, frame - delayFrames);\r
\r
  const boxSize = 48;\r
  const boxGap = 6;\r
  const subshellGap = 28;\r
  const showBoxes = mode === 'boxes' || mode === 'both';\r
  const showShapes = mode === 'shapes' || mode === 'both';\r
\r
  // Compute total width of subshell groups for clean alignment\r
  const totalBoxesWidth = subshells.reduce(\r
    (acc, sh, idx) =>\r
      acc + sh.boxes.length * (boxSize + boxGap) - boxGap + (idx > 0 ? subshellGap : 0),\r
    0\r
  );\r
\r
  const boxesCenterX = showShapes ? width * 0.34 : width * 0.5;\r
  const boxesStartX = Math.max(36, boxesCenterX - totalBoxesWidth / 2);\r
  const boxesY = height * 0.44;\r
\r
  // Compute cumulative spin stagger index so electrons fill one by one deterministically\r
  let cursorX = boxesStartX;\r
  let slotCounter = 0;\r
\r
  // Shape viewer center\r
  const shapeCx = showBoxes ? width * 0.78 : width * 0.5;\r
  const shapeCy = height * 0.52;\r
  const shapeScale = interpolate(localFrame, [6, 30], [0.4, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
\r
  const renderAoShape = () => {\r
    const plusCol = theme.colors.accent;\r
    const minusCol = theme.colors.warning;\r
    const axisLen = 128;\r
\r
    return (\r
      <g transform={\`translate(\${shapeCx}, \${shapeCy})\`}>\r
        {/* 3D isometric reference axes x, y, z */}\r
        <line x1={-axisLen * 0.75} y1={axisLen * 0.45} x2={axisLen * 0.75} y2={-axisLen * 0.45} stroke={theme.colors.border} strokeWidth={1.8} />\r
        <line x1={-axisLen} y1={0} x2={axisLen} y2={0} stroke={theme.colors.border} strokeWidth={1.8} />\r
        <line x1={0} y1={axisLen} x2={0} y2={-axisLen} stroke={theme.colors.border} strokeWidth={1.8} />\r
        <SvgLatex latex="z" x={12} y={-axisLen + 4} fontSize={18} color={theme.colors.textMuted} halo />\r
        <SvgLatex latex="y" x={axisLen + 10} y={-8} fontSize={18} color={theme.colors.textMuted} halo />\r
        <SvgLatex latex="x" x={-axisLen * 0.75 - 12} y={axisLen * 0.45 + 14} fontSize={18} color={theme.colors.textMuted} halo />\r
\r
        <g transform={\`scale(\${shapeScale.toFixed(3)})\`}>\r
          {aoShape === 's' && (\r
            <>\r
              <circle cx={0} cy={0} r={76} fill={plusCol} fillOpacity={0.34} stroke={plusCol} strokeWidth={3} />\r
              <SvgLatex latex="+" x={0} y={-24} fontSize={22} color={theme.colors.textPrimary} />\r
            </>\r
          )}\r
\r
          {(aoShape === 'pz' || aoShape === 'py' || aoShape === 'px') &&\r
            (() => {\r
              const rot = aoShape === 'pz' ? 0 : aoShape === 'py' ? 90 : -120;\r
              return (\r
                <g transform={\`rotate(\${rot})\`}>\r
                  <path\r
                    d="M 0 0 C -44 -34, -46 -104, 0 -106 C 46 -104, 44 -34, 0 0 Z"\r
                    fill={plusCol}\r
                    fillOpacity={0.38}\r
                    stroke={plusCol}\r
                    strokeWidth={2.8}\r
                  />\r
                  <path\r
                    d="M 0 0 C -44 34, -46 104, 0 106 C 46 104, 44 34, 0 0 Z"\r
                    fill={minusCol}\r
                    fillOpacity={0.34}\r
                    stroke={minusCol}\r
                    strokeWidth={2.8}\r
                  />\r
                  <SvgLatex latex="+" x={0} y={-58} fontSize={22} color={theme.colors.textPrimary} />\r
                  <SvgLatex latex="-" x={0} y={58} fontSize={22} color={theme.colors.textPrimary} />\r
                </g>\r
              );\r
            })()}\r
\r
          {aoShape === 'dz2' && (\r
            <g>\r
              <ellipse cx={0} cy={0} rx={68} ry={22} fill={minusCol} fillOpacity={0.28} stroke={minusCol} strokeWidth={2.6} />\r
              <path\r
                d="M 0 0 C -36 -30, -38 -98, 0 -102 C 38 -98, 36 -30, 0 0 Z"\r
                fill={plusCol}\r
                fillOpacity={0.42}\r
                stroke={plusCol}\r
                strokeWidth={2.8}\r
              />\r
              <path\r
                d="M 0 0 C -36 30, -38 98, 0 102 C 38 98, 36 30, 0 0 Z"\r
                fill={plusCol}\r
                fillOpacity={0.42}\r
                stroke={plusCol}\r
                strokeWidth={2.8}\r
              />\r
            </g>\r
          )}\r
\r
          {aoShape === 'dx2y2' && (\r
            <g>\r
              {[0, 180].map((deg) => (\r
                <path\r
                  key={\`dp-\${deg}\`}\r
                  transform={\`rotate(\${deg})\`}\r
                  d="M 0 0 C -30 -32, -32 -92, 0 -96 C 32 -92, 30 -32, 0 0 Z"\r
                  fill={plusCol}\r
                  fillOpacity={0.38}\r
                  stroke={plusCol}\r
                  strokeWidth={2.6}\r
                />\r
              ))}\r
              {[90, 270].map((deg) => (\r
                <path\r
                  key={\`dm-\${deg}\`}\r
                  transform={\`rotate(\${deg})\`}\r
                  d="M 0 0 C -30 -32, -32 -92, 0 -96 C 32 -92, 30 -32, 0 0 Z"\r
                  fill={minusCol}\r
                  fillOpacity={0.34}\r
                  stroke={minusCol}\r
                  strokeWidth={2.6}\r
                />\r
              ))}\r
            </g>\r
          )}\r
        </g>\r
\r
        <SvgLatex\r
          latex={\`\\\\text{AO } \${aoShape === 'dz2' ? 'd_{z^2}' : aoShape === 'dx2y2' ? 'd_{x^2-y^2}' : aoShape.length === 2 ? \`\${aoShape[0]}_\${aoShape[1]}\` : aoShape}\`}\r
          x={0}\r
          y={axisLen + 36}\r
          fontSize={22}\r
          color={theme.colors.textPrimary}\r
          halo\r
        />\r
      </g>\r
    );\r
  };\r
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
      {/* Element electron configuration header */}\r
      {elementLabel && (\r
        <g transform={\`translate(\${width / 2}, 52)\`}>\r
          <rect\r
            x={-250}\r
            y={-28}\r
            width={500}\r
            height={56}\r
            rx={12}\r
            fill={theme.colors.surfaceOverlay}\r
            stroke={theme.colors.border}\r
            strokeWidth={1.8}\r
          />\r
          <SvgLatex\r
            latex={elementLabel}\r
            x={0}\r
            y={0}\r
            fontSize={26}\r
            color={theme.colors.textPrimary}\r
          />\r
        </g>\r
      )}\r
\r
      {/* Orbital energy box diagrams (Hund & Pauli rules) */}\r
      {showBoxes && (\r
        <g>\r
          {subshells.map((sh, sIdx) => {\r
            const groupStart = cursorX;\r
            const groupWidth = sh.boxes.length * (boxSize + boxGap) - boxGap;\r
            cursorX += groupWidth + subshellGap;\r
\r
            return (\r
              <g key={\`sub-\${sIdx}\`}>\r
                {sh.boxes.map((state, bIdx) => {\r
                  const bx = groupStart + bIdx * (boxSize + boxGap);\r
                  const by = boxesY;\r
                  const slotIdx = slotCounter++;\r
                  const spinUpProg = interpolate(\r
                    localFrame - slotIdx * 5,\r
                    [0, 12],\r
                    [0, 1],\r
                    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}\r
                  );\r
                  const spinDownProg = interpolate(\r
                    localFrame - (slotIdx * 5 + 8),\r
                    [0, 12],\r
                    [0, 1],\r
                    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}\r
                  );\r
\r
                  return (\r
                    <g key={\`box-\${sIdx}-\${bIdx}\`}>\r
                      <rect\r
                        x={bx}\r
                        y={by}\r
                        width={boxSize}\r
                        height={boxSize}\r
                        rx={6}\r
                        fill={sh.highlight ? theme.colors.accentSoft : theme.colors.surfaceElevated}\r
                        stroke={sh.highlight ? theme.colors.accent : theme.colors.border}\r
                        strokeWidth={sh.highlight ? 2.6 : 2}\r
                      />\r
                      {(state === 'up' || state === 'paired') &&\r
                        renderSpinArrow(\r
                          bx + (state === 'paired' ? boxSize * 0.34 : boxSize * 0.5),\r
                          by + boxSize / 2,\r
                          'up',\r
                          theme.colors.accent,\r
                          spinUpProg\r
                        )}\r
                      {(state === 'down' || state === 'paired') &&\r
                        renderSpinArrow(\r
                          bx + (state === 'paired' ? boxSize * 0.66 : boxSize * 0.5),\r
                          by + boxSize / 2,\r
                          'down',\r
                          theme.colors.warning,\r
                          spinDownProg\r
                        )}\r
                    </g>\r
                  );\r
                })}\r
                <SvgLatex\r
                  latex={sh.label}\r
                  x={groupStart + groupWidth / 2}\r
                  y={boxesY + boxSize + 28}\r
                  fontSize={22}\r
                  color={sh.highlight ? theme.colors.accent : theme.colors.textSecondary}\r
                />\r
              </g>\r
            );\r
          })}\r
\r
          {showRulesCheck && (\r
            <g transform={\`translate(\${boxesCenterX - 210}, \${boxesY + boxSize + 72})\`}>\r
              <rect\r
                x={0}\r
                y={0}\r
                width={420}\r
                height={52}\r
                rx={10}\r
                fill={theme.colors.surfaceOverlay}\r
                stroke={theme.colors.borderSubtle}\r
                strokeWidth={1.6}\r
              />\r
              <text\r
                x={210}\r
                y={32}\r
                textAnchor="middle"\r
                fill={theme.colors.success}\r
                fontSize={18}\r
                fontWeight={600}\r
                fontFamily={theme.typography.fontFamily}\r
              >\r
                Hund & Pauli: Phân bố đều spin cùng chiều trước khi ghép đôi\r
              </text>\r
            </g>\r
          )}\r
        </g>\r
      )}\r
\r
      {/* 3D Atomic Orbital Wavefunction Lobes */}\r
      {showShapes && renderAoShape()}\r
    </svg>\r
  );\r
};\r
`;export{e as default};