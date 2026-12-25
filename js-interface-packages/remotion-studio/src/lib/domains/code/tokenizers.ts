import {resolveSyntaxColor, type SyntaxToken, type ThemeColors} from '@webdocs/scene-renderer/theme';

export interface CodeToken {
  text: string;
  color: string;
}

/** Tách một dòng mã thành các mẩu, tô bằng vai trò màu của theme đang dùng. */
export type CodeTokenizer = (line: string, colors: ThemeColors) => CodeToken[];

export type CodeLanguage =
  | 'ts'
  | 'js'
  | 'python'
  | 'cpp'
  | 'sql'
  | 'html'
  | 'plain';

const JS_TS_KEYWORDS = new Set([
  'import', 'from', 'export', 'default', 'const', 'let', 'var', 'return',
  'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue',
  'function', 'class', 'extends', 'implements', 'new', 'try', 'catch', 'finally',
  'throw', 'async', 'await', 'of', 'in', 'typeof', 'instanceof', 'type',
  'interface', 'enum', 'true', 'false', 'null', 'undefined', 'void', 'as',
]);

const JS_TS_TYPES = new Set([
  'number', 'string', 'boolean', 'unknown', 'never', 'any', 'object', 'Promise',
  'Array', 'Record', 'React', 'FC',
]);

const PYTHON_KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break',
  'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally',
  'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal',
  'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield',
]);

const PYTHON_BUILTINS = new Set([
  'abs', 'all', 'any', 'bin', 'bool', 'dict', 'enumerate', 'filter', 'float',
  'input', 'int', 'len', 'list', 'map', 'max', 'min', 'open', 'pow', 'print',
  'range', 'reversed', 'round', 'set', 'sorted', 'str', 'sum', 'tuple', 'type',
  'zip', 'self',
]);

const CPP_KEYWORDS = new Set([
  'alignas', 'auto', 'bool', 'break', 'case', 'catch', 'char', 'class', 'const',
  'constexpr', 'continue', 'default', 'delete', 'do', 'double', 'else', 'enum',
  'explicit', 'false', 'float', 'for', 'friend', 'if', 'inline', 'int', 'long',
  'namespace', 'new', 'nullptr', 'operator', 'private', 'protected', 'public',
  'return', 'short', 'signed', 'sizeof', 'static', 'struct', 'switch', 'template',
  'this', 'throw', 'true', 'try', 'typedef', 'typename', 'unsigned', 'using',
  'virtual', 'void', 'while',
]);

const CPP_STD_TYPES = new Set([
  'std', 'vector', 'string', 'map', 'unordered_map', 'set', 'unordered_set',
  'pair', 'queue', 'priority_queue', 'stack', 'deque', 'array', 'cin', 'cout',
  'endl', 'sort', 'max', 'min', 'swap', 'size_t',
]);

const SQL_KEYWORDS = new Set([
  'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER',
  'ON', 'AS', 'AND', 'OR', 'NOT', 'IN', 'IS', 'NULL', 'GROUP', 'BY', 'HAVING',
  'ORDER', 'ASC', 'DESC', 'LIMIT', 'OFFSET', 'DISTINCT', 'INSERT', 'INTO',
  'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'TABLE', 'ALTER', 'DROP',
  'PRIMARY', 'FOREIGN', 'KEY', 'REFERENCES', 'DEFAULT', 'CHECK', 'UNIQUE',
  'UNION', 'ALL', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'LIKE', 'BETWEEN',
  'EXISTS', 'CREATE', 'VIEW', 'INDEX',
]);

const SQL_BUILTINS = new Set([
  'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'COALESCE', 'CAST', 'ROUND', 'LOWER',
  'UPPER', 'LENGTH', 'NOW', 'DATE', 'INT', 'INTEGER', 'VARCHAR', 'TEXT', 'REAL',
  'BOOLEAN', 'DECIMAL', 'FLOAT',
]);

/**
 * Scanner for JS / TS properly handling strings containing "//" and inline /* ... *\/ comments.
 */
