import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import type { DelimitedOptions, Table, TableOptions, VariationModelColumn } from '../types/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys, validateRange } from '../internal/validation/index.js';
import {
  computeSolutionsAt,
  computeVariationTable,
  type EvaluableTarget,
  type VariationPoint,
  type VariationTableResult,
} from '../compute/index.js';
import { createFunction, formatNumber, type PiecewiseEntity } from '../core/factories.js';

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
        package: 'fastcalc',
        data: target,
      },
      replacer,
    );
  } catch (err) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.IO_ERROR,
      'encodeJson',
      `Failed to serialize payload: ${err instanceof Error ? err.message : String(err)}`,
      { reason: 'serialize-failed' },
    );
  }
}

/** Decode and validate JSON created by encodeJson into a deeply frozen payload. */
export function decodeJson<T = unknown>(json: string): Readonly<T> {
  if (typeof json !== 'string' || json.trim().length === 0) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.IO_ERROR,
      'decodeJson',
      'Input JSON must be a non-empty string.',
      { reason: 'empty-json' },
    );
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(json, reviver);
  } catch (err) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.IO_ERROR,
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
    (parsed as Record<string, unknown>)['package'] !== 'fastcalc' ||
    !('data' in parsed)
  ) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.IO_ERROR,
      'decodeJson',
      'JSON envelope does not match fastcalc v2.0 schema.',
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
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'exportTable', 'Expected an array of records.');
  }
  const first = records[0];
  const columns = options.columns ?? (first ? Object.keys(first) : []);
  const headers = options.headers ?? columns;
  if (headers.length !== columns.length) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.INVALID_INPUT,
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

// ============================================================================
// Wave 3 Table & Model Builders
// ============================================================================

export interface VariationModel {
  readonly kind: 'variation-model';
  readonly range: readonly [number, number];
  readonly xValues: readonly string[];
  readonly derivativeSigns: readonly string[];
  readonly yValues: readonly string[];
  readonly trends: readonly ('increasing' | 'decreasing' | 'constant' | 'undefined')[];
  readonly doubleBarIndices: readonly number[];
  readonly columns: readonly VariationModelColumn[];
  readonly markdown: string;
  readonly latex: string;
}

function formatVariationScalar(val: number | null | undefined, useLatex = false): string {
  if (val === null || val === undefined || Number.isNaN(val)) return 'undef';
  if (val === Infinity) return useLatex ? '+\\infty' : '+∞';
  if (val === -Infinity) return useLatex ? '-\\infty' : '-∞';
  return formatNumber(val, { decimals: 4 });
}

function formatPointYStr(p: VariationPoint, useLatex = false): string {
  if (p.doubleBar || (p.y === null && (p.leftLimit !== undefined || p.rightLimit !== undefined))) {
    const lStr =
      p.leftLimitLatex ??
      (p.leftLimit !== undefined && p.leftLimit !== null ? formatVariationScalar(p.leftLimit, useLatex) : 'undef');
    const rStr =
      p.rightLimitLatex ??
      (p.rightLimit !== undefined && p.rightLimit !== null ? formatVariationScalar(p.rightLimit, useLatex) : 'undef');
    const sep = useLatex ? ' \\parallel ' : ' || ';
    if (lStr !== 'undef' || rStr !== 'undef') {
      return `${lStr}${sep}${rStr}`;
    }
    return useLatex ? '\\parallel' : '||';
  }
  return p.yLatex ?? formatVariationScalar(p.y, useLatex);
}

function validateModelRange(range: readonly [number, number]): readonly [number, number] {
  if (!Array.isArray(range) || range.length !== 2 || typeof range[0] !== 'number' || typeof range[1] !== 'number') {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.INVALID_INPUT,
      'buildVariationModel',
      'Range must be a [min, max] numeric tuple.',
    );
  }
  const [a, b] = range;
  if (Number.isNaN(a) || Number.isNaN(b) || a >= b) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.INVALID_INPUT,
      'buildVariationModel',
      'Range requires min < max.',
    );
  }
  return [Object.is(a, -0) ? 0 : a, Object.is(b, -0) ? 0 : b] as const;
}

