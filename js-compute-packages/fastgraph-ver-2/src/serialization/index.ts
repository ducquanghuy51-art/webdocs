import { FastGraphError, FASTGRAPH_ERROR_CODES } from '../errors/index.js';
import type {
  BigRat,
  DelimitedOptions,
  GraphEntity,
  RenderMatrixOptions,
  RenderProofBoxOptions,
  RenderTableOptions,
  RenderTraceOptions,
  Table,
  TableOptions,
  TrueFalseItem,
  TrueFalseItemInput,
} from '../types/index.js';
import { analyzeGraph, solveEuler } from '../compute/index.js';
import { ratToString } from '../internal/math/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys, validateEntityKind } from '../internal/validation/index.js';

function replacer(_key: string, value: unknown): unknown {
  if (typeof value === 'bigint') {
    return { __type: 'bigint', value: value.toString() };
  }
  if (typeof value === 'number') {
    if (Number.isNaN(value)) return { __type: 'special-number', value: 'NaN' };
    if (value === Infinity) return { __type: 'special-number', value: 'Infinity' };
    if (value === -Infinity) return { __type: 'special-number', value: '-Infinity' };
  }
  return value;
}

function reviver(_key: string, value: unknown): unknown {
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    const rec = value as Record<string, unknown>;
    if (rec['__type'] === 'bigint' && typeof rec['value'] === 'string') {
      return BigInt(rec['value']);
    }
    if (rec['__type'] === 'special-number' && typeof rec['value'] === 'string') {
      if (rec['value'] === 'NaN') return Number.NaN;
      if (rec['value'] === 'Infinity') return Number.POSITIVE_INFINITY;
      if (rec['value'] === '-Infinity') return Number.NEGATIVE_INFINITY;
    }
  }
  return value;
}

/** Serialize any payload or entity to schema-versioned JSON (BigInt & ±Infinity safe). */
export function encodeJson(target: unknown): string {
  try {
    return JSON.stringify(
      {
        schemaVersion: '2.0',
        package: 'fastgraph',
        data: target,
      },
      replacer,
    );
  } catch (err) {
    throw new FastGraphError(
      FASTGRAPH_ERROR_CODES.IO_ERROR,
      'encodeJson',
      `Failed to serialize payload: ${err instanceof Error ? err.message : String(err)}`,
      { reason: 'serialize-failed' },
    );
  }
}

/** Decode and validate JSON created by encodeJson into a deeply frozen payload. */
export function decodeJson<T = unknown>(json: string): Readonly<T> {
  if (typeof json !== 'string' || json.trim().length === 0) {
    throw new FastGraphError(
      FASTGRAPH_ERROR_CODES.IO_ERROR,
      'decodeJson',
      'Input JSON must be a non-empty string.',
      { reason: 'empty-json' },
    );
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(json, reviver);
  } catch (err) {
    throw new FastGraphError(
      FASTGRAPH_ERROR_CODES.IO_ERROR,
      'decodeJson',
      `Invalid JSON syntax: ${err instanceof Error ? err.message : String(err)}`,
      { reason: 'json-parse-error' },
    );
  }
  if (
    parsed === null ||
    typeof parsed !== 'object' ||
    Array.isArray(parsed) ||
    (parsed as Record<string, unknown>)['schemaVersion'] !== '2.0' ||
    (parsed as Record<string, unknown>)['package'] !== 'fastgraph' ||
    !('data' in parsed)
  ) {
    throw new FastGraphError(
      FASTGRAPH_ERROR_CODES.IO_ERROR,
      'decodeJson',
      'JSON envelope does not match fastgraph v2.0 schema.',
      { reason: 'schema-mismatch' },
    );
  }
  return deepFreeze((parsed as { data: T }).data);
}

