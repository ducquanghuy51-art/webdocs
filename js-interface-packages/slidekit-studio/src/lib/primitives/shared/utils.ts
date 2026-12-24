import katex from 'katex';
import type {
  ArchEdgeItem,
  ArchitectureDagLayout,
  ArchNodeItem,
  BentoCellGeometry,
  BentoLayoutPreset,
  CodeDiffLine,
  CodeDiffSummary,
  ConnectorAnnotationKind,
  HierarchyTreeLayout,
  HierarchyTreeNode,
  PositionedArchEdge,
  PositionedArchNode,
  PositionedTreeEdge,
  PositionedTreeNode,
  RadialPositionedNode,
  SpotlightRegion,
  SumiInkVariant,
  SyntaxToken,
  SyntaxTokenType,
} from './types';

export type LineHighlightSpec = number[] | string;
export type DiagramAspectRatio = '16/9' | '4/3' | '3/2' | '1/1' | 'auto' | number;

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

export interface RenderedKatexResult {
  html: string;
  hasError: boolean;
  errorMessage?: string;
}

/**
 * Safely renders a LaTeX expression to HTML using KaTeX.
 * Never throws on malformed user input; sets `hasError` when KaTeX reports a parse error.
 */
export function renderKatexToHtml(
  formula: string,
  displayMode: boolean,
): RenderedKatexResult {
  const trimmed = formula.trim();
  if (!trimmed) {
    return { html: '', hasError: false };
  }

  try {
    const html = katex.renderToString(trimmed, {
      displayMode,
      throwOnError: true,
      strict: false,
      trust: false,
      output: 'htmlAndMathml',
    });
    return { html, hasError: false };
  } catch (error) {
    const fallbackHtml = katex.renderToString(trimmed, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
      errorColor: '#dc2626',
    });
    return {
      html: fallbackHtml,
      hasError: true,
      errorMessage: error instanceof Error ? error.message : 'Công thức LaTeX không hợp lệ',
    };
  }
}

/**
 * Converts a DiagramFrame aspectRatio prop into a CSS `aspect-ratio` string.
 */
