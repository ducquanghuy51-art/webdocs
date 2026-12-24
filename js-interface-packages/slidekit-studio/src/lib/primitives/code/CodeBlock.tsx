'use client';

import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { computeContiguousLineRanges } from '../../core/animation/paths';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { PRIMITIVE_SURFACE_TOKENS, resolvePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface, PrimitiveSyntaxPalette } from '../shared/types';
import {
  resolveStepHighlightLines,
  tokenizeCodeLine,
  type LineHighlightSpec,
} from '../shared/utils';

export interface CodeBlockProps {
  /** Raw source code string. Leading/trailing blank lines are preserved as passed. */
  code: string;
  /** Optional language label (e.g., `typescript`, `python`, `sql`, `rust`, `bash`). */
  language?: string;
  /** Optional filename or title displayed in the code header bar. */
  filename?: string;
  /** 1-based lines to highlight statically (e.g., `[2, 3]` or `"2-4, 7"`). */
  highlightLines?: LineHighlightSpec;
  /**
   * Optional map from StepContext step index (`1`, `2`, ...) to highlighted lines.
   * Automatically registers the maximum step order with StepContext when inside SlideDeck.
   */
  stepHighlightMap?: Record<number, LineHighlightSpec>;
  /** Enables pure-TS syntax token highlighting. Defaults to `true` when `surface` is set, or explicit `true`. */
  syntaxHighlight?: boolean;
  /** Syntax color scheme when `surface="inherit"` and `syntaxHighlight={true}`. Defaults to `'dark'`. */
  syntaxTheme?: 'dark' | 'light';
  /** Optional surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'inherit'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move shared-element identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Enables the smooth spring-gliding `code-line-spotlight` bar across active line ranges. Defaults to `true`. */
  enableSpotlight?: boolean;
  /** Accent color for the gliding spotlight rail. Defaults to surface accent or `'#38BDF8'`. */
  spotlightAccentColor?: string;
  /** Shows tabular 1-based line numbers. Defaults to `true`. */
  showLineNumbers?: boolean;
  /** Starting line number offset. Defaults to `1`. */
  startLine?: number;
  /** Softly dims non-highlighted lines when at least one line is highlighted. Defaults to `true`. */
  dimInactiveLines?: boolean;
  /** Optional override to reveal full code without dimming (e.g. print/PDF mode). */
  printMode?: boolean;
  /** Style-neutral wrapper classes supplied by the consuming slide style. */
  className?: string;
  /** Optional header classes supplied by the consuming slide style. */
  headerClassName?: string;
  /** Optional classes applied to highlighted rows. */
  highlightLineClassName?: string;
}

function getTokenColor(
  type: ReturnType<typeof tokenizeCodeLine>[number]['type'],
  palette: PrimitiveSyntaxPalette,
): string {
  return palette[type] ?? palette.plain;
}

/**
 * Style-neutral source code primitive with pure-TS syntax highlighting, tabular line numbers,
 * line-range highlighting, smooth spring-gliding `code-line-spotlight`, and StepContext sync.
 */
