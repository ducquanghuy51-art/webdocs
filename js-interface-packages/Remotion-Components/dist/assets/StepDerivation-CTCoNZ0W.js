var e=`import React from 'react';\r
import {interpolate, spring} from 'remotion';\r
import {Latex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
\r
export interface DerivationStep {\r
  id: string;\r
  left?: string;\r
  relation?: string;\r
  right: string;\r
  note?: string;\r
  noteMath?: string;\r
  accent?: 'default' | 'highlight' | 'result';\r
  delayFrames?: number;\r
}\r
\r
export interface StepDerivationProps {\r
  steps: DerivationStep[];\r
  alignRelations?: boolean;\r
  focusMode?: 'all' | 'active-bright';\r
  inactiveOpacity?: number;\r
  fontSize?: number;\r
  /** Stagger interval between derivation steps in frames. */\r
  staggerFrames?: number;\r
  /** @deprecated Use \`staggerFrames\` instead. */\r
  stepStaggerFrames?: number;\r
  width?: number | string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const StepDerivation: React.FC<StepDerivationProps> = ({\r
  steps,\r
  alignRelations = true,\r
  focusMode = 'active-bright',\r
  inactiveOpacity = 0.45,\r
  fontSize = 32,\r
  staggerFrames,\r
  stepStaggerFrames = 24,\r
  width = '100%',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const resolvedStagger = staggerFrames ?? stepStaggerFrames;\r
\r
  const resolvedDelays = steps.map((step, idx) => step.delayFrames ?? idx * resolvedStagger);\r
\r
  let activeIdx = -1;\r
  for (let i = 0; i < resolvedDelays.length; i++) {\r
    if (frame >= resolvedDelays[i]) {\r
      activeIdx = i;\r
    }\r
  }\r
\r
  const containerStyle: React.CSSProperties = {\r
    width,\r
    display: 'flex',\r
    flexDirection: 'column',\r
    gap: 14,\r
    fontFamily: theme.typography.fontFamily,\r
    ...style,\r
  };\r
\r
  return (\r
    <div style={containerStyle}>\r
      <div\r
        style={{\r
          display: alignRelations ? 'grid' : 'flex',\r
          flexDirection: alignRelations ? undefined : 'column',\r
          gridTemplateColumns: alignRelations ? 'auto auto minmax(0, auto) minmax(0, 1fr)' : undefined,\r
          rowGap: 16,\r
          columnGap: 14,\r
          alignItems: 'center',\r
        }}\r
      >\r
        {steps.map((step, idx) => {\r
          const stepDelay = resolvedDelays[idx];\r
          const localFrame = frame - stepDelay;\r
          const enterOpacity = interpolate(localFrame, [0, 14], [0, 1], {\r
            extrapolateLeft: 'clamp',\r
            extrapolateRight: 'clamp',\r
          });\r
          const slideProgress = spring({\r
            frame: Math.max(0, localFrame),\r
            fps,\r
            config: {damping: 20, stiffness: 130},\r
          });\r
          const translateY = (1 - slideProgress) * 14;\r
\r
          const isActiveOrResult =\r
            focusMode === 'all' || idx === activeIdx || step.accent === 'result';\r
          const focusMultiplier = localFrame < 0 ? 0 : isActiveOrResult ? 1 : inactiveOpacity;\r
          const finalOpacity = enterOpacity * focusMultiplier;\r
\r
          const isHighlight = step.accent === 'highlight';\r
          const isResult = step.accent === 'result';\r
          const mathColor = isResult\r
            ? theme.colors.accent\r
            : isHighlight\r
              ? theme.colors.warning\r
              : theme.colors.textPrimary;\r
\r
          const resultPillStyle: React.CSSProperties = isResult\r
            ? {\r
                padding: '8px 16px',\r
                borderRadius: 10,\r
                border: \`2px solid \${theme.colors.accent}\`,\r
                backgroundColor: theme.colors.surface,\r
              }\r
            : isHighlight\r
              ? {\r
                  padding: '6px 12px',\r
                  borderRadius: 8,\r
                  backgroundColor: theme.colors.accentSoft,\r
                }\r
              : {};\r
\r
          const rowTransform = \`translate3d(0, \${translateY.toFixed(2)}px, 0)\`;\r
\r
          const noteElement = (step.note || step.noteMath) && (\r
            <div\r
              style={{\r
                display: 'flex',\r
                alignItems: 'center',\r
                flexWrap: 'wrap',\r
                gap: 8,\r
                paddingLeft: 14,\r
                borderLeft: \`2px solid \${\r
                  isActiveOrResult ? theme.colors.accent : theme.colors.border\r
                }\`,\r
                fontSize: Math.max(18, Math.round(fontSize * 0.62)),\r
                fontWeight: 500,\r
                color: isActiveOrResult ? theme.colors.textSecondary : theme.colors.textMuted,\r
                lineHeight: 1.35,\r
                opacity: finalOpacity,\r
                transform: rowTransform,\r
              }}\r
            >\r
              {step.note && <span>{step.note}</span>}\r
              {step.noteMath && (\r
                <Latex\r
                  latex={step.noteMath}\r
                  fontSize={Math.max(18, Math.round(fontSize * 0.62))}\r
                  color={theme.colors.accent}\r
                />\r
              )}\r
            </div>\r
          );\r
\r
          if (!alignRelations) {\r
            const combinedLatex = [step.left, step.relation, step.right].filter(Boolean).join(' ');\r
            return (\r
              <div\r
                key={step.id}\r
                style={{\r
                  display: 'flex',\r
                  alignItems: 'center',\r
                  justifyContent: 'space-between',\r
                  gap: 20,\r
                  opacity: finalOpacity,\r
                  transform: rowTransform,\r
                }}\r
              >\r
                <div style={resultPillStyle}>\r
                  <Latex latex={combinedLatex} fontSize={fontSize} color={mathColor} />\r
                </div>\r
                {noteElement}\r
              </div>\r
            );\r
          }\r
\r
          return (\r
            <React.Fragment key={step.id}>\r
              {/* Column 1: Left expression */}\r
              <div\r
                style={{\r
                  justifySelf: 'end',\r
                  opacity: finalOpacity,\r
                  transform: rowTransform,\r
                }}\r
              >\r
                {step.left ? (\r
                  <Latex latex={step.left} fontSize={fontSize} color={mathColor} />\r
                ) : null}\r
              </div>\r
\r
              {/* Column 2: Relation (=, <=>, =>) */}\r
              <div\r
                style={{\r
                  justifySelf: 'center',\r
                  opacity: finalOpacity,\r
                  transform: rowTransform,\r
                }}\r
              >\r
                {step.relation ? (\r
                  <Latex latex={step.relation} fontSize={fontSize} color={mathColor} />\r
                ) : null}\r
              </div>\r
\r
              {/* Column 3: Right expression */}\r
              <div\r
                style={{\r
                  justifySelf: 'start',\r
                  opacity: finalOpacity,\r
                  transform: rowTransform,\r
                  ...resultPillStyle,\r
                }}\r
              >\r
                <Latex latex={step.right} fontSize={fontSize} color={mathColor} />\r
              </div>\r
\r
              {/* Column 4: Vietnamese explanatory note */}\r
              {noteElement ?? <div />}\r
            </React.Fragment>\r
          );\r
        })}\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};