export function resolveAspectRatioValue(aspectRatio: DiagramAspectRatio = '16/9'): string | undefined {
  if (aspectRatio === 'auto') return undefined;
  if (typeof aspectRatio === 'number') {
    return Number.isFinite(aspectRatio) && aspectRatio > 0 ? String(aspectRatio) : '16 / 9';
  }
  return aspectRatio.replace('/', ' / ');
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

// ============================================================================
// Pure Chart Geometry & Scale Utilities (Zero External Dependencies)
// ============================================================================

export interface ChartPoint2D {
  x: number;
  y: number;
}

function niceStepNumber(range: number, round: boolean): number {
  const exponent = Math.floor(Math.log10(range));
  const fraction = range / Math.pow(10, exponent);
  let niceFraction: number;

  if (round) {
    if (fraction < 1.5) niceFraction = 1;
    else if (fraction < 3) niceFraction = 2;
    else if (fraction < 7) niceFraction = 5;
    else niceFraction = 10;
  } else {
    if (fraction <= 1) niceFraction = 1;
    else if (fraction <= 2) niceFraction = 2;
    else if (fraction <= 5) niceFraction = 5;
    else niceFraction = 10;
  }

  return niceFraction * Math.pow(10, exponent);
}

/**
 * Computes human-readable axis bounds and tick values using Heckbert's nice-numbers algorithm.
 */
export function computeNiceTicks(
  rawMin: number,
  rawMax: number,
  targetCount = 5,
): { min: number; max: number; step: number; ticks: number[] } {
  const safeCount = Math.max(2, Math.min(12, Math.floor(targetCount)));
  let lo = Number.isFinite(rawMin) ? rawMin : 0;
  let hi = Number.isFinite(rawMax) ? rawMax : 100;

  if (lo > hi) {
    const tmp = lo;
    lo = hi;
    hi = tmp;
  }
  if (lo === hi) {
    const pad = lo === 0 ? 10 : Math.abs(lo) * 0.2;
    lo = lo >= 0 ? Math.max(0, lo - pad) : lo - pad;
    hi += pad;
  }

  const range = niceStepNumber(hi - lo, false);
  const step = niceStepNumber(range / (safeCount - 1), true);
  const niceMin = Math.floor(lo / step) * step;
  const niceMax = Math.ceil(hi / step) * step;

  const ticks: number[] = [];
  const precision = Math.max(0, -Math.floor(Math.log10(step)) + 2);
  const factor = Math.pow(10, precision);

  for (let val = niceMin; val <= niceMax + step * 0.5; val += step) {
    const rounded = Math.round(val * factor) / factor;
    ticks.push(Object.is(rounded, -0) ? 0 : rounded);
    if (ticks.length > 24) break;
  }

  return {
    min: ticks[0] ?? niceMin,
    max: ticks[ticks.length - 1] ?? niceMax,
    step,
    ticks,
  };
}

function roundCoord(value: number): string {
  return (Math.round(value * 100) / 100).toString();
}

/**
 * Builds a clean polyline SVG path (`M ... L ...`) from 2D points.
 */
export function buildLinearPath(points: readonly ChartPoint2D[]): string {
  if (points.length === 0) return '';
  return points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${roundCoord(pt.x)} ${roundCoord(pt.y)}`)
    .join(' ');
}

/**
 * Builds a smooth Fritsch–Carlson monotone cubic Bezier SVG path that passes
 * through every data point without introducing artificial overshoot peaks.
 */
export function buildMonotoneSplinePath(points: readonly ChartPoint2D[]): string {
  const n = points.length;
  if (n === 0) return '';
  if (n === 1) return `M ${roundCoord(points[0].x)} ${roundCoord(points[0].y)}`;
  if (n === 2) return buildLinearPath(points);

  const dx: number[] = new Array(n - 1);
  const dy: number[] = new Array(n - 1);
  const slopes: number[] = new Array(n - 1);

  for (let i = 0; i < n - 1; i += 1) {
    dx[i] = points[i + 1].x - points[i].x;
    dy[i] = points[i + 1].y - points[i].y;
    slopes[i] = dx[i] === 0 ? 0 : dy[i] / dx[i];
  }

  const tangents: number[] = new Array(n);
  tangents[0] = slopes[0];
  tangents[n - 1] = slopes[n - 2];

  for (let i = 1; i < n - 1; i += 1) {
    if (slopes[i - 1] * slopes[i] <= 0) {
      tangents[i] = 0;
    } else {
      const common = dx[i - 1] + dx[i];
      tangents[i] =
        (3 * common) /
        ((common + dx[i]) / slopes[i - 1] + (common + dx[i - 1]) / slopes[i]);
    }
  }

  const segments: string[] = [`M ${roundCoord(points[0].x)} ${roundCoord(points[0].y)}`];
  for (let i = 0; i < n - 1; i += 1) {
    const segDx = dx[i] / 3;
    const c1x = points[i].x + segDx;
    const c1y = points[i].y + tangents[i] * segDx;
    const c2x = points[i + 1].x - segDx;
    const c2y = points[i + 1].y - tangents[i + 1] * segDx;
    segments.push(
      `C ${roundCoord(c1x)} ${roundCoord(c1y)}, ${roundCoord(c2x)} ${roundCoord(c2y)}, ${roundCoord(points[i + 1].x)} ${roundCoord(points[i + 1].y)}`,
    );
  }

  return segments.join(' ');
}

/**
 * Builds a closed SVG area path beneath a curve down to `baselineY`.
 */
export function buildAreaPath(
  points: readonly ChartPoint2D[],
  baselineY: number,
  smooth = true,
): string {
  if (points.length < 2) return '';
  const linePath = smooth ? buildMonotoneSplinePath(points) : buildLinearPath(points);
  const first = points[0];
  const last = points[points.length - 1];
  return `${linePath} L ${roundCoord(last.x)} ${roundCoord(baselineY)} L ${roundCoord(first.x)} ${roundCoord(baselineY)} Z`;
}

/**
 * Converts polar angle (degrees, 0° at 12 o'clock, clockwise) to SVG Cartesian point.
 */
export function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleInDegrees: number,
): ChartPoint2D {
  const rad = ((angleInDegrees - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

/**
 * Generates an SVG circular arc path (`M ... A ...`) from `startAngleDeg` to `endAngleDeg`
 * measured clockwise from 12 o'clock. Safely clamps near-full 360° arcs to prevent SVG collapse.
 */
export function describeSvgArc(
  cx: number,
  cy: number,
  radius: number,
  startAngleDeg: number,
  endAngleDeg: number,
): string {
  const sweep = endAngleDeg - startAngleDeg;
  if (radius <= 0 || Math.abs(sweep) < 0.01) return '';

  const clampedEnd = Math.abs(sweep) >= 359.9 ? startAngleDeg + Math.sign(sweep) * 359.9 : endAngleDeg;
  const start = polarToCartesian(cx, cy, radius, startAngleDeg);
  const end = polarToCartesian(cx, cy, radius, clampedEnd);
  const largeArcFlag = Math.abs(clampedEnd - startAngleDeg) > 180 ? 1 : 0;
  const sweepFlag = clampedEnd >= startAngleDeg ? 1 : 0;

  return `M ${roundCoord(start.x)} ${roundCoord(start.y)} A ${roundCoord(radius)} ${roundCoord(radius)} 0 ${largeArcFlag} ${sweepFlag} ${roundCoord(end.x)} ${roundCoord(end.y)}`;
}

/**
 * Computes Ordinary Least Squares (OLS) linear regression (`y = slope * x + intercept`) and R².
 */
export function computeLinearRegression(
  points: readonly ChartPoint2D[],
): { slope: number; intercept: number; r2: number } | null {
  const n = points.length;
  if (n < 2) return null;

  let sumX = 0;
  let sumY = 0;
  for (const pt of points) {
    sumX += pt.x;
    sumY += pt.y;
  }
  const meanX = sumX / n;
  const meanY = sumY / n;

  let ssXX = 0;
  let ssYY = 0;
  let ssXY = 0;
  for (const pt of points) {
    const dx = pt.x - meanX;
    const dy = pt.y - meanY;
    ssXX += dx * dx;
    ssYY += dy * dy;
    ssXY += dx * dy;
  }

  if (ssXX === 0) return null;

  const slope = ssXY / ssXX;
  const intercept = meanY - slope * meanX;
  const r2 = ssYY === 0 ? 1 : Math.min(1, Math.max(0, (ssXY * ssXY) / (ssXX * ssYY)));

  return { slope, intercept, r2 };
}

/**
 * Formats a numeric chart/KPI value cleanly with optional unit suffix and fixed precision.
 */
export function formatMetricValue(
  value: number,
  unit = '',
  decimals?: number,
): string {
  if (!Number.isFinite(value)) return '—';
  let formatted: string;

  if (typeof decimals === 'number') {
    formatted = value.toFixed(Math.max(0, Math.min(6, decimals)));
  } else if (Math.abs(value) >= 1_000_000) {
    formatted = `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  } else if (Math.abs(value) >= 10_000) {
    formatted = `${(value / 1_000).toFixed(1).replace(/\.0$/, '')}k`;
  } else if (Number.isInteger(value)) {
    formatted = value.toLocaleString('en-US');
  } else {
    formatted = value.toFixed(1).replace(/\.0$/, '');
  }

  if (!unit) return formatted;
  const needsSpace = unit !== '%' && !unit.startsWith(' ');
  return `${formatted}${needsSpace ? ' ' : ''}${unit}`;
}

