import React from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {interpolate, spring} from 'remotion';
import {useCodeContext} from './CodeContext';
import {CodeToken, CodeTokenizer, tokenizeCodeLine} from './tokenizers';

export interface LineHighlightStep {
  range: [number, number];
  startFrame: number;
  color?: string;
  extraRanges?: Array<[number, number]>;
}

export interface InlineCodeHighlight {
  line: number;
  match: string;
  color?: string;
  occurrence?: number;
}

export interface LineHighlighterProps {
  lines: string[];
  focusRange?: [number, number];
  prevFocusRange?: [number, number];
  focusRanges?: Array<[number, number]>;
  steps?: LineHighlightStep[];
  inlineHighlights?: InlineCodeHighlight[];
  delayFrames?: number;
  dimOpacity?: number;
  fontSize?: number;
  lineHeight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  showLineNumbers?: boolean;
  showIndentGuides?: boolean;
  indentSize?: number;
  accentColor?: string;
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

const isInAnyRange = (lineNum: number, ranges: ReadonlyArray<[number, number]>): boolean =>
  ranges.some(([start, end]) => lineNum >= Math.min(start, end) && lineNum <= Math.max(start, end));

interface SpanHighlight {
  start: number;
  end: number;
  color: string;
}

const findInlineSpans = (
  line: string,
  highlights: InlineCodeHighlight[],
  defaultColor: string
): SpanHighlight[] => {
  const spans: SpanHighlight[] = [];
  for (const h of highlights) {
    if (!h.match) continue;
    const color = h.color ?? defaultColor;
    const targetOcc = h.occurrence;
    let searchFrom = 0;
    let count = 0;
    while (searchFrom <= line.length - h.match.length) {
      const idx = line.indexOf(h.match, searchFrom);
      if (idx === -1) break;
      count += 1;
      if (targetOcc === undefined ? count === 1 : targetOcc === 0 || count === targetOcc) {
        spans.push({start: idx, end: idx + h.match.length, color});
        if (targetOcc !== 0) break;
      }
      searchFrom = idx + Math.max(1, h.match.length);
    }
  }
  return spans;
};

interface StyledTokenSegment {
  text: string;
  color: string;
  highlightColor?: string;
}

const applyInlineSpansToTokens = (
  tokens: readonly CodeToken[],
  spans: readonly SpanHighlight[]
): StyledTokenSegment[] => {
  if (spans.length === 0) {
    return tokens.map((t) => ({text: t.text, color: t.color}));
  }
  const out: StyledTokenSegment[] = [];
  let cursor = 0;

  for (const tok of tokens) {
    const tokStart = cursor;
    const tokEnd = cursor + tok.text.length;
    cursor = tokEnd;

    const cutPoints = new Set<number>([tokStart, tokEnd]);
    for (const sp of spans) {
      if (sp.start > tokStart && sp.start < tokEnd) cutPoints.add(sp.start);
      if (sp.end > tokStart && sp.end < tokEnd) cutPoints.add(sp.end);
    }
    const sortedCuts = Array.from(cutPoints).sort((a, b) => a - b);

    for (let i = 0; i < sortedCuts.length - 1; i += 1) {
      const segStart = sortedCuts[i];
      const segEnd = sortedCuts[i + 1];
      if (segEnd <= segStart) continue;
      const activeSpan = spans.find((sp) => segStart >= sp.start && segEnd <= sp.end);
      out.push({
        text: tok.text.slice(segStart - tokStart, segEnd - tokStart),
        color: tok.color,
        highlightColor: activeSpan?.color,
      });
    }
  }

  return out;
};

export const LineHighlighter: React.FC<LineHighlighterProps> = ({
  lines,
  focusRange,
  prevFocusRange,
  focusRanges,
  steps,
  inlineHighlights,
  delayFrames = 0,
  dimOpacity = 0.32,
  fontSize,
  lineHeight,
  paddingTop,
  paddingBottom,
  showLineNumbers = true,
  showIndentGuides = false,
  indentSize = 2,
  accentColor,
  tokenizeLine,
  style,
}) => {
  const theme = useVideoTheme();
  const codeCtx = useCodeContext();
  const baseAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const resolvedFontSize = fontSize ?? codeCtx?.fontSize ?? 24;
  const resolvedLineHeight = lineHeight ?? codeCtx?.lineHeight ?? 40;
  const resolvedPaddingTop = paddingTop ?? codeCtx?.paddingTop ?? 24;
  const resolvedPaddingBottom = paddingBottom ?? codeCtx?.paddingBottom ?? 24;
  const resolvedTokenizer = tokenizeLine ?? codeCtx?.tokenizeLine ?? tokenizeCodeLine;
  const safeIndentSize = Math.max(1, indentSize);

  let targetRange: [number, number];
  let sourceRange: [number, number];
  let targetAllRanges: Array<[number, number]>;
  let sourceAllRanges: Array<[number, number]>;
  let activeAccent = baseAccent;
  let progress = 1;

  if (steps && steps.length > 0) {
    const sortedSteps = [...steps].sort((a, b) => a.startFrame - b.startFrame);
    let activeIdx = 0;
    for (let i = 0; i < sortedSteps.length; i += 1) {
      if (frame >= sortedSteps[i].startFrame) {
        activeIdx = i;
      }
    }
    const currStep = sortedSteps[activeIdx];
    const prevStep = activeIdx > 0 ? sortedSteps[activeIdx - 1] : currStep;
    targetRange = currStep.range;
    sourceRange = prevStep.range;
    targetAllRanges = [
      currStep.range,
      ...(currStep.extraRanges ?? []),
      ...(focusRanges ?? []),
    ];
    sourceAllRanges = [
      prevStep.range,
      ...(prevStep.extraRanges ?? []),
      ...(focusRanges ?? []),
    ];
    activeAccent = currStep.color ?? baseAccent;
    if (activeIdx > 0) {
      progress = spring({
        frame: Math.max(0, frame - currStep.startFrame),
        fps,
        config: {damping: 20, stiffness: 130},
      });
    }
  } else {
    const fallbackRange: [number, number] = focusRange ?? focusRanges?.[0] ?? [1, 1];
    targetRange = fallbackRange;
    sourceRange = prevFocusRange ?? fallbackRange;
    const extraStatic = (focusRanges ?? []).filter(
      ([s, e]) => s !== fallbackRange[0] || e !== fallbackRange[1]
    );
    targetAllRanges = [fallbackRange, ...extraStatic];
    sourceAllRanges = prevFocusRange ? [prevFocusRange, ...extraStatic] : targetAllRanges;

    if (prevFocusRange) {
      const localFrame = Math.max(0, frame - delayFrames);
      progress = spring({
        frame: localFrame,
        fps,
        config: {damping: 20, stiffness: 130},
      });
    }
  }

  const currentStart = interpolate(progress, [0, 1], [sourceRange[0], targetRange[0]]);
  const currentEnd = interpolate(progress, [0, 1], [sourceRange[1], targetRange[1]]);

  const barTop = resolvedPaddingTop + (currentStart - 1) * resolvedLineHeight;
  const barHeight = Math.max(
    resolvedLineHeight,
    (currentEnd - currentStart + 1) * resolvedLineHeight
  );

  const primaryBarSoft =
    activeAccent === theme.colors.accent
      ? theme.colors.accentSoft
      : colorWithAlpha(activeAccent, 0.22, theme.colors.accentSoft);

  const staticExtraBars = targetAllRanges.slice(1);

  return (
    <div
      style={{
        position: 'relative',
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
      {/* Primary sliding focus bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: barTop,
          height: barHeight,
          backgroundColor: primaryBarSoft,
          borderLeft: `4px solid ${activeAccent}`,
          pointerEvents: 'none',
        }}
      />

      {/* Disjoint extra focus bars */}
      {staticExtraBars.map(([s, e], rIdx) => {
        const start = Math.min(s, e);
        const end = Math.max(s, e);
        return (
          <div
            key={`extra-bar-${rIdx}`}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: resolvedPaddingTop + (start - 1) * resolvedLineHeight,
              height: Math.max(resolvedLineHeight, (end - start + 1) * resolvedLineHeight),
              backgroundColor: primaryBarSoft,
              borderLeft: `4px solid ${activeAccent}`,
              pointerEvents: 'none',
            }}
          />
        );
      })}

      {lines.map((line, idx) => {
        const lineNum = idx + 1;
        const inTarget = isInAnyRange(lineNum, targetAllRanges);
        const inPrev = isInAnyRange(lineNum, sourceAllRanges);

        const targetOpacity = inTarget ? 1 : dimOpacity;
        const startOpacity = inPrev ? 1 : dimOpacity;
        const lineOpacity = interpolate(progress, [0, 1], [startOpacity, targetOpacity]);

        const tokens = resolvedTokenizer(line, theme.mode);
        const lineInlineHighlights = inlineHighlights
          ? inlineHighlights.filter((h) => h.line === lineNum)
          : [];
        const inlineSpans =
          lineInlineHighlights.length > 0
            ? findInlineSpans(line, lineInlineHighlights, activeAccent)
            : [];
        const styledSegments = applyInlineSpansToTokens(tokens, inlineSpans);

        const indentLevels =
          showIndentGuides && line.trim().length > 0
            ? Math.floor(getLeadingSpaces(line, safeIndentSize) / safeIndentSize)
            : 0;

        return (
          <div
            key={`lh-${idx}`}
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              height: resolvedLineHeight,
              whiteSpace: 'pre',
              opacity: lineOpacity,
            }}
          >
            {showLineNumbers && (
              <span
                style={{
                  minWidth: 42,
                  marginRight: 24,
                  textAlign: 'right',
                  color: inTarget ? activeAccent : theme.colors.textMuted,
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
              {styledSegments.map((seg, tIdx) =>
                seg.highlightColor ? (
                  <span
                    key={`tok-${tIdx}`}
                    style={{
                      color: seg.color,
                      backgroundColor: colorWithAlpha(
                        seg.highlightColor,
                        0.26,
                        theme.colors.accentSoft
                      ),
                      borderBottom: `2px solid ${seg.highlightColor}`,
                      borderRadius: 4,
                      padding: '1px 2px',
                    }}
                  >
                    {seg.text}
                  </span>
                ) : (
                  <span key={`tok-${tIdx}`} style={{color: seg.color}}>
                    {seg.text}
                  </span>
                )
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
};
