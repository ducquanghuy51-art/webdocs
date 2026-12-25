'use client';

import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../../core/state/StepContext';
import { SlideMorphElement } from '../../../slide/navigation/transitions/SlideMorphElement';
import { useSlideTheme } from '../../../core/tokens';
import type { TerminalLine } from '../../../primitives/code/types';

export interface TerminalBlockProps {
  /** Structured terminal interaction lines (commands, stdout, stderr, success, info). */
  entries?: TerminalLine[];
  /** Shorthand single command when `entries` is omitted. */
  command?: string;
  /** Shorthand output text (newline-separated) paired with `command`. */
  output?: string;
  /** Optional window title (e.g., `"Benchmark Suite"`). */
  title?: string;
  /** Working directory displayed in the minimalist header (e.g., `"~/slide-kit"`). */
  cwd?: string;
  /** Shell label (e.g., `"zsh"`, `"bash"`, `"python"`). Defaults to `"zsh"`. */
  shell?: string;
  /** Optional process exit code rendered as explicit unboxed status text (`exit 0` or `exit 1`). */
  exitCode?: number;
  /** Displays a subtle CAD block cursor at the end of the active command. Defaults to `true`. */
  showCursor?: boolean;
  /** Synchronizes entry reveal with `StepContext` based on each entry's `step` property. */
  stepSync?: boolean;
  /** Optional explicit step override for standalone labs. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Reveals all terminal entries immediately for print/PDF export. */
  printMode?: boolean;
  /** Optional wrapper classes. */
  className?: string;
}

/**
 * Minimalist CLI & REPL presentation primitive designed for technical keynotes.
 * Uses clean hairline engineering chrome (zero traffic-light clichés or fake telemetry),
 * tabular exit status, semantic stdout/stderr contrast, and StepContext reveal support.
 */
