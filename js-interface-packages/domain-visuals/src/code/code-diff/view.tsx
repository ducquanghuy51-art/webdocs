import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { tokenizeCodeLine, tokenStyle } from '../shared/code-tokens.js';
import type { CodeDiffViewProps } from './types.js';

/**
 * Pure React/HTML unified diff viewer with grayscale-safe + / − markers and syntax highlighting.
 */
export const CodeDiffView: FC<CodeDiffViewProps> = ({
  lines,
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
  const visibleCount = Math.max(1, Math.round(lines.length * p));
  const addedCount = lines.filter((l) => l.type === 'add').length;
  const removedCount = lines.filter((l) => l.type === 'remove').length;

  return (
    <div
      className={className}
      data-domain-code="diff"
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
          fontSize: 12.5,
        }}
      >
        <span style={{ fontWeight: 700, color: t.colors.textPrimary }}>{title ?? 'Diff'}</span>
        <span style={{ fontFamily: t.fonts.mono, fontSize: 11.5, fontWeight: 700, display: 'flex', gap: 10 }}>
          <span style={{ color: t.colors.accent }}>+{addedCount}</span>
          <span style={{ color: t.colors.secondary }}>−{removedCount}</span>
        </span>
      </div>
      <div style={{ padding: '8px 0', fontSize: 13, lineHeight: 1.55 }}>
        {lines.slice(0, visibleCount).map((line, idx) => {
          const prefix = line.type === 'add' ? '+' : line.type === 'remove' ? '−' : ' ';
          const bg =
            line.type === 'add'
              ? `${t.colors.accent}18`
              : line.type === 'remove'
                ? `${t.colors.secondary}18`
                : 'transparent';
          const rail =
            line.type === 'add' ? t.colors.accent : line.type === 'remove' ? t.colors.secondary : 'transparent';
          const prefixColor =
            line.type === 'add' ? t.colors.accent : line.type === 'remove' ? t.colors.secondary : t.colors.textSecondary;
          const toks = tokenizeCodeLine(line.text);
          return (
            <div
              key={`diff-${idx}`}
              data-diff-type={line.type}
              style={{
                display: 'flex',
                padding: '1px 14px 1px 8px',
                background: bg,
                borderLeft: `3px solid ${rail}`,
              }}
            >
              <span style={{ width: 20, color: prefixColor, fontWeight: 800, userSelect: 'none', flexShrink: 0 }}>
                {prefix}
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