// ============================================================================
// Pure P3 Diagram Geometry Utilities (Tree, Radial Cycle, Connectors, Venn)
// ============================================================================

interface TreeMeasureNode {
  node: HierarchyTreeNode;
  depth: number;
  unitX: number;
  children: TreeMeasureNode[];
}

/**
 * Simplified Reingold–Tilford top-down hierarchy tree layout producing clean,
 * non-overlapping normalized coordinates within `(width, height)`.
 */
export function layoutHierarchyTree(
  root: HierarchyTreeNode,
  width: number,
  height: number,
  padding: { top?: number; right?: number; bottom?: number; left?: number } = {},
): HierarchyTreeLayout {
  const padTop = padding.top ?? 34;
  const padBottom = padding.bottom ?? 34;
  const padLeft = padding.left ?? 44;
  const padRight = padding.right ?? 44;

  let nextLeafSlot = 0;
  let maxDepth = 0;

  function measure(node: HierarchyTreeNode, depth: number): TreeMeasureNode {
    if (depth > maxDepth) maxDepth = depth;
    const rawChildren = node.children ?? [];
    if (rawChildren.length === 0) {
      const leafSlot = nextLeafSlot;
      nextLeafSlot += 1;
      return { node, depth, unitX: leafSlot, children: [] };
    }
    const measuredChildren = rawChildren.map((child) => measure(child, depth + 1));
    const firstX = measuredChildren[0].unitX;
    const lastX = measuredChildren[measuredChildren.length - 1].unitX;
    return {
      node,
      depth,
      unitX: (firstX + lastX) / 2,
      children: measuredChildren,
    };
  }

  const measuredRoot = measure(root, 0);
  const leafSpan = Math.max(1, nextLeafSlot - 1);
  const usableW = Math.max(1, width - padLeft - padRight);
  const usableH = Math.max(1, height - padTop - padBottom);

  const nodes: PositionedTreeNode[] = [];
  const edges: PositionedTreeEdge[] = [];

  function project(m: TreeMeasureNode): PositionedTreeNode {
    const x =
      nextLeafSlot <= 1
        ? padLeft + usableW / 2
        : padLeft + (m.unitX / leafSpan) * usableW;
    const y =
      maxDepth === 0
        ? padTop + usableH / 2
        : padTop + (m.depth / maxDepth) * usableH;

    const positioned: PositionedTreeNode = {
      id: m.node.id,
      label: m.node.label,
      subtitle: m.node.subtitle,
      accent: m.node.accent,
      depth: m.depth,
      x: Math.round(x * 100) / 100,
      y: Math.round(y * 100) / 100,
    };
    nodes.push(positioned);

    for (const child of m.children) {
      const childPos = project(child);
      edges.push({
        fromId: positioned.id,
        toId: childPos.id,
        x1: positioned.x,
        y1: positioned.y,
        x2: childPos.x,
        y2: childPos.y,
      });
    }
    return positioned;
  }

  project(measuredRoot);
  return { nodes, edges, maxDepth };
}

