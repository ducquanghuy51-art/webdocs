var e=`import React from 'react';\r
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {interpolate, spring} from 'remotion';\r
import {CodeAnnotation} from './CodeAnnotation';\r
import {CodeWindow, CodeWindowTab} from './CodeWindow';\r
import {\r
  ArrayWatchState,\r
  CallStackFrame,\r
  ExecutionSnapshot,\r
  ExecutionWatchPanel,\r
  WatchVariable,\r
} from './ExecutionWatchPanel';\r
import {InlineCodeHighlight, LineHighlighter, LineHighlightStep} from './LineHighlighter';\r
import {TerminalConsole, TerminalLine} from './TerminalConsole';\r
import {CodeLanguage, CodeTokenizer} from './tokenizers';\r
\r
export interface CodeWalkthroughStep {\r
  startFrame: number;\r
  title: string;\r
  focusRange: [number, number];\r
  extraRanges?: Array<[number, number]>;\r
  scrollToLine?: number;\r
  color?: string;\r
  inlineHighlights?: InlineCodeHighlight[];\r
  annotation?: {\r
    targetLine?: number;\r
    targetRange?: [number, number];\r
    side?: 'right' | 'left' | 'bottom' | 'inline-below';\r
    maxWidth?: number;\r
    text: string;\r
    latex?: string;\r
  };\r
  variables?: WatchVariable[];\r
  arrayState?: ArrayWatchState;\r
  callStack?: CallStackFrame[];\r
}\r
\r
export interface CodeStepPlayerProps {\r
  filename?: string;\r
  languageLabel?: string;\r
  language?: CodeLanguage;\r
  tabs?: CodeWindowTab[];\r
  activeTabId?: string;\r
  lines: string[];\r
  walkthroughSteps: CodeWalkthroughStep[];\r
  terminalLines?: TerminalLine[];\r
  terminalTitle?: string;\r
  watchTitle?: string;\r
  showWindowControls?: boolean;\r
  showLineNumbers?: boolean;\r
  showIndentGuides?: boolean;\r
  indentSize?: number;\r
  maxVisibleLines?: number;\r
  dimOpacity?: number;\r
  fontSize?: number;\r
  lineHeight?: number;\r
  width?: number | string;\r
  gap?: number;\r
  tokenizeLine?: CodeTokenizer;\r
  accentColor?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const CodeStepPlayer: React.FC<CodeStepPlayerProps> = ({\r
  filename = 'main.py',\r
  languageLabel,\r
  language,\r
  tabs,\r
  activeTabId,\r
  lines,\r
  walkthroughSteps,\r
  terminalLines,\r
  terminalTitle = 'Terminal Output',\r
  watchTitle = 'Execution State',\r
  showWindowControls = true,\r
  showLineNumbers = true,\r
  showIndentGuides = true,\r
  indentSize = 4,\r
  maxVisibleLines,\r
  dimOpacity = 0.34,\r
  fontSize = 21,\r
  lineHeight = 36,\r
  width = 1600,\r
  gap = 28,\r
  tokenizeLine,\r
  accentColor,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const sortedSteps = [...walkthroughSteps].sort((a, b) => a.startFrame - b.startFrame);\r
  let activeIdx = 0;\r
  for (let i = 0; i < sortedSteps.length; i += 1) {\r
    if (frame >= sortedSteps[i].startFrame) {\r
      activeIdx = i;\r
    }\r
  }\r
  const activeStep = sortedSteps[activeIdx];\r
  const prevStep = activeIdx > 0 ? sortedSteps[activeIdx - 1] : activeStep;\r
\r
  const transitionProgress =\r
    activeIdx > 0 && activeStep\r
      ? spring({\r
          frame: Math.max(0, frame - activeStep.startFrame),\r
          fps,\r
          config: {damping: 22, stiffness: 130},\r
        })\r
      : 1;\r
\r
  // Smooth scroll calculation across walkthrough steps when maxVisibleLines is set\r
  let scrollOffsetLines = 0;\r
  if (maxVisibleLines && maxVisibleLines > 0 && activeStep) {\r
    const computeOffset = (step: CodeWalkthroughStep): number => {\r
      const anchor = step.scrollToLine ?? step.focusRange[0];\r
      return Math.max(0, anchor - Math.max(1, Math.ceil(maxVisibleLines * 0.4)));\r
    };\r
    const currOffset = computeOffset(activeStep);\r
    const prevOffset = prevStep ? computeOffset(prevStep) : currOffset;\r
    scrollOffsetLines = interpolate(transitionProgress, [0, 1], [prevOffset, currOffset]);\r
  }\r
\r
  const lineHighlightSteps: LineHighlightStep[] = sortedSteps.map((s) => ({\r
    range: s.focusRange,\r
    startFrame: s.startFrame,\r
    color: s.color,\r
    extraRanges: s.extraRanges,\r
  }));\r
\r
  const hasWatchPanel = sortedSteps.some(\r
    (s) => Boolean(s.variables?.length || s.arrayState || s.callStack?.length)\r
  );\r
\r
  const snapshots: ExecutionSnapshot[] = hasWatchPanel\r
    ? sortedSteps.map((s) => ({\r
        startFrame: s.startFrame,\r
        line: s.focusRange[0],\r
        label: s.title,\r
        variables: s.variables,\r
        arrayState: s.arrayState,\r
        callStack: s.callStack,\r
      }))\r
    : [];\r
\r
  const activeStepColor = activeStep?.color ?? resolvedAccent;\r
\r
  return (\r
    <div\r
      role="region"\r
      aria-label="Synchronized code walkthrough player"\r
      style={{\r
        width,\r
        maxWidth: '100%',\r
        display: 'flex',\r
        flexDirection: 'column',\r
        gap: 18,\r
        fontFamily: theme.typography.fontFamily,\r
        boxSizing: 'border-box',\r
        ...style,\r
      }}\r
    >\r
      {/* Top synchronized step timeline bar */}\r
      {sortedSteps.length > 0 && (\r
        <div\r
          style={{\r
            display: 'flex',\r
            flexDirection: 'row',\r
            alignItems: 'center',\r
            justifyContent: 'space-between',\r
            gap: 16,\r
            padding: '10px 18px',\r
            borderRadius: 12,\r
            backgroundColor: theme.colors.surfaceCodeHeader,\r
            border: \`1px solid \${theme.colors.border}\`,\r
          }}\r
        >\r
          <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12}}>\r
            <span\r
              style={{\r
                padding: '3px 10px',\r
                borderRadius: 6,\r
                backgroundColor: activeStepColor,\r
                color: theme.colors.textOnAccent,\r
                fontFamily: theme.typography.monoFamily,\r
                fontSize: 14,\r
                fontWeight: 700,\r
              }}\r
            >\r
              Step {activeIdx + 1}/{sortedSteps.length}\r
            </span>\r
            <span style={{fontSize: 18, fontWeight: 600, color: theme.colors.textPrimary}}>\r
              {activeStep?.title}\r
            </span>\r
          </div>\r
\r
          {/* Step progress dots */}\r
          <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6}}>\r
            {sortedSteps.map((st, idx) => {\r
              const isCurrent = idx === activeIdx;\r
              const isPast = idx < activeIdx;\r
              return (\r
                <span\r
                  key={\`step-dot-\${idx}\`}\r
                  style={{\r
                    width: isCurrent ? 26 : 10,\r
                    height: 8,\r
                    borderRadius: 999,\r
                    backgroundColor: isCurrent\r
                      ? activeStepColor\r
                      : isPast\r
                        ? theme.colors.textSecondary\r
                        : theme.colors.border,\r
                  }}\r
                />\r
              );\r
            })}\r
          </div>\r
        </div>\r
      )}\r
\r
      {/* Main workspace: Code (+ inline annotation) and optional ExecutionWatchPanel */}\r
      <div\r
        style={{\r
          display: 'grid',\r
          gridTemplateColumns: hasWatchPanel ? 'minmax(0, 1.25fr) minmax(0, 1fr)' : 'minmax(0, 1fr)',\r
          gap,\r
          alignItems: 'start',\r
        }}\r
      >\r
        <CodeWindow\r
          filename={filename}\r
          languageLabel={languageLabel}\r
          language={language}\r
          tabs={tabs}\r
          activeTabId={activeTabId}\r
          showWindowControls={showWindowControls}\r
          maxVisibleLines={maxVisibleLines}\r
          scrollOffsetLines={scrollOffsetLines}\r
          fontSize={fontSize}\r
          lineHeight={lineHeight}\r
          width="100%"\r
          tokenizeLine={tokenizeLine}\r
        >\r
          <LineHighlighter\r
            lines={lines}\r
            steps={lineHighlightSteps}\r
            inlineHighlights={activeStep?.inlineHighlights}\r
            dimOpacity={dimOpacity}\r
            showLineNumbers={showLineNumbers}\r
            showIndentGuides={showIndentGuides}\r
            indentSize={indentSize}\r
            accentColor={resolvedAccent}\r
          />\r
          {activeStep?.annotation && (\r
            <CodeAnnotation\r
              key={\`csp-ann-\${activeIdx}\`}\r
              targetLine={activeStep.annotation.targetLine}\r
              targetRange={activeStep.annotation.targetRange}\r
              side={\r
                activeStep.annotation.side ??\r
                (hasWatchPanel ? 'bottom' : 'right')\r
              }\r
              maxWidth={activeStep.annotation.maxWidth ?? 460}\r
              text={activeStep.annotation.text}\r
              latex={activeStep.annotation.latex}\r
              accentColor={activeStep.color ?? resolvedAccent}\r
              delayFrames={activeStep.startFrame + 4}\r
            />\r
          )}\r
        </CodeWindow>\r
\r
        {hasWatchPanel && (\r
          <ExecutionWatchPanel\r
            title={watchTitle}\r
            snapshots={snapshots}\r
            width="100%"\r
            accentColor={activeStepColor}\r
          />\r
        )}\r
      </div>\r
\r
      {/* Optional synchronized terminal output below */}\r
      {terminalLines && terminalLines.length > 0 && (\r
        <TerminalConsole\r
          title={terminalTitle}\r
          lines={terminalLines}\r
          width="100%"\r
          fontSize={Math.max(18, fontSize - 2)}\r
          lineHeight={Math.max(32, lineHeight - 4)}\r
        />\r
      )}\r
    </div>\r
  );\r
};\r
`;export{e as default};