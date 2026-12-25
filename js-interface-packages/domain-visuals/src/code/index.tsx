import type { CSSProperties, FC } from 'react';
import {
  clampProgress,
  resolveVisualTokens,
  type DomainVisualBaseProps,
  type VisualThemeTokens,
} from '../theme.js';

export type CodeTokenKind =
  | 'comment'
  | 'string'
  | 'keyword'
  | 'number'
  | 'function'
  | 'type'
  | 'operator'
  | 'plain';

export interface CodeToken {
  readonly kind: CodeTokenKind;
  readonly text: string;
}

const CODE_KEYWORDS = new Set([
  'async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue',
  'def', 'default', 'delete', 'do', 'elif', 'else', 'enum', 'export', 'extends',
  'false', 'finally', 'for', 'from', 'function', 'if', 'import', 'in',
  'interface', 'let', 'new', 'None', 'null', 'of', 'package', 'private',
  'protected', 'public', 'readonly', 'return', 'static', 'switch', 'this',
  'throw', 'true', 'True', 'False', 'try', 'type', 'typeof', 'undefined',
  'var', 'void', 'while', 'yield', 'int', 'float', 'double', 'bool', 'char',
  'struct', 'SELECT', 'FROM', 'WHERE', 'ORDER', 'BY', 'GROUP', 'JOIN', 'INSERT',
  'UPDATE', 'DELETE', 'LIMIT', 'AS', 'AND', 'OR', 'NOT',
]);