export const tokenizeJsTs: CodeTokenizer = (line, colors) => {
  const colorOf = (token: SyntaxToken) => resolveSyntaxColor(colors, token);
  const tokens: CodeToken[] = [];
  const regex =
    /(\/\/.*$|\/\*.*?\*\/|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*\b|[^\s\w$'"]+|\s+)/g;
  let match: RegExpExecArray | null = regex.exec(line);
  while (match !== null) {
    const val = match[0];
    let color = colorOf('plain');
    if (val.startsWith('//') || val.startsWith('/*')) {
      color = colorOf('comment');
    } else if (
      val.startsWith("'") ||
      val.startsWith('"') ||
      val.startsWith('`')
    ) {
      color = colorOf('string');
    } else if (/^\d/.test(val)) {
      color = colorOf('number');
    } else if (JS_TS_KEYWORDS.has(val)) {
      color = colorOf('keyword');
    } else if (JS_TS_TYPES.has(val) || /^[A-Z]/.test(val)) {
      color = colorOf('type');
    } else if (/^[=<>+\-*/{}()[\],.;:!&|?]+$/.test(val)) {
      color = colorOf('punctuation');
    }
    tokens.push({text: val, color});
    match = regex.exec(line);
  }
  return tokens;
};

/**
 * Tokenizer for Python (# comments, f-strings, triple quotes, Python keywords & builtins).
 */
export const tokenizePython: CodeTokenizer = (line, colors) => {
  const colorOf = (token: SyntaxToken) => resolveSyntaxColor(colors, token);
  const tokens: CodeToken[] = [];
  const regex =
    /(#.*$|f?"""[\s\S]*?"""|f?'''[\s\S]*?'''|[frbuFRBU]?'(?:\\.|[^'\\])*'|[frbuFRBU]?"(?:\\.|[^"\\])*"|@\w+|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b|[^\s\w'"]+|\s+)/g;
  let match: RegExpExecArray | null = regex.exec(line);
  while (match !== null) {
    const val = match[0];
    let color = colorOf('plain');
    if (val.startsWith('#')) {
      color = colorOf('comment');
    } else if (
      val.startsWith("'") ||
      val.startsWith('"') ||
      /^[frbuFRBU]+['"]/.test(val)
    ) {
      color = colorOf('string');
    } else if (val.startsWith('@')) {
      color = colorOf('type');
    } else if (/^\d/.test(val)) {
      color = colorOf('number');
    } else if (PYTHON_KEYWORDS.has(val)) {
      color = colorOf('keyword');
    } else if (PYTHON_BUILTINS.has(val)) {
      color = colorOf('function');
    } else if (/^[A-Z]/.test(val)) {
      color = colorOf('type');
    } else if (/^[=<>+\-*/{}()[\],.;:%!&|^~]+$/.test(val)) {
      color = colorOf('punctuation');
    }
    tokens.push({text: val, color});
    match = regex.exec(line);
  }
  return tokens;
};

/**
 * Tokenizer for C / C++ (#include preprocessor directives, std types, // and /* *\/ comments).
 */
export const tokenizeCpp: CodeTokenizer = (line, colors) => {
  const colorOf = (token: SyntaxToken) => resolveSyntaxColor(colors, token);
  const tokens: CodeToken[] = [];
  const regex =
    /(\/\/.*$|\/\*.*?\*\/|^\s*#\s*(?:include|define|ifdef|ifndef|endif|pragma)\b|<[A-Za-z0-9_./+]+>|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\b\d+(?:\.\d+)?(?:LL|ll|ULL|ull|f|F)?\b|\b[A-Za-z_]\w*\b|[^\s\w'"]+|\s+)/g;
  let match: RegExpExecArray | null = regex.exec(line);
  while (match !== null) {
    const val = match[0];
    let color = colorOf('plain');
    if (val.startsWith('//') || val.startsWith('/*')) {
      color = colorOf('comment');
    } else if (val.trimStart().startsWith('#')) {
      color = colorOf('keyword');
    } else if (
      (val.startsWith('<') && val.endsWith('>') && val.length > 2) ||
      val.startsWith("'") ||
      val.startsWith('"')
    ) {
      color = colorOf('string');
    } else if (/^\d/.test(val)) {
      color = colorOf('number');
    } else if (CPP_KEYWORDS.has(val)) {
      color = colorOf('keyword');
    } else if (CPP_STD_TYPES.has(val) || /^[A-Z]/.test(val)) {
      color = colorOf('type');
    } else if (/^[=<>+\-*/{}()[\],.;:&|!~^%]+$/.test(val)) {
      color = colorOf('punctuation');
    }
    tokens.push({text: val, color});
    match = regex.exec(line);
  }
  return tokens;
};

/**
 * Case-insensitive SQL tokenizer (-- comments, /* *\/ comments, keywords, functions, strings).
 */
export const tokenizeSql: CodeTokenizer = (line, colors) => {
  const colorOf = (token: SyntaxToken) => resolveSyntaxColor(colors, token);
  const tokens: CodeToken[] = [];
  const regex =
    /(--.*$|\/\*.*?\*\/|'(?:''|[^'])*'|"(?:\\.|[^"\\])*"|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b|[^\s\w'"]+|\s+)/g;
  let match: RegExpExecArray | null = regex.exec(line);
  while (match !== null) {
    const val = match[0];
    let color = colorOf('plain');
    const upper = val.toUpperCase();
    if (val.startsWith('--') || val.startsWith('/*')) {
      color = colorOf('comment');
    } else if (val.startsWith("'") || val.startsWith('"')) {
      color = colorOf('string');
    } else if (/^\d/.test(val)) {
      color = colorOf('number');
    } else if (SQL_KEYWORDS.has(upper)) {
      color = colorOf('keyword');
    } else if (SQL_BUILTINS.has(upper)) {
      color = colorOf('function');
    } else if (/^[=<>+\-*/(),.;*!]+$/.test(val)) {
      color = colorOf('punctuation');
    }
    tokens.push({text: val, color});
    match = regex.exec(line);
  }
  return tokens;
};

/**
 * Tokenizer for HTML / XML markup (comments, tags, attributes, string values).
 */
export const tokenizeHtml: CodeTokenizer = (line, colors) => {
  const colorOf = (token: SyntaxToken) => resolveSyntaxColor(colors, token);
  const tokens: CodeToken[] = [];
  const regex =
    /(<!--.*?-->|<\/?[A-Za-z][A-Za-z0-9:-]*|\/>|>|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\b[A-Za-z_:][A-Za-z0-9_.:-]*(?=\s*=)|\s+|[^\s<>'"]+)/g;
  let match: RegExpExecArray | null = regex.exec(line);
  while (match !== null) {
    const val = match[0];
    let color = colorOf('plain');
    if (val.startsWith('<!--')) {
      color = colorOf('comment');
    } else if (val.startsWith('<') || val === '>' || val === '/>') {
      color = colorOf('keyword');
    } else if (val.startsWith("'") || val.startsWith('"')) {
      color = colorOf('string');
    } else if (/^[A-Za-z_:]/.test(val) && line[match.index + val.length] === '=') {
      color = colorOf('type');
    } else if (val === '=') {
      color = colorOf('punctuation');
    }
    tokens.push({text: val, color});
    match = regex.exec(line);
  }
  return tokens;
};

export const tokenizePlain: CodeTokenizer = (line, colors) => {
  if (!line) return [];
  return [{text: line, color: resolveSyntaxColor(colors, 'plain')}];
};

export const getTokenizerForLanguage = (language?: CodeLanguage): CodeTokenizer => {
  switch (language) {
    case 'python':
      return tokenizePython;
    case 'cpp':
      return tokenizeCpp;
    case 'sql':
      return tokenizeSql;
    case 'html':
      return tokenizeHtml;
    case 'plain':
      return tokenizePlain;
    case 'js':
    case 'ts':
    default:
      return tokenizeJsTs;
  }
};

export const inferCodeLanguage = (
  filename?: string,
  languageLabel?: string
): CodeLanguage => {
  const label = (languageLabel ?? '').trim().toLowerCase();
  const file = (filename ?? '').trim().toLowerCase();
  if (label.includes('python') || label === 'py' || file.endsWith('.py')) {
    return 'python';
  }
  if (
    label.includes('c++') ||
    label === 'cpp' ||
    file.endsWith('.cpp') ||
    file.endsWith('.cc') ||
    file.endsWith('.hpp') ||
    file.endsWith('.h')
  ) {
    return 'cpp';
  }
  if (label.includes('sql') || file.endsWith('.sql')) {
    return 'sql';
  }
  if (
    label.includes('html') ||
    label.includes('xml') ||
    file.endsWith('.html') ||
    file.endsWith('.htm')
  ) {
    return 'html';
  }
  if (label === 'plain' || label === 'text' || file.endsWith('.txt')) {
    return 'plain';
  }
  if (label.includes('javascript') || label === 'js' || file.endsWith('.js') || file.endsWith('.jsx')) {
    return 'js';
  }
  return 'ts';
};

/**
 * Deterministic lightweight tokenizer coloring tokens from the active theme.
 * Defaults to JS/TS when language is omitted.
 */
export const tokenizeCodeLine = (
  line: string,
  colors: ThemeColors,
  language: CodeLanguage = 'ts'
): CodeToken[] => {
  return getTokenizerForLanguage(language)(line, colors);
};

/**
 * Slice a pre-tokenized line cleanly to `maxChars` so typewriter reveals preserve
 * full-line syntax coloring without mid-string flicker.
 */
export const sliceTokensToLength = (
  tokens: readonly CodeToken[],
  maxChars: number
): CodeToken[] => {
  if (maxChars <= 0) return [];
  let remaining = maxChars;
  const out: CodeToken[] = [];
  for (const tok of tokens) {
    if (remaining <= 0) break;
    if (tok.text.length <= remaining) {
      out.push(tok);
      remaining -= tok.text.length;
    } else {
      out.push({text: tok.text.slice(0, remaining), color: tok.color});
      remaining = 0;
    }
  }
  return out;
};
