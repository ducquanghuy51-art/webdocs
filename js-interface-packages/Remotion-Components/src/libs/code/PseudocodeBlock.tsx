import React from 'react';
import {Latex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {interpolate, spring} from 'remotion';

export interface PseudocodeStep {
  range: [number, number];
  startFrame: number;
  color?: string;
}

export interface PseudocodeLine {
  text: string;
  indent?: number;
  commentLatex?: string;
}

export interface PseudocodeBlockProps {
  title?: string;
  algorithmNumber?: string;
  inputLatex?: string;
  outputLatex?: string;
  lines: Array<string | PseudocodeLine>;
  focusRange?: [number, number];
  prevFocusRange?: [number, number];
  steps?: PseudocodeStep[];
  delayFrames?: number;
  revealPerStepFrames?: number;
  dimOpacity?: number;
  width?: number | string;
  fontSize?: number;
  lineHeight?: number;
  showLineNumbers?: boolean;
  showIndentGuides?: boolean;
  accentColor?: string;
  style?: React.CSSProperties;
}

const PSEUDOCODE_KEYWORDS = new Set([
  'algorithm',
  'input',
  'output',
  'function',
  'procedure',
  'begin',
  'end',
  'if',
  'then',
  'else',
  'elseif',
  'elif',
  'while',
  'for',
  'to',
  'downto',
  'step',
  'do',
  'repeat',
  'until',
  'return',
  'break',
  'continue',
  'and',
  'or',
  'not',
  'true',
  'false',
  'null',
  'nil',
  'in',
  'swap',
  'print',
  'read',
  'write',
]);

interface TextOrLatexSegment {
  type: 'text' | 'latex';
  content: string;
}

const splitInlineLatex = (raw: string): TextOrLatexSegment[] => {
  const segments: TextOrLatexSegment[] = [];
  const regex = /\$([^$]+)\$/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null = regex.exec(raw);

  while (match !== null) {
    if (match.index > lastIdx) {
      segments.push({type: 'text', content: raw.slice(lastIdx, match.index)});
    }
    segments.push({type: 'latex', content: match[1]});
    lastIdx = match.index + match[0].length;
    match = regex.exec(raw);
  }
  if (lastIdx < raw.length) {
    segments.push({type: 'text', content: raw.slice(lastIdx)});
  }
  return segments;
};

const inferIndentLevel = (rawText: string): number => {
  let spaces = 0;
  for (let i = 0; i < rawText.length; i += 1) {
    if (rawText[i] === ' ') spaces += 1;
    else if (rawText[i] === '\t') spaces += 2;
    else break;
  }
  return Math.floor(spaces / 2);
};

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

export const PseudocodeBlock: React.FC<PseudocodeBlockProps> = ({
  title = 'Thuật toán',
  algorithmNumber = 'Thuật toán',
  inputLatex,
  outputLatex,
  lines,
  focusRange,
  prevFocusRange,
  steps,
  delayFrames = 0,
  revealPerStepFrames = 0,
  dimOpacity = 0.36,
  width = 1040,
  fontSize = 22,
  lineHeight = 46,
  showLineNumbers = true,
  showIndentGuides = true,
  accentColor,
  style,
}) => {
  const theme = useVideoTheme();
  const baseAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const normalizedLines: Array<{
    trimmed: string;
    indent: number;
    commentLatex?: string;
  }> = lines.map((item) => {
    if (typeof item === 'string') {
      return {
        trimmed: item.trimStart(),
        indent: inferIndentLevel(item),
      };
    }
    return {
      trimmed: item.text.trimStart(),
      indent: item.indent ?? inferIndentLevel(item.text),
      commentLatex: item.commentLatex,
    };
  });

  const paddingTop = 16;
  const paddingBottom = 18;
  const indentStepPx = 28;

  // Determine focus bar animation state
  let hasFocus = Boolean(focusRange || (steps && steps.length > 0));
  let targetRange: [number, number] = focusRange ?? [1, 1];
  let sourceRange: [number, number] = prevFocusRange ?? targetRange;
  let activeAccent = baseAccent;
  let progress = 1;

  if (steps && steps.length > 0) {
    hasFocus = true;
    const sorted = [...steps].sort((a, b) => a.startFrame - b.startFrame);
    let activeIdx = 0;
    for (let i = 0; i < sorted.length; i += 1) {
      if (frame >= sorted[i].startFrame) {
        activeIdx = i;
      }
    }
    const curr = sorted[activeIdx];
    const prev = activeIdx > 0 ? sorted[activeIdx - 1] : curr;
    targetRange = curr.range;
    sourceRange = prev.range;
    activeAccent = curr.color ?? baseAccent;
    if (activeIdx > 0) {
      progress = spring({
        frame: Math.max(0, frame - curr.startFrame),
        fps,
        config: {damping: 20, stiffness: 130},
      });
    }
  } else if (focusRange && prevFocusRange) {
    progress = spring({
      frame: Math.max(0, frame - delayFrames),
      fps,
      config: {damping: 20, stiffness: 130},
    });
  }

  const currentStart = interpolate(progress, [0, 1], [sourceRange[0], targetRange[0]]);
  const currentEnd = interpolate(progress, [0, 1], [sourceRange[1], targetRange[1]]);
  const barTop = paddingTop + (currentStart - 1) * lineHeight;
  const barHeight = Math.max(lineHeight, (currentEnd - currentStart + 1) * lineHeight);
  const barBg =
    activeAccent === theme.colors.accent
      ? theme.colors.accentSoft
      : colorWithAlpha(activeAccent, 0.22, theme.colors.accentSoft);

  const visibleCount =
    revealPerStepFrames > 0
      ? frame < delayFrames
        ? 0
        : Math.min(
            normalizedLines.length,
            Math.floor((frame - delayFrames) / Math.max(1, revealPerStepFrames)) + 1
          )
      : normalizedLines.length;

  const renderInlineContent = (raw: string, textColor: string) => {
    const segments = splitInlineLatex(raw);
    return segments.map((seg, sIdx) => {
      if (seg.type === 'latex') {
        return (
          <span key={`ltx-${sIdx}`} style={{display: 'inline-flex', alignItems: 'center'}}>
            <Latex latex={seg.content} fontSize={fontSize} color={textColor} />
          </span>
        );
      }
      // Bold algorithmic keywords in plain text spans
      const parts = seg.content.split(/(\b[A-Za-z]+\b)/g);
      return (
        <span key={`txt-${sIdx}`} style={{whiteSpace: 'pre'}}>
          {parts.map((part, pIdx) => {
            const isKw = PSEUDOCODE_KEYWORDS.has(part.toLowerCase());
            if (isKw) {
              return (
                <span
                  key={`kw-${pIdx}`}
                  style={{fontWeight: 700, color: activeAccent, letterSpacing: '0.01em'}}
                >
                  {part}
                </span>
              );
            }
            return (
              <span key={`pl-${pIdx}`} style={{color: textColor}}>
                {part}
              </span>
            );
          })}
        </span>
      );
    });
  };

  const renderRichMeta = (value: string) => {
    if (value.includes('$')) {
      return (
        <span style={{display: 'inline-flex', alignItems: 'center', flexWrap: 'wrap', gap: 4}}>
          {renderInlineContent(value, theme.colors.textPrimary)}
        </span>
      );
    }
    return <Latex latex={value} fontSize={fontSize - 2} color={theme.colors.textPrimary} />;
  };

  return (
    <div
      style={{
        width,
        maxWidth: '100%',
        backgroundColor: theme.colors.surfaceCode,
        borderTop: `2.5px solid ${theme.colors.textSecondary}`,
        borderBottom: `2.5px solid ${theme.colors.textSecondary}`,
        borderLeft: `1px solid ${theme.colors.border}`,
        borderRight: `1px solid ${theme.colors.border}`,
        borderRadius: 10,
        fontFamily: theme.typography.fontFamily,
        boxSizing: 'border-box',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Algorithm Header */}
      <div
        style={{
          padding: '14px 24px',
          backgroundColor: theme.colors.surfaceCodeHeader,
          borderBottom: `1.5px solid ${theme.colors.border}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'baseline', gap: 10}}>
          <span
            style={{
              fontSize: fontSize + 1,
              fontWeight: 700,
              color: activeAccent,
            }}
          >
            {algorithmNumber}:
          </span>
          <span
            style={{
              fontSize: fontSize + 1,
              fontWeight: 600,
              color: theme.colors.textPrimary,
            }}
          >
            {title}
          </span>
        </div>

        {(inputLatex || outputLatex) && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              paddingTop: 4,
              borderTop: `1px solid ${theme.colors.borderSubtle}`,
              fontSize: fontSize - 2,
            }}
          >
            {inputLatex && (
              <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>
                <span style={{fontWeight: 700, color: theme.colors.textSecondary, minWidth: 74}}>
                  Input:
                </span>
                {renderRichMeta(inputLatex)}
              </div>
            )}
            {outputLatex && (
              <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>
                <span style={{fontWeight: 700, color: theme.colors.textSecondary, minWidth: 74}}>
                  Output:
                </span>
                {renderRichMeta(outputLatex)}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Pseudocode Body */}
      <div
        style={{
          position: 'relative',
          paddingTop,
          paddingBottom,
          paddingLeft: 20,
          paddingRight: 24,
          fontSize,
          lineHeight: `${lineHeight}px`,
        }}
      >
        {hasFocus && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: barTop,
              height: barHeight,
              backgroundColor: barBg,
              borderLeft: `4px solid ${activeAccent}`,
              pointerEvents: 'none',
            }}
          />
        )}

        {normalizedLines.map((line, idx) => {
          const lineNum = idx + 1;
          const isLineRevealed = idx < visibleCount;
          const inTarget =
            !hasFocus || (lineNum >= targetRange[0] && lineNum <= targetRange[1]);
          const inPrev =
            !hasFocus || (lineNum >= sourceRange[0] && lineNum <= sourceRange[1]);

          const focusOpacity = hasFocus
            ? interpolate(progress, [0, 1], [inPrev ? 1 : dimOpacity, inTarget ? 1 : dimOpacity])
            : 1;

          const opacity = isLineRevealed ? focusOpacity : 0;

          return (
            <div
              key={`ps-${idx}`}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: lineHeight,
                opacity,
              }}
            >
              <div
                style={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  height: lineHeight,
                  flex: 1,
                  minWidth: 0,
                }}
              >
                {showLineNumbers && (
                  <span
                    style={{
                      minWidth: 36,
                      marginRight: 18,
                      textAlign: 'right',
                      fontSize: Math.max(15, fontSize - 4),
                      fontFamily: theme.typography.monoFamily,
                      color: hasFocus && inTarget ? activeAccent : theme.colors.textMuted,
                      fontVariantNumeric: 'tabular-nums',
                      userSelect: 'none',
                      flexShrink: 0,
                    }}
                  >
                    {lineNum}
                  </span>
                )}

                <div
                  style={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    height: lineHeight,
                    paddingLeft: line.indent * indentStepPx,
                  }}
                >
                  {showIndentGuides &&
                    line.indent > 0 &&
                    Array.from({length: line.indent}, (_, gIdx) => (
                      <span
                        key={`pg-${gIdx}`}
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          left: gIdx * indentStepPx + 8,
                          top: 0,
                          bottom: 0,
                          width: 1.5,
                          backgroundColor: theme.colors.borderSubtle,
                          pointerEvents: 'none',
                        }}
                      />
                    ))}
                  <span
                    style={{
                      display: 'inline-flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    {renderInlineContent(line.trimmed, theme.colors.textPrimary)}
                  </span>
                </div>
              </div>

              {line.commentLatex && (
                <span
                  style={{
                    marginLeft: 18,
                    fontSize: Math.max(15, fontSize - 3),
                    color: theme.colors.textMuted,
                    display: 'inline-flex',
                    alignItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <span style={{marginRight: 6}}>//</span>
                  {renderRichMeta(line.commentLatex)}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
