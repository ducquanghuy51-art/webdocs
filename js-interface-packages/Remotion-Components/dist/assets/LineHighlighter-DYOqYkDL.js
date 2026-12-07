var e=`import React from 'react';\r
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {interpolate, spring} from 'remotion';\r
import {useCodeContext} from './CodeContext';\r
import {CodeToken, CodeTokenizer, tokenizeCodeLine} from './tokenizers';\r
\r
export interface LineHighlightStep {\r
  range: [number, number];\r
  startFrame: number;\r
  color?: string;\r
  extraRanges?: Array<[number, number]>;\r
}\r
\r
export interface InlineCodeHighlight {\r
  line: number;\r
  match: string;\r
  color?: string;\r
  occurrence?: number;\r
}\r
\r
export interface LineHighlighterProps {\r
  lines: string[];\r
  focusRange?: [number, number];\r
  prevFocusRange?: [number, number];\r
  focusRanges?: Array<[number, number]>;\r
  steps?: LineHighlightStep[];\r
  inlineHighlights?: InlineCodeHighlight[];\r
  delayFrames?: number;\r
  dimOpacity?: number;\r
  fontSize?: number;\r
  lineHeight?: number;\r
  paddingTop?: number;\r
  paddingBottom?: number;\r
  showLineNumbers?: boolean;\r
  showIndentGuides?: boolean;\r
  indentSize?: number;\r
  accentColor?: string;\r
  tokenizeLine?: CodeTokenizer;\r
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
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {\r
    const r = parseInt(hex[0] + hex[0], 16);\r
    const g = parseInt(hex[1] + hex[1], 16);\r
    const b = parseInt(hex[2] + hex[2], 16);\r
    return \`rgba(\${r}, \${g}, \${b}, \${alpha})\`;\r
  }\r
  return fallback;\r
};\r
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
const isInAnyRange = (lineNum: number, ranges: ReadonlyArray<[number, number]>): boolean =>\r
  ranges.some(([start, end]) => lineNum >= Math.min(start, end) && lineNum <= Math.max(start, end));\r
\r
interface SpanHighlight {\r
  start: number;\r
  end: number;\r
  color: string;\r
}\r
\r
const findInlineSpans = (\r
  line: string,\r
  highlights: InlineCodeHighlight[],\r
  defaultColor: string\r
): SpanHighlight[] => {\r
  const spans: SpanHighlight[] = [];\r
  for (const h of highlights) {\r
    if (!h.match) continue;\r
    const color = h.color ?? defaultColor;\r
    const targetOcc = h.occurrence;\r
    let searchFrom = 0;\r
    let count = 0;\r
    while (searchFrom <= line.length - h.match.length) {\r
      const idx = line.indexOf(h.match, searchFrom);\r
      if (idx === -1) break;\r
      count += 1;\r
      if (targetOcc === undefined ? count === 1 : targetOcc === 0 || count === targetOcc) {\r
        spans.push({start: idx, end: idx + h.match.length, color});\r
        if (targetOcc !== 0) break;\r
      }\r
      searchFrom = idx + Math.max(1, h.match.length);\r
    }\r
  }\r
  return spans;\r
};\r
\r
interface StyledTokenSegment {\r
  text: string;\r
  color: string;\r
  highlightColor?: string;\r
}\r
\r
const applyInlineSpansToTokens = (\r
  tokens: readonly CodeToken[],\r
  spans: readonly SpanHighlight[]\r
): StyledTokenSegment[] => {\r
  if (spans.length === 0) {\r
    return tokens.map((t) => ({text: t.text, color: t.color}));\r
  }\r
  const out: StyledTokenSegment[] = [];\r
  let cursor = 0;\r
\r
  for (const tok of tokens) {\r
    const tokStart = cursor;\r
    const tokEnd = cursor + tok.text.length;\r
    cursor = tokEnd;\r
\r
    const cutPoints = new Set<number>([tokStart, tokEnd]);\r
    for (const sp of spans) {\r
      if (sp.start > tokStart && sp.start < tokEnd) cutPoints.add(sp.start);\r
      if (sp.end > tokStart && sp.end < tokEnd) cutPoints.add(sp.end);\r
    }\r
    const sortedCuts = Array.from(cutPoints).sort((a, b) => a - b);\r
\r
    for (let i = 0; i < sortedCuts.length - 1; i += 1) {\r
      const segStart = sortedCuts[i];\r
      const segEnd = sortedCuts[i + 1];\r
      if (segEnd <= segStart) continue;\r
      const activeSpan = spans.find((sp) => segStart >= sp.start && segEnd <= sp.end);\r
      out.push({\r
        text: tok.text.slice(segStart - tokStart, segEnd - tokStart),\r
        color: tok.color,\r
        highlightColor: activeSpan?.color,\r
      });\r
    }\r
  }\r
\r
  return out;\r
};\r
\r
export const LineHighlighter: React.FC<LineHighlighterProps> = ({\r
  lines,\r
  focusRange,\r
  prevFocusRange,\r
  focusRanges,\r
  steps,\r
  inlineHighlights,\r
  delayFrames = 0,\r
  dimOpacity = 0.32,\r
  fontSize,\r
  lineHeight,\r
  paddingTop,\r
  paddingBottom,\r
  showLineNumbers = true,\r
  showIndentGuides = false,\r
  indentSize = 2,\r
  accentColor,\r
  tokenizeLine,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const codeCtx = useCodeContext();\r
  const baseAccent = accentColor ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const resolvedFontSize = fontSize ?? codeCtx?.fontSize ?? 24;\r
  const resolvedLineHeight = lineHeight ?? codeCtx?.lineHeight ?? 40;\r
  const resolvedPaddingTop = paddingTop ?? codeCtx?.paddingTop ?? 24;\r
  const resolvedPaddingBottom = paddingBottom ?? codeCtx?.paddingBottom ?? 24;\r
  const resolvedTokenizer = tokenizeLine ?? codeCtx?.tokenizeLine ?? tokenizeCodeLine;\r
  const safeIndentSize = Math.max(1, indentSize);\r
\r
  let targetRange: [number, number];\r
  let sourceRange: [number, number];\r
  let targetAllRanges: Array<[number, number]>;\r
  let sourceAllRanges: Array<[number, number]>;\r
  let activeAccent = baseAccent;\r
  let progress = 1;\r
\r
  if (steps && steps.length > 0) {\r
    const sortedSteps = [...steps].sort((a, b) => a.startFrame - b.startFrame);\r
    let activeIdx = 0;\r
    for (let i = 0; i < sortedSteps.length; i += 1) {\r
      if (frame >= sortedSteps[i].startFrame) {\r
        activeIdx = i;\r
      }\r
    }\r
    const currStep = sortedSteps[activeIdx];\r
    const prevStep = activeIdx > 0 ? sortedSteps[activeIdx - 1] : currStep;\r
    targetRange = currStep.range;\r
    sourceRange = prevStep.range;\r
    targetAllRanges = [\r
      currStep.range,\r
      ...(currStep.extraRanges ?? []),\r
      ...(focusRanges ?? []),\r
    ];\r
    sourceAllRanges = [\r
      prevStep.range,\r
      ...(prevStep.extraRanges ?? []),\r
      ...(focusRanges ?? []),\r
    ];\r
    activeAccent = currStep.color ?? baseAccent;\r
    if (activeIdx > 0) {\r
      progress = spring({\r
        frame: Math.max(0, frame - currStep.startFrame),\r
        fps,\r
        config: {damping: 20, stiffness: 130},\r
      });\r
    }\r
  } else {\r
    const fallbackRange: [number, number] = focusRange ?? focusRanges?.[0] ?? [1, 1];\r
    targetRange = fallbackRange;\r
    sourceRange = prevFocusRange ?? fallbackRange;\r
    const extraStatic = (focusRanges ?? []).filter(\r
      ([s, e]) => s !== fallbackRange[0] || e !== fallbackRange[1]\r
    );\r
    targetAllRanges = [fallbackRange, ...extraStatic];\r
    sourceAllRanges = prevFocusRange ? [prevFocusRange, ...extraStatic] : targetAllRanges;\r
\r
    if (prevFocusRange) {\r
      const localFrame = Math.max(0, frame - delayFrames);\r
      progress = spring({\r
        frame: localFrame,\r
        fps,\r
        config: {damping: 20, stiffness: 130},\r
      });\r
    }\r
  }\r
\r
  const currentStart = interpolate(progress, [0, 1], [sourceRange[0], targetRange[0]]);\r
  const currentEnd = interpolate(progress, [0, 1], [sourceRange[1], targetRange[1]]);\r
\r
  const barTop = resolvedPaddingTop + (currentStart - 1) * resolvedLineHeight;\r
  const barHeight = Math.max(\r
    resolvedLineHeight,\r
    (currentEnd - currentStart + 1) * resolvedLineHeight\r
  );\r
\r
  const primaryBarSoft =\r
    activeAccent === theme.colors.accent\r
      ? theme.colors.accentSoft\r
      : colorWithAlpha(activeAccent, 0.22, theme.colors.accentSoft);\r
\r
  const staticExtraBars = targetAllRanges.slice(1);\r
\r
  return (\r
    <div\r
      style={{\r
        position: 'relative',\r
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
      {/* Primary sliding focus bar */}\r
      <div\r
        style={{\r
          position: 'absolute',\r
          left: 0,\r
          right: 0,\r
          top: barTop,\r
          height: barHeight,\r
          backgroundColor: primaryBarSoft,\r
          borderLeft: \`4px solid \${activeAccent}\`,\r
          pointerEvents: 'none',\r
        }}\r
      />\r
\r
      {/* Disjoint extra focus bars */}\r
      {staticExtraBars.map(([s, e], rIdx) => {\r
        const start = Math.min(s, e);\r
        const end = Math.max(s, e);\r
        return (\r
          <div\r
            key={\`extra-bar-\${rIdx}\`}\r
            style={{\r
              position: 'absolute',\r
              left: 0,\r
              right: 0,\r
              top: resolvedPaddingTop + (start - 1) * resolvedLineHeight,\r
              height: Math.max(resolvedLineHeight, (end - start + 1) * resolvedLineHeight),\r
              backgroundColor: primaryBarSoft,\r
              borderLeft: \`4px solid \${activeAccent}\`,\r
              pointerEvents: 'none',\r
            }}\r
          />\r
        );\r
      })}\r
\r
      {lines.map((line, idx) => {\r
        const lineNum = idx + 1;\r
        const inTarget = isInAnyRange(lineNum, targetAllRanges);\r
        const inPrev = isInAnyRange(lineNum, sourceAllRanges);\r
\r
        const targetOpacity = inTarget ? 1 : dimOpacity;\r
        const startOpacity = inPrev ? 1 : dimOpacity;\r
        const lineOpacity = interpolate(progress, [0, 1], [startOpacity, targetOpacity]);\r
\r
        const tokens = resolvedTokenizer(line, theme.mode);\r
        const lineInlineHighlights = inlineHighlights\r
          ? inlineHighlights.filter((h) => h.line === lineNum)\r
          : [];\r
        const inlineSpans =\r
          lineInlineHighlights.length > 0\r
            ? findInlineSpans(line, lineInlineHighlights, activeAccent)\r
            : [];\r
        const styledSegments = applyInlineSpansToTokens(tokens, inlineSpans);\r
\r
        const indentLevels =\r
          showIndentGuides && line.trim().length > 0\r
            ? Math.floor(getLeadingSpaces(line, safeIndentSize) / safeIndentSize)\r
            : 0;\r
\r
        return (\r
          <div\r
            key={\`lh-\${idx}\`}\r
            style={{\r
              position: 'relative',\r
              display: 'flex',\r
              flexDirection: 'row',\r
              alignItems: 'center',\r
              height: resolvedLineHeight,\r
              whiteSpace: 'pre',\r
              opacity: lineOpacity,\r
            }}\r
          >\r
            {showLineNumbers && (\r
              <span\r
                style={{\r
                  minWidth: 42,\r
                  marginRight: 24,\r
                  textAlign: 'right',\r
                  color: inTarget ? activeAccent : theme.colors.textMuted,\r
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
              {styledSegments.map((seg, tIdx) =>\r
                seg.highlightColor ? (\r
                  <span\r
                    key={\`tok-\${tIdx}\`}\r
                    style={{\r
                      color: seg.color,\r
                      backgroundColor: colorWithAlpha(\r
                        seg.highlightColor,\r
                        0.26,\r
                        theme.colors.accentSoft\r
                      ),\r
                      borderBottom: \`2px solid \${seg.highlightColor}\`,\r
                      borderRadius: 4,\r
                      padding: '1px 2px',\r
                    }}\r
                  >\r
                    {seg.text}\r
                  </span>\r
                ) : (\r
                  <span key={\`tok-\${tIdx}\`} style={{color: seg.color}}>\r
                    {seg.text}\r
                  </span>\r
                )\r
              )}\r
            </span>\r
          </div>\r
        );\r
      })}\r
    </div>\r
  );\r
};\r
`;export{e as default};