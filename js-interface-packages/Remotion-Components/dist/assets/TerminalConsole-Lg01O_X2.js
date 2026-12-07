var e=`import React from 'react';\r
import {toRgba, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {interpolate, spring} from 'remotion';\r
\r
export type TerminalLineKind =\r
  | 'command'\r
  | 'stdin'\r
  | 'stdout'\r
  | 'stderr'\r
  | 'success'\r
  | 'info'\r
  | 'blank';\r
\r
export interface TerminalLine {\r
  text: string;\r
  kind?: TerminalLineKind;\r
  prompt?: string;\r
  startFrame?: number;\r
  typewriter?: boolean;\r
  charsPerFrame?: number;\r
}\r
\r
export interface TerminalConsoleProps {\r
  title?: string;\r
  shellLabel?: string;\r
  defaultPrompt?: string;\r
  lines: TerminalLine[];\r
  width?: number | string;\r
  fontSize?: number;\r
  lineHeight?: number;\r
  paddingTop?: number;\r
  paddingBottom?: number;\r
  /** Stagger interval between terminal lines in frames. */\r
  staggerFrames?: number;\r
  /** @deprecated Use \`staggerFrames\` instead. */\r
  lineIntervalFrames?: number;\r
  delayFrames?: number;\r
  showWindowControls?: boolean;\r
  showCursor?: boolean;\r
  maxVisibleLines?: number;\r
  footer?: React.ReactNode;\r
  style?: React.CSSProperties;\r
}\r
\r
export const TerminalConsole: React.FC<TerminalConsoleProps> = ({\r
  title = 'Terminal',\r
  shellLabel = 'bash',\r
  defaultPrompt = '$ ',\r
  lines,\r
  width = 1040,\r
  fontSize = 22,\r
  lineHeight = 36,\r
  paddingTop = 20,\r
  paddingBottom = 20,\r
  staggerFrames,\r
  lineIntervalFrames = 14,\r
  delayFrames = 0,\r
  showWindowControls = true,\r
  showCursor = true,\r
  maxVisibleLines,\r
  footer,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const resolvedStagger = staggerFrames ?? lineIntervalFrames;\r
\r
  const resolvedStarts = lines.map(\r
    (line, idx) => line.startFrame ?? delayFrames + idx * resolvedStagger\r
  );\r
\r
  let latestVisibleIdx = -1;\r
  for (let i = 0; i < lines.length; i += 1) {\r
    if (frame >= resolvedStarts[i]) {\r
      latestVisibleIdx = i;\r
    }\r
  }\r
\r
  let scrollOffsetLines = 0;\r
  if (maxVisibleLines && maxVisibleLines > 0 && latestVisibleIdx + 1 > maxVisibleLines) {\r
    const targetOffset = latestVisibleIdx + 1 - maxVisibleLines;\r
    const latestStart = resolvedStarts[latestVisibleIdx] ?? 0;\r
    const p = spring({\r
      frame: Math.max(0, frame - latestStart),\r
      fps,\r
      config: {damping: 22, stiffness: 140},\r
    });\r
    const prevOffset = Math.max(0, latestVisibleIdx - maxVisibleLines);\r
    scrollOffsetLines = interpolate(p, [0, 1], [prevOffset, targetOffset]);\r
  }\r
\r
  const cursorBlinkOn = showCursor && Math.floor(Math.max(0, frame) / 15) % 2 === 0;\r
  const stderrBg = toRgba(\r
    theme.colors.danger,\r
    theme.mode === 'light' ? 0.1 : 0.14,\r
    'rgba(248, 113, 113, 0.14)'\r
  );\r
  const stdinBg = toRgba(\r
    theme.colors.warning,\r
    theme.mode === 'light' ? 0.1 : 0.12,\r
    'rgba(251, 191, 36, 0.12)'\r
  );\r
\r
  const viewportHeight =\r
    maxVisibleLines && maxVisibleLines > 0\r
      ? maxVisibleLines * lineHeight + paddingTop + paddingBottom\r
      : undefined;\r
\r
  return (\r
    <div\r
      role="region"\r
      aria-label="Terminal console output"\r
      style={{\r
        width,\r
        maxWidth: '100%',\r
        backgroundColor: theme.colors.surfaceCode,\r
        border: \`1px solid \${theme.colors.border}\`,\r
        borderRadius: 14,\r
        fontFamily: theme.typography.monoFamily,\r
        fontSize,\r
        lineHeight: \`\${lineHeight}px\`,\r
        boxSizing: 'border-box',\r
        overflow: 'hidden',\r
        ...style,\r
      }}\r
    >\r
      {/* Header */}\r
      <div\r
        style={{\r
          display: 'flex',\r
          flexDirection: 'row',\r
          alignItems: 'center',\r
          justifyContent: 'space-between',\r
          padding: '12px 20px',\r
          backgroundColor: theme.colors.surfaceCodeHeader,\r
          borderBottom: \`1px solid \${theme.colors.borderSubtle}\`,\r
          fontFamily: theme.typography.fontFamily,\r
        }}\r
      >\r
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12}}>\r
          {showWindowControls && (\r
            <div\r
              style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 7}}\r
              aria-hidden="true"\r
            >\r
              <span\r
                style={{\r
                  width: 11,\r
                  height: 11,\r
                  borderRadius: '50%',\r
                  backgroundColor: theme.colors.danger,\r
                  opacity: 0.85,\r
                }}\r
              />\r
              <span\r
                style={{\r
                  width: 11,\r
                  height: 11,\r
                  borderRadius: '50%',\r
                  backgroundColor: theme.colors.warning,\r
                  opacity: 0.85,\r
                }}\r
              />\r
              <span\r
                style={{\r
                  width: 11,\r
                  height: 11,\r
                  borderRadius: '50%',\r
                  backgroundColor: theme.colors.success,\r
                  opacity: 0.85,\r
                }}\r
              />\r
            </div>\r
          )}\r
          <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">\r
            <polyline\r
              points="4 17 10 11 4 5"\r
              fill="none"\r
              stroke={theme.colors.accent}\r
              strokeWidth={2.5}\r
              strokeLinecap="round"\r
              strokeLinejoin="round"\r
            />\r
            <line\r
              x1={12}\r
              y1={19}\r
              x2={20}\r
              y2={19}\r
              stroke={theme.colors.textSecondary}\r
              strokeWidth={2.5}\r
              strokeLinecap="round"\r
            />\r
          </svg>\r
          <span style={{fontSize: 17, fontWeight: 600, color: theme.colors.textSecondary}}>\r
            {title}\r
          </span>\r
        </div>\r
\r
        <span style={{fontSize: 14, color: theme.colors.textMuted}}>{shellLabel}</span>\r
      </div>\r
\r
      {/* Console viewport */}\r
      <div\r
        style={{\r
          position: 'relative',\r
          height: viewportHeight,\r
          overflow: viewportHeight ? 'hidden' : 'visible',\r
          paddingTop,\r
          paddingBottom,\r
          boxSizing: 'border-box',\r
        }}\r
      >\r
        <div\r
          style={{\r
            transform:\r
              scrollOffsetLines > 0\r
                ? \`translateY(\${-scrollOffsetLines * lineHeight}px)\`\r
                : undefined,\r
          }}\r
        >\r
          {lines.map((line, idx) => {\r
            const startFrame = resolvedStarts[idx];\r
            const isVisible = frame >= startFrame;\r
            const localFrame = Math.max(0, frame - startFrame);\r
            const kind: TerminalLineKind = line.kind ?? 'stdout';\r
            const shouldType =\r
              line.typewriter ?? (kind === 'command' || kind === 'stdin');\r
\r
            let visibleText = '';\r
            if (isVisible) {\r
              if (shouldType) {\r
                const cps = line.charsPerFrame ?? 2.2;\r
                const budget = Math.floor(localFrame * cps);\r
                visibleText = line.text.slice(0, budget);\r
              } else {\r
                visibleText = line.text;\r
              }\r
            }\r
\r
            const promptText =\r
              kind === 'command'\r
                ? line.prompt ?? defaultPrompt\r
                : kind === 'stdin'\r
                  ? line.prompt ?? ''\r
                  : '';\r
\r
            let textColor = theme.colors.textPrimary;\r
            let rowBg = 'transparent';\r
            let promptColor = theme.colors.accent;\r
\r
            if (kind === 'stderr') {\r
              textColor = theme.colors.danger;\r
              rowBg = stderrBg;\r
            } else if (kind === 'success') {\r
              textColor = theme.colors.success;\r
            } else if (kind === 'info') {\r
              textColor = theme.colors.textMuted;\r
            } else if (kind === 'stdin') {\r
              promptColor = theme.colors.textSecondary;\r
              textColor = theme.colors.warning;\r
              rowBg = stdinBg;\r
            } else if (kind === 'stdout') {\r
              textColor = theme.colors.textSecondary;\r
            }\r
\r
            const lineOpacity = isVisible\r
              ? shouldType\r
                ? 1\r
                : interpolate(localFrame, [0, 6], [0, 1], {\r
                    extrapolateLeft: 'clamp',\r
                    extrapolateRight: 'clamp',\r
                  })\r
              : 0;\r
\r
            const showLineCursor =\r
              cursorBlinkOn &&\r
              idx === latestVisibleIdx &&\r
              isVisible;\r
\r
            return (\r
              <div\r
                key={\`term-\${idx}\`}\r
                style={{\r
                  display: 'flex',\r
                  flexDirection: 'row',\r
                  alignItems: 'center',\r
                  height: lineHeight,\r
                  paddingLeft: 22,\r
                  paddingRight: 22,\r
                  backgroundColor: isVisible ? rowBg : 'transparent',\r
                  opacity: lineOpacity,\r
                  whiteSpace: 'pre',\r
                }}\r
              >\r
                {kind === 'blank' ? (\r
                  <span>{' '}</span>\r
                ) : (\r
                  <>\r
                    {promptText && (\r
                      <span\r
                        style={{\r
                          color: promptColor,\r
                          fontWeight: kind === 'command' ? 700 : 500,\r
                        }}\r
                      >\r
                        {promptText}\r
                      </span>\r
                    )}\r
                    <span\r
                      style={{\r
                        color: textColor,\r
                        fontWeight: kind === 'command' || kind === 'stdin' ? 600 : 400,\r
                      }}\r
                    >\r
                      {visibleText}\r
                    </span>\r
                    {kind === 'stdin' && isVisible && (\r
                      <span\r
                        style={{\r
                          marginLeft: 10,\r
                          fontSize: Math.max(12, Math.round(fontSize * 0.56)),\r
                          padding: '1px 7px',\r
                          borderRadius: 5,\r
                          backgroundColor: toRgba(\r
                            theme.colors.warning,\r
                            0.2,\r
                            'rgba(251, 191, 36, 0.2)'\r
                          ),\r
                          color: theme.colors.warning,\r
                          fontFamily: theme.typography.fontFamily,\r
                          fontWeight: 600,\r
                        }}\r
                      >\r
                        stdin\r
                      </span>\r
                    )}\r
                    {showLineCursor && (\r
                      <span\r
                        style={{\r
                          display: 'inline-block',\r
                          width: 10,\r
                          height: Math.round(fontSize * 0.96),\r
                          backgroundColor: theme.colors.accent,\r
                          marginLeft: 4,\r
                          verticalAlign: 'middle',\r
                        }}\r
                      />\r
                    )}\r
                  </>\r
                )}\r
              </div>\r
            );\r
          })}\r
        </div>\r
      </div>\r
\r
      {footer && (\r
        <div\r
          style={{\r
            padding: '10px 20px',\r
            backgroundColor: theme.colors.surfaceCodeHeader,\r
            borderTop: \`1px solid \${theme.colors.borderSubtle}\`,\r
            fontFamily: theme.typography.fontFamily,\r
            fontSize: 14,\r
            color: theme.colors.textSecondary,\r
            display: 'flex',\r
            flexDirection: 'row',\r
            alignItems: 'center',\r
            justifyContent: 'space-between',\r
          }}\r
        >\r
          {footer}\r
        </div>\r
      )}\r
    </div>\r
  );\r
};\r
`;export{e as default};