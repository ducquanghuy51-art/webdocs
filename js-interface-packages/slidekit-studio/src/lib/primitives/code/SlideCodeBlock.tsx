'use client';

import { useEffect, useMemo, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { computeContiguousLineRanges } from '../../core/animation/paths';
import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { resolveSyntaxColor, withAlpha } from '@webdocs/scene-renderer/theme';
import { useSlideTheme } from '../../core/tokens';
import { resolveStepHighlightLines, tokenizeCodeLine } from './utils';
import { SlideBlockStep } from '../surfaces/slide-step';

export type SlideCodeBlockProps = CorePrimitiveProps<'slide', 'CodeBlock'>;

/**
 * Khối mã nguồn: tô cú pháp theo theme, đánh số dòng, nhấn dòng và dải sáng trượt theo bước.
 */
export function SlideCodeBlock({
  code,
  title,
  caption,
  language,
  highlightLines,
  stepHighlightMap,
  syntaxHighlight = true,
  morphId,
  enableSpotlight = true,
  showLineNumbers = true,
  startLine = 1,
  dimInactiveLines = true,
  stepSync,
  activeStep,
  printMode,
  className = '',
  style,
  headerClassName = '',
  highlightLineClassName = '',
}: SlideCodeBlockProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: deckPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printMode ?? deckPrintMode);
  const theme = useSlideTheme();
  const accent = theme.colors.accent;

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
    if (!syntaxHighlight) return null;
    return lines.map((lineText) => tokenizeCodeLine(lineText, language));
  }, [lines, language, syntaxHighlight]);

  const activeLines = useMemo(
    () =>
      resolveStepHighlightLines(
        activeStep ?? currentStep,
        highlightLines as number[] | string | undefined,
        stepHighlightMap as Record<number, number[] | string> | undefined,
        effectivePrintMode,
      ),
    [activeStep, currentStep, highlightLines, stepHighlightMap, effectivePrintMode],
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

  const containerStyle = {
    backgroundColor: theme.colors.codeBackground,
    borderColor: theme.colors.border,
    color: theme.colors.textPrimary,
    borderRadius: `${theme.radius.md}px`,
    fontFamily: theme.fonts.mono,
    fontSize: theme.textSizes.code,
    ...style,
  } as CSSProperties;

  const headerStyle = {
    backgroundColor: theme.colors.surfaceElevated,
    borderColor: theme.colors.border,
    color: theme.colors.textSecondary,
  };

  const content = (
    <div
      data-testid="code-block"
      data-primitive="slide-code-block"
      data-syntax-highlight={syntaxHighlight ? 'true' : 'false'}
      data-highlighted-count={activeLines.size}
      data-spotlight-enabled={showSpotlightBar ? 'true' : 'false'}
      style={containerStyle}
      className={`w-full overflow-hidden border ${className}`}
    >
      {(title || language) && (
        <div
          style={{ ...headerStyle, fontSize: theme.textSizes.figureLabel }}
          className={`flex items-center justify-between gap-3 px-4 py-2 border-b ${headerClassName}`}
        >
          <span className="font-medium truncate">{title ?? ''}</span>
          {language && <span className="shrink-0">{language}</span>}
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
                background: `linear-gradient(90deg, ${withAlpha(accent, 0.14)} 0%, ${withAlpha(accent, 0.05)} 74%, transparent 100%)`,
                boxShadow: `inset 3px 0 0 0 ${accent}`,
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
                className={`relative z-10 flex items-start px-4 ${
                  isHighlighted && !isInPrimaryBand
                    ? highlightLineClassName
                    : isHighlighted && highlightLineClassName
                      ? highlightLineClassName
                      : ''
                }`}
                style={{
                  // Dòng ngoài vùng chú ý về một màu chữ phụ, không hạ độ mờ để vẫn đọc được.
                  color: isDimmed ? theme.colors.textSecondary : undefined,
                  backgroundColor:
                    isHighlighted && !isInPrimaryBand && !highlightLineClassName
                      ? theme.colors.accentSoft
                      : undefined,
                }}
              >
                {showLineNumbers && (
                  <span
                    aria-hidden="true"
                    style={{
                      minWidth: `${Math.max(2, lineNumberWidth) + 1}ch`,
                      color: isHighlighted ? theme.colors.textPrimary : theme.colors.textSecondary,
                    }}
                    className={`select-none pr-4 text-right tabular-nums shrink-0 ${isHighlighted ? 'font-semibold' : ''}`}
                  >
                    {lineNumber}
                  </span>
                )}
                <span className="whitespace-pre flex-1">
                  {rowTokens && syntaxHighlight && rowTokens.length > 0
                    ? rowTokens.map((tok, tokIdx) => (
                        <span
                          key={tokIdx}
                          style={{
                            color: isDimmed ? undefined : resolveSyntaxColor(theme.colors, tok.type),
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

      {caption && (
        <div
          style={{
            borderColor: theme.colors.border,
            color: theme.colors.textSecondary,
            fontFamily: theme.fonts.body,
            fontSize: theme.textSizes.caption,
          }}
          className="px-4 py-2 border-t"
        >
          {caption}
        </div>
      )}
    </div>
  );

  return (
    <SlideBlockStep stepSync={stepSync} activeStep={activeStep} printMode={printMode} morphId={morphId}>
      {content}
    </SlideBlockStep>
  );
}
