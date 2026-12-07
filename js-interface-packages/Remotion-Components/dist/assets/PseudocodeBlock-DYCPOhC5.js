var e=`import React from 'react';\r
import {Latex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {interpolate, spring} from 'remotion';\r
\r
export interface PseudocodeStep {\r
  range: [number, number];\r
  startFrame: number;\r
  color?: string;\r
}\r
\r
export interface PseudocodeLine {\r
  text: string;\r
  indent?: number;\r
  commentLatex?: string;\r
}\r
\r
export interface PseudocodeBlockProps {\r
  title?: string;\r
  algorithmNumber?: string;\r
  inputLatex?: string;\r
  outputLatex?: string;\r
  lines: Array<string | PseudocodeLine>;\r
  focusRange?: [number, number];\r
  prevFocusRange?: [number, number];\r
  steps?: PseudocodeStep[];\r
  delayFrames?: number;\r
  revealPerStepFrames?: number;\r
  dimOpacity?: number;\r
  width?: number | string;\r
  fontSize?: number;\r
  lineHeight?: number;\r
  showLineNumbers?: boolean;\r
  showIndentGuides?: boolean;\r
  accentColor?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const PSEUDOCODE_KEYWORDS = new Set([\r
  'algorithm',\r
  'input',\r
  'output',\r
  'function',\r
  'procedure',\r
  'begin',\r
  'end',\r
  'if',\r
  'then',\r
  'else',\r
  'elseif',\r
  'elif',\r
  'while',\r
  'for',\r
  'to',\r
  'downto',\r
  'step',\r
  'do',\r
  'repeat',\r
  'until',\r
  'return',\r
  'break',\r
  'continue',\r
  'and',\r
  'or',\r
  'not',\r
  'true',\r
  'false',\r
  'null',\r
  'nil',\r
  'in',\r
  'swap',\r
  'print',\r
  'read',\r
  'write',\r
]);\r
\r
interface TextOrLatexSegment {\r
  type: 'text' | 'latex';\r
  content: string;\r
}\r
\r
const splitInlineLatex = (raw: string): TextOrLatexSegment[] => {\r
  const segments: TextOrLatexSegment[] = [];\r
  const regex = /\\$([^$]+)\\$/g;\r
  let lastIdx = 0;\r
  let match: RegExpExecArray | null = regex.exec(raw);\r
\r
  while (match !== null) {\r
    if (match.index > lastIdx) {\r
      segments.push({type: 'text', content: raw.slice(lastIdx, match.index)});\r
    }\r
    segments.push({type: 'latex', content: match[1]});\r
    lastIdx = match.index + match[0].length;\r
    match = regex.exec(raw);\r
  }\r
  if (lastIdx < raw.length) {\r
    segments.push({type: 'text', content: raw.slice(lastIdx)});\r
  }\r
  return segments;\r
};\r
\r
const inferIndentLevel = (rawText: string): number => {\r
  let spaces = 0;\r
  for (let i = 0; i < rawText.length; i += 1) {\r
    if (rawText[i] === ' ') spaces += 1;\r
    else if (rawText[i] === '\\t') spaces += 2;\r
    else break;\r
  }\r
  return Math.floor(spaces / 2);\r
};\r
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
export const PseudocodeBlock: React.FC<PseudocodeBlockProps> = ({\r
  title = 'Thuật toán',\r
  algorithmNumber = 'Thuật toán',\r
  inputLatex,\r
  outputLatex,\r
  lines,\r
  focusRange,\r
  prevFocusRange,\r
  steps,\r
  delayFrames = 0,\r
  revealPerStepFrames = 0,\r
  dimOpacity = 0.36,\r
  width = 1040,\r
  fontSize = 22,\r
  lineHeight = 46,\r
  showLineNumbers = true,\r
  showIndentGuides = true,\r
  accentColor,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const baseAccent = accentColor ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const normalizedLines: Array<{\r
    trimmed: string;\r
    indent: number;\r
    commentLatex?: string;\r
  }> = lines.map((item) => {\r
    if (typeof item === 'string') {\r
      return {\r
        trimmed: item.trimStart(),\r
        indent: inferIndentLevel(item),\r
      };\r
    }\r
    return {\r
      trimmed: item.text.trimStart(),\r
      indent: item.indent ?? inferIndentLevel(item.text),\r
      commentLatex: item.commentLatex,\r
    };\r
  });\r
\r
  const paddingTop = 16;\r
  const paddingBottom = 18;\r
  const indentStepPx = 28;\r
\r
  // Determine focus bar animation state\r
  let hasFocus = Boolean(focusRange || (steps && steps.length > 0));\r
  let targetRange: [number, number] = focusRange ?? [1, 1];\r
  let sourceRange: [number, number] = prevFocusRange ?? targetRange;\r
  let activeAccent = baseAccent;\r
  let progress = 1;\r
\r
  if (steps && steps.length > 0) {\r
    hasFocus = true;\r
    const sorted = [...steps].sort((a, b) => a.startFrame - b.startFrame);\r
    let activeIdx = 0;\r
    for (let i = 0; i < sorted.length; i += 1) {\r
      if (frame >= sorted[i].startFrame) {\r
        activeIdx = i;\r
      }\r
    }\r
    const curr = sorted[activeIdx];\r
    const prev = activeIdx > 0 ? sorted[activeIdx - 1] : curr;\r
    targetRange = curr.range;\r
    sourceRange = prev.range;\r
    activeAccent = curr.color ?? baseAccent;\r
    if (activeIdx > 0) {\r
      progress = spring({\r
        frame: Math.max(0, frame - curr.startFrame),\r
        fps,\r
        config: {damping: 20, stiffness: 130},\r
      });\r
    }\r
  } else if (focusRange && prevFocusRange) {\r
    progress = spring({\r
      frame: Math.max(0, frame - delayFrames),\r
      fps,\r
      config: {damping: 20, stiffness: 130},\r
    });\r
  }\r
\r
  const currentStart = interpolate(progress, [0, 1], [sourceRange[0], targetRange[0]]);\r
  const currentEnd = interpolate(progress, [0, 1], [sourceRange[1], targetRange[1]]);\r
  const barTop = paddingTop + (currentStart - 1) * lineHeight;\r
  const barHeight = Math.max(lineHeight, (currentEnd - currentStart + 1) * lineHeight);\r
  const barBg =\r
    activeAccent === theme.colors.accent\r
      ? theme.colors.accentSoft\r
      : colorWithAlpha(activeAccent, 0.22, theme.colors.accentSoft);\r
\r
  const visibleCount =\r
    revealPerStepFrames > 0\r
      ? frame < delayFrames\r
        ? 0\r
        : Math.min(\r
            normalizedLines.length,\r
            Math.floor((frame - delayFrames) / Math.max(1, revealPerStepFrames)) + 1\r
          )\r
      : normalizedLines.length;\r
\r
  const renderInlineContent = (raw: string, textColor: string) => {\r
    const segments = splitInlineLatex(raw);\r
    return segments.map((seg, sIdx) => {\r
      if (seg.type === 'latex') {\r
        return (\r
          <span key={\`ltx-\${sIdx}\`} style={{display: 'inline-flex', alignItems: 'center'}}>\r
            <Latex latex={seg.content} fontSize={fontSize} color={textColor} />\r
          </span>\r
        );\r
      }\r
      // Bold algorithmic keywords in plain text spans\r
      const parts = seg.content.split(/(\\b[A-Za-z]+\\b)/g);\r
      return (\r
        <span key={\`txt-\${sIdx}\`} style={{whiteSpace: 'pre'}}>\r
          {parts.map((part, pIdx) => {\r
            const isKw = PSEUDOCODE_KEYWORDS.has(part.toLowerCase());\r
            if (isKw) {\r
              return (\r
                <span\r
                  key={\`kw-\${pIdx}\`}\r
                  style={{fontWeight: 700, color: activeAccent, letterSpacing: '0.01em'}}\r
                >\r
                  {part}\r
                </span>\r
              );\r
            }\r
            return (\r
              <span key={\`pl-\${pIdx}\`} style={{color: textColor}}>\r
                {part}\r
              </span>\r
            );\r
          })}\r
        </span>\r
      );\r
    });\r
  };\r
\r
  const renderRichMeta = (value: string) => {\r
    if (value.includes('$')) {\r
      return (\r
        <span style={{display: 'inline-flex', alignItems: 'center', flexWrap: 'wrap', gap: 4}}>\r
          {renderInlineContent(value, theme.colors.textPrimary)}\r
        </span>\r
      );\r
    }\r
    return <Latex latex={value} fontSize={fontSize - 2} color={theme.colors.textPrimary} />;\r
  };\r
\r
  return (\r
    <div\r
      style={{\r
        width,\r
        maxWidth: '100%',\r
        backgroundColor: theme.colors.surfaceCode,\r
        borderTop: \`2.5px solid \${theme.colors.textSecondary}\`,\r
        borderBottom: \`2.5px solid \${theme.colors.textSecondary}\`,\r
        borderLeft: \`1px solid \${theme.colors.border}\`,\r
        borderRight: \`1px solid \${theme.colors.border}\`,\r
        borderRadius: 10,\r
        fontFamily: theme.typography.fontFamily,\r
        boxSizing: 'border-box',\r
        overflow: 'hidden',\r
        ...style,\r
      }}\r
    >\r
      {/* Algorithm Header */}\r
      <div\r
        style={{\r
          padding: '14px 24px',\r
          backgroundColor: theme.colors.surfaceCodeHeader,\r
          borderBottom: \`1.5px solid \${theme.colors.border}\`,\r
          display: 'flex',\r
          flexDirection: 'column',\r
          gap: 6,\r
        }}\r
      >\r
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'baseline', gap: 10}}>\r
          <span\r
            style={{\r
              fontSize: fontSize + 1,\r
              fontWeight: 700,\r
              color: activeAccent,\r
            }}\r
          >\r
            {algorithmNumber}:\r
          </span>\r
          <span\r
            style={{\r
              fontSize: fontSize + 1,\r
              fontWeight: 600,\r
              color: theme.colors.textPrimary,\r
            }}\r
          >\r
            {title}\r
          </span>\r
        </div>\r
\r
        {(inputLatex || outputLatex) && (\r
          <div\r
            style={{\r
              display: 'flex',\r
              flexDirection: 'column',\r
              gap: 4,\r
              paddingTop: 4,\r
              borderTop: \`1px solid \${theme.colors.borderSubtle}\`,\r
              fontSize: fontSize - 2,\r
            }}\r
          >\r
            {inputLatex && (\r
              <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>\r
                <span style={{fontWeight: 700, color: theme.colors.textSecondary, minWidth: 74}}>\r
                  Input:\r
                </span>\r
                {renderRichMeta(inputLatex)}\r
              </div>\r
            )}\r
            {outputLatex && (\r
              <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>\r
                <span style={{fontWeight: 700, color: theme.colors.textSecondary, minWidth: 74}}>\r
                  Output:\r
                </span>\r
                {renderRichMeta(outputLatex)}\r
              </div>\r
            )}\r
          </div>\r
        )}\r
      </div>\r
\r
      {/* Pseudocode Body */}\r
      <div\r
        style={{\r
          position: 'relative',\r
          paddingTop,\r
          paddingBottom,\r
          paddingLeft: 20,\r
          paddingRight: 24,\r
          fontSize,\r
          lineHeight: \`\${lineHeight}px\`,\r
        }}\r
      >\r
        {hasFocus && (\r
          <div\r
            style={{\r
              position: 'absolute',\r
              left: 0,\r
              right: 0,\r
              top: barTop,\r
              height: barHeight,\r
              backgroundColor: barBg,\r
              borderLeft: \`4px solid \${activeAccent}\`,\r
              pointerEvents: 'none',\r
            }}\r
          />\r
        )}\r
\r
        {normalizedLines.map((line, idx) => {\r
          const lineNum = idx + 1;\r
          const isLineRevealed = idx < visibleCount;\r
          const inTarget =\r
            !hasFocus || (lineNum >= targetRange[0] && lineNum <= targetRange[1]);\r
          const inPrev =\r
            !hasFocus || (lineNum >= sourceRange[0] && lineNum <= sourceRange[1]);\r
\r
          const focusOpacity = hasFocus\r
            ? interpolate(progress, [0, 1], [inPrev ? 1 : dimOpacity, inTarget ? 1 : dimOpacity])\r
            : 1;\r
\r
          const opacity = isLineRevealed ? focusOpacity : 0;\r
\r
          return (\r
            <div\r
              key={\`ps-\${idx}\`}\r
              style={{\r
                position: 'relative',\r
                display: 'flex',\r
                flexDirection: 'row',\r
                alignItems: 'center',\r
                justifyContent: 'space-between',\r
                height: lineHeight,\r
                opacity,\r
              }}\r
            >\r
              <div\r
                style={{\r
                  position: 'relative',\r
                  display: 'flex',\r
                  flexDirection: 'row',\r
                  alignItems: 'center',\r
                  height: lineHeight,\r
                  flex: 1,\r
                  minWidth: 0,\r
                }}\r
              >\r
                {showLineNumbers && (\r
                  <span\r
                    style={{\r
                      minWidth: 36,\r
                      marginRight: 18,\r
                      textAlign: 'right',\r
                      fontSize: Math.max(15, fontSize - 4),\r
                      fontFamily: theme.typography.monoFamily,\r
                      color: hasFocus && inTarget ? activeAccent : theme.colors.textMuted,\r
                      fontVariantNumeric: 'tabular-nums',\r
                      userSelect: 'none',\r
                      flexShrink: 0,\r
                    }}\r
                  >\r
                    {lineNum}\r
                  </span>\r
                )}\r
\r
                <div\r
                  style={{\r
                    position: 'relative',\r
                    display: 'flex',\r
                    flexDirection: 'row',\r
                    alignItems: 'center',\r
                    height: lineHeight,\r
                    paddingLeft: line.indent * indentStepPx,\r
                  }}\r
                >\r
                  {showIndentGuides &&\r
                    line.indent > 0 &&\r
                    Array.from({length: line.indent}, (_, gIdx) => (\r
                      <span\r
                        key={\`pg-\${gIdx}\`}\r
                        aria-hidden="true"\r
                        style={{\r
                          position: 'absolute',\r
                          left: gIdx * indentStepPx + 8,\r
                          top: 0,\r
                          bottom: 0,\r
                          width: 1.5,\r
                          backgroundColor: theme.colors.borderSubtle,\r
                          pointerEvents: 'none',\r
                        }}\r
                      />\r
                    ))}\r
                  <span\r
                    style={{\r
                      display: 'inline-flex',\r
                      flexDirection: 'row',\r
                      alignItems: 'center',\r
                    }}\r
                  >\r
                    {renderInlineContent(line.trimmed, theme.colors.textPrimary)}\r
                  </span>\r
                </div>\r
              </div>\r
\r
              {line.commentLatex && (\r
                <span\r
                  style={{\r
                    marginLeft: 18,\r
                    fontSize: Math.max(15, fontSize - 3),\r
                    color: theme.colors.textMuted,\r
                    display: 'inline-flex',\r
                    alignItems: 'center',\r
                    flexShrink: 0,\r
                  }}\r
                >\r
                  <span style={{marginRight: 6}}>//</span>\r
                  {renderRichMeta(line.commentLatex)}\r
                </span>\r
              )}\r
            </div>\r
          );\r
        })}\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};