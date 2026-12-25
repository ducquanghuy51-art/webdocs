import type { CSSProperties } from 'react';
import { useVideoTheme } from '@lib/core';

export interface CodeSnippetProps {
  code: string;
  language?: string;
  title?: string;
  showLineNumbers?: boolean;
  highlightLines?: readonly number[];
  fontSize?: number;
  style?: CSSProperties;
}

/**
 * Lightweight atomic inline code snippet block (for full multi-tab/highlighted walkthroughs, use CodeWindow in @lib/code).
 */
export function CodeSnippet({
  code,
  language,
  title,
  showLineNumbers = true,
  highlightLines = [],
  fontSize = 22,
  style,
}: CodeSnippetProps) {
  const theme = useVideoTheme();
  const lines = code.split(/\r?\n/);
  const highlightSet = new Set(highlightLines);

  return (
    <div
      data-language={language}
      style={{
        backgroundColor: theme.colors.surfaceElevated,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: theme.layout.radiusMd,
        overflow: 'hidden',
        fontFamily: theme.typography.monoFamily,
        ...style,
      }}
    >
      {title ? (
        <div
          style={{
            padding: '10px 18px',
            borderBottom: `1px solid ${theme.colors.border}`,
            fontSize: Math.round(fontSize * 0.78),
            color: theme.colors.textMuted,
            fontFamily: theme.typography.fontFamily,
            fontWeight: 600,
          }}
        >
          {title}
        </div>
      ) : null}
      <pre
        style={{
          margin: 0,
          padding: '16px 20px',
          fontSize,
          lineHeight: 1.5,
          color: theme.colors.textPrimary,
          overflow: 'hidden',
        }}
      >
        {lines.map((line, idx) => {
          const lineNo = idx + 1;
          const active = highlightSet.has(lineNo);
          return (
            <div
              key={lineNo}
              style={{
                display: 'flex',
                gap: 16,
                backgroundColor: active ? `${theme.colors.accent}22` : 'transparent',
                padding: '0 6px',
                borderRadius: 4,
              }}
            >
              {showLineNumbers ? (
                <span style={{ color: theme.colors.textMuted, userSelect: 'none', minWidth: 28, textAlign: 'right' }}>
                  {lineNo}
                </span>
              ) : null}
              <span>{line || ' '}</span>
            </div>
          );
        })}
      </pre>
    </div>
  );
}
