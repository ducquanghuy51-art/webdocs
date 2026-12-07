import React from 'react';
import {toRgba, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {interpolate, spring} from 'remotion';

export type TerminalLineKind =
  | 'command'
  | 'stdin'
  | 'stdout'
  | 'stderr'
  | 'success'
  | 'info'
  | 'blank';

export interface TerminalLine {
  text: string;
  kind?: TerminalLineKind;
  prompt?: string;
  startFrame?: number;
  typewriter?: boolean;
  charsPerFrame?: number;
}

export interface TerminalConsoleProps {
  title?: string;
  shellLabel?: string;
  defaultPrompt?: string;
  lines: TerminalLine[];
  width?: number | string;
  fontSize?: number;
  lineHeight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  /** Stagger interval between terminal lines in frames. */
  staggerFrames?: number;
  /** @deprecated Use `staggerFrames` instead. */
  lineIntervalFrames?: number;
  delayFrames?: number;
  showWindowControls?: boolean;
  showCursor?: boolean;
  maxVisibleLines?: number;
  footer?: React.ReactNode;
  style?: React.CSSProperties;
}

export const TerminalConsole: React.FC<TerminalConsoleProps> = ({
  title = 'Terminal',
  shellLabel = 'bash',
  defaultPrompt = '$ ',
  lines,
  width = 1040,
  fontSize = 22,
  lineHeight = 36,
  paddingTop = 20,
  paddingBottom = 20,
  staggerFrames,
  lineIntervalFrames = 14,
  delayFrames = 0,
  showWindowControls = true,
  showCursor = true,
  maxVisibleLines,
  footer,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const resolvedStagger = staggerFrames ?? lineIntervalFrames;

  const resolvedStarts = lines.map(
    (line, idx) => line.startFrame ?? delayFrames + idx * resolvedStagger
  );

  let latestVisibleIdx = -1;
  for (let i = 0; i < lines.length; i += 1) {
    if (frame >= resolvedStarts[i]) {
      latestVisibleIdx = i;
    }
  }

  let scrollOffsetLines = 0;
  if (maxVisibleLines && maxVisibleLines > 0 && latestVisibleIdx + 1 > maxVisibleLines) {
    const targetOffset = latestVisibleIdx + 1 - maxVisibleLines;
    const latestStart = resolvedStarts[latestVisibleIdx] ?? 0;
    const p = spring({
      frame: Math.max(0, frame - latestStart),
      fps,
      config: {damping: 22, stiffness: 140},
    });
    const prevOffset = Math.max(0, latestVisibleIdx - maxVisibleLines);
    scrollOffsetLines = interpolate(p, [0, 1], [prevOffset, targetOffset]);
  }

  const cursorBlinkOn = showCursor && Math.floor(Math.max(0, frame) / 15) % 2 === 0;
  const stderrBg = toRgba(
    theme.colors.danger,
    theme.mode === 'light' ? 0.1 : 0.14,
    'rgba(248, 113, 113, 0.14)'
  );
  const stdinBg = toRgba(
    theme.colors.warning,
    theme.mode === 'light' ? 0.1 : 0.12,
    'rgba(251, 191, 36, 0.12)'
  );

  const viewportHeight =
    maxVisibleLines && maxVisibleLines > 0
      ? maxVisibleLines * lineHeight + paddingTop + paddingBottom
      : undefined;

  return (
    <div
      role="region"
      aria-label="Terminal console output"
      style={{
        width,
        maxWidth: '100%',
        backgroundColor: theme.colors.surfaceCode,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 14,
        fontFamily: theme.typography.monoFamily,
        fontSize,
        lineHeight: `${lineHeight}px`,
        boxSizing: 'border-box',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 20px',
          backgroundColor: theme.colors.surfaceCodeHeader,
          borderBottom: `1px solid ${theme.colors.borderSubtle}`,
          fontFamily: theme.typography.fontFamily,
        }}
      >
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12}}>
          {showWindowControls && (
            <div
              style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 7}}
              aria-hidden="true"
            >
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: '50%',
                  backgroundColor: theme.colors.danger,
                  opacity: 0.85,
                }}
              />
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: '50%',
                  backgroundColor: theme.colors.warning,
                  opacity: 0.85,
                }}
              />
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: '50%',
                  backgroundColor: theme.colors.success,
                  opacity: 0.85,
                }}
              />
            </div>
          )}
          <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
            <polyline
              points="4 17 10 11 4 5"
              fill="none"
              stroke={theme.colors.accent}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1={12}
              y1={19}
              x2={20}
              y2={19}
              stroke={theme.colors.textSecondary}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          </svg>
          <span style={{fontSize: 17, fontWeight: 600, color: theme.colors.textSecondary}}>
            {title}
          </span>
        </div>

        <span style={{fontSize: 14, color: theme.colors.textMuted}}>{shellLabel}</span>
      </div>

      {/* Console viewport */}
      <div
        style={{
          position: 'relative',
          height: viewportHeight,
          overflow: viewportHeight ? 'hidden' : 'visible',
          paddingTop,
          paddingBottom,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            transform:
              scrollOffsetLines > 0
                ? `translateY(${-scrollOffsetLines * lineHeight}px)`
                : undefined,
          }}
        >
          {lines.map((line, idx) => {
            const startFrame = resolvedStarts[idx];
            const isVisible = frame >= startFrame;
            const localFrame = Math.max(0, frame - startFrame);
            const kind: TerminalLineKind = line.kind ?? 'stdout';
            const shouldType =
              line.typewriter ?? (kind === 'command' || kind === 'stdin');

            let visibleText = '';
            if (isVisible) {
              if (shouldType) {
                const cps = line.charsPerFrame ?? 2.2;
                const budget = Math.floor(localFrame * cps);
                visibleText = line.text.slice(0, budget);
              } else {
                visibleText = line.text;
              }
            }

            const promptText =
              kind === 'command'
                ? line.prompt ?? defaultPrompt
                : kind === 'stdin'
                  ? line.prompt ?? ''
                  : '';

            let textColor = theme.colors.textPrimary;
            let rowBg = 'transparent';
            let promptColor = theme.colors.accent;

            if (kind === 'stderr') {
              textColor = theme.colors.danger;
              rowBg = stderrBg;
            } else if (kind === 'success') {
              textColor = theme.colors.success;
            } else if (kind === 'info') {
              textColor = theme.colors.textMuted;
            } else if (kind === 'stdin') {
              promptColor = theme.colors.textSecondary;
              textColor = theme.colors.warning;
              rowBg = stdinBg;
            } else if (kind === 'stdout') {
              textColor = theme.colors.textSecondary;
            }

            const lineOpacity = isVisible
              ? shouldType
                ? 1
                : interpolate(localFrame, [0, 6], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })
              : 0;

            const showLineCursor =
              cursorBlinkOn &&
              idx === latestVisibleIdx &&
              isVisible;

            return (
              <div
                key={`term-${idx}`}
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  height: lineHeight,
                  paddingLeft: 22,
                  paddingRight: 22,
                  backgroundColor: isVisible ? rowBg : 'transparent',
                  opacity: lineOpacity,
                  whiteSpace: 'pre',
                }}
              >
                {kind === 'blank' ? (
                  <span>{' '}</span>
                ) : (
                  <>
                    {promptText && (
                      <span
                        style={{
                          color: promptColor,
                          fontWeight: kind === 'command' ? 700 : 500,
                        }}
                      >
                        {promptText}
                      </span>
                    )}
                    <span
                      style={{
                        color: textColor,
                        fontWeight: kind === 'command' || kind === 'stdin' ? 600 : 400,
                      }}
                    >
                      {visibleText}
                    </span>
                    {kind === 'stdin' && isVisible && (
                      <span
                        style={{
                          marginLeft: 10,
                          fontSize: Math.max(12, Math.round(fontSize * 0.56)),
                          padding: '1px 7px',
                          borderRadius: 5,
                          backgroundColor: toRgba(
                            theme.colors.warning,
                            0.2,
                            'rgba(251, 191, 36, 0.2)'
                          ),
                          color: theme.colors.warning,
                          fontFamily: theme.typography.fontFamily,
                          fontWeight: 600,
                        }}
                      >
                        stdin
                      </span>
                    )}
                    {showLineCursor && (
                      <span
                        style={{
                          display: 'inline-block',
                          width: 10,
                          height: Math.round(fontSize * 0.96),
                          backgroundColor: theme.colors.accent,
                          marginLeft: 4,
                          verticalAlign: 'middle',
                        }}
                      />
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {footer && (
        <div
          style={{
            padding: '10px 20px',
            backgroundColor: theme.colors.surfaceCodeHeader,
            borderTop: `1px solid ${theme.colors.borderSubtle}`,
            fontFamily: theme.typography.fontFamily,
            fontSize: 14,
            color: theme.colors.textSecondary,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
};
