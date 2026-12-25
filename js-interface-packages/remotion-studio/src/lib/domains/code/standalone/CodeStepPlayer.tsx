import React from 'react';
import {useSafeFrame, useSafeVideoConfig, useRenderCapabilities,
  useVideoTheme} from '@lib/core';
import {interpolate, spring} from 'remotion';
import {CodeAnnotation} from './CodeAnnotation';
import {CodeWindow, CodeWindowTab} from './CodeWindow';
import {
  ArrayWatchState,
  CallStackFrame,
  ExecutionSnapshot,
  CodeExecutionWatchPanel,
  WatchVariable,
} from './CodeExecutionWatchPanel';
import {InlineCodeHighlight, CodeLineHighlighter, LineHighlightStep} from './CodeLineHighlighter';
import {CodeTerminalConsole, TerminalLine} from './CodeTerminalConsole';
import {CodeLanguage, CodeTokenizer} from '../tokenizers';

export interface CodeWalkthroughStep {
  startFrame: number;
  title: string;
  focusRange: [number, number];
  extraRanges?: Array<[number, number]>;
  scrollToLine?: number;
  color?: string;
  inlineHighlights?: InlineCodeHighlight[];
  annotation?: {
    targetLine?: number;
    targetRange?: [number, number];
    side?: 'right' | 'left' | 'bottom' | 'inline-below';
    maxWidth?: number;
    text: string;
    latex?: string;
  };
  variables?: WatchVariable[];
  arrayState?: ArrayWatchState;
  callStack?: CallStackFrame[];
}

export interface CodeStepPlayerProps {
  filename?: string;
  languageLabel?: string;
  language?: CodeLanguage;
  tabs?: CodeWindowTab[];
  activeTabId?: string;
  lines: string[];
  walkthroughSteps: CodeWalkthroughStep[];
  terminalLines?: TerminalLine[];
  terminalTitle?: string;
  watchTitle?: string;
  showWindowControls?: boolean;
  showLineNumbers?: boolean;
  showIndentGuides?: boolean;
  indentSize?: number;
  maxVisibleLines?: number;
  dimOpacity?: number;
  fontSize?: number;
  lineHeight?: number;
  width?: number | string;
  gap?: number;
  tokenizeLine?: CodeTokenizer;
  accentColor?: string;
  style?: React.CSSProperties;
}