/**
 * Computes evenly spaced radial coordinates around `(cx, cy)` starting clockwise
 * from `startAngleDeg` (0° = 12 o'clock).
 */
export function computeRadialNodes(
  count: number,
  cx: number,
  cy: number,
  radius: number,
  startAngleDeg = 0,
): RadialPositionedNode[] {
  const safeCount = Math.max(0, Math.floor(count));
  if (safeCount === 0) return [];
  const stepDeg = 360 / safeCount;
  return Array.from({ length: safeCount }, (_, index) => {
    const angleDeg = startAngleDeg + index * stepDeg;
    const pt = polarToCartesian(cx, cy, radius, angleDeg);
    return {
      index,
      x: Math.round(pt.x * 100) / 100,
      y: Math.round(pt.y * 100) / 100,
      angleDeg,
    };
  });
}

/**
 * Builds an SVG path between two points (`straight`, `curved`, `elbow`, or curly `brace`)
 * plus a clean label anchor point.
 */
export function buildConnectorCurve(
  from: ChartPoint2D,
  to: ChartPoint2D,
  kind: ConnectorAnnotationKind = 'curved',
  curvature = 0.24,
): { path: string; mid: ChartPoint2D; endAngleDeg: number } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy);

  if (kind === 'straight') {
    const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
    const endAngleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
    return {
      path: `M ${roundCoord(from.x)} ${roundCoord(from.y)} L ${roundCoord(to.x)} ${roundCoord(to.y)}`,
      mid,
      endAngleDeg,
    };
  }

  if (kind === 'elbow') {
    const midX = from.x + dx * 0.5;
    const mid = { x: midX, y: (from.y + to.y) / 2 };
    const endAngleDeg = dx >= 0 ? 0 : 180;
    return {
      path: `M ${roundCoord(from.x)} ${roundCoord(from.y)} L ${roundCoord(midX)} ${roundCoord(from.y)} L ${roundCoord(midX)} ${roundCoord(to.y)} L ${roundCoord(to.x)} ${roundCoord(to.y)}`,
      mid,
      endAngleDeg,
    };
  }

  if (kind === 'brace') {
    const brace = buildBracePath(from, to, Math.max(10, Math.min(20, len * 0.14)));
    return {
      path: brace.path,
      mid: brace.tip,
      endAngleDeg: 0,
    };
  }

  // Smooth quadratic Bezier curve bent perpendicularly by curvature factor
  const nx = len === 0 ? 0 : -dy / len;
  const ny = len === 0 ? 0 : dx / len;
  const offset = len * curvature;
  const cx = (from.x + to.x) / 2 + nx * offset;
  const cy = (from.y + to.y) / 2 + ny * offset;
  const mid = {
    x: 0.25 * from.x + 0.5 * cx + 0.25 * to.x,
    y: 0.25 * from.y + 0.5 * cy + 0.25 * to.y,
  };
  const endAngleDeg = (Math.atan2(to.y - cy, to.x - cx) * 180) / Math.PI;
  return {
    path: `M ${roundCoord(from.x)} ${roundCoord(from.y)} Q ${roundCoord(cx)} ${roundCoord(cy)} ${roundCoord(to.x)} ${roundCoord(to.y)}`,
    mid,
    endAngleDeg,
  };
}