export function TerminalBlock({
  entries: explicitEntries,
  command,
  output,
  title,
  cwd = '~/project',
  shell = 'zsh',
  exitCode,
  showCursor = true,
  stepSync = true,
  activeStep: activeStepProp,
  morphId,
  printMode: printModeProp,
  className = '',
}: TerminalBlockProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;

  const theme = useSlideTheme();

  const resolvedEntries = useMemo<TerminalLine[]>(() => {
    if (explicitEntries && explicitEntries.length > 0) return explicitEntries;
    const built: TerminalLine[] = [];
    if (command) {
      built.push({ kind: 'command', text: command, step: 1 });
    }
    if (output) {
      const outputLines = output.replace(/\r\n?/g, '\n').split('\n');
      for (const line of outputLines) {
        built.push({ kind: 'stdout', text: line, step: 1 });
      }
    }
    return built;
  }, [explicitEntries, command, output]);

  const maxStep = useMemo(() => {
    let highest = 0;
    for (const entry of resolvedEntries) {
      if (typeof entry.step === 'number' && entry.step > highest) {
        highest = entry.step;
      }
    }
    return highest;
  }, [resolvedEntries]);

  useEffect(() => {
    if (!stepSync || !isWithinDeck || maxStep <= 0) return;
    return registerStep(maxStep);
  }, [stepSync, isWithinDeck, maxStep, registerStep]);

  const effectiveStep = useMemo(() => {
    if (effectivePrintMode || maxStep === 0) return Number.POSITIVE_INFINITY;
    if (typeof activeStepProp === 'number' && Number.isFinite(activeStepProp)) {
      return activeStepProp;
    }
    if (!stepSync || !isWithinDeck) return Number.POSITIVE_INFINITY;
    return currentStep;
  }, [effectivePrintMode, maxStep, activeStepProp, stepSync, isWithinDeck, currentStep]);

  const lastVisibleCommandIndex = useMemo(() => {
    let lastIdx = -1;
    resolvedEntries.forEach((entry, idx) => {
      const entryStep = entry.step ?? 1;
      if (entry.kind === 'command' && entryStep <= effectiveStep) {
        lastIdx = idx;
      }
    });
    return lastIdx;
  }, [resolvedEntries, effectiveStep]);

  const hasExitCode = typeof exitCode === 'number' && Number.isFinite(exitCode);
  const exitOk = exitCode === 0;

  const terminal = (
    <div
      data-testid="terminal-block"
      data-primitive="terminal-block"
      data-exit-code={hasExitCode ? String(exitCode) : undefined}
      style={{
        backgroundColor: theme.colors.codeBackground,
        borderColor: theme.colors.border,
        color: theme.colors.textPrimary,
        borderRadius: `${theme.radius.md}px`,
        fontFamily: theme.fonts.mono,
      }}
      className={`w-full border overflow-hidden ${className}`}
    >
      {/* Minimalist Engineering Header */}
      <div
        style={{
          backgroundColor: theme.colors.surfaceElevated,
          borderColor: theme.colors.border,
          color: theme.colors.textSecondary,
        }}
        className="px-4 py-2 border-b flex items-center justify-between gap-4 text-[11.5px]"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span style={{ color: theme.colors.textPrimary }} className="font-semibold truncate">
            {title ?? cwd}
          </span>
          {title && cwd && (
            <>
              <span style={{ color: theme.colors.textSecondary }} aria-hidden="true">
                ·
              </span>
              <span style={{ color: theme.colors.textSecondary }} className="truncate">
                {cwd}
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2.5 shrink-0 tabular-nums">
          <span style={{ color: theme.colors.textSecondary }}>{shell}</span>
          {hasExitCode && (
            <>
              <span style={{ color: theme.colors.textSecondary }} aria-hidden="true">
                ·
              </span>
              <span
                style={{ color: exitOk ? theme.colors.tones.success.ink : theme.colors.tones.danger.ink }}
                className="font-semibold"
              >
                exit {exitCode}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Terminal Body */}
      <div className="px-4 py-3.5 text-[13px] leading-[1.68] space-y-0.5 overflow-x-auto">
        {resolvedEntries.map((entry, idx) => {
          const entryStep = entry.step ?? 1;
          const isVisible = effectivePrintMode || entryStep <= effectiveStep;
          const isCommand = entry.kind === 'command';
          const showTrailingCursor =
            showCursor && !disableMotion && isCommand && idx === lastVisibleCommandIndex;

          const textColor =
            entry.kind === 'command'
              ? theme.colors.textPrimary
              : entry.kind === 'stderr'
                ? theme.colors.tones.danger.ink
                : entry.kind === 'success'
                  ? theme.colors.tones.success.ink
                  : entry.kind === 'info'
                    ? theme.colors.accent
                    : theme.colors.textSecondary;

          return (
            <motion.div
              key={idx}
              data-terminal-kind={entry.kind}
              data-terminal-visible={isVisible ? 'true' : 'false'}
              initial={false}
              animate={{
                opacity: isVisible ? 1 : 0.14,
                y: isVisible || disableMotion ? 0 : 4,
              }}
              transition={{
                duration: disableMotion ? 0 : 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`flex items-start gap-2.5 whitespace-pre ${isCommand && idx > 0 ? 'pt-2' : ''}`}
            >
              {isCommand ? (
                <span
                  aria-hidden="true"
                  style={{ color: theme.colors.accent }}
                  className="font-bold select-none shrink-0"
                >
                  {entry.prompt ?? '$'}
                </span>
              ) : (
                <span aria-hidden="true" className="w-[1ch] shrink-0 select-none" />
              )}

              <span
                style={{
                  color: textColor,
                  fontWeight: isCommand ? 600 : 400,
                }}
                className="flex-1"
              >
                {entry.text || ' '}
                {showTrailingCursor && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1.05, repeat: Infinity, ease: 'linear' }}
                    style={{ backgroundColor: theme.colors.accent }}
                    className="inline-block w-[7px] h-[13px] ml-1.5 align-[-2px]"
                  />
                )}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {terminal}
      </SlideMorphElement>
    );
  }

  return terminal;
}
