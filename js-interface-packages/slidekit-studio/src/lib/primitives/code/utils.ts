import type { ReactNode } from 'react';
import type { CodeDiffLine, CodeDiffSummary, SyntaxToken, SyntaxTokenType } from './types';

export type LineHighlightSpec = number[] | string;

/**
 * Parses a line highlight specification such as `[2, 4]` or `"1, 3-5, 9"`
 * into a normalized set of 1-based positive integer line numbers.
 */
export function parseHighlightLines(spec?: LineHighlightSpec): Set<number> {
  const result = new Set<number>();
  if (!spec) return result;

  if (Array.isArray(spec)) {
    for (const num of spec) {
      const n = Math.floor(num);
      if (Number.isFinite(n) && n >= 1) {
        result.add(n);
      }
    }
    return result;
  }

  const tokens = spec.split(',');
  for (const rawToken of tokens) {
    const token = rawToken.trim();
    if (!token) continue;

    if (token.includes('-')) {
      const parts = token.split('-').map((p) => Number.parseInt(p.trim(), 10));
      if (parts.length === 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])) {
        const start = Math.max(1, Math.min(parts[0], parts[1]));
        const end = Math.max(1, Math.max(parts[0], parts[1]));
        const cappedEnd = Math.min(end, start + 500);
        for (let line = start; line <= cappedEnd; line += 1) {
          result.add(line);
        }
      }
      continue;
    }

    const single = Number.parseInt(token, 10);
    if (Number.isFinite(single) && single >= 1) {
      result.add(single);
    }
  }

  return result;
}

/**
 * Resolves which 1-based code lines should be highlighted given an optional
 * static highlight list and an optional StepContext-driven map.
 */
export function resolveStepHighlightLines(
  currentStep: number,
  staticHighlight?: LineHighlightSpec,
  stepHighlightMap?: Record<number, LineHighlightSpec>,
  printMode = false,
): Set<number> {
  if (printMode) {
    return parseHighlightLines(staticHighlight);
  }

  if (stepHighlightMap && Number.isFinite(currentStep)) {
    const stepSpec = stepHighlightMap[currentStep];
    if (stepSpec !== undefined) {
      return parseHighlightLines(stepSpec);
    }
  }

  return parseHighlightLines(staticHighlight);
}

const JS_TS_KEYWORDS = new Set([
  'async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue',
  'default', 'do', 'else', 'enum', 'export', 'extends', 'false', 'finally',
  'for', 'from', 'function', 'if', 'implements', 'import', 'in', 'interface',
  'let', 'new', 'null', 'of', 'private', 'protected', 'public', 'readonly',
  'return', 'static', 'super', 'switch', 'this', 'throw', 'true', 'try',
  'type', 'typeof', 'undefined', 'var', 'void', 'while', 'yield', 'as', 'satisfies',
]);

const PYTHON_KEYWORDS = new Set([
  'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def',
  'del', 'elif', 'else', 'except', 'False', 'finally', 'for', 'from', 'global',
  'if', 'import', 'in', 'is', 'lambda', 'None', 'nonlocal', 'not', 'or', 'pass',
  'raise', 'return', 'True', 'try', 'while', 'with', 'yield', 'match', 'case',
]);

const SQL_KEYWORDS = new Set([
  'SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT', 'RIGHT', 'INNER', 'OUTER', 'ON',
  'GROUP', 'BY', 'ORDER', 'ASC', 'DESC', 'LIMIT', 'OFFSET', 'INSERT', 'INTO',
  'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'TABLE', 'INDEX', 'AS', 'AND',
  'OR', 'NOT', 'NULL', 'DISTINCT', 'HAVING', 'UNION', 'ALL', 'WITH', 'CASE',
  'WHEN', 'THEN', 'ELSE', 'END', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX',
]);

const RUST_KEYWORDS = new Set([
  'as', 'async', 'await', 'break', 'const', 'continue', 'crate', 'else', 'enum',
  'extern', 'false', 'fn', 'for', 'if', 'impl', 'in', 'let', 'loop', 'match',
  'mod', 'move', 'mut', 'pub', 'ref', 'return', 'self', 'Self', 'static',
  'struct', 'super', 'trait', 'true', 'type', 'unsafe', 'use', 'where', 'while',
]);

