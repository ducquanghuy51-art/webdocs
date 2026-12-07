var e=`import React from 'react';\r
import {ClipWipe, Fade, useVideoTheme} from '@lib/core';\r
import {useCodeContext} from './CodeContext';\r
import {CodeToken, CodeTokenizer, tokenizeCodeLine} from './tokenizers';\r
\r
export interface CodeDiffRow {\r
  type: 'unchanged' | 'removed' | 'added';\r
  text: string;\r
  oldLineNumber?: number;\r
  newLineNumber?: number;\r
}\r
\r
export interface CodeDiffProps {\r
  rows: CodeDiffRow[];\r
  layout?: 'unified' | 'split';\r
  highlightWordDiff?: boolean;\r
  delayFrames?: number;\r
  revealAddFrames?: number;\r
  staggerFrames?: number;\r
  fontSize?: number;\r
  lineHeight?: number;\r
  paddingTop?: number;\r
  paddingBottom?: number;\r
  showLineNumbers?: boolean;\r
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
interface DiffRange {\r
  start: number;\r
  end: number;\r
}\r
\r
const isWordChar = (ch: string): boolean => /[A-Za-z0-9_$]/.test(ch);\r
\r
const computeChangedSpan = (oldStr: string, newStr: string): {oldSpan: DiffRange | null; newSpan: DiffRange | null} => {\r
  if (oldStr === newStr) return {oldSpan: null, newSpan: null};\r
  const minLen = Math.min(oldStr.length, newStr.length);\r
  let prefix = 0;\r
  while (prefix < minLen && oldStr[prefix] === newStr[prefix]) {\r
    prefix += 1;\r
  }\r
  // Backtrack prefix off partial identifier words for cleaner visual pills\r
  while (prefix > 0 && isWordChar(oldStr[prefix - 1]) && (isWordChar(oldStr[prefix] ?? '') || isWordChar(newStr[prefix] ?? ''))) {\r
    prefix -= 1;\r
  }\r
\r
  let suffix = 0;\r
  while (\r
    suffix < minLen - prefix &&\r
    oldStr[oldStr.length - 1 - suffix] === newStr[newStr.length - 1 - suffix]\r
  ) {\r
    suffix += 1;\r
  }\r
  while (\r
    suffix > 0 &&\r
    isWordChar(oldStr[oldStr.length - suffix]) &&\r
    (isWordChar(oldStr[oldStr.length - suffix - 1] ?? '') || isWordChar(newStr[newStr.length - suffix - 1] ?? ''))\r
  ) {\r
    suffix -= 1;\r
  }\r
\r
  const oldEnd = oldStr.length - suffix;\r
  const newEnd = newStr.length - suffix;\r
  return {\r
    oldSpan: oldEnd > prefix ? {start: prefix, end: oldEnd} : null,\r
    newSpan: newEnd > prefix ? {start: prefix, end: newEnd} : null,\r
  };\r
};\r
\r
interface AnnotatedDiffRow {\r
  row: CodeDiffRow;\r
  idx: number;\r
  oldNum: number | null;\r
  newNum: number | null;\r
  wordSpan: DiffRange | null;\r
}\r
\r
const annotateDiffRows = (rows: CodeDiffRow[], highlightWordDiff: boolean): AnnotatedDiffRow[] => {\r
  let nextOld = 1;\r
  let nextNew = 1;\r
\r
  const annotated: AnnotatedDiffRow[] = rows.map((row, idx) => {\r
    let oldNum: number | null = null;\r
    let newNum: number | null = null;\r
    if (row.type === 'unchanged') {\r
      oldNum = row.oldLineNumber ?? nextOld;\r
      newNum = row.newLineNumber ?? nextNew;\r
      nextOld = oldNum + 1;\r
      nextNew = newNum + 1;\r
    } else if (row.type === 'removed') {\r
      oldNum = row.oldLineNumber ?? nextOld;\r
      nextOld = oldNum + 1;\r
    } else {\r
      newNum = row.newLineNumber ?? nextNew;\r
      nextNew = newNum + 1;\r
    }\r
    return {row, idx, oldNum, newNum, wordSpan: null};\r
  });\r
\r
  if (highlightWordDiff) {\r
    let i = 0;\r
    while (i < annotated.length) {\r
      if (annotated[i].row.type === 'removed') {\r
        const removedStart = i;\r
        while (i < annotated.length && annotated[i].row.type === 'removed') i += 1;\r
        const addedStart = i;\r
        while (i < annotated.length && annotated[i].row.type === 'added') i += 1;\r
        const pairCount = Math.min(addedStart - removedStart, i - addedStart);\r
        for (let k = 0; k < pairCount; k += 1) {\r
          const oldEntry = annotated[removedStart + k];\r
          const newEntry = annotated[addedStart + k];\r
          const {oldSpan, newSpan} = computeChangedSpan(oldEntry.row.text, newEntry.row.text);\r
          oldEntry.wordSpan = oldSpan;\r
          newEntry.wordSpan = newSpan;\r
        }\r
      } else {\r
        i += 1;\r
      }\r
    }\r
  }\r
\r
  return annotated;\r
};\r
\r
const renderTokensWithDiffSpan = (\r
  tokens: readonly CodeToken[],\r
  span: DiffRange | null,\r
  highlightBg: string\r
): React.ReactNode => {\r
  if (!span) {\r
    return tokens.map((tok, tIdx) => (\r
      <span key={\`dtok-\${tIdx}\`} style={{color: tok.color}}>\r
        {tok.text}\r
      </span>\r
    ));\r
  }\r
\r
  const nodes: React.ReactNode[] = [];\r
  let cursor = 0;\r
  tokens.forEach((tok, tIdx) => {\r
    const tokStart = cursor;\r
    const tokEnd = cursor + tok.text.length;\r
    cursor = tokEnd;\r
\r
    const cutPoints = new Set<number>([tokStart, tokEnd]);\r
    if (span.start > tokStart && span.start < tokEnd) cutPoints.add(span.start);\r
    if (span.end > tokStart && span.end < tokEnd) cutPoints.add(span.end);\r
    const cuts = Array.from(cutPoints).sort((a, b) => a - b);\r
\r
    for (let i = 0; i < cuts.length - 1; i += 1) {\r
      const s = cuts[i];\r
      const e = cuts[i + 1];\r
      if (e <= s) continue;\r
      const inChanged = s >= span.start && e <= span.end;\r
      nodes.push(\r
        <span\r
          key={\`dtok-\${tIdx}-\${i}\`}\r
          style={{\r
            color: tok.color,\r
            ...(inChanged\r
              ? {\r
                  backgroundColor: highlightBg,\r
                  borderRadius: 4,\r
                  padding: '1px 0',\r
                }\r
              : undefined),\r
          }}\r
        >\r
          {tok.text.slice(s - tokStart, e - tokStart)}\r
        </span>\r
      );\r
    }\r
  });\r
\r
  return nodes;\r
};\r
\r
interface SplitPair {\r
  left: AnnotatedDiffRow | null;\r
  right: AnnotatedDiffRow | null;\r
  idx: number;\r
}\r
\r
const buildSplitPairs = (annotated: AnnotatedDiffRow[]): SplitPair[] => {\r
  const pairs: SplitPair[] = [];\r
  let i = 0;\r
  let pairIdx = 0;\r
\r
  while (i < annotated.length) {\r
    const entry = annotated[i];\r
    if (entry.row.type === 'unchanged') {\r
      pairs.push({left: entry, right: entry, idx: pairIdx});\r
      pairIdx += 1;\r
      i += 1;\r
    } else if (entry.row.type === 'removed') {\r
      const removedGroup: AnnotatedDiffRow[] = [];\r
      while (i < annotated.length && annotated[i].row.type === 'removed') {\r
        removedGroup.push(annotated[i]);\r
        i += 1;\r
      }\r
      const addedGroup: AnnotatedDiffRow[] = [];\r
      while (i < annotated.length && annotated[i].row.type === 'added') {\r
        addedGroup.push(annotated[i]);\r
        i += 1;\r
      }\r
      const count = Math.max(removedGroup.length, addedGroup.length);\r
      for (let k = 0; k < count; k += 1) {\r
        pairs.push({\r
          left: removedGroup[k] ?? null,\r
          right: addedGroup[k] ?? null,\r
          idx: pairIdx,\r
        });\r
        pairIdx += 1;\r
      }\r
    } else {\r
      pairs.push({left: null, right: entry, idx: pairIdx});\r
      pairIdx += 1;\r
      i += 1;\r
    }\r
  }\r
  return pairs;\r
};\r
\r
export const CodeDiff: React.FC<CodeDiffProps> = ({\r
  rows,\r
  layout = 'unified',\r
  highlightWordDiff = true,\r
  delayFrames = 0,\r
  revealAddFrames = 20,\r
  staggerFrames = 4,\r
  fontSize,\r
  lineHeight,\r
  paddingTop,\r
  paddingBottom,\r
  showLineNumbers = true,\r
  tokenizeLine,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const codeCtx = useCodeContext();\r
\r
  const resolvedFontSize = fontSize ?? codeCtx?.fontSize ?? 24;\r
  const resolvedLineHeight = lineHeight ?? codeCtx?.lineHeight ?? 40;\r
  const resolvedPaddingTop = paddingTop ?? codeCtx?.paddingTop ?? 24;\r
  const resolvedPaddingBottom = paddingBottom ?? codeCtx?.paddingBottom ?? 24;\r
  const resolvedTokenizer = tokenizeLine ?? codeCtx?.tokenizeLine ?? tokenizeCodeLine;\r
\r
  const isLight = theme.mode === 'light';\r
  const removedBg = colorWithAlpha(theme.colors.danger, isLight ? 0.12 : 0.16, 'rgba(239, 68, 68, 0.16)');\r
  const addedBg = colorWithAlpha(theme.colors.success, isLight ? 0.14 : 0.16, 'rgba(52, 211, 153, 0.16)');\r
  const removedWordBg = colorWithAlpha(theme.colors.danger, isLight ? 0.28 : 0.34, 'rgba(239, 68, 68, 0.32)');\r
  const addedWordBg = colorWithAlpha(theme.colors.success, isLight ? 0.28 : 0.34, 'rgba(52, 211, 153, 0.32)');\r
\r
  const annotated = annotateDiffRows(rows, highlightWordDiff);\r
\r
  if (layout === 'split') {\r
    const splitPairs = buildSplitPairs(annotated);\r
    const renderCell = (entry: AnnotatedDiffRow | null, side: 'left' | 'right', pairIdx: number) => {\r
      if (!entry) {\r
        return (\r
          <div\r
            style={{\r
              height: resolvedLineHeight,\r
              backgroundColor: colorWithAlpha(theme.colors.borderSubtle, 0.18, 'transparent'),\r
              borderRight: side === 'left' ? \`1px solid \${theme.colors.borderSubtle}\` : undefined,\r
            }}\r
          />\r
        );\r
      }\r
\r
      const {row, oldNum, newNum, wordSpan} = entry;\r
      const tokens = resolvedTokenizer(row.text, theme.mode);\r
      const isRemoved = row.type === 'removed';\r
      const isAdded = row.type === 'added';\r
      const bgColor = isRemoved ? removedBg : isAdded ? addedBg : 'transparent';\r
      const wordBg = isRemoved ? removedWordBg : addedWordBg;\r
      const lineNumber = side === 'left' ? oldNum : newNum;\r
      const prefix = isRemoved ? '-' : isAdded ? '+' : ' ';\r
      const prefixColor = isRemoved\r
        ? theme.colors.danger\r
        : isAdded\r
          ? theme.colors.success\r
          : theme.colors.textMuted;\r
\r
      const cellContent = (\r
        <div\r
          style={{\r
            display: 'flex',\r
            flexDirection: 'row',\r
            alignItems: 'center',\r
            height: resolvedLineHeight,\r
            paddingLeft: 16,\r
            paddingRight: 18,\r
            backgroundColor: bgColor,\r
            borderRight: side === 'left' ? \`1px solid \${theme.colors.borderSubtle}\` : undefined,\r
            whiteSpace: 'pre',\r
            overflow: 'hidden',\r
            opacity: isRemoved ? 0.78 : 1,\r
          }}\r
        >\r
          {showLineNumbers && (\r
            <span\r
              style={{\r
                minWidth: 32,\r
                marginRight: 12,\r
                textAlign: 'right',\r
                color: theme.colors.textMuted,\r
                fontVariantNumeric: 'tabular-nums',\r
                userSelect: 'none',\r
                flexShrink: 0,\r
              }}\r
            >\r
              {lineNumber ?? ''}\r
            </span>\r
          )}\r
          <span\r
            style={{\r
              width: 20,\r
              fontWeight: 700,\r
              color: prefixColor,\r
              userSelect: 'none',\r
              flexShrink: 0,\r
            }}\r
          >\r
            {prefix}\r
          </span>\r
          <span\r
            style={{\r
              textDecoration: isRemoved && !wordSpan ? 'line-through' : 'none',\r
            }}\r
          >\r
            {renderTokensWithDiffSpan(tokens, wordSpan, wordBg)}\r
          </span>\r
        </div>\r
      );\r
\r
      if (isAdded) {\r
        return (\r
          <Fade key={\`split-r-\${pairIdx}\`} delayFrames={delayFrames + pairIdx * staggerFrames} inFrames={10}>\r
            <ClipWipe\r
              direction="ltr"\r
              delayFrames={delayFrames + pairIdx * staggerFrames}\r
              durationFrames={revealAddFrames}\r
            >\r
              {cellContent}\r
            </ClipWipe>\r
          </Fade>\r
        );\r
      }\r
\r
      return cellContent;\r
    };\r
\r
    return (\r
      <div\r
        style={{\r
          paddingTop: resolvedPaddingTop,\r
          paddingBottom: resolvedPaddingBottom,\r
          fontSize: resolvedFontSize,\r
          lineHeight: \`\${resolvedLineHeight}px\`,\r
          fontFamily: theme.typography.monoFamily,\r
          ...style,\r
        }}\r
      >\r
        {splitPairs.map((pair) => (\r
          <div\r
            key={\`spair-\${pair.idx}\`}\r
            style={{\r
              display: 'grid',\r
              gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',\r
            }}\r
          >\r
            {renderCell(pair.left, 'left', pair.idx)}\r
            {renderCell(pair.right, 'right', pair.idx)}\r
          </div>\r
        ))}\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <div\r
      style={{\r
        paddingTop: resolvedPaddingTop,\r
        paddingBottom: resolvedPaddingBottom,\r
        fontSize: resolvedFontSize,\r
        lineHeight: \`\${resolvedLineHeight}px\`,\r
        fontFamily: theme.typography.monoFamily,\r
        ...style,\r
      }}\r
    >\r
      {annotated.map(({row, idx, oldNum, newNum, wordSpan}) => {\r
        const tokens = resolvedTokenizer(row.text, theme.mode);\r
        const bgColor =\r
          row.type === 'removed' ? removedBg : row.type === 'added' ? addedBg : 'transparent';\r
        const wordBg = row.type === 'removed' ? removedWordBg : addedWordBg;\r
        const prefix = row.type === 'removed' ? '-' : row.type === 'added' ? '+' : ' ';\r
        const prefixColor =\r
          row.type === 'removed'\r
            ? theme.colors.danger\r
            : row.type === 'added'\r
              ? theme.colors.success\r
              : theme.colors.textMuted;\r
\r
        const lineNode = (\r
          <div\r
            style={{\r
              display: 'flex',\r
              flexDirection: 'row',\r
              alignItems: 'center',\r
              height: resolvedLineHeight,\r
              paddingLeft: 24,\r
              paddingRight: 28,\r
              backgroundColor: bgColor,\r
              whiteSpace: 'pre',\r
              opacity: row.type === 'removed' ? 0.74 : 1,\r
            }}\r
          >\r
            {showLineNumbers && (\r
              <span\r
                style={{\r
                  display: 'inline-flex',\r
                  flexDirection: 'row',\r
                  gap: 8,\r
                  marginRight: 16,\r
                  color: theme.colors.textMuted,\r
                  fontVariantNumeric: 'tabular-nums',\r
                  userSelect: 'none',\r
                  flexShrink: 0,\r
                }}\r
              >\r
                <span style={{minWidth: 30, textAlign: 'right'}}>{oldNum ?? ''}</span>\r
                <span style={{minWidth: 30, textAlign: 'right'}}>{newNum ?? ''}</span>\r
              </span>\r
            )}\r
            <span\r
              style={{\r
                width: 24,\r
                fontWeight: 700,\r
                color: prefixColor,\r
                userSelect: 'none',\r
              }}\r
            >\r
              {prefix}\r
            </span>\r
            <span\r
              style={{\r
                textDecoration: row.type === 'removed' && !wordSpan ? 'line-through' : 'none',\r
              }}\r
            >\r
              {renderTokensWithDiffSpan(tokens, wordSpan, wordBg)}\r
            </span>\r
          </div>\r
        );\r
\r
        if (row.type === 'added') {\r
          return (\r
            <Fade key={\`diff-\${idx}\`} delayFrames={delayFrames + idx * staggerFrames} inFrames={10}>\r
              <ClipWipe\r
                direction="ltr"\r
                delayFrames={delayFrames + idx * staggerFrames}\r
                durationFrames={revealAddFrames}\r
              >\r
                {lineNode}\r
              </ClipWipe>\r
            </Fade>\r
          );\r
        }\r
\r
        return <React.Fragment key={\`diff-\${idx}\`}>{lineNode}</React.Fragment>;\r
      })}\r
    </div>\r
  );\r
};\r
`;export{e as default};