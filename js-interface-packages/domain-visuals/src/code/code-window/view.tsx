import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { tokenizeCodeLine, tokenStyle } from '../shared/code-tokens.js';
import type { CodeWindowViewProps } from './types.js';

/**
 * Pure React/HTML code window with syntax highlighting, tabular line numbers, and highlighted lines.
 */
export const CodeWindowView: FC<CodeWindowViewProps> = ({
  code,
  language = 'ts',
  highlightLines = [],
  theme,
  edition,
  medium,
  progress,
  width = 640,
  title,
  className,
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const lines = code.split(/\r?\n/);
  const visibleCount = Math.max(1, Math.round(lines.length * p));
  const highlightSet = new Set(highlightLines);

  return (
    <div
      className={className}
      data-domain-code="window"
      style={{
        width,
        maxWidth: '100%',
        background: t.colors.surface,
        border: `1px solid ${t.colors.grid}`,
        borderRadius: 12,
        overflow: 'hidden',
        fontFamily: t.fonts.mono,
        fontVariantNumeric: 'tabular-nums',
        color: t.colors.textPrimary,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 14px',
          borderBottom: `1px solid ${t.colors.grid}`,
          background: t.colors.background,
          fontFamily: t.fonts.body,
          fontSize: 12,
          color: t.colors.textSecondary,
        }}
      >
        <span style={{ fontWeight: 700, color: t.colors.textPrimary }}>{title ?? 'Code'}</span>
        <span
          style={{
            padding: '1px 8px',
            borderRadius: 999,
            border: `1px solid ${t.colors.grid}`,
            fontFamily: t.fonts.mono,
            fontSize: 10.5,
            fontWeight: 700,
            textTransform: 'uppercase',
            color: t.colors.secondary,
          }}
        >
          {language}
        </span>
      </div>
      <div style={{ padding: '10px 0', fontSize: 13, lineHeight: 1.58 }}>
        {lines.slice(0, visibleCount).map((line, idx) => {
          const lineNo = idx + 1;
          const isHighlighted = highlightSet.has(lineNo);
          const toks = tokenizeCodeLine(line);
          return (
            <div
              key={`cw-${lineNo}`}
              data-highlighted={isHighlighted ? 'true' : undefined}
              style={{
                display: 'flex',
                padding: '1px 14px 1px 0',
                background: isHighlighted ? `${t.colors.accent}18` : 'transparent',
                borderLeft: isHighlighted ? `3px solid ${t.colors.accent}` : '3px solid transparent',
              }}
            >
              <span
                style={{
                  width: 38,
                  paddingRight: 10,
                  marginRight: 12,
                  textAlign: 'right',
                  color: isHighlighted ? t.colors.accent : t.colors.textSecondary,
                  fontWeight: isHighlighted ? 700 : 400,
                  borderRight: `1px solid ${t.colors.grid}`,
                  userSelect: 'none',
                  flexShrink: 0,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {lineNo}
              </span>
              <span style={{ whiteSpace: 'pre-wrap' }}>
                {toks.map((tok, ti) => (
                  <span key={ti} data-token={tok.kind} style={tokenStyle(tok.kind, t)}>
                    {tok.text}
                  </span>
                ))}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