/** Export an array of records into an immutable Table structure. */
export function exportTable(
  records: readonly Record<string, string | number | boolean | null>[],
  options: TableOptions = {},
): Table {
  assertPlainObject(options, 'exportTable');
  rejectUnknownKeys(options as Record<string, unknown>, ['columns', 'headers'], 'exportTable');
  if (!Array.isArray(records)) {
    throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'exportTable', 'Expected an array of records.');
  }
  const first = records[0];
  const columns = options.columns ?? (first ? Object.keys(first) : []);
  const headers = options.headers ?? columns;
  if (headers.length !== columns.length) {
    throw new FastGraphError(
      FASTGRAPH_ERROR_CODES.INVALID_INPUT,
      'exportTable',
      'Headers length must match columns length.',
      { reason: 'header-column-mismatch' },
    );
  }
  const rows = records.map((rec) => columns.map((col) => rec[col] ?? null));
  return deepFreeze({
    kind: 'table',
    headers: [...headers],
    rows,
  });
}

function escapeCsvCell(cell: string | number | boolean | null | undefined, delimiter: string): string {
  const s = cell === null || cell === undefined ? '' : String(cell);
  if (s.includes(delimiter) || s.includes('"') || s.includes('\n') || s.includes('\r')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

/** Export a Table or array of records to RFC 4180 delimited text (CSV/TSV). */
export function exportDelimited(
  tableOrRecords: Table | readonly Record<string, string | number | boolean | null>[],
  options: DelimitedOptions = {},
): string {
  assertPlainObject(options, 'exportDelimited');
  rejectUnknownKeys(options as Record<string, unknown>, ['delimiter', 'includeHeader'], 'exportDelimited');
  const delimiter = options.delimiter ?? ',';
  const includeHeader = options.includeHeader ?? true;
  const table = Array.isArray(tableOrRecords)
    ? exportTable(tableOrRecords)
    : (tableOrRecords as Table);
  const lines: string[] = [];
  if (includeHeader) {
    lines.push(table.headers.map((h) => escapeCsvCell(h, delimiter)).join(delimiter));
  }
  for (let i = 0; i < table.rows.length; i += 1) {
    const row = table.rows[i];
    if (row) {
      lines.push(row.map((cell) => escapeCsvCell(cell, delimiter)).join(delimiter));
    }
  }
  return lines.join('\n');
}

/* ============================================================================
 * Wave 3 Domain Renderers & Pedagogical Helpers
 * ========================================================================== */

function formatTableGrid(
  headers: readonly string[],
  rows: readonly (readonly string[])[],
  format: 'markdown' | 'ascii',
): string {
  const widths = headers.map((h, colIdx) => {
    let maxW = h.length;
    for (const r of rows) {
      const cell = r[colIdx] ?? '';
      if (cell.length > maxW) maxW = cell.length;
    }
    return maxW;
  });

  const padRow = (cells: readonly string[]): string =>
    `| ${cells.map((c, i) => c.padEnd(widths[i] ?? 0, ' ')).join(' | ')} |`;

  const lines: string[] = [];
  if (format === 'ascii') {
    const border = `+${widths.map((w) => '-'.repeat(w + 2)).join('+')}+`;
    lines.push(border);
    lines.push(padRow(headers));
    lines.push(border);
    for (const r of rows) lines.push(padRow(r));
    lines.push(border);
  } else {
    lines.push(padRow(headers));
    lines.push(`| ${widths.map((w) => '-'.repeat(Math.max(3, w))).join(' | ')} |`);
    for (const r of rows) lines.push(padRow(r));
  }
  return lines.join('\n');
}

/** Render a vertex degree summary table for a GraphEntity. */
export function renderDegreeTable(
  graph: GraphEntity,
  options: RenderTableOptions = {},
): string {
  validateEntityKind(graph, ['graph'], 'renderDegreeTable');
  assertPlainObject(options, 'renderDegreeTable');
  rejectUnknownKeys(options, ['format'], 'renderDegreeTable');
  const format = options.format ?? 'markdown';
  const analysis = analyzeGraph(graph);

  if (graph.directed) {
    const headers = ['Vertex', 'In', 'Out', 'Total'];
    const rows = graph.vertices.map((v) => [
      v,
      String(analysis.inDegrees[v] ?? 0),
      String(analysis.outDegrees[v] ?? 0),
      String(analysis.degrees[v] ?? 0),
    ]);
    return formatTableGrid(headers, rows, format);
  }

  const headers = ['Vertex', 'Degree'];
  const rows = graph.vertices.map((v) => [v, String(analysis.degrees[v] ?? 0)]);
  return formatTableGrid(headers, rows, format);
}

/** Render a 2D matrix of numbers, strings, or BigRats into aligned text. */
export function renderMatrix(
  matrix: readonly (readonly (number | string | bigint | BigRat)[])[],
  options: RenderMatrixOptions = {},
): string {
  if (!Array.isArray(matrix)) {
    throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'renderMatrix', 'Matrix must be a 2D array.');
  }
  assertPlainObject(options, 'renderMatrix');
  rejectUnknownKeys(options, ['rowLabels', 'colLabels', 'precision', 'brackets'], 'renderMatrix');

  const precision = options.precision;
  const brackets = options.brackets ?? true;

  const formatCell = (cell: number | string | bigint | BigRat): string => {
    if (typeof cell === 'number') {
      if (!Number.isFinite(cell)) return cell === Infinity ? '∞' : cell === -Infinity ? '-∞' : 'NaN';
      return precision !== undefined ? cell.toFixed(precision) : String(cell);
    }
    if (typeof cell === 'bigint') return cell.toString();
    if (typeof cell === 'object' && cell !== null && 'num' in cell && 'den' in cell) {
      return ratToString(cell);
    }
    return String(cell);
  };

  const strRows = matrix.map((row) => row.map(formatCell));
  const colCount = strRows.reduce((m, r) => Math.max(m, r.length), 0);
  const colWidths = new Array<number>(colCount).fill(1);

  for (let c = 0; c < colCount; c += 1) {
    const label = options.colLabels?.[c];
    if (label && label.length > colWidths[c]!) colWidths[c] = label.length;
    for (const r of strRows) {
      const s = r[c] ?? '';
      if (s.length > colWidths[c]!) colWidths[c] = s.length;
    }
  }

  const rowLabelWidth = options.rowLabels
    ? options.rowLabels.reduce((m, l) => Math.max(m, l.length), 0)
    : 0;

  const lines: string[] = [];
  if (options.colLabels) {
    const prefix = rowLabelWidth > 0 ? ' '.repeat(rowLabelWidth + 2) : brackets ? '  ' : '';
    const hdr = options.colLabels
      .map((l, c) => l.padStart(colWidths[c] ?? 1, ' '))
      .join('  ');
    lines.push(`${prefix}${hdr}`);
  }

  for (let r = 0; r < strRows.length; r += 1) {
    const row = strRows[r]!;
    const cells = [];
    for (let c = 0; c < colCount; c += 1) {
      cells.push((row[c] ?? '').padStart(colWidths[c] ?? 1, ' '));
    }
    const body = cells.join('  ');
    const rowPrefix = options.rowLabels ? `${(options.rowLabels[r] ?? '').padEnd(rowLabelWidth, ' ')}  ` : '';
    if (brackets) {
      lines.push(`${rowPrefix}[ ${body} ]`);
    } else {
      lines.push(`${rowPrefix}${body}`);
    }
  }

  return lines.join('\n');
}

/** Render a step-by-step algorithm trace table from an array of step records. */
export function renderTraceTable(
  steps: readonly Record<string, unknown>[],
  options: RenderTraceOptions = {},
): string {
  if (!Array.isArray(steps)) {
    throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'renderTraceTable', 'Steps must be an array.');
  }
  assertPlainObject(options, 'renderTraceTable');
  rejectUnknownKeys(options, ['columns', 'format'], 'renderTraceTable');

  const format = options.format ?? 'markdown';
  const first = steps[0];
  const columns = options.columns ?? (first ? Object.keys(first) : []);
  if (columns.length === 0) return '';

  const rows = steps.map((step) =>
    columns.map((col) => {
      const val = step[col];
      if (val === null || val === undefined) return '—';
      if (Array.isArray(val)) return `[${val.join(', ')}]`;
      if (typeof val === 'object') return JSON.stringify(val);
      return String(val);
    }),
  );

  return formatTableGrid(columns, rows, format);
}

