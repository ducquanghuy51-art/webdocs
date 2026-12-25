import type { CSSProperties } from 'react';
import { resolveSyntaxColor } from '@webdocs/scene-renderer/theme';
import type { ResolvedTheme } from '../../theme.js';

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

const HASH_LANGUAGES = new Set(['py', 'python', 'sh', 'bash', 'shell', 'rb', 'ruby', 'r', 'yaml', 'yml', 'toml']);

/** Ngôn ngữ có biểu thức chính quy viết giữa hai dấu `/`; không ghi ngôn ngữ cũng nhận. */
const SLASH_REGEX_LANGUAGES = new Set(['js', 'jsx', 'ts', 'tsx', 'javascript', 'typescript', 'mjs', 'cjs']);
/** Chỉ là biểu thức chính quy khi đứng ở chỗ chờ một giá trị; sau tên, số hay `)` thì `/` là phép chia. */
const REGEX_LITERAL = String.raw`(?<=(?:^|=>|[=(,:;\[{!&|?+\-*%~^]|\b(?:return|typeof|case|in|of|yield|await|delete|void|throw))\s*)(?<!(?:\+\+|--)\s*)\/(?![\/*])(?:\\.|\[(?:\\.|[^\]\\])*\]|[^/\\[])+\/[dgimsuvy]*`;

const BLOCK_COMMENT = String.raw`\/\*[\s\S]*?(?:\*\/|$)`;

/** Mẫu tách mẩu theo ngôn ngữ: dấu chú thích và chuỗi nhiều dòng khác nhau. Không ghi ngôn ngữ thì nhận cả `//` và `#`. */
function tokenPattern(language: string | undefined): RegExp {
  const name = language?.toLowerCase();
  const hash = name !== undefined && HASH_LANGUAGES.has(name);
  const comments = hash
    ? [String.raw`#[\s\S]*$`]
    : name === 'sql'
      ? [String.raw`--[\s\S]*$`, BLOCK_COMMENT]
      : [String.raw`\/\/[\s\S]*$`, BLOCK_COMMENT, ...(name === undefined ? [String.raw`(?<!\S)#[\s\S]*$`] : [])];
  return new RegExp(
    [
      ...comments,
      ...(name === undefined || SLASH_REGEX_LANGUAGES.has(name) ? [REGEX_LITERAL] : []),
      String.raw`"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)`,
      String.raw`"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'`,
      // Chuỗi mẫu có thể kéo sang dòng sau.
      '`(?:\\\\.|[^`\\\\])*(?:`|$)',
      String.raw`\b\d+(?:\.\d+)?\b`,
      String.raw`[\p{L}_$][\p{L}\p{M}\p{N}_$]*`,
      String.raw`[=+\-*/%<>!&|^~?:]+|\s+|[\s\S]`,
    ].join('|'),
    'gu',
  );
}

/** Chú thích hoặc chuỗi chưa đóng ở cuối dòng trước. */
interface OpenSpan {
  readonly closer: string;
  readonly kind: 'comment' | 'string';
}

function openSpanOf(text: string, kind: CodeTokenKind): OpenSpan | undefined {
  if (kind !== 'comment' && kind !== 'string') return undefined;
  const opener = /^(?:\/\*|"""|'''|`)/.exec(text)?.[0];
  if (!opener) return undefined;
  const closer = opener === '/*' ? '*/' : opener;
  const closed = text.length >= opener.length + closer.length && text.endsWith(closer);
  return closed ? undefined : { closer, kind };
}

function kindOf(text: string, next: string): CodeTokenKind {
  if (/^(?:\/\/|#[^\p{L}\p{N}_]|#$|#\p{L}|\/\*|--[\s\S])/u.test(text) && text.length > 1) return 'comment';
  if (/^["'`]/.test(text) || /^\/.*[^=+\-*/%<>!&|^~?:].*\/[dgimsuvy]*$/.test(text)) return 'string';
  if (/^\d/.test(text)) return 'number';
  if (/^[\p{L}_$]/u.test(text)) {
    if (CODE_KEYWORDS.has(text)) return 'keyword';
    if (next === '(') return 'function';
    return /^\p{Lu}/u.test(text) ? 'type' : 'plain';
  }
  return /^[=+\-*/%<>!&|^~?:]+$/.test(text) ? 'operator' : 'plain';
}

function tokenizeLine(line: string, pattern: RegExp, language: string | undefined, open?: OpenSpan) {
  const tokens: CodeToken[] = [];
  let rest = line;
  if (open) {
    const end = line.indexOf(open.closer);
    const length = end < 0 ? line.length : end + open.closer.length;
    if (length > 0) tokens.push({ kind: open.kind, text: line.slice(0, length) });
    if (end < 0) return { tokens, open };
    rest = line.slice(length);
  }
  let next: OpenSpan | undefined;
  const matches = Array.from(rest.matchAll(pattern), (match) => match[0]);
  const hash = language !== undefined && HASH_LANGUAGES.has(language.toLowerCase());
  matches.forEach((text, index) => {
    // `--` chỉ mở chú thích trong SQL; ở ngôn ngữ khác là toán tử.
    const kind =
      text.startsWith('--') && language?.toLowerCase() !== 'sql'
        ? 'operator'
        : text === '//' && hash
          ? 'operator'
          : kindOf(text, matches[index + 1] ?? '');
    next = openSpanOf(text, kind);
    tokens.push({ kind, text });
  });
  return { tokens, open: next };
}

/** Tô cú pháp cả đoạn mã; chú thích và chuỗi nhiều dòng giữ màu qua các dòng. Ghép các mẩu lại được đúng dòng gốc. */
export function tokenizeCode(lines: readonly string[], language?: string): readonly (readonly CodeToken[])[] {
  const pattern = tokenPattern(language);
  let open: OpenSpan | undefined;
  return lines.map((line) => {
    const result = tokenizeLine(line, pattern, language, open);
    open = result.open;
    return result.tokens;
  });
}

/**
 * Pure TypeScript syntax tokenizer (0 external dependencies, SSR/Video/Book safe).
 */
export function tokenizeCodeLine(line: string, language?: string): readonly CodeToken[] {
  return tokenizeCode([line], language)[0];
}

const TOKEN_EMPHASIS: Partial<Readonly<Record<CodeTokenKind, CSSProperties>>> = {
  comment: { fontStyle: 'italic' },
  keyword: { fontWeight: 600 },
  number: { fontWeight: 600 },
  function: { fontWeight: 600 },
};

export function tokenStyle(kind: CodeTokenKind, theme: ResolvedTheme): CSSProperties {
  return { color: resolveSyntaxColor(theme.colors, kind), ...TOKEN_EMPHASIS[kind] };
}
