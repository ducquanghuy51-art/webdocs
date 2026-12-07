import React from 'react';
import {ClipWipe, Fade, Latex, useSafeFrame, useVideoTheme} from '@lib/core';
import {interpolate} from 'remotion';
import {
  CodeLanguage,
  CodeTokenizer,
  getTokenizerForLanguage,
  inferCodeLanguage,
  sliceTokensToLength,
} from './tokenizers';

export interface NotebookOutputTable {
  columns: string[];
  rows: Array<Array<string | number>>;
}

export interface NotebookCodeCellProps {
  executionCount?: number | string;
  title?: string;
  language?: CodeLanguage;
  filename?: string;
  code: string | string[];
  outputText?: string | string[];
  outputLatex?: string;
  outputTable?: NotebookOutputTable;
  outputNode?: React.ReactNode;
  executionTimeLabel?: string;
  delayFrames?: number;
  codeRevealMode?: 'instant' | 'line' | 'typewriter';
  framesPerStep?: number;
  charsPerFrame?: number;
  outputDelayFrames?: number;
  width?: number | string;
  fontSize?: number;
  lineHeight?: number;
  showLineNumbers?: boolean;
  showIndentGuides?: boolean;
  indentSize?: number;
  tokenizeLine?: CodeTokenizer;
  accentColor?: string;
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
  return fallback;
};

const getLeadingSpaces = (line: string, indentSize: number): number => {
  let spaces = 0;
  for (let i = 0; i < line.length; i += 1) {
    if (line[i] === ' ') spaces += 1;
    else if (line[i] === '\t') spaces += indentSize;
    else break;
  }
  return spaces;
};

