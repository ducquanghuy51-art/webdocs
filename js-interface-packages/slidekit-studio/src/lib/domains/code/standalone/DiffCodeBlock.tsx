'use client';

import { useEffect, useMemo } from 'react';
import { useSlideStep } from '../../../core/state/StepContext';
import { SlideMorphElement } from '../../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../../../primitives/shared/tokens';
import type { CodeDiffLine } from '../../../primitives/code/types';
import type { PrimitiveSurface, PrimitiveSyntaxPalette } from '../../../primitives/shared/types';
import { computeCodeDiffLines, tokenizeCodeLine } from '../../../primitives/code/utils';

export type DiffCodeMode = 'unified' | 'split';

export interface DiffCodeBlockProps {
  /** Original code version (before change). Used with `afterCode` unless `lines` is provided. */
  beforeCode?: string;
  /** Updated code version (after change). Used with `beforeCode` unless `lines` is provided. */
  afterCode?: string;
  /** Optional precomputed diff lines overriding `beforeCode`/`afterCode`. */
  lines?: CodeDiffLine[];
  /** Layout mode: `'unified'` stacked diff or `'split'` side-by-side comparison. Defaults to `'unified'`. */
  mode?: DiffCodeMode;
  /** Optional filename header (e.g., `"attention.ts"`). */
  filename?: string;
  /** Optional language for syntax highlighting (e.g., `"typescript"`, `"python"`, `"sql"`). */
  language?: string;
  /** Column heading for before side in split mode. Defaults to `"Trước"`. */
  beforeLabel?: string;
  /** Column heading for after side in split mode. Defaults to `"Sau"`. */
  afterLabel?: string;
  /** Starting 1-based line number. Defaults to `1`. */
  startLine?: number;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'kinetic'`. */
  surface?: PrimitiveSurface;
  /** Enables pure-TS syntax token coloring inside diff rows. Defaults to `true`. */
  syntaxHighlight?: boolean;
  /** Shows clean unboxed `+added / -removed` counts in header. Defaults to `true`. */
  showStats?: boolean;
  /** Syncs focus with `StepContext`: Step 1 highlights removals (`-`), Step 2 highlights additions (`+`). */
  stepSync?: boolean;
  /** Optional explicit step override (`0` overview, `1` focus removed, `2` focus added). */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Reveals all diff lines without dimming for print/PDF export. */
  printMode?: boolean;
  /** Optional wrapper classes. */
  className?: string;
}

function renderSyntaxTokens(
  text: string,
  language: string | undefined,
  palette: PrimitiveSyntaxPalette | null,
) {
  if (!palette) return text || ' ';
  const tokens = tokenizeCodeLine(text, language);
  if (tokens.length === 0) return ' ';
  return tokens.map((tok, idx) => (
    <span
      key={idx}
      style={{
        color: palette[tok.type] ?? palette.plain,
        fontStyle: tok.type === 'comment' ? 'italic' : undefined,
        fontWeight: tok.type === 'keyword' ? 600 : undefined,
      }}
    >
      {tok.value}
    </span>
  ));
}

interface SplitDiffRow {
  left: CodeDiffLine | null;
  right: CodeDiffLine | null;
}

function buildSplitRows(diffLines: CodeDiffLine[]): SplitDiffRow[] {
  const rows: SplitDiffRow[] = [];
  let i = 0;

  while (i < diffLines.length) {
    const current = diffLines[i];
    if (current.kind === 'context') {
      rows.push({ left: current, right: current });
      i += 1;
      continue;
    }

    const removedBatch: CodeDiffLine[] = [];
    const addedBatch: CodeDiffLine[] = [];
    while (i < diffLines.length && diffLines[i].kind !== 'context') {
      if (diffLines[i].kind === 'removed') {
        removedBatch.push(diffLines[i]);
      } else {
        addedBatch.push(diffLines[i]);
      }
      i += 1;
    }

    const count = Math.max(removedBatch.length, addedBatch.length);
    for (let k = 0; k < count; k += 1) {
      rows.push({
        left: removedBatch[k] ?? null,
        right: addedBatch[k] ?? null,
      });
    }
  }

  return rows;
}

/**
 * Before/After code diff primitive supporting both Unified and Split side-by-side modes.
 * Pairs semantic `+` / `-` markers with restrained WCAG AA surface tints, syntax highlighting,
 * tabular line numbers, and optional StepContext focus transitions.
 */
export function DiffCodeBlock({
  beforeCode = '',
  afterCode = '',
  lines: explicitLines,
  mode = 'unified',
  filename,
  language = 'ts',
  beforeLabel = 'Trước',
  afterLabel = 'Sau',
  startLine = 1,
  surface = 'kinetic',
  syntaxHighlight = true,
  showStats = true,
  stepSync = false,
  activeStep: activeStepProp,
  morphId,
  printMode: printModeProp,
  className = '',
}: DiffCodeBlockProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const tokens = getEffectivePrimitiveTokens(surface, 'kinetic');
  const syntaxPalette = syntaxHighlight ? tokens.syntax : null;

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    return registerStep(2);
  }, [stepSync, isWithinDeck, registerStep]);

  const diffSummary = useMemo(() => {
    if (explicitLines) {
      let addedCount = 0;
      let removedCount = 0;
      let unchangedCount = 0;
      for (const line of explicitLines) {
        if (line.kind === 'added') addedCount += 1;
        else if (line.kind === 'removed') removedCount += 1;
        else unchangedCount += 1;
      }
      return { lines: explicitLines, addedCount, removedCount, unchangedCount };
    }
    return computeCodeDiffLines(beforeCode, afterCode, startLine);
  }, [explicitLines, beforeCode, afterCode, startLine]);

  const splitRows = useMemo(
    () => (mode === 'split' ? buildSplitRows(diffSummary.lines) : []),
    [mode, diffSummary.lines],
  );

  const effectiveFocusStep = useMemo(() => {
    if (effectivePrintMode || !stepSync) return 0;
    if (typeof activeStepProp === 'number' && Number.isFinite(activeStepProp)) {
      return activeStepProp;
    }
    return isWithinDeck ? currentStep : 0;
  }, [effectivePrintMode, stepSync, activeStepProp, isWithinDeck, currentStep]);

  const getRowOpacity = (kind: CodeDiffLine['kind']): number => {
    if (effectivePrintMode || !stepSync || effectiveFocusStep <= 0) return 1;
    if (effectiveFocusStep === 1) {
      return kind === 'removed' ? 1 : kind === 'context' ? 0.55 : 0.3;
    }
    return kind === 'added' ? 1 : kind === 'context' ? 0.55 : 0.3;
  };

  const block = (
    <div
      data-testid="diff-code-block"
      data-primitive="diff-code-block"
      data-surface={tokens.surface}
      data-diff-mode={mode}
      data-added-count={diffSummary.addedCount}
      data-removed-count={diffSummary.removedCount}
      style={{
        backgroundColor: tokens.codeBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontMono,
      }}
      className={`w-full border overflow-hidden ${className}`}
    >
      {(filename || language || showStats) && (
        <div
          style={{
            backgroundColor: tokens.codeHeaderBg,
            borderColor: tokens.border,
            color: tokens.inkSecondary,
          }}
          className="px-4 py-2 border-b flex items-center justify-between gap-4 text-[12px]"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {filename && (
              <span style={{ color: tokens.inkPrimary }} className="font-medium truncate">
                {filename}
              </span>
            )}
            {language && (
              <span style={{ color: tokens.inkMuted }} className="text-[11px] shrink-0">
                {language}
              </span>
            )}
          </div>

          {showStats && (
            <div className="flex items-center gap-3 text-[11.5px] tabular-nums shrink-0">
              <span style={{ color: tokens.positive }} className="font-semibold">
                +{diffSummary.addedCount}
              </span>
              <span style={{ color: tokens.negative }} className="font-semibold">
                -{diffSummary.removedCount}
              </span>
            </div>
          )}
        </div>
      )}

      {mode === 'unified' ? (
        <pre className="py-3 overflow-x-auto text-[13px] leading-[1.64]">
          <code className="block">
            {diffSummary.lines.map((row, idx) => {
              const bg =
                row.kind === 'added'
                  ? tokens.positiveSoft
                  : row.kind === 'removed'
                    ? tokens.negativeSoft
                    : 'transparent';
              const marker = row.kind === 'added' ? '+' : row.kind === 'removed' ? '-' : ' ';
              const markerColor =
                row.kind === 'added'
                  ? tokens.positive
                  : row.kind === 'removed'
                    ? tokens.negative
                    : tokens.inkMuted;

              return (
                <div
                  key={idx}
                  data-diff-kind={row.kind}
                  style={{
                    backgroundColor: bg,
                    opacity: getRowOpacity(row.kind),
                  }}
                  className="flex items-start px-3.5 transition-opacity duration-200"
                >
                  <span
                    aria-hidden="true"
                    style={{ color: tokens.inkMuted }}
                    className="w-[3ch] pr-2 text-right tabular-nums select-none shrink-0 opacity-65"
                  >
                    {row.oldLineNumber ?? ''}
                  </span>
                  <span
                    aria-hidden="true"
                    style={{ color: tokens.inkMuted }}
                    className="w-[3ch] pr-2.5 text-right tabular-nums select-none shrink-0 opacity-65"
                  >
                    {row.newLineNumber ?? ''}
                  </span>
                  <span
                    aria-label={
                      row.kind === 'added'
                        ? 'Dòng thêm mới'
                        : row.kind === 'removed'
                          ? 'Dòng bị xóa'
                          : 'Dòng giữ nguyên'
                    }
                    style={{ color: markerColor }}
                    className="w-[2ch] font-bold select-none shrink-0"
                  >
                    {marker}
                  </span>
                  <span className="whitespace-pre flex-1">
                    {renderSyntaxTokens(row.text, language, syntaxPalette)}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      ) : (
        <div className="grid grid-cols-2 divide-x text-[12.5px] leading-[1.62]" style={{ borderColor: tokens.border }}>
          {/* Before column */}
          <div className="min-w-0">
            <div
              style={{
                backgroundColor: tokens.panelElevatedBg,
                borderColor: tokens.border,
                color: tokens.inkMuted,
              }}
              className="px-3.5 py-1.5 border-b text-[11px] font-medium"
            >
              {beforeLabel}
            </div>
            <pre className="py-2.5 overflow-x-auto">
              <code className="block">
                {splitRows.map((pair, idx) => {
                  const row = pair.left;
                  const isRemoved = row?.kind === 'removed';
                  return (
                    <div
                      key={idx}
                      data-diff-kind={row?.kind ?? 'empty'}
                      style={{
                        backgroundColor: isRemoved ? tokens.negativeSoft : 'transparent',
                        opacity: row ? getRowOpacity(row.kind) : 0.35,
                      }}
                      className="flex items-start px-3 transition-opacity duration-200"
                    >
                      <span
                        aria-hidden="true"
                        style={{ color: tokens.inkMuted }}
                        className="w-[3ch] pr-2 text-right tabular-nums select-none shrink-0 opacity-65"
                      >
                        {row?.oldLineNumber ?? ''}
                      </span>
                      <span
                        aria-hidden="true"
                        style={{ color: isRemoved ? tokens.negative : tokens.inkMuted }}
                        className="w-[2ch] font-bold select-none shrink-0"
                      >
                        {isRemoved ? '-' : ' '}
                      </span>
                      <span className="whitespace-pre flex-1">
                        {row ? renderSyntaxTokens(row.text, language, syntaxPalette) : ' '}
                      </span>
                    </div>
                  );
                })}
              </code>
            </pre>
          </div>

          {/* After column */}
          <div className="min-w-0" style={{ borderColor: tokens.border }}>
            <div
              style={{
                backgroundColor: tokens.panelElevatedBg,
                borderColor: tokens.border,
                color: tokens.inkMuted,
              }}
              className="px-3.5 py-1.5 border-b text-[11px] font-medium"
            >
              {afterLabel}
            </div>
            <pre className="py-2.5 overflow-x-auto">
              <code className="block">
                {splitRows.map((pair, idx) => {
                  const row = pair.right;
                  const isAdded = row?.kind === 'added';
                  return (
                    <div
                      key={idx}
                      data-diff-kind={row?.kind ?? 'empty'}
                      style={{
                        backgroundColor: isAdded ? tokens.positiveSoft : 'transparent',
                        opacity: row ? getRowOpacity(row.kind) : 0.35,
                      }}
                      className="flex items-start px-3 transition-opacity duration-200"
                    >
                      <span
                        aria-hidden="true"
                        style={{ color: tokens.inkMuted }}
                        className="w-[3ch] pr-2 text-right tabular-nums select-none shrink-0 opacity-65"
                      >
                        {row?.newLineNumber ?? ''}
                      </span>
                      <span
                        aria-hidden="true"
                        style={{ color: isAdded ? tokens.positive : tokens.inkMuted }}
                        className="w-[2ch] font-bold select-none shrink-0"
                      >
                        {isAdded ? '+' : ' '}
                      </span>
                      <span className="whitespace-pre flex-1">
                        {row ? renderSyntaxTokens(row.text, language, syntaxPalette) : ' '}
                      </span>
                    </div>
                  );
                })}
              </code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {block}
      </SlideMorphElement>
    );
  }

  return block;
}