/** Render a bordered proof or theorem box with a title and body lines. */
export function renderProofBox(
  title: string,
  lines: readonly string[],
  options: RenderProofBoxOptions = {},
): string {
  assertPlainObject(options, 'renderProofBox');
  rejectUnknownKeys(options, ['width', 'style'], 'renderProofBox');
  const style = options.style ?? 'unicode';
  const allLines = [title, ...lines];
  const contentWidth = Math.max(
    options.width ?? 0,
    ...allLines.map((l) => l.length),
  );

  const tl = style === 'ascii' ? '+' : '┌';
  const tr = style === 'ascii' ? '+' : '┐';
  const bl = style === 'ascii' ? '+' : '└';
  const br = style === 'ascii' ? '+' : '┘';
  const hz = style === 'ascii' ? '-' : '─';
  const vt = style === 'ascii' ? '|' : '│';
  const ml = style === 'ascii' ? '+' : '├';
  const mr = style === 'ascii' ? '+' : '┤';

  const rule = hz.repeat(contentWidth + 2);
  const out: string[] = [];
  out.push(`${tl}${rule}${tr}`);
  out.push(`${vt} ${title.padEnd(contentWidth, ' ')} ${vt}`);
  out.push(`${ml}${rule}${mr}`);
  for (const line of lines) {
    out.push(`${vt} ${line.padEnd(contentWidth, ' ')} ${vt}`);
  }
  out.push(`${bl}${rule}${br}`);
  return out.join('\n');
}

