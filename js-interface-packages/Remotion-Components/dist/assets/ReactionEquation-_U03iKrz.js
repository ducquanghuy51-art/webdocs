var e=`import React from 'react';\r
import {spring} from 'remotion';\r
import {ClipWipe, Fade, Latex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
\r
export interface ReactionSpecies {\r
  coeff?: string;\r
  latex: string;\r
  state?: 's' | 'l' | 'g' | 'aq';\r
  precipitate?: boolean;\r
  gas?: boolean;\r
  oxidationNumber?: string;\r
}\r
\r
export interface OxidationStep {\r
  fromSpeciesIdx: number;\r
  toSpeciesIdx: number;\r
  electronDeltaLabel: string;\r
  multiplier?: string;\r
}\r
\r
export interface ReactionEquationProps {\r
  reactants: ReactionSpecies[];\r
  products: ReactionSpecies[];\r
  conditionLatex?: string;\r
  arrowType?: 'forward' | 'reversible' | 'equilibrium' | 'resonance';\r
  enthalpyLatex?: string;\r
  oxidationSteps?: OxidationStep[];\r
  showBalancing?: boolean;\r
  fontSize?: number;\r
  accentColor?: string;\r
  delayFrames?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
export const ReactionEquation: React.FC<ReactionEquationProps> = ({\r
  reactants,\r
  products,\r
  conditionLatex,\r
  arrowType = 'forward',\r
  enthalpyLatex,\r
  oxidationSteps,\r
  showBalancing = false,\r
  fontSize = 52,\r
  accentColor,\r
  delayFrames = 0,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const localFrame = Math.max(0, frame - delayFrames);\r
  const coeffScale = showBalancing\r
    ? spring({\r
        frame: Math.max(0, localFrame - 24),\r
        fps,\r
        config: {damping: 14, stiffness: 150},\r
      })\r
    : 1;\r
\r
  const isExothermic = Boolean(enthalpyLatex && enthalpyLatex.includes('-'));\r
\r
  const rowStyle: React.CSSProperties = {\r
    display: 'flex',\r
    flexDirection: 'row',\r
    alignItems: 'center',\r
    justifyContent: 'center',\r
    flexWrap: 'wrap',\r
    gap: 20,\r
    fontFamily: theme.typography.fontFamily,\r
    ...style,\r
  };\r
\r
  const renderSpeciesList = (items: ReactionSpecies[], prefix: string) =>\r
    items.map((item, idx) => (\r
      <React.Fragment key={\`\${prefix}-\${idx}\`}>\r
        {idx > 0 && (\r
          <Latex\r
            latex="+"\r
            fontSize={fontSize * 0.85}\r
            color={theme.colors.textMuted}\r
          />\r
        )}\r
        <span\r
          style={{\r
            display: 'inline-flex',\r
            flexDirection: 'column',\r
            alignItems: 'center',\r
            gap: 2,\r
          }}\r
        >\r
          {item.oxidationNumber && (\r
            <Fade delayFrames={delayFrames + 8} inFrames={12}>\r
              <Latex\r
                latex={item.oxidationNumber}\r
                fontSize={Math.round(fontSize * 0.46)}\r
                color={theme.colors.warning}\r
              />\r
            </Fade>\r
          )}\r
          <span style={{display: 'inline-flex', alignItems: 'baseline', gap: 5}}>\r
            {item.coeff && (\r
              <span\r
                style={{\r
                  display: 'inline-block',\r
                  transform: \`scale(\${(0.85 + 0.15 * coeffScale).toFixed(3)})\`,\r
                }}\r
              >\r
                <Latex\r
                  latex={item.coeff}\r
                  fontSize={fontSize}\r
                  color={showBalancing ? resolvedAccent : theme.colors.textPrimary}\r
                />\r
              </span>\r
            )}\r
            <Latex\r
              latex={item.latex}\r
              fontSize={fontSize}\r
              color={theme.colors.textPrimary}\r
            />\r
            {item.state && (\r
              <Latex\r
                latex={\`(\${item.state})\`}\r
                fontSize={Math.round(fontSize * 0.56)}\r
                color={theme.colors.textSecondary}\r
              />\r
            )}\r
            {item.precipitate && (\r
              <Latex\r
                latex="\\downarrow"\r
                fontSize={Math.round(fontSize * 0.72)}\r
                color={theme.colors.warning}\r
              />\r
            )}\r
            {item.gas && (\r
              <Latex\r
                latex="\\uparrow"\r
                fontSize={Math.round(fontSize * 0.72)}\r
                color={theme.colors.success}\r
              />\r
            )}\r
          </span>\r
        </span>\r
      </React.Fragment>\r
    ));\r
\r
  const renderArrow = () => {\r
    if (arrowType === 'reversible' || arrowType === 'equilibrium') {\r
      return (\r
        <svg\r
          width={116}\r
          height={34}\r
          viewBox="0 0 116 34"\r
          aria-label="Reversible reaction arrow"\r
          style={{display: 'block', maxWidth: '100%', height: 'auto'}}\r
        >\r
          {/* Top forward harpoon */}\r
          <line x1={6} y1={12} x2={106} y2={12} stroke={resolvedAccent} strokeWidth={3.2} strokeLinecap="round" />\r
          <polygon points="110,12 93,4 93,12" fill={resolvedAccent} />\r
          {/* Bottom reverse harpoon */}\r
          <line x1={10} y1={22} x2={110} y2={22} stroke={resolvedAccent} strokeWidth={3.2} strokeLinecap="round" />\r
          <polygon points="6,22 23,30 23,22" fill={resolvedAccent} />\r
        </svg>\r
      );\r
    }\r
    if (arrowType === 'resonance') {\r
      return (\r
        <svg\r
          width={116}\r
          height={28}\r
          viewBox="0 0 116 28"\r
          aria-label="Resonance arrow"\r
          style={{display: 'block', maxWidth: '100%', height: 'auto'}}\r
        >\r
          <line x1={14} y1={14} x2={102} y2={14} stroke={resolvedAccent} strokeWidth={3.6} strokeLinecap="round" />\r
          <polygon points="112,14 96,6 96,22" fill={resolvedAccent} />\r
          <polygon points="4,14 20,6 20,22" fill={resolvedAccent} />\r
        </svg>\r
      );\r
    }\r
    return (\r
      <svg\r
        width={110}\r
        height={28}\r
        viewBox="0 0 110 28"\r
        aria-label="Reaction arrow"\r
        style={{display: 'block', maxWidth: '100%', height: 'auto'}}\r
      >\r
        <line\r
          x1={4}\r
          y1={14}\r
          x2={94}\r
          y2={14}\r
          stroke={resolvedAccent}\r
          strokeWidth={4}\r
          strokeLinecap="round"\r
        />\r
        <polygon points="106,14 88,5 88,23" fill={resolvedAccent} />\r
      </svg>\r
    );\r
  };\r
\r
  return (\r
    <Fade delayFrames={delayFrames} inFrames={16}>\r
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>\r
        <div style={rowStyle}>\r
          {renderSpeciesList(reactants, 'r')}\r
\r
          {/* Reaction arrow with optional condition above */}\r
          <div\r
            style={{\r
              display: 'flex',\r
              flexDirection: 'column',\r
              alignItems: 'center',\r
              gap: 6,\r
              margin: '0 8px',\r
            }}\r
          >\r
            {conditionLatex && (\r
              <Fade delayFrames={delayFrames + 14} inFrames={14}>\r
                <Latex\r
                  latex={conditionLatex}\r
                  fontSize={Math.round(fontSize * 0.55)}\r
                  color={theme.colors.warning}\r
                />\r
              </Fade>\r
            )}\r
            <ClipWipe direction="ltr" delayFrames={delayFrames + 10} durationFrames={22}>\r
              {renderArrow()}\r
            </ClipWipe>\r
          </div>\r
\r
          {renderSpeciesList(products, 'p')}\r
\r
          {enthalpyLatex && (\r
            <Fade delayFrames={delayFrames + 22} inFrames={14}>\r
              <div\r
                style={{\r
                  marginLeft: 10,\r
                  padding: '6px 14px',\r
                  borderRadius: 10,\r
                  backgroundColor: theme.colors.surfaceElevated,\r
                  border: \`1.5px solid \${isExothermic ? theme.colors.danger : theme.colors.accent}\`,\r
                }}\r
              >\r
                <Latex\r
                  latex={enthalpyLatex}\r
                  fontSize={Math.round(fontSize * 0.58)}\r
                  color={isExothermic ? theme.colors.danger : theme.colors.accent}\r
                />\r
              </div>\r
            </Fade>\r
          )}\r
        </div>\r
\r
        {/* Redox electron-balance step summary */}\r
        {oxidationSteps && oxidationSteps.length > 0 && (\r
          <Fade delayFrames={delayFrames + 24} inFrames={16}>\r
            <div\r
              style={{\r
                display: 'flex',\r
                flexWrap: 'wrap',\r
                justifyContent: 'center',\r
                gap: 16,\r
                padding: '10px 18px',\r
                borderRadius: 12,\r
                backgroundColor: theme.colors.surfaceOverlay,\r
                border: \`1.5px solid \${theme.colors.border}\`,\r
              }}\r
            >\r
              {oxidationSteps.map((st, sIdx) => {\r
                const fromSp = reactants[st.fromSpeciesIdx];\r
                const toSp = products[st.toSpeciesIdx];\r
                if (!fromSp || !toSp) return null;\r
                const isOxidation = st.electronDeltaLabel.includes('-');\r
                const stepCol = isOxidation ? theme.colors.danger : theme.colors.success;\r
                return (\r
                  <div\r
                    key={\`ox-\${sIdx}\`}\r
                    style={{display: 'flex', alignItems: 'center', gap: 10}}\r
                  >\r
                    <Latex\r
                      latex={\`\${fromSp.latex} \\\\xrightarrow{\\\\;\${st.electronDeltaLabel}\\\\;} \${toSp.latex}\`}\r
                      fontSize={Math.round(fontSize * 0.48)}\r
                      color={stepCol}\r
                    />\r
                    {st.multiplier && (\r
                      <Latex\r
                        latex={\`(\${st.multiplier})\`}\r
                        fontSize={Math.round(fontSize * 0.45)}\r
                        color={theme.colors.warning}\r
                      />\r
                    )}\r
                  </div>\r
                );\r
              })}\r
            </div>\r
          </Fade>\r
        )}\r
      </div>\r
    </Fade>\r
  );\r
};\r
`;export{e as default};