/** Build a structured, deeply frozen variation model from a VariationTableResult or function. */
export function buildVariationModel(
  targetOrTable: VariationTableResult | EvaluableTarget,
  range?: readonly [number, number],
): VariationModel {
  const table: VariationTableResult =
    typeof targetOrTable === 'object' &&
    targetOrTable !== null &&
    'points' in targetOrTable &&
    'intervals' in targetOrTable
      ? (targetOrTable as VariationTableResult)
      : computeVariationTable(targetOrTable as EvaluableTarget, {
          range: range ? validateModelRange(range) : ([-Infinity, Infinity] as const),
        });

  const xValues = table.points.map((p) => p.xLatex ?? formatVariationScalar(p.x, false));
  const derivativeSigns = table.intervals.map((iv) => iv.derivativeSign);
  const yValues = table.points.map((p) =>
    !p.doubleBar && p.yLatex ? p.yLatex : formatPointYStr(p, false),
  );
  const trends = table.intervals.map((iv) => iv.trend);
  const doubleBarIndices: number[] = [];

  const columns: VariationModelColumn[] = table.points.map((p, idx) => {
    const isDoubleBar = Boolean(p.doubleBar);
    if (isDoubleBar) doubleBarIndices.push(idx);
    const xStr = xValues[idx]!;
    const yStr = yValues[idx]!;
    const dSign =
      p.kind === 'boundary'
        ? ''
        : isDoubleBar
          ? '||'
          : p.derivative === null
            ? '|'
            : Math.abs(p.derivative) < 1e-6
              ? '0'
              : String(formatNumber(p.derivative, { decimals: 4 }));

    return {
      x: xStr,
      kind: p.kind,
      derivativeSign: dSign,
      y: yStr,
      ...(p.leftLimit !== undefined && p.leftLimit !== null
        ? { leftLimit: p.leftLimitLatex ?? formatVariationScalar(p.leftLimit, false) }
        : {}),
      ...(p.rightLimit !== undefined && p.rightLimit !== null
        ? { rightLimit: p.rightLimitLatex ?? formatVariationScalar(p.rightLimit, false) }
        : {}),
      doubleBar: isDoubleBar,
    };
  });

  // Build Markdown & LaTeX table representations
  const xCells: string[] = [];
  const dCells: string[] = [];
  const yCells: string[] = [];
  for (let i = 0; i < columns.length; i += 1) {
    const col = columns[i]!;
    xCells.push(col.x);
    dCells.push(col.derivativeSign || ' ');
    yCells.push(col.y);
    if (i < table.intervals.length) {
      const iv = table.intervals[i]!;
      xCells.push('');
      dCells.push(iv.derivativeSign === 'undef' ? 'undef' : iv.derivativeSign);
      yCells.push(
        iv.trend === 'increasing'
          ? '↗'
          : iv.trend === 'decreasing'
            ? '↘'
            : iv.trend === 'constant'
              ? '→'
              : 'undef',
      );
    }
  }
  const mdHeader = `| x | ${xCells.join(' | ')} |`;
  const mdSep = `| --- | ${xCells.map(() => '---').join(' | ')} |`;
  const mdDeriv = `| y' | ${dCells.join(' | ')} |`;
  const mdY = `| y | ${yCells.join(' | ')} |`;
  const markdown = [mdHeader, mdSep, mdDeriv, mdY].join('\n');

  const texX = table.points.map((p) => p.xLatex ?? formatVariationScalar(p.x, true));
  const texY = table.points.map((p) =>
    !p.doubleBar && p.yLatex ? p.yLatex : formatPointYStr(p, true),
  );
  const latexParts: string[] = [];
  for (let i = 0; i < columns.length; i += 1) {
    latexParts.push(`${texX[i]}: ${texY[i]}`);
    if (i < table.intervals.length) {
      const iv = table.intervals[i]!;
      const arrow = iv.trend === 'increasing' ? '\\nearrow' : iv.trend === 'decreasing' ? '\\searrow' : '\\to';
      latexParts.push(`${iv.derivativeSign} (${arrow})`);
    }
  }
  const latex = latexParts.join(' \\; ');

  return deepFreeze({
    kind: 'variation-model',
    range: table.range,
    xValues,
    derivativeSigns,
    yValues,
    trends,
    doubleBarIndices,
    columns,
    markdown,
    latex,
  });
}

/** Build an immutable sign table for a function on a given range. */
export function buildSignTable(
  target: EvaluableTarget,
  range: readonly [number, number] = [-5, 5],
): Table {
  const [a, b] = validateRange(range, 'buildSignTable');
  const roots = computeSolutionsAt(target, { range: [a, b] }).filter(
    (r) => r > a + 1e-6 && r < b - 1e-6,
  );
  const boundaries = [a, ...roots, b];
  const evalFn =
    typeof target === 'function'
      ? target
      : typeof target === 'string'
        ? createFunction(target).evaluate
        : target.evaluate;

  const rows: (string | number | boolean | null)[][] = [];
  for (let i = 0; i < boundaries.length - 1; i += 1) {
    const x0 = boundaries[i]!;
    const x1 = boundaries[i + 1]!;
    const mid = 0.5 * (x0 + x1);
    const val = evalFn(mid);
    const sign = !Number.isFinite(val) ? 'undef' : Math.abs(val) < 1e-9 ? '0' : val > 0 ? '+' : '-';
    rows.push([`(${formatNumber(x0, { decimals: 4 })}, ${formatNumber(x1, { decimals: 4 })})`, sign]);
    if (i < boundaries.length - 2) {
      rows.push([formatNumber(x1, { decimals: 4 }), '0']);
    }
  }

  return deepFreeze({
    kind: 'table',
    headers: ['x / Interval', 'Sign'],
    rows,
  });
}

/** Build an immutable summary table of branches for a PiecewiseEntity. */
export function buildPiecewiseTable(piecewise: PiecewiseEntity): Table {
  if (!piecewise || piecewise.kind !== 'piecewise') {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.WRONG_KIND,
      'buildPiecewiseTable',
      'Expected a PiecewiseEntity.',
    );
  }
  const rows = piecewise.branches.map((br, idx) => [
    idx,
    br.range ? `[${formatNumber(br.range[0])}, ${formatNumber(br.range[1])}]` : 'condition',
    br.expr ?? '<function>',
  ]);

  return deepFreeze({
    kind: 'table',
    headers: ['Branch', 'Domain', 'Expression'],
    rows,
  });
}