/**
 * Generates a classic typographic curly brace `{}` spanning from `from` to `to`
 * with its center pointer protruding perpendicular by `depth` pixels.
 */
export function buildBracePath(
  from: ChartPoint2D,
  to: ChartPoint2D,
  depth = 14,
): { path: string; tip: ChartPoint2D } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.max(1e-6, Math.hypot(dx, dy));
  const ux = dx / len;
  const uy = dy / len;
  // Normal pointing outward
  const nx = -uy;
  const ny = ux;

  const q = len * 0.12;
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const tip = { x: midX + nx * depth, y: midY + ny * depth };
  const halfDepth = depth * 0.5;

  const p1 = { x: from.x + ux * q + nx * halfDepth, y: from.y + uy * q + ny * halfDepth };
  const p2 = { x: midX - ux * q + nx * halfDepth, y: midY - uy * q + ny * halfDepth };
  const p3 = { x: midX + ux * q + nx * halfDepth, y: midY + uy * q + ny * halfDepth };
  const p4 = { x: to.x - ux * q + nx * halfDepth, y: to.y - uy * q + ny * halfDepth };

  const cStart = { x: from.x + nx * halfDepth, y: from.y + ny * halfDepth };
  const cMidLeft = { x: midX + nx * halfDepth, y: midY + ny * halfDepth };
  const cEnd = { x: to.x + nx * halfDepth, y: to.y + ny * halfDepth };

  const path = [
    `M ${roundCoord(from.x)} ${roundCoord(from.y)}`,
    `Q ${roundCoord(cStart.x)} ${roundCoord(cStart.y)} ${roundCoord(p1.x)} ${roundCoord(p1.y)}`,
    `L ${roundCoord(p2.x)} ${roundCoord(p2.y)}`,
    `Q ${roundCoord(cMidLeft.x)} ${roundCoord(cMidLeft.y)} ${roundCoord(tip.x)} ${roundCoord(tip.y)}`,
    `Q ${roundCoord(cMidLeft.x)} ${roundCoord(cMidLeft.y)} ${roundCoord(p3.x)} ${roundCoord(p3.y)}`,
    `L ${roundCoord(p4.x)} ${roundCoord(p4.y)}`,
    `Q ${roundCoord(cEnd.x)} ${roundCoord(cEnd.y)} ${roundCoord(to.x)} ${roundCoord(to.y)}`,
  ].join(' ');

  return { path, tip };
}

export interface VennCircleGeometry {
  cx: number;
  cy: number;
  r: number;
  labelX: number;
  labelY: number;
  labelAnchor: 'start' | 'middle' | 'end';
}

/**
 * Computes clean geometric circle centers, radii, and non-overlapping label anchors
 * for 2-set or 3-set analytical Venn diagrams.
 */