/** Generate a human-readable Eulerian circuit/trail explanation for a GraphEntity. */
export function explainEuler(graph: GraphEntity): string {
  validateEntityKind(graph, ['graph'], 'explainEuler');
  const analysis = analyzeGraph(graph);
  const euler = solveEuler(graph);

  const parts: string[] = [];
  parts.push(`Graph "${graph.id}" (${analysis.vertexCount} vertices, ${analysis.edgeCount} edges, ${graph.directed ? 'directed' : 'undirected'}):`);
  if (!graph.directed) {
    const odd = graph.vertices.filter((v) => (analysis.degrees[v] ?? 0) % 2 !== 0);
    parts.push(`Odd-degree vertices (${odd.length}): ${odd.length > 0 ? odd.join(', ') : 'none'}.`);
  }
  parts.push(`Result: ${euler.type.toUpperCase()} — ${euler.reason}`);
  if (euler.exists && euler.trail.length > 0) {
    parts.push(`Trail: ${euler.trail.join(' -> ')}`);
  }
  return parts.join('\n');
}

/** Normalize and freeze a list of True/False assessment items. */
export function buildTrueFalseItems(
  items: readonly TrueFalseItemInput[],
): readonly TrueFalseItem[] {
  if (!Array.isArray(items)) {
    throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'buildTrueFalseItems', 'Expected an array of items.');
  }
  const normalized: TrueFalseItem[] = items.map((item, idx) => {
    assertPlainObject(item, 'buildTrueFalseItems');
    rejectUnknownKeys(item, ['id', 'statement', 'answer', 'explanation'], 'buildTrueFalseItems');
    const raw = item as TrueFalseItemInput;
    if (typeof raw.statement !== 'string' || raw.statement.trim().length === 0) {
      throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'buildTrueFalseItems', `Item ${idx} requires a non-empty statement.`);
    }
    if (typeof raw.answer !== 'boolean') {
      throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'buildTrueFalseItems', `Item ${idx} requires a boolean answer.`);
    }
    return {
      id: raw.id ?? `tf_${idx + 1}`,
      statement: raw.statement.trim(),
      answer: raw.answer,
      ...(raw.explanation !== undefined ? { explanation: raw.explanation } : {}),
    };
  });
  return deepFreeze(normalized);
}