export function CodeBlock({
  code,
  language,
  filename,
  highlightLines,
  stepHighlightMap,
  syntaxHighlight,
  syntaxTheme = 'dark',
  surface = 'inherit',
  morphId,
  enableSpotlight = true,
  spotlightAccentColor,
  showLineNumbers = true,
  startLine = 1,
  dimInactiveLines = true,
  printMode: printModeProp,
  className = '',
  headerClassName = '',
  highlightLineClassName = '',
}: CodeBlockProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);

  const tokens = resolvePrimitiveTokens(surface);
  const enableSyntax = syntaxHighlight ?? Boolean(tokens);
  const syntaxPalette = useMemo<PrimitiveSyntaxPalette | null>(() => {
    if (!enableSyntax) return null;
    if (tokens) return tokens.syntax;
    return syntaxTheme === 'light'
      ? PRIMITIVE_SURFACE_TOKENS.editorial.syntax
      : PRIMITIVE_SURFACE_TOKENS.kinetic.syntax;
  }, [enableSyntax, syntaxTheme, tokens]);

  const resolvedAccent = spotlightAccentColor ?? tokens?.accent ?? '#38BDF8';

  const maxStepInMap = useMemo(() => {
    if (!stepHighlightMap) return 0;
    let maxOrder = 0;
    for (const key of Object.keys(stepHighlightMap)) {
      const parsed = Number.parseInt(key, 10);
      if (Number.isFinite(parsed) && parsed > maxOrder) {
        maxOrder = parsed;
      }
    }
    return maxOrder;
  }, [stepHighlightMap]);

  useEffect(() => {
    if (!isWithinDeck || maxStepInMap <= 0) return;
    return registerStep(maxStepInMap);
  }, [isWithinDeck, maxStepInMap, registerStep]);

  const lines = useMemo(() => code.replace(/\r\n?/g, '\n').split('\n'), [code]);

  const tokenizedLines = useMemo(() => {
    if (!syntaxPalette) return null;
    return lines.map((lineText) => tokenizeCodeLine(lineText, language));
  }, [lines, language, syntaxPalette]);

  const activeLines = useMemo(
    () =>
      resolveStepHighlightLines(
        currentStep,
        highlightLines,
        stepHighlightMap,
        effectivePrintMode,
      ),
    [currentStep, highlightLines, stepHighlightMap, effectivePrintMode],
  );

  const contiguousBands = useMemo(
    () => computeContiguousLineRanges(activeLines, startLine, lines.length),
    [activeLines, startLine, lines.length],
  );

  const primaryBand = contiguousBands[0];
  const showSpotlightBar =
    enableSpotlight && !effectivePrintMode && Boolean(primaryBand) && lines.length > 0;
  const disableMotion = effectivePrintMode || prefersReducedMotion;

  const hasHighlights = activeLines.size > 0;
  const lineNumberWidth = String(startLine + lines.length - 1).length;

  const containerStyle = tokens
    ? {
        backgroundColor: tokens.codeBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontMono,
      }
    : undefined;

  const headerStyle = tokens
    ? {
        backgroundColor: tokens.codeHeaderBg,
        borderColor: tokens.border,
        color: tokens.inkSecondary,
      }
    : undefined;

  const content = (
    <div
      data-testid="code-block"
      data-primitive="code-block"
      data-surface={surface}
      data-syntax-highlight={enableSyntax ? 'true' : 'false'}
      data-highlighted-count={activeLines.size}
      data-spotlight-enabled={showSpotlightBar ? 'true' : 'false'}
      style={containerStyle}
      className={`w-full overflow-hidden font-mono text-[13.5px] ${tokens ? 'border' : ''} ${className}`}
    >
      {(filename || language) && (
        <div
          style={headerStyle}
          className={`flex items-center justify-between px-4 py-2 text-[12px] border-b ${
            tokens ? '' : 'border-current/10'
          } ${headerClassName}`}
        >
          <span className="font-medium truncate">{filename ?? ''}</span>
          {language && (
            <span className="opacity-65 tracking-[0.04em] text-[11px] shrink-0">
              {language}
            </span>
          )}
        </div>
      )}

      <pre className="py-2.5 overflow-x-auto leading-[1.58]">
        <code className="relative block">
          {showSpotlightBar && primaryBand && (
            <motion.span
              aria-hidden="true"
              data-code-spotlight="true"
              data-spotlight-start={startLine + primaryBand.startIdx}
              data-spotlight-end={startLine + primaryBand.endIdx}
              initial={false}
              animate={{
                top: `${(primaryBand.startIdx / lines.length) * 100}%`,
                height: `${(primaryBand.lineCount / lines.length) * 100}%`,
                opacity: 1,
              }}
              transition={
                disableMotion
                  ? { duration: 0 }
                  : {
                      type: 'spring',
                      stiffness: 340,
                      damping: 32,
                      mass: 0.85,
                    }
              }
              className="pointer-events-none absolute left-0 right-0 z-0"
              style={{
                background: `linear-gradient(90deg, ${resolvedAccent}22 0%, ${resolvedAccent}0D 74%, transparent 100%)`,
                boxShadow: `inset 2.5px 0 0 0 ${resolvedAccent}`,
              }}
            />
          )}

          {lines.map((lineText, idx) => {
            const lineNumber = startLine + idx;
            const isHighlighted = activeLines.has(lineNumber);
            const isInPrimaryBand =
              showSpotlightBar &&
              primaryBand !== undefined &&
              idx >= primaryBand.startIdx &&
              idx <= primaryBand.endIdx;
            const isDimmed =
              hasHighlights && dimInactiveLines && !effectivePrintMode && !isHighlighted;
            const rowTokens = tokenizedLines ? tokenizedLines[idx] : null;

            return (
              <div
                key={lineNumber}
                data-line-number={lineNumber}
                data-highlighted={isHighlighted ? 'true' : 'false'}
                className={`relative z-10 flex items-start px-4 transition-opacity duration-200 ${
                  isHighlighted && !isInPrimaryBand
                    ? highlightLineClassName || (tokens ? '' : 'bg-sky-500/15')
                    : isHighlighted && highlightLineClassName
                      ? highlightLineClassName
                      : ''
                } ${isDimmed ? 'opacity-40' : 'opacity-100'}`}
                style={
                  isHighlighted && !isInPrimaryBand && tokens && !highlightLineClassName
                    ? { backgroundColor: tokens.accentSoft }
                    : undefined
                }
              >
                {showLineNumbers && (
                  <span
                    aria-hidden="true"
                    style={{
                      minWidth: `${Math.max(2, lineNumberWidth) + 1}ch`,
                      color: tokens ? (isHighlighted ? tokens.inkPrimary : tokens.inkMuted) : undefined,
                    }}
                    className={`select-none pr-4 text-right tabular-nums shrink-0 ${
                      tokens
                        ? isHighlighted
                          ? 'font-semibold'
                          : 'opacity-75'
                        : isHighlighted
                          ? 'opacity-95 font-semibold'
                          : 'opacity-40'
                    }`}
                  >
                    {lineNumber}
                  </span>
                )}
                <span className="whitespace-pre flex-1">
                  {rowTokens && syntaxPalette && rowTokens.length > 0
                    ? rowTokens.map((tok, tokIdx) => (
                        <span
                          key={tokIdx}
                          style={{
                            color: getTokenColor(tok.type, syntaxPalette),
                            fontStyle: tok.type === 'comment' ? 'italic' : undefined,
                            fontWeight: tok.type === 'keyword' ? 600 : undefined,
                          }}
                        >
                          {tok.value}
                        </span>
                      ))
                    : lineText || ' '}
                </span>
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {content}
      </SlideMorphElement>
    );
  }

  return content;
}
