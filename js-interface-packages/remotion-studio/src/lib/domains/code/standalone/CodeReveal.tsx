import React from 'react';
import {useSafeFrame, useVideoTheme} from '@lib/core';
import {useCodeContext} from '../contexts/CodeContext';
import {CodeTokenizer, sliceTokensToLength, tokenizeCodeLine} from '../tokenizers';

export interface CodeRevealProps {
  lines: string[];
  mode?: 'line' | 'typewriter';
  framesPerStep?: number;
  charsPerFrame?: number;
  delayFrames?: number;
  fontSize?: number;
  lineHeight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  showLineNumbers?: boolean;
  showCursor?: boolean;
  showIndentGuides?: boolean;
  indentSize?: number;
  revealGroups?: number[][];
  tokenizeLine?: CodeTokenizer;
  style?: React.CSSProperties;
}

const getLeadingSpaces = (line: string, indentSize: number): number => {
  let spaces = 0;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === ' ') {
      spaces += 1;
    } else if (ch === '\t') {
      spaces += indentSize;
    } else {
      break;
    }
  }
  return spaces;
};

export const CodeReveal: React.FC<CodeRevealProps> = ({
  lines,
  mode = 'line',
  framesPerStep = 8,
  charsPerFrame = 1.6,
  delayFrames = 0,
  fontSize,
  lineHeight,
  paddingTop,
  paddingBottom,
  showLineNumbers = true,
  showCursor = true,
  showIndentGuides = false,
  indentSize = 2,
  revealGroups,
  tokenizeLine,
  style,
}) => {
  const theme = useVideoTheme();
  const codeCtx = useCodeContext();
  const frame = useSafeFrame();

  const resolvedFontSize = fontSize ?? codeCtx?.fontSize ?? 24;
  const resolvedLineHeight = lineHeight ?? codeCtx?.lineHeight ?? 40;
  const resolvedPaddingTop = paddingTop ?? codeCtx?.paddingTop ?? 24;
  const resolvedPaddingBottom = paddingBottom ?? codeCtx?.paddingBottom ?? 24;
  const resolvedTokenizer = tokenizeLine ?? codeCtx?.tokenizeLine ?? tokenizeCodeLine;
  const safeIndentSize = Math.max(1, indentSize);

  const isBeforeDelay = frame < delayFrames;
  const localFrame = Math.max(0, frame - delayFrames);

  let visibleLineCount = 0;
  const revealedLineSet = new Set<number>();
  let groupCursorLine = -1;

  if (!isBeforeDelay) {
    if (mode === 'line') {
      if (revealGroups && revealGroups.length > 0) {
        const revealedGroupCount = Math.min(
          revealGroups.length,
          Math.floor(localFrame / Math.max(1, framesPerStep)) + 1
        );
        for (let g = 0; g < revealedGroupCount; g += 1) {
          for (const lineNum of revealGroups[g]) {
            revealedLineSet.add(lineNum);
            if (g === revealedGroupCount - 1) {
              groupCursorLine = Math.max(groupCursorLine, lineNum);
            }
          }
        }
      } else {
        visibleLineCount = Math.min(
          lines.length,
          Math.floor(localFrame / Math.max(1, framesPerStep)) + 1
        );
      }
    } else {
      visibleLineCount = lines.length;
    }
  }

  const totalCharBudget = isBeforeDelay ? 0 : Math.floor(localFrame * charsPerFrame);
  let remainingChars = totalCharBudget;
  const cursorVisible = !isBeforeDelay && showCursor && Math.floor(localFrame / 15) % 2 === 0;

  return (
    <div
      style={{
        paddingTop: resolvedPaddingTop,
        paddingBottom: resolvedPaddingBottom,
        paddingLeft: 24,
        paddingRight: 28,
        fontSize: resolvedFontSize,
        lineHeight: `${resolvedLineHeight}px`,
        fontFamily: theme.typography.monoFamily,
        ...style,
      }}
    >
      {lines.map((line, idx) => {
        const lineNum = idx + 1;
        let displayText = '';
        let hasCursor = false;

        if (!isBeforeDelay) {
          if (mode === 'line') {
            if (revealGroups && revealGroups.length > 0) {
              if (revealedLineSet.has(lineNum)) {
                displayText = line;
                hasCursor = lineNum === groupCursorLine;
              }
            } else if (idx < visibleLineCount) {
              displayText = line;
              hasCursor = idx === visibleLineCount - 1 && visibleLineCount <= lines.length;
            }
          } else if (remainingChars > 0) {
            if (remainingChars >= line.length) {
              displayText = line;
              remainingChars -= line.length + 1;
              if (idx === lines.length - 1) {
                hasCursor = true;
              }
            } else {
              displayText = line.slice(0, remainingChars);
              remainingChars = 0;
              hasCursor = true;
            }
          } else if (idx === 0 && totalCharBudget === 0) {
            hasCursor = true;
          }
        }

        // Tokenize the full line first, then slice in typewriter mode to eliminate mid-string color flicker.
        const fullTokens = resolvedTokenizer(line, theme.mode);
        const tokens =
          mode === 'typewriter'
            ? sliceTokensToLength(fullTokens, displayText.length)
            : displayText.length > 0
              ? fullTokens
              : [];

        const lineVisible =
          !isBeforeDelay &&
          (mode === 'line'
            ? revealGroups && revealGroups.length > 0
              ? revealedLineSet.has(lineNum)
              : idx < visibleLineCount
            : displayText.length > 0 || hasCursor);

        const indentLevels =
          showIndentGuides && line.trim().length > 0
            ? Math.floor(getLeadingSpaces(line, safeIndentSize) / safeIndentSize)
            : 0;

        return (
          <div
            key={`cr-${idx}`}
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              height: resolvedLineHeight,
              whiteSpace: 'pre',
              opacity: lineVisible ? 1 : 0,
            }}
          >
            {showLineNumbers && (
              <span
                style={{
                  minWidth: 42,
                  marginRight: 24,
                  textAlign: 'right',
                  color: theme.colors.textMuted,
                  fontVariantNumeric: 'tabular-nums',
                  userSelect: 'none',
                }}
              >
                {lineNum}
              </span>
            )}
            <span style={{position: 'relative', display: 'inline-block'}}>
              {indentLevels > 0 &&
                Array.from({length: indentLevels}, (_, gIdx) => (
                  <span
                    key={`ig-${gIdx}`}
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: `${gIdx * safeIndentSize}ch`,
                      top: 0,
                      bottom: 0,
                      width: 1,
                      backgroundColor: theme.colors.borderSubtle,
                      pointerEvents: 'none',
                    }}
                  />
                ))}
              {tokens.map((tok, tIdx) => (
                <span key={`tok-${tIdx}`} style={{color: tok.color}}>
                  {tok.text}
                </span>
              ))}
              {hasCursor && cursorVisible && (
                <span
                  style={{
                    display: 'inline-block',
                    width: 11,
                    height: Math.round(resolvedFontSize * 1.05),
                    backgroundColor: theme.colors.accent,
                    verticalAlign: 'middle',
                    marginLeft: 2,
                  }}
                />
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
};