const BASH_KEYWORDS = new Set([
  'if', 'then', 'else', 'elif', 'fi', 'for', 'in', 'do', 'done', 'while',
  'case', 'esac', 'function', 'export', 'local', 'return', 'exit', 'echo',
  'cd', 'npm', 'npx', 'pnpm', 'git', 'curl', 'docker', 'kubectl', 'python',
  'node', 'tsx', 'pytest',
]);

const COMMON_TYPES = new Set([
  'string', 'number', 'boolean', 'unknown', 'never', 'any', 'object', 'symbol',
  'bigint', 'Array', 'Record', 'Set', 'Map', 'Promise', 'Partial', 'Required',
  'Readonly', 'ReactNode', 'JSX', 'Int', 'Float', 'String', 'Vec', 'Option',
  'Result', 'usize', 'i32', 'i64', 'f32', 'f64', 'bool', 'str', 'int', 'float',
  'list', 'dict', 'tuple', 'Tensor', 'Matrix', 'Vector', 'Node',
]);

type NormalizedLanguage = 'ts' | 'python' | 'sql' | 'rust' | 'bash' | 'json' | 'plain';

function normalizeLanguage(language?: string): NormalizedLanguage {
  const lang = (language ?? '').trim().toLowerCase();
  if (!lang) return 'ts';
  if (['ts', 'tsx', 'typescript', 'js', 'jsx', 'javascript', 'mdx'].includes(lang)) return 'ts';
  if (['py', 'python'].includes(lang)) return 'python';
  if (['sql', 'postgres', 'postgresql', 'sqlite'].includes(lang)) return 'sql';
  if (['rs', 'rust'].includes(lang)) return 'rust';
  if (['sh', 'bash', 'zsh', 'shell', 'cli', 'terminal'].includes(lang)) return 'bash';
  if (lang === 'json') return 'json';
  return 'plain';
}

function getKeywordSet(lang: NormalizedLanguage): Set<string> | null {
  switch (lang) {
    case 'ts':
      return JS_TS_KEYWORDS;
    case 'python':
      return PYTHON_KEYWORDS;
    case 'sql':
      return SQL_KEYWORDS;
    case 'rust':
      return RUST_KEYWORDS;
    case 'bash':
      return BASH_KEYWORDS;
    default:
      return null;
  }
}

function pushToken(tokens: SyntaxToken[], type: SyntaxTokenType, value: string) {
  if (!value) return;
  const last = tokens[tokens.length - 1];
  if (last && last.type === type) {
    last.value += value;
  } else {
    tokens.push({ type, value });
  }
}

/**
 * Pure, zero-dependency syntax tokenizer designed for crisp presentation code blocks.
 * Handles TS/JS, Python, SQL, Rust, Bash, JSON and preserves UTF-8/Vietnamese strings safely.
 */