export function computeVennLayout(
  setCount: 2 | 3,
  width: number,
  height: number,
): { circles: VennCircleGeometry[]; center: ChartPoint2D } {
  const cx = width / 2;
  const cy = height / 2;

  if (setCount === 2) {
    const r = Math.min(width * 0.2, height * 0.36);
    const offset = r * 0.62;
    return {
      center: { x: cx, y: cy },
      circles: [
        {
          cx: cx - offset,
          cy,
          r,
          labelX: cx - offset - r - 14,
          labelY: cy - 4,
          labelAnchor: 'end',
        },
        {
          cx: cx + offset,
          cy,
          r,
          labelX: cx + offset + r + 14,
          labelY: cy - 4,
          labelAnchor: 'start',
        },
      ],
    };
  }

  const r = Math.min(width * 0.18, height * 0.295);
  const spread = r * 0.66;
  const topY = cy - spread * 0.7;
  const botY = cy + spread * 0.58;
  return {
    center: { x: cx, y: cy + spread * 0.08 },
    circles: [
      {
        cx,
        cy: topY,
        r,
        labelX: cx + r + 18,
        labelY: topY - 12,
        labelAnchor: 'start',
      },
      {
        cx: cx - spread * 0.86,
        cy: botY,
        r,
        labelX: cx - spread * 0.86 - r - 14,
        labelY: botY + 4,
        labelAnchor: 'end',
      },
      {
        cx: cx + spread * 0.86,
        cy: botY,
        r,
        labelX: cx + spread * 0.86 + r + 14,
        labelY: botY + 14,
        labelAnchor: 'start',
      },
    ],
  };
}

// ============================================================================
// Pure P4 Ultra-Aesthetic Signature Geometry Utilities
// ============================================================================

/**
 * Generates deterministic, organic calligraphic SVG paths for `SumiInkAnnotation`
 * (`underline`, `circle`, `bracket`, or `highlight`) normalized to `(width, height)`.
 */
export function buildSumiInkPath(
  variant: SumiInkVariant,
  width = 200,
  height = 44,
): { primary: string; secondary?: string } {
  const w = Math.max(24, width);
  const h = Math.max(18, height);

  if (variant === 'underline') {
    const yBase = h - 6;
    const primary = `M 4 ${roundCoord(yBase)} Q ${roundCoord(w * 0.34)} ${roundCoord(yBase - 4.2)}, ${roundCoord(w * 0.68)} ${roundCoord(yBase - 1.2)} T ${roundCoord(w - 4)} ${roundCoord(yBase - 2.6)}`;
    const secondary = `M ${roundCoord(w * 0.08)} ${roundCoord(yBase + 3)} Q ${roundCoord(w * 0.52)} ${roundCoord(yBase + 0.6)}, ${roundCoord(w * 0.9)} ${roundCoord(yBase + 2.2)}`;
    return { primary, secondary };
  }

  if (variant === 'circle') {
    const rx = w * 0.48;
    const ry = h * 0.44;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const primary = [
      `M ${roundCoord(cx - rx * 0.82)} ${roundCoord(cy - ry * 0.55)}`,
      `C ${roundCoord(cx - rx * 0.15)} ${roundCoord(cy - ry * 1.18)}, ${roundCoord(cx + rx * 0.96)} ${roundCoord(cy - ry * 0.92)}, ${roundCoord(cx + rx * 0.98)} ${roundCoord(cy + ry * 0.04)}`,
      `C ${roundCoord(cx + rx * 1.02)} ${roundCoord(cy + ry * 0.98)}, ${roundCoord(cx - rx * 0.64)} ${roundCoord(cy + ry * 1.12)}, ${roundCoord(cx - rx * 0.96)} ${roundCoord(cy + ry * 0.18)}`,
      `C ${roundCoord(cx - rx * 1.04)} ${roundCoord(cy - ry * 0.42)}, ${roundCoord(cx - rx * 0.55)} ${roundCoord(cy - ry * 0.92)}, ${roundCoord(cx - rx * 0.25)} ${roundCoord(cy - ry * 0.94)}`,
    ].join(' ');
    return { primary };
  }

  if (variant === 'bracket') {
    const primary = `M ${roundCoord(w - 14)} 4 Q 6 6, 6 ${roundCoord(h * 0.5)} Q 6 ${roundCoord(h - 6)}, ${roundCoord(w - 14)} ${roundCoord(h - 4)}`;
    return { primary };
  }

  // 'highlight' soft brush wash bar
  const midY = h * 0.56;
  const primary = `M 4 ${roundCoord(midY + 2)} Q ${roundCoord(w * 0.48)} ${roundCoord(midY - 3)}, ${roundCoord(w - 4)} ${roundCoord(midY + 1)}`;
  return { primary };
}

