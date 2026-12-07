import React from 'react';
import {ClipWipe, Fade, useVideoTheme} from '@lib/core';
import {useCodeContext} from './CodeContext';
import {CodeToken, CodeTokenizer, tokenizeCodeLine} from './tokenizers';

export interface CodeDiffRow {
  type: 'unchanged' | 'removed' | 'added';
  text: string;
  oldLineNumber?: number;
  newLineNumber?: number;
}

export interface CodeDiffProps {
  rows: CodeDiffRow[];
  layout?: 'unified' | 'split';
  highlightWordDiff?: boolean;
  delayFrames?: number;
  revealAddFrames?: number;
  staggerFrames?: number;
  fontSize?: number;
  lineHeight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  showLineNumbers?: boolean;
  tokenizeLine?: CodeTokenizer;
  style?: React.CSSProperties;
}

const colorWithAlpha = (hexOrCss: string, alpha: number, fallback: string): string => {
  const hex = hexOrCss.trim().replace('#', '');
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {
    const r = parseInt(hex[0] + hex[0], 16);
    const g = parseInt(hex[1] + hex[1], 16);
    const b = parseInt(hex[2] + hex[2], 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return fallback;
};

interface DiffRange {
  start: number;
  end: number;
}

const isWordChar = (ch: string): boolean => /[A-Za-z0-9_$]/.test(ch);

const computeChangedSpan = (oldStr: string, newStr: string): {oldSpan: DiffRange | null; newSpan: DiffRange | null} => {
  if (oldStr === newStr) return {oldSpan: null, newSpan: null};
  const minLen = Math.min(oldStr.length, newStr.length);
  let prefix = 0;
  while (prefix < minLen && oldStr[prefix] === newStr[prefix]) {
    prefix += 1;
  }
  // Backtrack prefix off partial identifier words for cleaner visual pills
  while (prefix > 0 && isWordChar(oldStr[prefix - 1]) && (isWordChar(oldStr[prefix] ?? '') || isWordChar(newStr[prefix] ?? ''))) {
    prefix -= 1;
  }

  let suffix = 0;
  while (
    suffix < minLen - prefix &&
    oldStr[oldStr.length - 1 - suffix] === newStr[newStr.length - 1 - suffix]
  ) {
    suffix += 1;
  }
  while (
    suffix > 0 &&
    isWordChar(oldStr[oldStr.length - suffix]) &&
    (isWordChar(oldStr[oldStr.length - suffix - 1] ?? '') || isWordChar(newStr[newStr.length - suffix - 1] ?? ''))
  ) {
    suffix -= 1;
  }

  const oldEnd = oldStr.length - suffix;
  const newEnd = newStr.length - suffix;
  return {
    oldSpan: oldEnd > prefix ? {start: prefix, end: oldEnd} : null,
    newSpan: newEnd > prefix ? {start: prefix, end: newEnd} : null,
  };
};

interface AnnotatedDiffRow {
  row: CodeDiffRow;
  idx: number;
  oldNum: number | null;
  newNum: number | null;
  wordSpan: DiffRange | null;
}

const annotateDiffRows = (rows: CodeDiffRow[], highlightWordDiff: boolean): AnnotatedDiffRow[] => {
  let nextOld = 1;
  let nextNew = 1;

  const annotated: AnnotatedDiffRow[] = rows.map((row, idx) => {
    let oldNum: number | null = null;
    let newNum: number | null = null;
    if (row.type === 'unchanged') {
      oldNum = row.oldLineNumber ?? nextOld;
      newNum = row.newLineNumber ?? nextNew;
      nextOld = oldNum + 1;
      nextNew = newNum + 1;
    } else if (row.type === 'removed') {
      oldNum = row.oldLineNumber ?? nextOld;
      nextOld = oldNum + 1;
    } else {
      newNum = row.newLineNumber ?? nextNew;
      nextNew = newNum + 1;
    }
    return {row, idx, oldNum, newNum, wordSpan: null};
  });

  if (highlightWordDiff) {
    let i = 0;
    while (i < annotated.length) {
      if (annotated[i].row.type === 'removed') {
        const removedStart = i;
        while (i < annotated.length && annotated[i].row.type === 'removed') i += 1;
        const addedStart = i;
        while (i < annotated.length && annotated[i].row.type === 'added') i += 1;
        const pairCount = Math.min(addedStart - removedStart, i - addedStart);
        for (let k = 0; k < pairCount; k += 1) {
          const oldEntry = annotated[removedStart + k];
          const newEntry = annotated[addedStart + k];
          const {oldSpan, newSpan} = computeChangedSpan(oldEntry.row.text, newEntry.row.text);
          oldEntry.wordSpan = oldSpan;
          newEntry.wordSpan = newSpan;
        }
      } else {
        i += 1;
      }
    }
  }

  return annotated;
};

const renderTokensWithDiffSpan = (
  tokens: readonly CodeToken[],
  span: DiffRange | null,
  highlightBg: string
): React.ReactNode => {
  if (!span) {
    return tokens.map((tok, tIdx) => (
      <span key={`dtok-${tIdx}`} style={{color: tok.color}}>
        {tok.text}
      </span>
    ));
  }

  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  tokens.forEach((tok, tIdx) => {
    const tokStart = cursor;
    const tokEnd = cursor + tok.text.length;
    cursor = tokEnd;

    const cutPoints = new Set<number>([tokStart, tokEnd]);
    if (span.start > tokStart && span.start < tokEnd) cutPoints.add(span.start);
    if (span.end > tokStart && span.end < tokEnd) cutPoints.add(span.end);
    const cuts = Array.from(cutPoints).sort((a, b) => a - b);

    for (let i = 0; i < cuts.length - 1; i += 1) {
      const s = cuts[i];
      const e = cuts[i + 1];
      if (e <= s) continue;
      const inChanged = s >= span.start && e <= span.end;
      nodes.push(
        <span
          key={`dtok-${tIdx}-${i}`}
          style={{
            color: tok.color,
            ...(inChanged
              ? {
                  backgroundColor: highlightBg,
                  borderRadius: 4,
                  padding: '1px 0',
                }
              : undefined),
          }}
        >
          {tok.text.slice(s - tokStart, e - tokStart)}
        </span>
      );
    }
  });

  return nodes;
};

interface SplitPair {
  left: AnnotatedDiffRow | null;
  right: AnnotatedDiffRow | null;
  idx: number;
}

const buildSplitPairs = (annotated: AnnotatedDiffRow[]): SplitPair[] => {
  const pairs: SplitPair[] = [];
  let i = 0;
  let pairIdx = 0;

  while (i < annotated.length) {
    const entry = annotated[i];
    if (entry.row.type === 'unchanged') {
      pairs.push({left: entry, right: entry, idx: pairIdx});
      pairIdx += 1;
      i += 1;
    } else if (entry.row.type === 'removed') {
      const removedGroup: AnnotatedDiffRow[] = [];
      while (i < annotated.length && annotated[i].row.type === 'removed') {
        removedGroup.push(annotated[i]);
        i += 1;
      }
      const addedGroup: AnnotatedDiffRow[] = [];
      while (i < annotated.length && annotated[i].row.type === 'added') {
        addedGroup.push(annotated[i]);
        i += 1;
      }
      const count = Math.max(removedGroup.length, addedGroup.length);
      for (let k = 0; k < count; k += 1) {
        pairs.push({
          left: removedGroup[k] ?? null,
          right: addedGroup[k] ?? null,
          idx: pairIdx,
        });
        pairIdx += 1;
      }
    } else {
      pairs.push({left: null, right: entry, idx: pairIdx});
      pairIdx += 1;
      i += 1;
    }
  }
  return pairs;
};

export const CodeDiff: React.FC<CodeDiffProps> = ({
  rows,
  layout = 'unified',
  highlightWordDiff = true,
  delayFrames = 0,
  revealAddFrames = 20,
  staggerFrames = 4,
  fontSize,
  lineHeight,
  paddingTop,
  paddingBottom,
  showLineNumbers = true,
  tokenizeLine,
  style,
}) => {
  const theme = useVideoTheme();
  const codeCtx = useCodeContext();

  const resolvedFontSize = fontSize ?? codeCtx?.fontSize ?? 24;
  const resolvedLineHeight = lineHeight ?? codeCtx?.lineHeight ?? 40;
  const resolvedPaddingTop = paddingTop ?? codeCtx?.paddingTop ?? 24;
  const resolvedPaddingBottom = paddingBottom ?? codeCtx?.paddingBottom ?? 24;
  const resolvedTokenizer = tokenizeLine ?? codeCtx?.tokenizeLine ?? tokenizeCodeLine;

  const isLight = theme.mode === 'light';
  const removedBg = colorWithAlpha(theme.colors.danger, isLight ? 0.12 : 0.16, 'rgba(239, 68, 68, 0.16)');
  const addedBg = colorWithAlpha(theme.colors.success, isLight ? 0.14 : 0.16, 'rgba(52, 211, 153, 0.16)');
  const removedWordBg = colorWithAlpha(theme.colors.danger, isLight ? 0.28 : 0.34, 'rgba(239, 68, 68, 0.32)');
  const addedWordBg = colorWithAlpha(theme.colors.success, isLight ? 0.28 : 0.34, 'rgba(52, 211, 153, 0.32)');

  const annotated = annotateDiffRows(rows, highlightWordDiff);

  if (layout === 'split') {
    const splitPairs = buildSplitPairs(annotated);
    const renderCell = (entry: AnnotatedDiffRow | null, side: 'left' | 'right', pairIdx: number) => {
      if (!entry) {
        return (
          <div
            style={{
              height: resolvedLineHeight,
              backgroundColor: colorWithAlpha(theme.colors.borderSubtle, 0.18, 'transparent'),
              borderRight: side === 'left' ? `1px solid ${theme.colors.borderSubtle}` : undefined,
            }}
          />
        );
      }

      const {row, oldNum, newNum, wordSpan} = entry;
      const tokens = resolvedTokenizer(row.text, theme.mode);
      const isRemoved = row.type === 'removed';
      const isAdded = row.type === 'added';
      const bgColor = isRemoved ? removedBg : isAdded ? addedBg : 'transparent';
      const wordBg = isRemoved ? removedWordBg : addedWordBg;
      const lineNumber = side === 'left' ? oldNum : newNum;
      const prefix = isRemoved ? '-' : isAdded ? '+' : ' ';
      const prefixColor = isRemoved
        ? theme.colors.danger
        : isAdded
          ? theme.colors.success
          : theme.colors.textMuted;

      const cellContent = (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            height: resolvedLineHeight,
            paddingLeft: 16,
            paddingRight: 18,
            backgroundColor: bgColor,
            borderRight: side === 'left' ? `1px solid ${theme.colors.borderSubtle}` : undefined,
            whiteSpace: 'pre',
            overflow: 'hidden',
            opacity: isRemoved ? 0.78 : 1,
          }}
        >
          {showLineNumbers && (
            <span
              style={{
                minWidth: 32,
                marginRight: 12,
                textAlign: 'right',
                color: theme.colors.textMuted,
                fontVariantNumeric: 'tabular-nums',
                userSelect: 'none',
                flexShrink: 0,
              }}
            >
              {lineNumber ?? ''}
            </span>
          )}
          <span
            style={{
              width: 20,
              fontWeight: 700,
              color: prefixColor,
              userSelect: 'none',
              flexShrink: 0,
            }}
          >
            {prefix}
          </span>
          <span
            style={{
              textDecoration: isRemoved && !wordSpan ? 'line-through' : 'none',
            }}
          >
            {renderTokensWithDiffSpan(tokens, wordSpan, wordBg)}
          </span>
        </div>
      );

      if (isAdded) {
        return (
          <Fade key={`split-r-${pairIdx}`} delayFrames={delayFrames + pairIdx * staggerFrames} inFrames={10}>
            <ClipWipe
              direction="ltr"
              delayFrames={delayFrames + pairIdx * staggerFrames}
              durationFrames={revealAddFrames}
            >
              {cellContent}
            </ClipWipe>
          </Fade>
        );
      }

      return cellContent;
    };

    return (
      <div
        style={{
          paddingTop: resolvedPaddingTop,
          paddingBottom: resolvedPaddingBottom,
          fontSize: resolvedFontSize,
          lineHeight: `${resolvedLineHeight}px`,
          fontFamily: theme.typography.monoFamily,
          ...style,
        }}
      >
        {splitPairs.map((pair) => (
          <div
            key={`spair-${pair.idx}`}
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
            }}
          >
            {renderCell(pair.left, 'left', pair.idx)}
            {renderCell(pair.right, 'right', pair.idx)}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      style={{
        paddingTop: resolvedPaddingTop,
        paddingBottom: resolvedPaddingBottom,
        fontSize: resolvedFontSize,
        lineHeight: `${resolvedLineHeight}px`,
        fontFamily: theme.typography.monoFamily,
        ...style,
      }}
    >
      {annotated.map(({row, idx, oldNum, newNum, wordSpan}) => {
        const tokens = resolvedTokenizer(row.text, theme.mode);
        const bgColor =
          row.type === 'removed' ? removedBg : row.type === 'added' ? addedBg : 'transparent';
        const wordBg = row.type === 'removed' ? removedWordBg : addedWordBg;
        const prefix = row.type === 'removed' ? '-' : row.type === 'added' ? '+' : ' ';
        const prefixColor =
          row.type === 'removed'
            ? theme.colors.danger
            : row.type === 'added'
              ? theme.colors.success
              : theme.colors.textMuted;

        const lineNode = (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              height: resolvedLineHeight,
              paddingLeft: 24,
              paddingRight: 28,
              backgroundColor: bgColor,
              whiteSpace: 'pre',
              opacity: row.type === 'removed' ? 0.74 : 1,
            }}
          >
            {showLineNumbers && (
              <span
                style={{
                  display: 'inline-flex',
                  flexDirection: 'row',
                  gap: 8,
                  marginRight: 16,
                  color: theme.colors.textMuted,
                  fontVariantNumeric: 'tabular-nums',
                  userSelect: 'none',
                  flexShrink: 0,
                }}
              >
                <span style={{minWidth: 30, textAlign: 'right'}}>{oldNum ?? ''}</span>
                <span style={{minWidth: 30, textAlign: 'right'}}>{newNum ?? ''}</span>
              </span>
            )}
            <span
              style={{
                width: 24,
                fontWeight: 700,
                color: prefixColor,
                userSelect: 'none',
              }}
            >
              {prefix}
            </span>
            <span
              style={{
                textDecoration: row.type === 'removed' && !wordSpan ? 'line-through' : 'none',
              }}
            >
              {renderTokensWithDiffSpan(tokens, wordSpan, wordBg)}
            </span>
          </div>
        );

        if (row.type === 'added') {
          return (
            <Fade key={`diff-${idx}`} delayFrames={delayFrames + idx * staggerFrames} inFrames={10}>
              <ClipWipe
                direction="ltr"
                delayFrames={delayFrames + idx * staggerFrames}
                durationFrames={revealAddFrames}
              >
                {lineNode}
              </ClipWipe>
            </Fade>
          );
        }

        return <React.Fragment key={`diff-${idx}`}>{lineNode}</React.Fragment>;
      })}
    </div>
  );
};