export const NotebookCodeCell: React.FC<NotebookCodeCellProps> = ({
  executionCount = 1,
  title,
  language,
  filename = 'notebook.py',
  code,
  outputText,
  outputLatex,
  outputTable,
  outputNode,
  executionTimeLabel,
  delayFrames = 0,
  codeRevealMode = 'line',
  framesPerStep = 6,
  charsPerFrame = 2.4,
  outputDelayFrames,
  width = 1120,
  fontSize = 22,
  lineHeight = 36,
  showLineNumbers = true,
  showIndentGuides = true,
  indentSize = 4,
  tokenizeLine,
  accentColor,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame();

  const codeLines = Array.isArray(code) ? code : code.split('\n');
  const resolvedLang = language ?? inferCodeLanguage(filename);
  const resolvedTokenizer = tokenizeLine ?? getTokenizerForLanguage(resolvedLang);
  const safeIndentSize = Math.max(1, indentSize);

  const hasOutput = Boolean(outputText || outputLatex || outputTable || outputNode);
  const resolvedOutputDelay =
    outputDelayFrames ??
    (codeRevealMode === 'instant'
      ? delayFrames + 10
      : codeRevealMode === 'line'
        ? delayFrames + Math.min(48, codeLines.length * Math.max(1, framesPerStep)) + 6
        : delayFrames + 44);

  const outputCompleted = frame >= resolvedOutputDelay + 12;
  const isBeforeDelay = frame < delayFrames;
  const localFrame = Math.max(0, frame - delayFrames);

  const visibleLineCount = isBeforeDelay
    ? 0
    : codeRevealMode === 'line'
      ? Math.min(codeLines.length, Math.floor(localFrame / Math.max(1, framesPerStep)) + 1)
      : codeLines.length;

  let remainingChars = isBeforeDelay ? 0 : Math.floor(localFrame * charsPerFrame);

  const outputLines =
    outputText === undefined
      ? []
      : Array.isArray(outputText)
        ? outputText
        : outputText.split('\n');

  const cellBg = theme.colors.surfaceCode;
  const headerBg = theme.colors.surfaceCodeHeader;
  const outBg = colorWithAlpha(
    theme.colors.surface,
    theme.mode === 'light' ? 0.92 : 0.72,
    theme.colors.surface
  );

  return (
    <div
      role="region"
      aria-label="Interactive notebook code and output cell"
      style={{
        width,
        maxWidth: '100%',
        backgroundColor: cellBg,
        border: `1px solid ${theme.colors.border}`,
        borderLeft: `4px solid ${resolvedAccent}`,
        borderRadius: 12,
        fontFamily: theme.typography.fontFamily,
        boxSizing: 'border-box',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Top cell meta bar */}
      <div
        style={{
          padding: '10px 20px',
          backgroundColor: headerBg,
          borderBottom: `1px solid ${theme.colors.borderSubtle}`,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <span
            style={{
              fontFamily: theme.typography.monoFamily,
              fontSize: 14,
              fontWeight: 700,
              color: resolvedAccent,
            }}
          >
            In [{executionCount}]:
          </span>
          {title && (
            <span style={{fontSize: 16, fontWeight: 600, color: theme.colors.textSecondary}}>
              {title}
            </span>
          )}
        </div>

        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>
          {hasOutput && (
            <span
              style={{
                display: 'inline-flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
                fontSize: 13,
                fontWeight: 600,
                color: outputCompleted ? theme.colors.success : theme.colors.textMuted,
              }}
            >
              <svg width={14} height={14} viewBox="0 0 16 16" aria-hidden="true">
                {outputCompleted ? (
                  <polyline
                    points="3.5 8.5 6.5 11.5 12.5 4.5"
                    fill="none"
                    stroke={theme.colors.success}
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : (
                  <polygon points="4,3 13,8 4,13" fill={resolvedAccent} />
                )}
              </svg>
              <span>{executionTimeLabel ?? (outputCompleted ? 'Executed' : 'Running')}</span>
            </span>
          )}
          <span
            style={{
              fontSize: 13,
              fontFamily: theme.typography.monoFamily,
              color: theme.colors.textMuted,
              textTransform: 'uppercase',
            }}
          >
            {resolvedLang}
          </span>
        </div>
      </div>

      {/* Input code block */}
      <div
        style={{
          padding: '16px 20px',
          fontFamily: theme.typography.monoFamily,
          fontSize,
          lineHeight: `${lineHeight}px`,
        }}
      >
        {codeLines.map((line, idx) => {
          let displayLen = 0;
          if (!isBeforeDelay) {
            if (codeRevealMode === 'instant') {
              displayLen = line.length;
            } else if (codeRevealMode === 'line') {
              if (idx < visibleLineCount) displayLen = line.length;
            } else if (remainingChars > 0) {
              if (remainingChars >= line.length) {
                displayLen = line.length;
                remainingChars -= line.length + 1;
              } else {
                displayLen = remainingChars;
                remainingChars = 0;
              }
            }
          }

          const fullTokens = resolvedTokenizer(line, theme.mode);
          const tokens =
            codeRevealMode === 'typewriter'
              ? sliceTokensToLength(fullTokens, displayLen)
              : !isBeforeDelay && (codeRevealMode === 'instant' || idx < visibleLineCount)
                ? fullTokens
                : [];

          const lineVisible =
            !isBeforeDelay &&
            (codeRevealMode === 'instant'
              ? true
              : codeRevealMode === 'line'
                ? idx < visibleLineCount
                : displayLen > 0 || (idx === 0 && remainingChars === 0));

          const indentLevels =
            showIndentGuides && line.trim().length > 0
              ? Math.floor(getLeadingSpaces(line, safeIndentSize) / safeIndentSize)
              : 0;

          return (
            <div
              key={`nb-in-${idx}`}
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                height: lineHeight,
                whiteSpace: 'pre',
                opacity: lineVisible ? 1 : 0,
              }}
            >
              {showLineNumbers && (
                <span
                  style={{
                    minWidth: 34,
                    marginRight: 18,
                    textAlign: 'right',
                    color: theme.colors.textMuted,
                    fontVariantNumeric: 'tabular-nums',
                    userSelect: 'none',
                  }}
                >
                  {idx + 1}
                </span>
              )}
              <span style={{position: 'relative', display: 'inline-block'}}>
                {indentLevels > 0 &&
                  Array.from({length: indentLevels}, (_, gIdx) => (
                    <span
                      key={`nb-ig-${gIdx}`}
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
                  <span key={`nb-tok-${tIdx}`} style={{color: tok.color}}>
                    {tok.text}
                  </span>
                ))}
              </span>
            </div>
          );
        })}
      </div>

      {/* Output section */}
      {hasOutput && (
        <Fade delayFrames={resolvedOutputDelay} inFrames={12}>
          <ClipWipe direction="ttb" delayFrames={resolvedOutputDelay} durationFrames={18}>
            <div
              style={{
                borderTop: `1px solid ${theme.colors.borderSubtle}`,
                backgroundColor: outBg,
                padding: '16px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontFamily: theme.typography.monoFamily,
                    fontSize: 14,
                    fontWeight: 700,
                    color: theme.colors.warning,
                  }}
                >
                  Out [{executionCount}]:
                </span>
              </div>

              {outputLines.length > 0 && (
                <div
                  style={{
                    fontFamily: theme.typography.monoFamily,
                    fontSize: Math.max(16, fontSize - 2),
                    lineHeight: `${Math.max(28, lineHeight - 6)}px`,
                    color: theme.colors.textPrimary,
                    whiteSpace: 'pre',
                    padding: '10px 14px',
                    borderRadius: 8,
                    backgroundColor: theme.colors.surfaceCode,
                    border: `1px solid ${theme.colors.borderSubtle}`,
                  }}
                >
                  {outputLines.map((outLine, oIdx) => {
                    const lineReveal = interpolate(
                      frame - (resolvedOutputDelay + oIdx * 3),
                      [0, 8],
                      [0, 1],
                      {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
                    );
                    return (
                      <div key={`nb-out-${oIdx}`} style={{opacity: lineReveal}}>
                        {outLine}
                      </div>
                    );
                  })}
                </div>
              )}

              {outputLatex && (
                <div
                  style={{
                    padding: '14px 18px',
                    borderRadius: 8,
                    backgroundColor: theme.colors.surfaceCode,
                    border: `1px solid ${theme.colors.borderSubtle}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Latex
                    latex={outputLatex}
                    displayMode
                    fontSize={fontSize + 4}
                    color={theme.colors.textPrimary}
                  />
                </div>
              )}

              {outputTable && outputTable.columns.length > 0 && (
                <div
                  style={{
                    borderRadius: 8,
                    border: `1px solid ${theme.colors.borderSubtle}`,
                    overflow: 'hidden',
                    backgroundColor: theme.colors.surfaceCode,
                  }}
                >
                  <table
                    style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      fontFamily: theme.typography.monoFamily,
                      fontSize: Math.max(14, fontSize - 4),
                    }}
                  >
                    <thead>
                      <tr style={{backgroundColor: theme.colors.surfaceCodeHeader}}>
                        {outputTable.columns.map((col, cIdx) => (
                          <th
                            key={`th-${cIdx}`}
                            style={{
                              padding: '9px 14px',
                              textAlign: 'left',
                              fontWeight: 700,
                              color: theme.colors.textSecondary,
                              borderBottom: `1px solid ${theme.colors.border}`,
                            }}
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {outputTable.rows.map((row, rIdx) => (
                        <tr
                          key={`tr-${rIdx}`}
                          style={{
                            borderBottom:
                              rIdx < outputTable.rows.length - 1
                                ? `1px solid ${theme.colors.borderSubtle}`
                                : 'none',
                          }}
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={`td-${rIdx}-${cIdx}`}
                              style={{
                                padding: '8px 14px',
                                color: theme.colors.textPrimary,
                                fontVariantNumeric: 'tabular-nums',
                              }}
                            >
                              {String(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {outputNode && <div>{outputNode}</div>}
            </div>
          </ClipWipe>
        </Fade>
      )}
    </div>
  );
};