/**
 * Resolves 12-column Bento grid `(colSpan, rowSpan)` geometry for each tile
 * so layouts always pack cleanly on `1280×720` with zero ragged holes.
 */
export function resolveBentoCellSpans(
  preset: BentoLayoutPreset,
  itemCount: number,
): BentoCellGeometry[] {
  const safeCount = Math.max(0, itemCount);
  if (safeCount === 0) return [];

  if (preset === 'hero-left') {
    return Array.from({ length: safeCount }, (_, idx) => {
      if (idx === 0) return { colSpan: 7, rowSpan: 2 };
      if (idx === 1) return { colSpan: 5, rowSpan: 1 };
      if (idx === 2) return { colSpan: 5, rowSpan: 1 };
      return { colSpan: 6, rowSpan: 1 };
    });
  }

  if (preset === 'top-banner') {
    return Array.from({ length: safeCount }, (_, idx) => {
      if (idx === 0) return { colSpan: 12, rowSpan: 1 };
      const rem = Math.max(1, safeCount - 1);
      const colSpan = rem <= 2 ? 6 : rem === 3 ? 4 : 3;
      return { colSpan, rowSpan: 1 };
    });
  }

  if (preset === 'four-quad') {
    return Array.from({ length: safeCount }, () => ({ colSpan: 6, rowSpan: 1 }));
  }

  // 'asymmetric-5' (3 top + 2 asymmetric bottom)
  return Array.from({ length: safeCount }, (_, idx) => {
    if (idx === 0) return { colSpan: 5, rowSpan: 1 };
    if (idx === 1) return { colSpan: 4, rowSpan: 1 };
    if (idx === 2) return { colSpan: 3, rowSpan: 1 };
    if (idx === 3) return { colSpan: 7, rowSpan: 1 };
    return { colSpan: 5, rowSpan: 1 };
  });
}

/**
 * Clamps a normalized Spotlight region (`[0..100]%`) and picks an unobstructed
 * callout anchor position outside the illuminated aperture.
 */
export function resolveSpotlightCallout(region: SpotlightRegion): {
  clamped: { x: number; y: number; width: number; height: number };
  calloutSide: 'top' | 'bottom' | 'left' | 'right';
  anchorX: number;
  anchorY: number;
} {
  const width = Math.max(6, Math.min(96, region.width));
  const height = Math.max(6, Math.min(96, region.height));
  const x = Math.max(1, Math.min(99 - width, region.x));
  const y = Math.max(1, Math.min(99 - height, region.y));

  const spaceBottom = 100 - (y + height);
  const spaceTop = y;
  const spaceRight = 100 - (x + width);
  const spaceLeft = x;

  let calloutSide: 'top' | 'bottom' | 'left' | 'right';
  if (region.labelSide) {
    calloutSide = region.labelSide;
  } else if (spaceBottom >= 24) {
    calloutSide = 'bottom';
  } else if (spaceTop >= 24) {
    calloutSide = 'top';
  } else if (spaceRight >= spaceLeft) {
    calloutSide = 'right';
  } else {
    calloutSide = 'left';
  }

  const cx = x + width / 2;
  const cy = y + height / 2;
  if (calloutSide === 'bottom') {
    return {
      clamped: { x, y, width, height },
      calloutSide,
      anchorX: Math.max(18, Math.min(82, cx)),
      anchorY: Math.min(94, y + height + 5),
    };
  }
  if (calloutSide === 'top') {
    return {
      clamped: { x, y, width, height },
      calloutSide,
      anchorX: Math.max(18, Math.min(82, cx)),
      anchorY: Math.max(6, y - 5),
    };
  }
  if (calloutSide === 'right') {
    return {
      clamped: { x, y, width, height },
      calloutSide,
      anchorX: Math.min(96, x + width + 4),
      anchorY: Math.max(16, Math.min(84, cy)),
    };
  }
  return {
    clamped: { x, y, width, height },
    calloutSide,
    anchorX: Math.max(4, x - 4),
    anchorY: Math.max(16, Math.min(84, cy)),
  };
}