const TOKEN_PATTERN =
  /(\/\/.*$|#.*$|\/\*.*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|[A-Za-z_][A-Za-z0-9_]*|[=+\-*/%<>!&|^~?:]+|\s+|.)/g;

/**
 * Pure TypeScript syntax tokenizer (0 external dependencies, SSR/Video/Book safe).
 */
export function tokenizeCodeLine(line: string): readonly CodeToken[] {
  if (!line) return [{ kind: 'plain', text: ' ' }];
  const tokens: CodeToken[] = [];
  const matches = Array.from(line.matchAll(TOKEN_PATTERN));
  for (let i = 0; i < matches.length; i += 1) {
    const text = matches[i][0];
    if (!text) continue;
    if (/^(?:\/\/|#|\/\*)/.test(text)) {
      tokens.push({ kind: 'comment', text });
    } else if (/^["'`]/.test(text)) {
      tokens.push({ kind: 'string', text });
    } else if (/^\d/.test(text)) {
      tokens.push({ kind: 'number', text });
    } else if (/^[A-Za-z_]/.test(text)) {
      const next = matches[i + 1]?.[0] ?? '';
      if (CODE_KEYWORDS.has(text)) {
        tokens.push({ kind: 'keyword', text });
      } else if (next === '(') {
        tokens.push({ kind: 'function', text });
      } else if (/^[A-Z][A-Za-z0-9_]*$/.test(text)) {
        tokens.push({ kind: 'type', text });
      } else {
        tokens.push({ kind: 'plain', text });
      }
    } else if (/^[=+\-*/%<>!&|^~?:]+$/.test(text)) {
      tokens.push({ kind: 'operator', text });
    } else {
      tokens.push({ kind: 'plain', text });
    }
  }
  return tokens;
}

function tokenStyle(kind: CodeTokenKind, t: VisualThemeTokens): CSSProperties {
  switch (kind) {
    case 'comment':
      return { color: t.muted, fontStyle: 'italic' };
    case 'string':
      return { color: t.accent };
    case 'keyword':
      return { color: t.primary, fontWeight: 700 };
    case 'number':
      return { color: t.highlight, fontWeight: 600 };
    case 'function':
      return { color: t.secondary, fontWeight: 600 };
    case 'type':
      return { color: t.secondary };
    case 'operator':
      return { color: t.muted };
    default:
      return { color: t.ink };
  }
}

export interface CodeWindowViewProps extends DomainVisualBaseProps {
  readonly code: string;
  readonly language?: string;
  readonly highlightLines?: readonly number[];
}

/**
 * Pure React/HTML code window with syntax highlighting, tabular line numbers, and highlighted lines.
 */
export const CodeWindowView: FC<CodeWindowViewProps> = ({
  code,
  language = 'ts',
  highlightLines = [],
  theme,
  tokens: tokenOverrides,
  progress,
  width = 640,
  title,
  className,
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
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
        background: t.surface,
        border: `1px solid ${t.grid}`,
        borderRadius: 12,
        overflow: 'hidden',
        fontFamily: t.fontMono,
        fontVariantNumeric: 'tabular-nums',
        color: t.ink,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 14px',
          borderBottom: `1px solid ${t.grid}`,
          background: t.canvas,
          fontFamily: t.fontSans,
          fontSize: 12,
          color: t.muted,
        }}
      >
        <span style={{ fontWeight: 700, color: t.ink }}>{title ?? 'Code'}</span>
        <span
          style={{
            padding: '1px 8px',
            borderRadius: 999,
            border: `1px solid ${t.grid}`,
            fontFamily: t.fontMono,
            fontSize: 10.5,
            fontWeight: 700,
            textTransform: 'uppercase',
            color: t.secondary,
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
                background: isHighlighted ? `${t.primary}18` : 'transparent',
                borderLeft: isHighlighted ? `3px solid ${t.primary}` : '3px solid transparent',
              }}
            >
              <span
                style={{
                  width: 38,
                  paddingRight: 10,
                  marginRight: 12,
                  textAlign: 'right',
                  color: isHighlighted ? t.primary : t.muted,
                  fontWeight: isHighlighted ? 700 : 400,
                  borderRight: `1px solid ${t.grid}`,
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

export interface CodeDiffLine {
  readonly type: 'context' | 'add' | 'remove';
  readonly text: string;
}

export interface CodeDiffViewProps extends DomainVisualBaseProps {
  readonly lines: readonly CodeDiffLine[];
}

/**
 * Pure React/HTML unified diff viewer with grayscale-safe + / − markers and syntax highlighting.
 */
export const CodeDiffView: FC<CodeDiffViewProps> = ({
  lines,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 640,
  title,
  className,
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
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
        background: t.surface,
        border: `1px solid ${t.grid}`,
        borderRadius: 12,
        overflow: 'hidden',
        fontFamily: t.fontMono,
        fontVariantNumeric: 'tabular-nums',
        color: t.ink,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 14px',
          borderBottom: `1px solid ${t.grid}`,
          background: t.canvas,
          fontFamily: t.fontSans,
          fontSize: 12.5,
        }}
      >
        <span style={{ fontWeight: 700, color: t.ink }}>{title ?? 'Diff'}</span>
        <span style={{ fontFamily: t.fontMono, fontSize: 11.5, fontWeight: 700, display: 'flex', gap: 10 }}>
          <span style={{ color: t.primary }}>+{addedCount}</span>
          <span style={{ color: t.secondary }}>−{removedCount}</span>
        </span>
      </div>
      <div style={{ padding: '8px 0', fontSize: 13, lineHeight: 1.55 }}>
        {lines.slice(0, visibleCount).map((line, idx) => {
          const prefix = line.type === 'add' ? '+' : line.type === 'remove' ? '−' : ' ';
          const bg =
            line.type === 'add'
              ? `${t.primary}18`
              : line.type === 'remove'
                ? `${t.secondary}18`
                : 'transparent';
          const rail =
            line.type === 'add' ? t.primary : line.type === 'remove' ? t.secondary : 'transparent';
          const prefixColor =
            line.type === 'add' ? t.primary : line.type === 'remove' ? t.secondary : t.muted;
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

export interface TraceTableStep {
  readonly step: number | string;
  readonly values: Readonly<Record<string, string | number>>;
}

export interface TraceTableViewProps extends DomainVisualBaseProps {
  readonly columns: readonly string[];
  readonly steps: readonly TraceTableStep[];
}

/**
 * Pure React/HTML booktabs algorithm execution trace table highlighting active row & changed cells.
 */
export const TraceTableView: FC<TraceTableViewProps> = ({
  columns,
  steps,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 640,
  title,
  className,
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const visibleCount = Math.max(1, Math.round(steps.length * p));
  const visibleSteps = steps.slice(0, visibleCount);

  return (
    <div
      className={className}
      data-domain-code="trace-table"
      style={{
        width,
        maxWidth: '100%',
        background: t.surface,
        border: `1px solid ${t.grid}`,
        borderRadius: 12,
        overflow: 'hidden',
        fontFamily: t.fontSans,
        color: t.ink,
      }}
    >
      {title ? (
        <div
          style={{
            padding: '10px 14px',
            background: t.canvas,
            fontSize: 13.5,
            fontWeight: 700,
          }}
        >
          {title}
        </div>
      ) : null}
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: 13,
          borderTop: `2px solid ${t.axis}`,
          borderBottom: `2px solid ${t.axis}`,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <thead>
          <tr style={{ background: t.canvas, borderBottom: `1.5px solid ${t.axis}` }}>
            <th style={{ padding: '8px 12px', textAlign: 'left', color: t.muted, fontWeight: 700 }}>
              Bước
            </th>
            {columns.map((col) => (
              <th key={col} style={{ padding: '8px 12px', textAlign: 'left', color: t.ink, fontFamily: t.fontMono, fontWeight: 700 }}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visibleSteps.map((row, idx) => {
            const isActive = idx === visibleSteps.length - 1;
            const prevRow = idx > 0 ? visibleSteps[idx - 1] : undefined;
            return (
              <tr
                key={`tr-${idx}`}
                data-active-step={isActive ? 'true' : undefined}
                style={{
                  borderBottom: idx < visibleSteps.length - 1 ? `1px solid ${t.grid}` : 'none',
                  background: isActive ? `${t.primary}12` : 'transparent',
                }}
              >
                <td
                  style={{
                    padding: '7px 12px',
                    fontFamily: t.fontMono,
                    color: isActive ? t.primary : t.muted,
                    fontWeight: 700,
                  }}
                >
                  {row.step}
                </td>
                {columns.map((col) => {
                  const val = String(row.values[col] ?? '');
                  const prevVal = prevRow ? String(prevRow.values[col] ?? '') : val;
                  const changed = Boolean(prevRow && val !== prevVal);
                  return (
                    <td
                      key={`${idx}-${col}`}
                      data-changed={changed ? 'true' : undefined}
                      style={{
                        padding: '7px 12px',
                        fontFamily: t.fontMono,
                        fontWeight: changed ? 700 : 400,
                        color: changed ? t.accent : t.ink,
                        background: changed ? `${t.accent}18` : 'transparent',
                      }}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