export const CodeStepPlayer: React.FC<CodeStepPlayerProps> = ({
  filename = 'main.py',
  languageLabel,
  language,
  tabs,
  activeTabId,
  lines,
  walkthroughSteps,
  terminalLines,
  terminalTitle = 'Terminal Output',
  watchTitle = 'Execution State',
  showWindowControls = true,
  showLineNumbers = true,
  showIndentGuides = true,
  indentSize = 4,
  maxVisibleLines,
  dimOpacity = 0.34,
  fontSize = 21,
  lineHeight = 36,
  width = 1600,
  gap = 28,
  tokenizeLine,
  accentColor,
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const sortedSteps = [...walkthroughSteps].sort((a, b) => a.startFrame - b.startFrame);
  let activeIdx = 0;
  for (let i = 0; i < sortedSteps.length; i += 1) {
    if (frame >= sortedSteps[i].startFrame) {
      activeIdx = i;
    }
  }
  const activeStep = sortedSteps[activeIdx];
  const prevStep = activeIdx > 0 ? sortedSteps[activeIdx - 1] : activeStep;

  const transitionProgress =
    activeIdx > 0 && activeStep
      ? (reducedMotion ? 1 : spring({
          frame: Math.max(0, frame - activeStep.startFrame),
          fps,
          config: {damping: 22, stiffness: 130},
        }))
      : 1;

  // Smooth scroll calculation across walkthrough steps when maxVisibleLines is set
  let scrollOffsetLines = 0;
  if (maxVisibleLines && maxVisibleLines > 0 && activeStep) {
    const computeOffset = (step: CodeWalkthroughStep): number => {
      const anchor = step.scrollToLine ?? step.focusRange[0];
      return Math.max(0, anchor - Math.max(1, Math.ceil(maxVisibleLines * 0.4)));
    };
    const currOffset = computeOffset(activeStep);
    const prevOffset = prevStep ? computeOffset(prevStep) : currOffset;
    scrollOffsetLines = interpolate(transitionProgress, [0, 1], [prevOffset, currOffset]);
  }

  const lineHighlightSteps: LineHighlightStep[] = sortedSteps.map((s) => ({
    range: s.focusRange,
    startFrame: s.startFrame,
    color: s.color,
    extraRanges: s.extraRanges,
  }));

  const hasWatchPanel = sortedSteps.some(
    (s) => Boolean(s.variables?.length || s.arrayState || s.callStack?.length)
  );

  const snapshots: ExecutionSnapshot[] = hasWatchPanel
    ? sortedSteps.map((s) => ({
        startFrame: s.startFrame,
        line: s.focusRange[0],
        label: s.title,
        variables: s.variables,
        arrayState: s.arrayState,
        callStack: s.callStack,
      }))
    : [];

  const activeStepColor = activeStep?.color ?? resolvedAccent;

  return (
    <div
      role="region"
      aria-label="Synchronized code walkthrough player"
      style={{
        width,
        maxWidth: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        fontFamily: theme.typography.fontFamily,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {/* Top synchronized step timeline bar */}
      {sortedSteps.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            padding: '10px 18px',
            borderRadius: 12,
            backgroundColor: theme.colors.surfaceCodeHeader,
            border: `1px solid ${theme.colors.border}`,
          }}
        >
          <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12}}>
            <span
              style={{
                padding: '3px 10px',
                borderRadius: 6,
                backgroundColor: activeStepColor,
                color: theme.colors.textOnAccent,
                fontFamily: theme.typography.monoFamily,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              Step {activeIdx + 1}/{sortedSteps.length}
            </span>
            <span style={{fontSize: 18, fontWeight: 600, color: theme.colors.textPrimary}}>
              {activeStep?.title}
            </span>
          </div>

          {/* Step progress dots */}
          <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6}}>
            {sortedSteps.map((st, idx) => {
              const isCurrent = idx === activeIdx;
              const isPast = idx < activeIdx;
              return (
                <span
                  key={`step-dot-${idx}`}
                  style={{
                    width: isCurrent ? 26 : 10,
                    height: 8,
                    borderRadius: 999,
                    backgroundColor: isCurrent
                      ? activeStepColor
                      : isPast
                        ? theme.colors.textSecondary
                        : theme.colors.border,
                  }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Main workspace: Code (+ inline annotation) and optional CodeExecutionWatchPanel */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: hasWatchPanel ? 'minmax(0, 1.25fr) minmax(0, 1fr)' : 'minmax(0, 1fr)',
          gap,
          alignItems: 'start',
        }}
      >
        <CodeWindow
          filename={filename}
          languageLabel={languageLabel}
          language={language}
          tabs={tabs}
          activeTabId={activeTabId}
          showWindowControls={showWindowControls}
          maxVisibleLines={maxVisibleLines}
          scrollOffsetLines={scrollOffsetLines}
          fontSize={fontSize}
          lineHeight={lineHeight}
          width="100%"
          tokenizeLine={tokenizeLine}
        >
          <CodeLineHighlighter
            lines={lines}
            steps={lineHighlightSteps}
            inlineHighlights={activeStep?.inlineHighlights}
            dimOpacity={dimOpacity}
            showLineNumbers={showLineNumbers}
            showIndentGuides={showIndentGuides}
            indentSize={indentSize}
            accentColor={resolvedAccent}
          />
          {activeStep?.annotation && (
            <CodeAnnotation
              key={`csp-ann-${activeIdx}`}
              targetLine={activeStep.annotation.targetLine}
              targetRange={activeStep.annotation.targetRange}
              side={
                activeStep.annotation.side ??
                (hasWatchPanel ? 'bottom' : 'right')
              }
              maxWidth={activeStep.annotation.maxWidth ?? 460}
              text={activeStep.annotation.text}
              latex={activeStep.annotation.latex}
              accentColor={activeStep.color ?? resolvedAccent}
              delayFrames={activeStep.startFrame + 4}
            />
          )}
        </CodeWindow>

        {hasWatchPanel && (
          <CodeExecutionWatchPanel
            title={watchTitle}
            snapshots={snapshots}
            width="100%"
            accentColor={activeStepColor}
          />
        )}
      </div>

      {/* Optional synchronized terminal output below */}
      {terminalLines && terminalLines.length > 0 && (
        <CodeTerminalConsole
          title={terminalTitle}
          lines={terminalLines}
          width="100%"
          fontSize={Math.max(18, fontSize - 2)}
          lineHeight={Math.max(32, lineHeight - 4)}
        />
      )}
    </div>
  );
};
