import React from 'react';
import {
  ClipWipe,
  Fade,
  toRgba,
  useSafeFrame,
  useVideoTheme,
  VideoTheme,
} from '@lib/core';
import {resolveSyntaxColor, type SyntaxToken} from '@webdocs/scene-renderer/theme';
import type {CodeToken} from '../tokenizers';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface HttpHeaderEntry {
  key: string;
  value: string;
}

export interface CodeHttpApiPlaygroundProps {
  title?: string;
  method?: HttpMethod;
  url: string;
  queryBadge?: string;
  requestHeaders?: HttpHeaderEntry[];
  requestBody?: unknown;
  statusCode?: number;
  statusText?: string;
  latencyMs?: number;
  responseHeaders?: HttpHeaderEntry[];
  responseBody?: unknown;
  highlightResponseLines?: number[];
  layout?: 'split' | 'stacked';
  delayFrames?: number;
  responseDelayFrames?: number;
  width?: number | string;
  fontSize?: number;
  lineHeight?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

const formatJsonLines = (value: unknown): string[] => {
  if (value === undefined) return [];
  if (typeof value === 'string') return value.split('\n');
  try {
    return JSON.stringify(value, null, 2).split('\n');
  } catch {
    return [String(value)];
  }
};

const tokenizeJsonLine = (line: string, colors: VideoTheme['colors']): CodeToken[] => {
  const colorOf = (token: SyntaxToken) => resolveSyntaxColor(colors, token);
  const tokens: CodeToken[] = [];
  const regex =
    /("(?:\\.|[^"\\])*"\s*:|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?|\s+|[{}[\],:])/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = regex.exec(line);

  while (match !== null) {
    if (match.index > lastIndex) {
      tokens.push({text: line.slice(lastIndex, match.index), color: colorOf('plain')});
    }
    const val = match[0];
    let color = colorOf('plain');
    if (val.startsWith('"') && val.endsWith(':')) {
      const colonIdx = val.lastIndexOf(':');
      tokens.push({text: val.slice(0, colonIdx), color: colorOf('type')});
      tokens.push({text: val.slice(colonIdx), color: colorOf('punctuation')});
      lastIndex = match.index + val.length;
      match = regex.exec(line);
      continue;
    } else if (val.startsWith('"')) {
      color = colorOf('string');
    } else if (val === 'true' || val === 'false' || val === 'null') {
      color = colorOf('keyword');
    } else if (/^-?\d/.test(val)) {
      color = colorOf('number');
    } else if (/^[{}[\],:]+$/.test(val)) {
      color = colorOf('punctuation');
    }
    tokens.push({text: val, color});
    lastIndex = match.index + val.length;
    match = regex.exec(line);
  }
  if (lastIndex < line.length) {
    tokens.push({text: line.slice(lastIndex), color: colorOf('plain')});
  }
  return tokens;
};