export function tokenizeCodeLine(line: string, language?: string): SyntaxToken[] {
  if (!line) return [];
  const lang = normalizeLanguage(language);
  const keywords = getKeywordSet(lang);
  const tokens: SyntaxToken[] = [];
  const len = line.length;
  let i = 0;

  while (i < len) {
    const ch = line[i];
    const next = i + 1 < len ? line[i + 1] : '';

    // Line comments
    if (
      ((lang === 'ts' || lang === 'rust') && ch === '/' && next === '/') ||
      (lang === 'sql' && ch === '-' && next === '-') ||
      ((lang === 'python' || lang === 'bash') && ch === '#')
    ) {
      pushToken(tokens, 'comment', line.slice(i));
      break;
    }

    // Inline block comment /* ... */
    if ((lang === 'ts' || lang === 'rust' || lang === 'sql') && ch === '/' && next === '*') {
      const endIdx = line.indexOf('*/', i + 2);
      if (endIdx !== -1) {
        pushToken(tokens, 'comment', line.slice(i, endIdx + 2));
        i = endIdx + 2;
      } else {
        pushToken(tokens, 'comment', line.slice(i));
        break;
      }
      continue;
    }

    // Strings: single, double, or backtick
    if (ch === '"' || ch === "'" || (ch === '`' && lang !== 'sql')) {
      const quote = ch;
      let j = i + 1;
      while (j < len) {
        if (line[j] === '\\' && j + 1 < len) {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      pushToken(tokens, 'string', line.slice(i, j));
      i = j;
      continue;
    }

    // Numbers (integers, floats, hex, binary, scientific)
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < len && /[0-9a-fA-FxXoObB._eE]/.test(line[j])) {
        j += 1;
      }
      pushToken(tokens, 'number', line.slice(i, j));
      i = j;
      continue;
    }

    // Identifiers, keywords, types, and function calls
    if (/[A-Za-z_$]/.test(ch)) {
      let j = i + 1;
      while (j < len && /[A-Za-z0-9_$]/.test(line[j])) {
        j += 1;
      }
      const word = line.slice(i, j);
      const isSqlKeyword = lang === 'sql' && keywords?.has(word.toUpperCase());
      const isKeyword = isSqlKeyword || (keywords?.has(word) ?? false);
      const isJsonLiteral = lang === 'json' && (word === 'true' || word === 'false' || word === 'null');

      // Peek past whitespace to see if invoked as function call `foo(`
      let k = j;
      while (k < len && line[k] === ' ') k += 1;
      const isCall = k < len && line[k] === '(';

      if (isKeyword || isJsonLiteral) {
        pushToken(tokens, 'keyword', word);
      } else if (COMMON_TYPES.has(word) || (/^[A-Z][A-Za-z0-9_]*$/.test(word) && lang !== 'sql' && !isCall)) {
        pushToken(tokens, 'type', word);
      } else if (isCall) {
        pushToken(tokens, 'function', word);
      } else {
        pushToken(tokens, 'plain', word);
      }
      i = j;
      continue;
    }

    // Operators
    if (/[=<>!+\-*/%&|^~?:]/.test(ch)) {
      pushToken(tokens, 'operator', ch);
      i += 1;
      continue;
    }

    // Punctuation
    if (/[()[\]{}.,;]/.test(ch)) {
      pushToken(tokens, 'punctuation', ch);
      i += 1;
      continue;
    }

    // Whitespace & Unicode/Vietnamese characters
    pushToken(tokens, 'plain', ch);
    i += 1;
  }

  return tokens;
}

/**
 * Pure LCS line diff algorithm producing deterministic before/after diff rows
 * with 1-based old/new line numbers and summary statistics.
 */
export function computeCodeDiffLines(
  beforeCode: string,
  afterCode: string,
  startLine = 1,
): CodeDiffSummary {
  const beforeLines = beforeCode === '' ? [] : beforeCode.replace(/\r\n?/g, '\n').split('\n');
  const afterLines = afterCode === '' ? [] : afterCode.replace(/\r\n?/g, '\n').split('\n');

  const n = beforeLines.length;
  const m = afterLines.length;

  // Build LCS table (slides typically have <= 60 lines of code, so O(n*m) is instant)
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      if (beforeLines[i] === afterLines[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const lines: CodeDiffLine[] = [];
  let i = 0;
  let j = 0;
  let oldLine = startLine;
  let newLine = startLine;
  let addedCount = 0;
  let removedCount = 0;
  let unchangedCount = 0;

  while (i < n && j < m) {
    if (beforeLines[i] === afterLines[j]) {
      lines.push({
        kind: 'context',
        oldLineNumber: oldLine,
        newLineNumber: newLine,
        text: beforeLines[i],
      });
      i += 1;
      j += 1;
      oldLine += 1;
      newLine += 1;
      unchangedCount += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      lines.push({
        kind: 'removed',
        oldLineNumber: oldLine,
        newLineNumber: null,
        text: beforeLines[i],
      });
      i += 1;
      oldLine += 1;
      removedCount += 1;
    } else {
      lines.push({
        kind: 'added',
        oldLineNumber: null,
        newLineNumber: newLine,
        text: afterLines[j],
      });
      j += 1;
      newLine += 1;
      addedCount += 1;
    }
  }

  while (i < n) {
    lines.push({
      kind: 'removed',
      oldLineNumber: oldLine,
      newLineNumber: null,
      text: beforeLines[i],
    });
    i += 1;
    oldLine += 1;
    removedCount += 1;
  }

  while (j < m) {
    lines.push({
      kind: 'added',
      oldLineNumber: null,
      newLineNumber: newLine,
      text: afterLines[j],
    });
    j += 1;
    newLine += 1;
    addedCount += 1;
  }

  return { lines, addedCount, removedCount, unchangedCount };
}
