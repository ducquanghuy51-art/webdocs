var e=`import React from 'react';\r
import {ClipWipe, Fade, toRgba, useSafeFrame, useVideoTheme, VideoTheme} from '@lib/core';\r
import {CodeToken, getSyntaxPalette} from './tokenizers';\r
\r
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';\r
\r
export interface HttpHeaderEntry {\r
  key: string;\r
  value: string;\r
}\r
\r
export interface HttpApiPlaygroundProps {\r
  title?: string;\r
  method?: HttpMethod;\r
  url: string;\r
  queryBadge?: string;\r
  requestHeaders?: HttpHeaderEntry[];\r
  requestBody?: unknown;\r
  statusCode?: number;\r
  statusText?: string;\r
  latencyMs?: number;\r
  responseHeaders?: HttpHeaderEntry[];\r
  responseBody?: unknown;\r
  highlightResponseLines?: number[];\r
  layout?: 'split' | 'stacked';\r
  delayFrames?: number;\r
  responseDelayFrames?: number;\r
  width?: number | string;\r
  fontSize?: number;\r
  lineHeight?: number;\r
  accentColor?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const formatJsonLines = (value: unknown): string[] => {\r
  if (value === undefined) return [];\r
  if (typeof value === 'string') return value.split('\\n');\r
  try {\r
    return JSON.stringify(value, null, 2).split('\\n');\r
  } catch {\r
    return [String(value)];\r
  }\r
};\r
\r
const tokenizeJsonLine = (line: string, theme: VideoTheme): CodeToken[] => {\r
  const basePal = getSyntaxPalette(theme.mode);\r
  const pal = {\r
    plain: theme.colors.textPrimary || basePal.plain,\r
    key: theme.colors.accent || basePal.attr,\r
    string: theme.colors.success || basePal.string,\r
    number: theme.colors.warning || basePal.number,\r
    keyword: theme.colors.seriesPalette[1] ?? basePal.type,\r
    punctuation: theme.colors.textMuted || basePal.punctuation,\r
  };\r
\r
  const tokens: CodeToken[] = [];\r
  const regex =\r
    /("(?:\\\\.|[^"\\\\])*"\\s*:|"(?:\\\\.|[^"\\\\])*"|\\b(?:true|false|null)\\b|-?\\d+(?:\\.\\d+)?|\\s+|[{}[\\],:])/g;\r
  let lastIndex = 0;\r
  let match: RegExpExecArray | null = regex.exec(line);\r
\r
  while (match !== null) {\r
    if (match.index > lastIndex) {\r
      tokens.push({text: line.slice(lastIndex, match.index), color: pal.plain});\r
    }\r
    const val = match[0];\r
    let color = pal.plain;\r
    if (val.startsWith('"') && val.endsWith(':')) {\r
      const colonIdx = val.lastIndexOf(':');\r
      tokens.push({text: val.slice(0, colonIdx), color: pal.key});\r
      tokens.push({text: val.slice(colonIdx), color: pal.punctuation});\r
      lastIndex = match.index + val.length;\r
      match = regex.exec(line);\r
      continue;\r
    } else if (val.startsWith('"')) {\r
      color = pal.string;\r
    } else if (val === 'true' || val === 'false' || val === 'null') {\r
      color = pal.keyword;\r
    } else if (/^-?\\d/.test(val)) {\r
      color = pal.number;\r
    } else if (/^[{}[\\],:]+$/.test(val)) {\r
      color = pal.punctuation;\r
    }\r
    tokens.push({text: val, color});\r
    lastIndex = match.index + val.length;\r
    match = regex.exec(line);\r
  }\r
  if (lastIndex < line.length) {\r
    tokens.push({text: line.slice(lastIndex), color: pal.plain});\r
  }\r
  return tokens;\r
};\r
\r
export const HttpApiPlayground: React.FC<HttpApiPlaygroundProps> = ({\r
  title = 'REST API Playground',\r
  method = 'GET',\r
  url,\r
  queryBadge,\r
  requestHeaders,\r
  requestBody,\r
  statusCode = 200,\r
  statusText = 'OK',\r
  latencyMs = 28,\r
  responseHeaders,\r
  responseBody,\r
  highlightResponseLines,\r
  layout = 'split',\r
  delayFrames = 0,\r
  responseDelayFrames = 24,\r
  width = 1360,\r
  fontSize = 18,\r
  lineHeight = 30,\r
  accentColor,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
\r
  const methodColor =\r
    method === 'GET'\r
      ? theme.colors.success\r
      : method === 'POST'\r
        ? resolvedAccent\r
        : method === 'DELETE'\r
          ? theme.colors.danger\r
          : theme.colors.warning;\r
\r
  const statusColor =\r
    statusCode >= 500\r
      ? theme.colors.danger\r
      : statusCode >= 400\r
        ? theme.colors.warning\r
        : statusCode >= 300\r
          ? resolvedAccent\r
          : theme.colors.success;\r
\r
  const responseStart = delayFrames + responseDelayFrames;\r
  const responseReady = frame >= responseStart;\r
\r
  const requestJsonLines = formatJsonLines(requestBody);\r
  const responseJsonLines = formatJsonLines(responseBody);\r
  const highlightSet = new Set(highlightResponseLines ?? []);\r
\r
  const renderJsonBlock = (jsonLines: string[], isResponse: boolean) => (\r
    <div\r
      style={{\r
        padding: '12px 14px',\r
        borderRadius: 10,\r
        backgroundColor: theme.colors.surfaceCode,\r
        border: \`1px solid \${theme.colors.borderSubtle}\`,\r
        fontFamily: theme.typography.monoFamily,\r
        fontSize,\r
        lineHeight: \`\${lineHeight}px\`,\r
      }}\r
    >\r
      {jsonLines.map((line, idx) => {\r
        const lineNum = idx + 1;\r
        const isHighlighted = isResponse && highlightSet.has(lineNum);\r
        const tokens = tokenizeJsonLine(line, theme);\r
        return (\r
          <div\r
            key={\`json-\${isResponse ? 'res' : 'req'}-\${idx}\`}\r
            style={{\r
              display: 'flex',\r
              flexDirection: 'row',\r
              alignItems: 'center',\r
              height: lineHeight,\r
              paddingLeft: 8,\r
              paddingRight: 8,\r
              borderRadius: 5,\r
              backgroundColor: isHighlighted ? theme.colors.accentSoft : 'transparent',\r
              borderLeft: isHighlighted\r
                ? \`3px solid \${resolvedAccent}\`\r
                : '3px solid transparent',\r
              whiteSpace: 'pre',\r
            }}\r
          >\r
            <span\r
              style={{\r
                minWidth: 28,\r
                marginRight: 14,\r
                textAlign: 'right',\r
                fontSize: Math.max(13, fontSize - 3),\r
                color: isHighlighted ? resolvedAccent : theme.colors.textMuted,\r
                fontVariantNumeric: 'tabular-nums',\r
                userSelect: 'none',\r
              }}\r
            >\r
              {lineNum}\r
            </span>\r
            <span>\r
              {tokens.map((tok, tIdx) => (\r
                <span key={\`jt-\${tIdx}\`} style={{color: tok.color}}>\r
                  {tok.text}\r
                </span>\r
              ))}\r
            </span>\r
          </div>\r
        );\r
      })}\r
    </div>\r
  );\r
\r
  const renderHeaders = (headers: HttpHeaderEntry[]) => (\r
    <div\r
      style={{\r
        display: 'flex',\r
        flexDirection: 'column',\r
        gap: 4,\r
        padding: '10px 14px',\r
        borderRadius: 8,\r
        backgroundColor: theme.colors.surface,\r
        border: \`1px solid \${theme.colors.borderSubtle}\`,\r
        fontFamily: theme.typography.monoFamily,\r
        fontSize: Math.max(14, fontSize - 3),\r
      }}\r
    >\r
      {headers.map((h) => (\r
        <div key={h.key} style={{display: 'flex', flexDirection: 'row', gap: 10}}>\r
          <span style={{color: theme.colors.textMuted, fontWeight: 600}}>{h.key}:</span>\r
          <span style={{color: theme.colors.textPrimary}}>{h.value}</span>\r
        </div>\r
      ))}\r
    </div>\r
  );\r
\r
  return (\r
    <div\r
      role="region"\r
      aria-label="HTTP API request and response playground"\r
      style={{\r
        width,\r
        maxWidth: '100%',\r
        backgroundColor: theme.colors.surfaceCode,\r
        border: \`1px solid \${theme.colors.border}\`,\r
        borderRadius: 14,\r
        fontFamily: theme.typography.fontFamily,\r
        boxSizing: 'border-box',\r
        overflow: 'hidden',\r
        ...style,\r
      }}\r
    >\r
      {/* Top title + URL bar */}\r
      <div\r
        style={{\r
          padding: '14px 20px',\r
          backgroundColor: theme.colors.surfaceCodeHeader,\r
          borderBottom: \`1px solid \${theme.colors.borderSubtle}\`,\r
          display: 'flex',\r
          flexDirection: 'column',\r
          gap: 12,\r
        }}\r
      >\r
        <div\r
          style={{\r
            display: 'flex',\r
            flexDirection: 'row',\r
            alignItems: 'center',\r
            justifyContent: 'space-between',\r
          }}\r
        >\r
          <span style={{fontSize: 16, fontWeight: 700, color: theme.colors.textSecondary}}>\r
            {title}\r
          </span>\r
          <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>\r
            <span\r
              style={{\r
                padding: '3px 10px',\r
                borderRadius: 6,\r
                backgroundColor: responseReady\r
                  ? toRgba(statusColor, 0.18, theme.colors.accentSoft)\r
                  : theme.colors.surface,\r
                border: \`1px solid \${responseReady ? statusColor : theme.colors.border}\`,\r
                fontFamily: theme.typography.monoFamily,\r
                fontSize: 14,\r
                fontWeight: 700,\r
                color: responseReady ? statusColor : theme.colors.textMuted,\r
              }}\r
            >\r
              {responseReady ? \`\${statusCode} \${statusText}\` : 'Pending...'}\r
            </span>\r
            {responseReady && (\r
              <span\r
                style={{\r
                  padding: '3px 9px',\r
                  borderRadius: 6,\r
                  backgroundColor: theme.colors.surface,\r
                  fontFamily: theme.typography.monoFamily,\r
                  fontSize: 13,\r
                  color: theme.colors.textSecondary,\r
                }}\r
              >\r
                {latencyMs} ms\r
              </span>\r
            )}\r
          </div>\r
        </div>\r
\r
        {/* Endpoint bar */}\r
        <div\r
          style={{\r
            display: 'flex',\r
            flexDirection: 'row',\r
            alignItems: 'center',\r
            gap: 12,\r
            padding: '10px 14px',\r
            borderRadius: 10,\r
            backgroundColor: theme.colors.surfaceCode,\r
            border: \`1px solid \${theme.colors.border}\`,\r
          }}\r
        >\r
          <span\r
            style={{\r
              padding: '3px 10px',\r
              borderRadius: 6,\r
              backgroundColor: toRgba(methodColor, 0.2, theme.colors.accentSoft),\r
              color: methodColor,\r
              fontFamily: theme.typography.monoFamily,\r
              fontSize: 15,\r
              fontWeight: 700,\r
              flexShrink: 0,\r
            }}\r
          >\r
            {method}\r
          </span>\r
          <span\r
            style={{\r
              fontFamily: theme.typography.monoFamily,\r
              fontSize: 18,\r
              color: theme.colors.textPrimary,\r
              overflow: 'hidden',\r
              textOverflow: 'ellipsis',\r
              whiteSpace: 'nowrap',\r
              flex: 1,\r
            }}\r
          >\r
            {url}\r
          </span>\r
          {queryBadge && (\r
            <span\r
              style={{\r
                fontFamily: theme.typography.monoFamily,\r
                fontSize: 13,\r
                color: resolvedAccent,\r
                backgroundColor: theme.colors.accentSoft,\r
                padding: '2px 8px',\r
                borderRadius: 5,\r
                flexShrink: 0,\r
              }}\r
            >\r
              {queryBadge}\r
            </span>\r
          )}\r
        </div>\r
      </div>\r
\r
      {/* Request & Response Panels */}\r
      <div\r
        style={{\r
          padding: 18,\r
          display: 'grid',\r
          gridTemplateColumns:\r
            layout === 'split' ? 'minmax(0, 1fr) minmax(0, 1.15fr)' : 'minmax(0, 1fr)',\r
          gap: 18,\r
        }}\r
      >\r
        {/* Request Panel */}\r
        <Fade delayFrames={delayFrames} inFrames={10}>\r
          <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>\r
            <span\r
              style={{\r
                fontSize: 13,\r
                fontWeight: 700,\r
                letterSpacing: '0.07em',\r
                textTransform: 'uppercase',\r
                color: theme.colors.textMuted,\r
              }}\r
            >\r
              Request\r
            </span>\r
            {requestHeaders && requestHeaders.length > 0 && renderHeaders(requestHeaders)}\r
            {requestJsonLines.length > 0 ? (\r
              renderJsonBlock(requestJsonLines, false)\r
            ) : (\r
              <div\r
                style={{\r
                  padding: '12px 14px',\r
                  borderRadius: 10,\r
                  backgroundColor: theme.colors.surface,\r
                  border: \`1px dashed \${theme.colors.border}\`,\r
                  fontFamily: theme.typography.monoFamily,\r
                  fontSize: 15,\r
                  color: theme.colors.textMuted,\r
                }}\r
              >\r
                No request body\r
              </div>\r
            )}\r
          </div>\r
        </Fade>\r
\r
        {/* Response Panel */}\r
        <Fade delayFrames={responseStart} inFrames={12}>\r
          <ClipWipe direction="ttb" delayFrames={responseStart} durationFrames={16}>\r
            <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>\r
              <div\r
                style={{\r
                  display: 'flex',\r
                  flexDirection: 'row',\r
                  alignItems: 'center',\r
                  justifyContent: 'space-between',\r
                }}\r
              >\r
                <span\r
                  style={{\r
                    fontSize: 13,\r
                    fontWeight: 700,\r
                    letterSpacing: '0.07em',\r
                    textTransform: 'uppercase',\r
                    color: theme.colors.textMuted,\r
                  }}\r
                >\r
                  Response\r
                </span>\r
                <span\r
                  style={{\r
                    fontFamily: theme.typography.monoFamily,\r
                    fontSize: 13,\r
                    fontWeight: 700,\r
                    color: statusColor,\r
                  }}\r
                >\r
                  HTTP {statusCode} {statusText}\r
                </span>\r
              </div>\r
              {responseHeaders && responseHeaders.length > 0 && renderHeaders(responseHeaders)}\r
              {responseJsonLines.length > 0 && renderJsonBlock(responseJsonLines, true)}\r
            </div>\r
          </ClipWipe>\r
        </Fade>\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};