var e=`import React from 'react';\r
import {ClipWipe, Fade, Latex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {interpolate} from 'remotion';\r
import {\r
  CodeLanguage,\r
  CodeTokenizer,\r
  getTokenizerForLanguage,\r
  inferCodeLanguage,\r
  sliceTokensToLength,\r
} from './tokenizers';\r
\r
export interface NotebookOutputTable {\r
  columns: string[];\r
  rows: Array<Array<string | number>>;\r
}\r
\r
export interface NotebookCodeCellProps {\r
  executionCount?: number | string;\r
  title?: string;\r
  language?: CodeLanguage;\r
  filename?: string;\r
  code: string | string[];\r
  outputText?: string | string[];\r
  outputLatex?: string;\r
  outputTable?: NotebookOutputTable;\r
  outputNode?: React.ReactNode;\r
  executionTimeLabel?: string;\r
  delayFrames?: number;\r
  codeRevealMode?: 'instant' | 'line' | 'typewriter';\r
  framesPerStep?: number;\r
  charsPerFrame?: number;\r
  outputDelayFrames?: number;\r
  width?: number | string;\r
  fontSize?: number;\r
  lineHeight?: number;\r
  showLineNumbers?: boolean;\r
  showIndentGuides?: boolean;\r
  indentSize?: number;\r
  tokenizeLine?: CodeTokenizer;\r
  accentColor?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const colorWithAlpha = (hexOrCss: string, alpha: number, fallback: string): string => {\r
  const hex = hexOrCss.trim().replace('#', '');\r
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {\r
    const r = parseInt(hex.slice(0, 2), 16);\r
    const g = parseInt(hex.slice(2, 4), 16);\r
    const b = parseInt(hex.slice(4, 6), 16);\r
    return \`rgba(\${r}, \${g}, \${b}, \${alpha})\`;\r
  }\r
  return fallback;\r
};\r
\r
const getLeadingSpaces = (line: string, indentSize: number): number => {\r
  let spaces = 0;\r
  for (let i = 0; i < line.length; i += 1) {\r
    if (line[i] === ' ') spaces += 1;\r
    else if (line[i] === '\\t') spaces += indentSize;\r
    else break;\r
  }\r
  return spaces;\r
};\r
\r
export const NotebookCodeCell: React.FC<NotebookCodeCellProps> = ({\r
  executionCount = 1,\r
  title,\r
  language,\r
  filename = 'notebook.py',\r
  code,\r
  outputText,\r
  outputLatex,\r
  outputTable,\r
  outputNode,\r
  executionTimeLabel,\r
  delayFrames = 0,\r
  codeRevealMode = 'line',\r
  framesPerStep = 6,\r
  charsPerFrame = 2.4,\r
  outputDelayFrames,\r
  width = 1120,\r
  fontSize = 22,\r
  lineHeight = 36,\r
  showLineNumbers = true,\r
  showIndentGuides = true,\r
  indentSize = 4,\r
  tokenizeLine,\r
  accentColor,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
\r
  const codeLines = Array.isArray(code) ? code : code.split('\\n');\r
  const resolvedLang = language ?? inferCodeLanguage(filename);\r
  const resolvedTokenizer = tokenizeLine ?? getTokenizerForLanguage(resolvedLang);\r
  const safeIndentSize = Math.max(1, indentSize);\r
\r
  const hasOutput = Boolean(outputText || outputLatex || outputTable || outputNode);\r
  const resolvedOutputDelay =\r
    outputDelayFrames ??\r
    (codeRevealMode === 'instant'\r
      ? delayFrames + 10\r
      : codeRevealMode === 'line'\r
        ? delayFrames + Math.min(48, codeLines.length * Math.max(1, framesPerStep)) + 6\r
        : delayFrames + 44);\r
\r
  const outputCompleted = frame >= resolvedOutputDelay + 12;\r
  const isBeforeDelay = frame < delayFrames;\r
  const localFrame = Math.max(0, frame - delayFrames);\r
\r
  const visibleLineCount = isBeforeDelay\r
    ? 0\r
    : codeRevealMode === 'line'\r
      ? Math.min(codeLines.length, Math.floor(localFrame / Math.max(1, framesPerStep)) + 1)\r
      : codeLines.length;\r
\r
  let remainingChars = isBeforeDelay ? 0 : Math.floor(localFrame * charsPerFrame);\r
\r
  const outputLines =\r
    outputText === undefined\r
      ? []\r
      : Array.isArray(outputText)\r
        ? outputText\r
        : outputText.split('\\n');\r
\r
  const cellBg = theme.colors.surfaceCode;\r
  const headerBg = theme.colors.surfaceCodeHeader;\r
  const outBg = colorWithAlpha(\r
    theme.colors.surface,\r
    theme.mode === 'light' ? 0.92 : 0.72,\r
    theme.colors.surface\r
  );\r
\r
  return (\r
    <div\r
      role="region"\r
      aria-label="Interactive notebook code and output cell"\r
      style={{\r
        width,\r
        maxWidth: '100%',\r
        backgroundColor: cellBg,\r
        border: \`1px solid \${theme.colors.border}\`,\r
        borderLeft: \`4px solid \${resolvedAccent}\`,\r
        borderRadius: 12,\r
        fontFamily: theme.typography.fontFamily,\r
        boxSizing: 'border-box',\r
        overflow: 'hidden',\r
        ...style,\r
      }}\r
    >\r
      {/* Top cell meta bar */}\r
      <div\r
        style={{\r
          padding: '10px 20px',\r
          backgroundColor: headerBg,\r
          borderBottom: \`1px solid \${theme.colors.borderSubtle}\`,\r
          display: 'flex',\r
          flexDirection: 'row',\r
          alignItems: 'center',\r
          justifyContent: 'space-between',\r
          gap: 12,\r
        }}\r
      >\r
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>\r
          <span\r
            style={{\r
              fontFamily: theme.typography.monoFamily,\r
              fontSize: 14,\r
              fontWeight: 700,\r
              color: resolvedAccent,\r
            }}\r
          >\r
            In [{executionCount}]:\r
          </span>\r
          {title && (\r
            <span style={{fontSize: 16, fontWeight: 600, color: theme.colors.textSecondary}}>\r
              {title}\r
            </span>\r
          )}\r
        </div>\r
\r
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>\r
          {hasOutput && (\r
            <span\r
              style={{\r
                display: 'inline-flex',\r
                flexDirection: 'row',\r
                alignItems: 'center',\r
                gap: 6,\r
                fontSize: 13,\r
                fontWeight: 600,\r
                color: outputCompleted ? theme.colors.success : theme.colors.textMuted,\r
              }}\r
            >\r
              <svg width={14} height={14} viewBox="0 0 16 16" aria-hidden="true">\r
                {outputCompleted ? (\r
                  <polyline\r
                    points="3.5 8.5 6.5 11.5 12.5 4.5"\r
                    fill="none"\r
                    stroke={theme.colors.success}\r
                    strokeWidth={2.2}\r
                    strokeLinecap="round"\r
                    strokeLinejoin="round"\r
                  />\r
                ) : (\r
                  <polygon points="4,3 13,8 4,13" fill={resolvedAccent} />\r
                )}\r
              </svg>\r
              <span>{executionTimeLabel ?? (outputCompleted ? 'Executed' : 'Running')}</span>\r
            </span>\r
          )}\r
          <span\r
            style={{\r
              fontSize: 13,\r
              fontFamily: theme.typography.monoFamily,\r
              color: theme.colors.textMuted,\r
              textTransform: 'uppercase',\r
            }}\r
          >\r
            {resolvedLang}\r
          </span>\r
        </div>\r
      </div>\r
\r
      {/* Input code block */}\r
      <div\r
        style={{\r
          padding: '16px 20px',\r
          fontFamily: theme.typography.monoFamily,\r
          fontSize,\r
          lineHeight: \`\${lineHeight}px\`,\r
        }}\r
      >\r
        {codeLines.map((line, idx) => {\r
          let displayLen = 0;\r
          if (!isBeforeDelay) {\r
            if (codeRevealMode === 'instant') {\r
              displayLen = line.length;\r
            } else if (codeRevealMode === 'line') {\r
              if (idx < visibleLineCount) displayLen = line.length;\r
            } else if (remainingChars > 0) {\r
              if (remainingChars >= line.length) {\r
                displayLen = line.length;\r
                remainingChars -= line.length + 1;\r
              } else {\r
                displayLen = remainingChars;\r
                remainingChars = 0;\r
              }\r
            }\r
          }\r
\r
          const fullTokens = resolvedTokenizer(line, theme.mode);\r
          const tokens =\r
            codeRevealMode === 'typewriter'\r
              ? sliceTokensToLength(fullTokens, displayLen)\r
              : !isBeforeDelay && (codeRevealMode === 'instant' || idx < visibleLineCount)\r
                ? fullTokens\r
                : [];\r
\r
          const lineVisible =\r
            !isBeforeDelay &&\r
            (codeRevealMode === 'instant'\r
              ? true\r
              : codeRevealMode === 'line'\r
                ? idx < visibleLineCount\r
                : displayLen > 0 || (idx === 0 && remainingChars === 0));\r
\r
          const indentLevels =\r
            showIndentGuides && line.trim().length > 0\r
              ? Math.floor(getLeadingSpaces(line, safeIndentSize) / safeIndentSize)\r
              : 0;\r
\r
          return (\r
            <div\r
              key={\`nb-in-\${idx}\`}\r
              style={{\r
                display: 'flex',\r
                flexDirection: 'row',\r
                alignItems: 'center',\r
                height: lineHeight,\r
                whiteSpace: 'pre',\r
                opacity: lineVisible ? 1 : 0,\r
              }}\r
            >\r
              {showLineNumbers && (\r
                <span\r
                  style={{\r
                    minWidth: 34,\r
                    marginRight: 18,\r
                    textAlign: 'right',\r
                    color: theme.colors.textMuted,\r
                    fontVariantNumeric: 'tabular-nums',\r
                    userSelect: 'none',\r
                  }}\r
                >\r
                  {idx + 1}\r
                </span>\r
              )}\r
              <span style={{position: 'relative', display: 'inline-block'}}>\r
                {indentLevels > 0 &&\r
                  Array.from({length: indentLevels}, (_, gIdx) => (\r
                    <span\r
                      key={\`nb-ig-\${gIdx}\`}\r
                      aria-hidden="true"\r
                      style={{\r
                        position: 'absolute',\r
                        left: \`\${gIdx * safeIndentSize}ch\`,\r
                        top: 0,\r
                        bottom: 0,\r
                        width: 1,\r
                        backgroundColor: theme.colors.borderSubtle,\r
                        pointerEvents: 'none',\r
                      }}\r
                    />\r
                  ))}\r
                {tokens.map((tok, tIdx) => (\r
                  <span key={\`nb-tok-\${tIdx}\`} style={{color: tok.color}}>\r
                    {tok.text}\r
                  </span>\r
                ))}\r
              </span>\r
            </div>\r
          );\r
        })}\r
      </div>\r
\r
      {/* Output section */}\r
      {hasOutput && (\r
        <Fade delayFrames={resolvedOutputDelay} inFrames={12}>\r
          <ClipWipe direction="ttb" delayFrames={resolvedOutputDelay} durationFrames={18}>\r
            <div\r
              style={{\r
                borderTop: \`1px solid \${theme.colors.borderSubtle}\`,\r
                backgroundColor: outBg,\r
                padding: '16px 20px',\r
                display: 'flex',\r
                flexDirection: 'column',\r
                gap: 14,\r
              }}\r
            >\r
              <div\r
                style={{\r
                  display: 'flex',\r
                  flexDirection: 'row',\r
                  alignItems: 'center',\r
                  justifyContent: 'space-between',\r
                }}\r
              >\r
                <span\r
                  style={{\r
                    fontFamily: theme.typography.monoFamily,\r
                    fontSize: 14,\r
                    fontWeight: 700,\r
                    color: theme.colors.warning,\r
                  }}\r
                >\r
                  Out [{executionCount}]:\r
                </span>\r
              </div>\r
\r
              {outputLines.length > 0 && (\r
                <div\r
                  style={{\r
                    fontFamily: theme.typography.monoFamily,\r
                    fontSize: Math.max(16, fontSize - 2),\r
                    lineHeight: \`\${Math.max(28, lineHeight - 6)}px\`,\r
                    color: theme.colors.textPrimary,\r
                    whiteSpace: 'pre',\r
                    padding: '10px 14px',\r
                    borderRadius: 8,\r
                    backgroundColor: theme.colors.surfaceCode,\r
                    border: \`1px solid \${theme.colors.borderSubtle}\`,\r
                  }}\r
                >\r
                  {outputLines.map((outLine, oIdx) => {\r
                    const lineReveal = interpolate(\r
                      frame - (resolvedOutputDelay + oIdx * 3),\r
                      [0, 8],\r
                      [0, 1],\r
                      {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}\r
                    );\r
                    return (\r
                      <div key={\`nb-out-\${oIdx}\`} style={{opacity: lineReveal}}>\r
                        {outLine}\r
                      </div>\r
                    );\r
                  })}\r
                </div>\r
              )}\r
\r
              {outputLatex && (\r
                <div\r
                  style={{\r
                    padding: '14px 18px',\r
                    borderRadius: 8,\r
                    backgroundColor: theme.colors.surfaceCode,\r
                    border: \`1px solid \${theme.colors.borderSubtle}\`,\r
                    display: 'flex',\r
                    alignItems: 'center',\r
                    justifyContent: 'center',\r
                  }}\r
                >\r
                  <Latex\r
                    latex={outputLatex}\r
                    displayMode\r
                    fontSize={fontSize + 4}\r
                    color={theme.colors.textPrimary}\r
                  />\r
                </div>\r
              )}\r
\r
              {outputTable && outputTable.columns.length > 0 && (\r
                <div\r
                  style={{\r
                    borderRadius: 8,\r
                    border: \`1px solid \${theme.colors.borderSubtle}\`,\r
                    overflow: 'hidden',\r
                    backgroundColor: theme.colors.surfaceCode,\r
                  }}\r
                >\r
                  <table\r
                    style={{\r
                      width: '100%',\r
                      borderCollapse: 'collapse',\r
                      fontFamily: theme.typography.monoFamily,\r
                      fontSize: Math.max(14, fontSize - 4),\r
                    }}\r
                  >\r
                    <thead>\r
                      <tr style={{backgroundColor: theme.colors.surfaceCodeHeader}}>\r
                        {outputTable.columns.map((col, cIdx) => (\r
                          <th\r
                            key={\`th-\${cIdx}\`}\r
                            style={{\r
                              padding: '9px 14px',\r
                              textAlign: 'left',\r
                              fontWeight: 700,\r
                              color: theme.colors.textSecondary,\r
                              borderBottom: \`1px solid \${theme.colors.border}\`,\r
                            }}\r
                          >\r
                            {col}\r
                          </th>\r
                        ))}\r
                      </tr>\r
                    </thead>\r
                    <tbody>\r
                      {outputTable.rows.map((row, rIdx) => (\r
                        <tr\r
                          key={\`tr-\${rIdx}\`}\r
                          style={{\r
                            borderBottom:\r
                              rIdx < outputTable.rows.length - 1\r
                                ? \`1px solid \${theme.colors.borderSubtle}\`\r
                                : 'none',\r
                          }}\r
                        >\r
                          {row.map((cell, cIdx) => (\r
                            <td\r
                              key={\`td-\${rIdx}-\${cIdx}\`}\r
                              style={{\r
                                padding: '8px 14px',\r
                                color: theme.colors.textPrimary,\r
                                fontVariantNumeric: 'tabular-nums',\r
                              }}\r
                            >\r
                              {String(cell)}\r
                            </td>\r
                          ))}\r
                        </tr>\r
                      ))}\r
                    </tbody>\r
                  </table>\r
                </div>\r
              )}\r
\r
              {outputNode && <div>{outputNode}</div>}\r
            </div>\r
          </ClipWipe>\r
        </Fade>\r
      )}\r
    </div>\r
  );\r
};\r
`;export{e as default};