/**
 * Computes layered left-to-right node boxes and orthogonal Manhattan bus paths
 * for `ArchitectureNodeCanvas`, staggering parallel bus lanes to prevent overlaps.
 */
export function layoutArchitectureDag(
  nodes: readonly ArchNodeItem[],
  edges: readonly ArchEdgeItem[],
  width: number,
  height: number,
): ArchitectureDagLayout {
  if (nodes.length === 0) {
    return { nodes: [], edges: [], layerHeaders: [] };
  }

  const layerMap = new Map<number, ArchNodeItem[]>();
  for (const node of nodes) {
    const list = layerMap.get(node.layer) ?? [];
    list.push(node);
    layerMap.set(node.layer, list);
  }
  const sortedLayers = Array.from(layerMap.keys()).sort((a, b) => a - b);
  const layerCount = sortedLayers.length;

  const padX = 24;
  const padTop = 34;
  const padBottom = 18;
  const usableW = Math.max(120, width - padX * 2);
  const usableH = Math.max(80, height - padTop - padBottom);

  const nodeW = Math.min(118, Math.max(88, (usableW / Math.max(1, layerCount)) * 0.64));
  const nodeH = 44;

  const positionedNodes: PositionedArchNode[] = [];
  const nodeLookup = new Map<string, PositionedArchNode>();
  const layerHeaders: Array<{ layer: number; x: number }> = [];

  sortedLayers.forEach((layer, colIdx) => {
    const colNodes = layerMap.get(layer) ?? [];
    const colCenterX =
      layerCount === 1
        ? padX + usableW / 2
        : padX + nodeW / 2 + (colIdx / (layerCount - 1)) * (usableW - nodeW);
    layerHeaders.push({ layer, x: Math.round(colCenterX * 100) / 100 });

    const rowSpan = usableH / Math.max(1, colNodes.length);
    colNodes.forEach((item, rowIdx) => {
      const cy = padTop + rowSpan * (rowIdx + 0.5);
      const positioned: PositionedArchNode = {
        ...item,
        x: Math.round((colCenterX - nodeW / 2) * 100) / 100,
        y: Math.round((cy - nodeH / 2) * 100) / 100,
        width: Math.round(nodeW * 100) / 100,
        height: nodeH,
      };
      positionedNodes.push(positioned);
      nodeLookup.set(item.id, positioned);
    });
  });

  const positionedEdges: PositionedArchEdge[] = [];
  edges.forEach((edge, idx) => {
    const fromNode = nodeLookup.get(edge.from);
    const toNode = nodeLookup.get(edge.to);
    if (!fromNode || !toNode) return;

    const x1 = fromNode.x + fromNode.width;
    const y1 = fromNode.y + fromNode.height / 2;
    const x2 = toNode.x;
    const y2 = toNode.y + toNode.height / 2;

    // Slight lane stagger so concurrent vertical segments remain crisp and distinct
    const laneShift = ((idx % 3) - 1) * 7;
    const midX = Math.round(((x1 + x2) / 2 + laneShift) * 100) / 100;

    const waypoints =
      Math.abs(y1 - y2) < 1
        ? [
            { x: x1, y: y1 },
            { x: x2, y: y2 },
          ]
        : [
            { x: x1, y: y1 },
            { x: midX, y: y1 },
            { x: midX, y: y2 },
            { x: x2, y: y2 },
          ];

    const path = waypoints
      .map((pt, pIdx) => `${pIdx === 0 ? 'M' : 'L'} ${roundCoord(pt.x)} ${roundCoord(pt.y)}`)
      .join(' ');

    const labelPos =
      Math.abs(y1 - y2) < 1
        ? { x: (x1 + x2) / 2, y: y1 - 7 }
        : { x: midX, y: (y1 + y2) / 2 - 4 };

    positionedEdges.push({
      id: edge.id,
      from: edge.from,
      to: edge.to,
      label: edge.label,
      dashed: edge.dashed,
      step: edge.step,
      path,
      waypoints,
      labelPos,
    });
  });

  return {
    nodes: positionedNodes,
    edges: positionedEdges,
    layerHeaders,
  };
}




