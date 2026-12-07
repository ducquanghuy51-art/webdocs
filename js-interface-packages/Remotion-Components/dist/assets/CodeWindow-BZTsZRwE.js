var e=`import React from 'react';\r
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {interpolate, spring} from 'remotion';\r
import {CodeContextProvider} from './CodeContext';\r
import {\r
  CodeLanguage,\r
  CodeToken,\r
  CodeTokenizer,\r
  getTokenizerForLanguage,\r
  inferCodeLanguage,\r
  tokenizeCodeLine,\r
} from './tokenizers';\r
\r
export type {CodeLanguage, CodeToken, CodeTokenizer};\r
export {tokenizeCodeLine};\r
\r
export interface CodeWindowTab {\r
  id: string;\r
  filename: string;\r
  languageLabel?: string;\r
  modified?: boolean;\r
}\r
\r
export interface CodeWindowProps {\r
  filename?: string;\r
  languageLabel?: string;\r
  language?: CodeLanguage;\r
  tabs?: CodeWindowTab[];\r
  activeTabId?: string;\r
  showWindowControls?: boolean;\r
  footer?: React.ReactNode;\r
  maxVisibleLines?: number;\r
  scrollToLine?: number;\r
  scrollOffsetLines?: number;\r
  paddingTop?: number;\r
  paddingBottom?: number;\r
  tokenizeLine?: CodeTokenizer;\r
  children: React.ReactNode;\r
  width?: number | string;\r
  fontSize?: number;\r
  lineHeight?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
export const CodeWindow: React.FC<CodeWindowProps> = ({\r
  filename = 'index.tsx',\r
  languageLabel = 'TypeScript',\r
  language,\r
  tabs,\r
  activeTabId,\r
  showWindowControls = false,\r
  footer,\r
  maxVisibleLines,\r
  scrollToLine,\r
  scrollOffsetLines: scrollOffsetLinesProp,\r
  paddingTop = 24,\r
  paddingBottom = 24,\r
  tokenizeLine,\r
  children,\r
  width = 1120,\r
  fontSize = 24,\r
  lineHeight = 40,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const activeTab =\r
    tabs && tabs.length > 0\r
      ? tabs.find((tab) => tab.id === activeTabId) ?? tabs[0]\r
      : undefined;\r
\r
  const resolvedFilename = activeTab?.filename ?? filename;\r
  const resolvedLanguageLabel = activeTab?.languageLabel ?? languageLabel;\r
  const resolvedLanguage =\r
    language ?? inferCodeLanguage(resolvedFilename, resolvedLanguageLabel);\r
  const resolvedTokenizer = tokenizeLine ?? getTokenizerForLanguage(resolvedLanguage);\r
\r
  let scrollOffsetLines = scrollOffsetLinesProp ?? 0;\r
  if (\r
    scrollOffsetLinesProp === undefined &&\r
    maxVisibleLines &&\r
    maxVisibleLines > 0 &&\r
    scrollToLine &&\r
    scrollToLine > 1\r
  ) {\r
    const targetOffset = Math.max(0, scrollToLine - Math.max(1, Math.ceil(maxVisibleLines * 0.45)));\r
    const scrollProgress = spring({\r
      frame,\r
      fps,\r
      config: {damping: 22, stiffness: 120},\r
    });\r
    scrollOffsetLines = interpolate(scrollProgress, [0, 1], [0, targetOffset]);\r
  }\r
\r
  const windowStyle: React.CSSProperties = {\r
    width,\r
    maxWidth: '100%',\r
    backgroundColor: theme.colors.surfaceCode,\r
    border: \`1px solid \${theme.colors.border}\`,\r
    borderRadius: 14,\r
    fontFamily: theme.typography.monoFamily,\r
    fontSize,\r
    lineHeight: \`\${lineHeight}px\`,\r
    boxSizing: 'border-box',\r
    ...style,\r
  };\r
\r
  const headerStyle: React.CSSProperties = {\r
    display: 'flex',\r
    flexDirection: 'row',\r
    alignItems: 'center',\r
    justifyContent: 'space-between',\r
    gap: 16,\r
    padding: tabs && tabs.length > 0 ? '0 22px 0 18px' : '14px 22px',\r
    minHeight: 50,\r
    backgroundColor: theme.colors.surfaceCodeHeader,\r
    borderTopLeftRadius: 13,\r
    borderTopRightRadius: 13,\r
    borderBottom: \`1px solid \${theme.colors.borderSubtle}\`,\r
    fontFamily: theme.typography.fontFamily,\r
    boxSizing: 'border-box',\r
  };\r
\r
  const bodyStyle: React.CSSProperties = {\r
    position: 'relative',\r
    width: '100%',\r
    boxSizing: 'border-box',\r
  };\r
\r
  const viewportHeight =\r
    maxVisibleLines && maxVisibleLines > 0\r
      ? maxVisibleLines * lineHeight + paddingTop + paddingBottom\r
      : undefined;\r
\r
  const viewportStyle: React.CSSProperties = viewportHeight\r
    ? {\r
        position: 'relative',\r
        width: '100%',\r
        height: viewportHeight,\r
        clipPath: 'inset(0px -2000px 0px -2000px)',\r
        boxSizing: 'border-box',\r
      }\r
    : {\r
        position: 'relative',\r
        width: '100%',\r
        boxSizing: 'border-box',\r
      };\r
\r
  const scrollTrackStyle: React.CSSProperties = {\r
    position: 'relative',\r
    width: '100%',\r
    transform:\r
      scrollOffsetLines > 0\r
        ? \`translateY(\${-scrollOffsetLines * lineHeight}px)\`\r
        : undefined,\r
    boxSizing: 'border-box',\r
  };\r
\r
  return (\r
    <div style={windowStyle}>\r
      <div style={headerStyle}>\r
        <div\r
          style={{\r
            display: 'flex',\r
            flexDirection: 'row',\r
            alignItems: 'center',\r
            gap: 14,\r
            minWidth: 0,\r
            flex: 1,\r
          }}\r
        >\r
          {showWindowControls && (\r
            <div\r
              style={{\r
                display: 'flex',\r
                flexDirection: 'row',\r
                alignItems: 'center',\r
                gap: 7,\r
                flexShrink: 0,\r
              }}\r
              aria-hidden="true"\r
            >\r
              <span\r
                style={{\r
                  width: 12,\r
                  height: 12,\r
                  borderRadius: '50%',\r
                  backgroundColor: theme.colors.danger,\r
                  opacity: 0.85,\r
                }}\r
              />\r
              <span\r
                style={{\r
                  width: 12,\r
                  height: 12,\r
                  borderRadius: '50%',\r
                  backgroundColor: theme.colors.warning,\r
                  opacity: 0.85,\r
                }}\r
              />\r
              <span\r
                style={{\r
                  width: 12,\r
                  height: 12,\r
                  borderRadius: '50%',\r
                  backgroundColor: theme.colors.success,\r
                  opacity: 0.85,\r
                }}\r
              />\r
            </div>\r
          )}\r
\r
          {tabs && tabs.length > 0 ? (\r
            <div\r
              style={{\r
                display: 'flex',\r
                flexDirection: 'row',\r
                alignItems: 'stretch',\r
                gap: 4,\r
                overflowX: 'hidden',\r
              }}\r
            >\r
              {tabs.map((tab) => {\r
                const isActive = tab.id === activeTab?.id;\r
                return (\r
                  <div\r
                    key={tab.id}\r
                    style={{\r
                      display: 'flex',\r
                      flexDirection: 'row',\r
                      alignItems: 'center',\r
                      gap: 8,\r
                      padding: '13px 16px',\r
                      fontSize: 16,\r
                      fontWeight: isActive ? 600 : 500,\r
                      color: isActive ? theme.colors.textPrimary : theme.colors.textMuted,\r
                      backgroundColor: isActive ? theme.colors.surfaceCode : 'transparent',\r
                      borderBottom: isActive\r
                        ? \`2px solid \${theme.colors.accent}\`\r
                        : '2px solid transparent',\r
                      whiteSpace: 'nowrap',\r
                    }}\r
                  >\r
                    <span>{tab.filename}</span>\r
                    {tab.modified && (\r
                      <span\r
                        style={{\r
                          width: 7,\r
                          height: 7,\r
                          borderRadius: '50%',\r
                          backgroundColor: theme.colors.warning,\r
                        }}\r
                      />\r
                    )}\r
                  </div>\r
                );\r
              })}\r
            </div>\r
          ) : (\r
            <span\r
              style={{\r
                fontSize: 18,\r
                fontWeight: 600,\r
                color: theme.colors.textSecondary,\r
                overflow: 'hidden',\r
                textOverflow: 'ellipsis',\r
                whiteSpace: 'nowrap',\r
              }}\r
            >\r
              {resolvedFilename}\r
            </span>\r
          )}\r
        </div>\r
\r
        <span\r
          style={{\r
            fontSize: 15,\r
            color: theme.colors.textMuted,\r
            flexShrink: 0,\r
            whiteSpace: 'nowrap',\r
          }}\r
        >\r
          {resolvedLanguageLabel}\r
        </span>\r
      </div>\r
\r
      <div style={bodyStyle}>\r
        <CodeContextProvider\r
          value={{\r
            fontSize,\r
            lineHeight,\r
            paddingTop,\r
            paddingBottom,\r
            scrollOffsetLines,\r
            language: resolvedLanguage,\r
            tokenizeLine: resolvedTokenizer,\r
          }}\r
        >\r
          <div style={viewportStyle}>\r
            <div style={scrollTrackStyle}>{children}</div>\r
          </div>\r
        </CodeContextProvider>\r
      </div>\r
\r
      {footer && (\r
        <div\r
          style={{\r
            padding: '10px 22px',\r
            backgroundColor: theme.colors.surfaceCodeHeader,\r
            borderTop: \`1px solid \${theme.colors.borderSubtle}\`,\r
            borderBottomLeftRadius: 13,\r
            borderBottomRightRadius: 13,\r
            fontFamily: theme.typography.fontFamily,\r
            fontSize: 15,\r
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