export const CodeHttpApiPlayground: React.FC<CodeHttpApiPlaygroundProps> = ({
  title = 'REST API Playground',
  method = 'GET',
  url,
  queryBadge,
  requestHeaders,
  requestBody,
  statusCode = 200,
  statusText = 'OK',
  latencyMs = 28,
  responseHeaders,
  responseBody,
  highlightResponseLines,
  layout = 'split',
  delayFrames = 0,
  responseDelayFrames = 24,
  width = 1360,
  fontSize = 18,
  lineHeight = 30,
  accentColor,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame();

  const methodColor =
    method === 'GET'
      ? theme.colors.tones.success.ink
      : method === 'POST'
        ? resolvedAccent
        : method === 'DELETE'
          ? theme.colors.tones.danger.ink
          : theme.colors.tones.warning.ink;

  const statusColor =
    statusCode >= 500
      ? theme.colors.tones.danger.ink
      : statusCode >= 400
        ? theme.colors.tones.warning.ink
        : statusCode >= 300
          ? resolvedAccent
          : theme.colors.tones.success.ink;

  const responseStart = delayFrames + responseDelayFrames;
  const responseReady = frame >= responseStart;

  const requestJsonLines = formatJsonLines(requestBody);
  const responseJsonLines = formatJsonLines(responseBody);
  const highlightSet = new Set(highlightResponseLines ?? []);

  const renderJsonBlock = (jsonLines: string[], isResponse: boolean) => (
    <div
      style={{
        padding: '12px 14px',
        borderRadius: 10,
        backgroundColor: theme.colors.codeBackground,
        border: `1px solid ${theme.colors.borderSubtle}`,
        fontFamily: theme.fonts.mono,
        fontSize,
        lineHeight: `${lineHeight}px`,
      }}
    >
      {jsonLines.map((line, idx) => {
        const lineNum = idx + 1;
        const isHighlighted = isResponse && highlightSet.has(lineNum);
        const tokens = tokenizeJsonLine(line, theme.colors);
        return (
          <div
            key={`json-${isResponse ? 'res' : 'req'}-${idx}`}
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              height: lineHeight,
              paddingLeft: 8,
              paddingRight: 8,
              borderRadius: 5,
              backgroundColor: isHighlighted ? theme.colors.accentSoft : 'transparent',
              borderLeft: isHighlighted
                ? `3px solid ${resolvedAccent}`
                : '3px solid transparent',
              whiteSpace: 'pre',
            }}
          >
            <span
              style={{
                minWidth: 28,
                marginRight: 14,
                textAlign: 'right',
                fontSize: Math.max(13, fontSize - 3),
                color: isHighlighted ? resolvedAccent : theme.colors.textSecondary,
                fontVariantNumeric: 'tabular-nums',
                userSelect: 'none',
              }}
            >
              {lineNum}
            </span>
            <span>
              {tokens.map((tok, tIdx) => (
                <span key={`jt-${tIdx}`} style={{color: tok.color}}>
                  {tok.text}
                </span>
              ))}
            </span>
          </div>
        );
      })}
    </div>
  );

  const renderHeaders = (headers: HttpHeaderEntry[]) => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        padding: '10px 14px',
        borderRadius: 8,
        backgroundColor: theme.colors.surface,
        border: `1px solid ${theme.colors.borderSubtle}`,
        fontFamily: theme.fonts.mono,
        fontSize: Math.max(14, fontSize - 3),
      }}
    >
      {headers.map((h) => (
        <div key={h.key} style={{display: 'flex', flexDirection: 'row', gap: 10}}>
          <span style={{color: theme.colors.textSecondary, fontWeight: 600}}>{h.key}:</span>
          <span style={{color: theme.colors.textPrimary}}>{h.value}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      role="region"
      aria-label="HTTP API request and response playground"
      style={{
        width,
        maxWidth: '100%',
        backgroundColor: theme.colors.codeBackground,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 14,
        fontFamily: theme.fonts.body,
        boxSizing: 'border-box',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Top title + URL bar */}
      <div
        style={{
          padding: '14px 20px',
          backgroundColor: theme.colors.surfaceElevated,
          borderBottom: `1px solid ${theme.colors.borderSubtle}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{fontSize: 16, fontWeight: 600, color: theme.colors.textSecondary}}>
            {title}
          </span>
          <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>
            <span
              style={{
                padding: '3px 10px',
                borderRadius: 6,
                backgroundColor: responseReady
                  ? toRgba(statusColor, 0.18, theme.colors.accentSoft)
                  : theme.colors.surface,
                border: `1px solid ${responseReady ? statusColor : theme.colors.border}`,
                fontFamily: theme.fonts.mono,
                fontSize: 14,
                fontWeight: 600,
                color: responseReady ? statusColor : theme.colors.textSecondary,
              }}
            >
              {responseReady ? `${statusCode} ${statusText}` : 'Pending...'}
            </span>
            {responseReady && (
              <span
                style={{
                  padding: '3px 9px',
                  borderRadius: 6,
                  backgroundColor: theme.colors.surface,
                  fontFamily: theme.fonts.mono,
                  fontSize: 14,
                  color: theme.colors.textSecondary,
                }}
              >
                {latencyMs} ms
              </span>
            )}
          </div>
        </div>

        {/* Endpoint bar */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            padding: '10px 14px',
            borderRadius: 10,
            backgroundColor: theme.colors.codeBackground,
            border: `1px solid ${theme.colors.border}`,
          }}
        >
          <span
            style={{
              padding: '3px 10px',
              borderRadius: 6,
              backgroundColor: toRgba(methodColor, 0.2, theme.colors.accentSoft),
              color: methodColor,
              fontFamily: theme.fonts.mono,
              fontSize: 15,
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            {method}
          </span>
          <span
            style={{
              fontFamily: theme.fonts.mono,
              fontSize: 18,
              color: theme.colors.textPrimary,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              flex: 1,
            }}
          >
            {url}
          </span>
          {queryBadge && (
            <span
              style={{
                fontFamily: theme.fonts.mono,
                fontSize: 14,
                color: theme.colors.textPrimary,
                backgroundColor: theme.colors.accentSoft,
                padding: '2px 8px',
                borderRadius: 5,
                flexShrink: 0,
              }}
            >
              {queryBadge}
            </span>
          )}
        </div>
      </div>

      {/* Request & Response Panels */}
      <div
        style={{
          padding: 18,
          display: 'grid',
          gridTemplateColumns:
            layout === 'split' ? 'minmax(0, 1fr) minmax(0, 1.15fr)' : 'minmax(0, 1fr)',
          gap: 18,
        }}
      >
        {/* Request Panel */}
        <Fade delayFrames={delayFrames} inFrames={10}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
            <span
              style={{
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                color: theme.colors.textSecondary,
              }}
            >
              Request
            </span>
            {requestHeaders && requestHeaders.length > 0 && renderHeaders(requestHeaders)}
            {requestJsonLines.length > 0 ? (
              renderJsonBlock(requestJsonLines, false)
            ) : (
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 10,
                  backgroundColor: theme.colors.surface,
                  border: `1px dashed ${theme.colors.border}`,
                  fontFamily: theme.fonts.mono,
                  fontSize: 15,
                  color: theme.colors.textSecondary,
                }}
              >
                No request body
              </div>
            )}
          </div>
        </Fade>

        {/* Response Panel */}
        <Fade delayFrames={responseStart} inFrames={12}>
          <ClipWipe direction="ttb" delayFrames={responseStart} durationFrames={16}>
            <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    color: theme.colors.textSecondary,
                  }}
                >
                  Response
                </span>
                <span
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: 14,
                    fontWeight: 600,
                    color: statusColor,
                  }}
                >
                  HTTP {statusCode} {statusText}
                </span>
              </div>
              {responseHeaders && responseHeaders.length > 0 && renderHeaders(responseHeaders)}
              {responseJsonLines.length > 0 && renderJsonBlock(responseJsonLines, true)}
            </div>
          </ClipWipe>
        </Fade>
      </div>
    </div>
  );
};
