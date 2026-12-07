var e=`import React from 'react';\r
import {useSafeFrame, useVideoTheme} from '@lib/core';\r
import {useCodeContext} from './CodeContext';\r
import {CodeTokenizer, sliceTokensToLength, tokenizeCodeLine} from './tokenizers';\r
\r
export interface CodeRevealProps {\r
  lines: string[];\r
  mode?: 'line' | 'typewriter';\r
  framesPerStep?: number;\r
  charsPerFrame?: number;\r
  delayFrames?: number;\r
  fontSize?: number;\r
  lineHeight?: number;\r
  paddingTop?: number;\r
  paddingBottom?: number;\r
  showLineNumbers?: boolean;\r
  showCursor?: boolean;\r
  showIndentGuides?: boolean;\r
  indentSize?: number;\r
  revealGroups?: number[][];\r
  tokenizeLine?: CodeTokenizer;\r
  style?: React.CSSProperties;\r
}\r
\r
const getLeadingSpaces = (line: string, indentSize: number): number => {\r
  let spaces = 0;\r
  for (let i = 0; i < line.length; i += 1) {\r
    const ch = line[i];\r
    if (ch === ' ') {\r
      spaces += 1;\r
    } else if (ch === '\\t') {\r
      spaces += indentSize;\r
    } else {\r
      break;\r
    }\r
  }\r
  return spaces;\r
};\r
\r
export const CodeReveal: React.FC<CodeRevealProps> = ({\r
  lines,\r
  mode = 'line',\r
  framesPerStep = 8,\r
  charsPerFrame = 1.6,\r
  delayFrames = 0,\r
  fontSize,\r
  lineHeight,\r
  paddingTop,\r
  paddingBottom,\r
  showLineNumbers = true,\r
  showCursor = true,\r
  showIndentGuides = false,\r
  indentSize = 2,\r
  revealGroups,\r
  tokenizeLine,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const codeCtx = useCodeContext();\r
  const frame = useSafeFrame();\r
\r
  const resolvedFontSize = fontSize ?? codeCtx?.fontSize ?? 24;\r
  const resolvedLineHeight = lineHeight ?? codeCtx?.lineHeight ?? 40;\r
  const resolvedPaddingTop = paddingTop ?? codeCtx?.paddingTop ?? 24;\r
  const resolvedPaddingBottom = paddingBottom ?? codeCtx?.paddingBottom ?? 24;\r
  const resolvedTokenizer = tokenizeLine ?? codeCtx?.tokenizeLine ?? tokenizeCodeLine;\r
  const safeIndentSize = Math.max(1, indentSize);\r
\r
  const isBeforeDelay = frame < delayFrames;\r
  const localFrame = Math.max(0, frame - delayFrames);\r
\r
  let visibleLineCount = 0;\r
  const revealedLineSet = new Set<number>();\r
  let groupCursorLine = -1;\r
\r
  if (!isBeforeDelay) {\r
    if (mode === 'line') {\r
      if (revealGroups && revealGroups.length > 0) {\r
        const revealedGroupCount = Math.min(\r
          revealGroups.length,\r
          Math.floor(localFrame / Math.max(1, framesPerStep)) + 1\r
        );\r
        for (let g = 0; g < revealedGroupCount; g += 1) {\r
          for (const lineNum of revealGroups[g]) {\r
            revealedLineSet.add(lineNum);\r
            if (g === revealedGroupCount - 1) {\r
              groupCursorLine = Math.max(groupCursorLine, lineNum);\r
            }\r
          }\r
        }\r
      } else {\r
        visibleLineCount = Math.min(\r
          lines.length,\r
          Math.floor(localFrame / Math.max(1, framesPerStep)) + 1\r
        );\r
      }\r
    } else {\r
      visibleLineCount = lines.length;\r
    }\r
  }\r
\r
  const totalCharBudget = isBeforeDelay ? 0 : Math.floor(localFrame * charsPerFrame);\r
  let remainingChars = totalCharBudget;\r
  const cursorVisible = !isBeforeDelay && showCursor && Math.floor(localFrame / 15) % 2 === 0;\r
\r
  return (\r
    <div\r
      style={{\r
        paddingTop: resolvedPaddingTop,\r
        paddingBottom: resolvedPaddingBottom,\r
        paddingLeft: 24,\r
        paddingRight: 28,\r
        fontSize: resolvedFontSize,\r
        lineHeight: \`\${resolvedLineHeight}px\`,\r
        fontFamily: theme.typography.monoFamily,\r
        ...style,\r
      }}\r
    >\r
      {lines.map((line, idx) => {\r
        const lineNum = idx + 1;\r
        let displayText = '';\r
        let hasCursor = false;\r
\r
        if (!isBeforeDelay) {\r
          if (mode === 'line') {\r
            if (revealGroups && revealGroups.length > 0) {\r
              if (revealedLineSet.has(lineNum)) {\r
                displayText = line;\r
                hasCursor = lineNum === groupCursorLine;\r
              }\r
            } else if (idx < visibleLineCount) {\r
              displayText = line;\r
              hasCursor = idx === visibleLineCount - 1 && visibleLineCount <= lines.length;\r
            }\r
          } else if (remainingChars > 0) {\r
            if (remainingChars >= line.length) {\r
              displayText = line;\r
              remainingChars -= line.length + 1;\r
              if (idx === lines.length - 1) {\r
                hasCursor = true;\r
              }\r
            } else {\r
              displayText = line.slice(0, remainingChars);\r
              remainingChars = 0;\r
              hasCursor = true;\r
            }\r
          } else if (idx === 0 && totalCharBudget === 0) {\r
            hasCursor = true;\r
          }\r
        }\r
\r
        // Tokenize the full line first, then slice in typewriter mode to eliminate mid-string color flicker.\r
        const fullTokens = resolvedTokenizer(line, theme.mode);\r
        const tokens =\r
          mode === 'typewriter'\r
            ? sliceTokensToLength(fullTokens, displayText.length)\r
            : displayText.length > 0\r
              ? fullTokens\r
              : [];\r
\r
        const lineVisible =\r
          !isBeforeDelay &&\r
          (mode === 'line'\r
            ? revealGroups && revealGroups.length > 0\r
              ? revealedLineSet.has(lineNum)\r
              : idx < visibleLineCount\r
            : displayText.length > 0 || hasCursor);\r
\r
        const indentLevels =\r
          showIndentGuides && line.trim().length > 0\r
            ? Math.floor(getLeadingSpaces(line, safeIndentSize) / safeIndentSize)\r
            : 0;\r
\r
        return (\r
          <div\r
            key={\`cr-\${idx}\`}\r
            style={{\r
              display: 'flex',\r
              flexDirection: 'row',\r
              alignItems: 'center',\r
              height: resolvedLineHeight,\r
              whiteSpace: 'pre',\r
              opacity: lineVisible ? 1 : 0,\r
            }}\r
          >\r
            {showLineNumbers && (\r
              <span\r
                style={{\r
                  minWidth: 42,\r
                  marginRight: 24,\r
                  textAlign: 'right',\r
                  color: theme.colors.textMuted,\r
                  fontVariantNumeric: 'tabular-nums',\r
                  userSelect: 'none',\r
                }}\r
              >\r
                {lineNum}\r
              </span>\r
            )}\r
            <span style={{position: 'relative', display: 'inline-block'}}>\r
              {indentLevels > 0 &&\r
                Array.from({length: indentLevels}, (_, gIdx) => (\r
                  <span\r
                    key={\`ig-\${gIdx}\`}\r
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
                <span key={\`tok-\${tIdx}\`} style={{color: tok.color}}>\r
                  {tok.text}\r
                </span>\r
              ))}\r
              {hasCursor && cursorVisible && (\r
                <span\r
                  style={{\r
                    display: 'inline-block',\r
                    width: 11,\r
                    height: Math.round(resolvedFontSize * 1.05),\r
                    backgroundColor: theme.colors.accent,\r
                    verticalAlign: 'middle',\r
                    marginLeft: 2,\r
                  }}\r
                />\r
              )}\r
            </span>\r
          </div>\r
        );\r
      })}\r
    </div>\r
  );\r
};\r
`;export{e as default};