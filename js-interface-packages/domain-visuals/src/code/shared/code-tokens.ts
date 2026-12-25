import type { CSSProperties } from 'react';
import type { VisualThemeTokens } from '../../theme.js';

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

export function tokenStyle(kind: CodeTokenKind, t: VisualThemeTokens): CSSProperties {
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
