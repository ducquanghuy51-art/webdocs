import { FastStatsError, FASTSTATS_ERROR_CODES } from '../errors/index.js';
import type { DelimitedOptions, SceneIR, Table, TableOptions, ThemeSpec } from '../types/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys } from '../internal/validation/index.js';
import { type Dataset, isValidDataset } from '../core/factories.js';
import { type ChartKind, buildScene, chartLayer, fitViewport } from '../ir/index.js';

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
        package: 'faststats',
        data: target,
      },
      replacer,
    );
  } catch (err) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.IO_ERROR,
      'encodeJson',
      `Failed to serialize payload: ${err instanceof Error ? err.message : String(err)}`,
      { reason: 'serialize-failed' },
    );
  }
}

/** Decode and validate JSON created by encodeJson into a deeply frozen payload. */
export function decodeJson<T = unknown>(json: string): Readonly<T> {
  if (typeof json !== 'string' || json.trim().length === 0) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.IO_ERROR,
      'decodeJson',
      'Input JSON must be a non-empty string.',
      { reason: 'empty-json' },
    );
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(json, reviver);
  } catch (err) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.IO_ERROR,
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
    (parsed as Record<string, unknown>)['package'] !== 'faststats' ||
    !('data' in parsed)
  ) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.IO_ERROR,
      'decodeJson',
      'JSON envelope does not match faststats v2.0 schema.',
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
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'exportTable', 'Expected an array of records.');
  }
  const first = records[0];
  const columns = options.columns ?? (first ? Object.keys(first) : []);
  const headers = options.headers ?? columns;
  if (headers.length !== columns.length) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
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

export interface PlotEngineExportOptions {
  readonly theme?: string | ThemeSpec | undefined;
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly title?: string | undefined;
  readonly grid?: boolean | undefined;
  readonly showAxes?: boolean | undefined;
}

export interface PlotEnginePayload {
  readonly kind: 'plot-engine-export';
  readonly chartKind: ChartKind;
  readonly datasetId: string;
  readonly datasetKind: Dataset['kind'];
  readonly scene: SceneIR;
}

/** Export a Dataset and chart kind into an immutable SceneIR payload for external plot engines. */
export function exportForPlotEngine(
  ds: Dataset,
  kind: ChartKind,
  opts: PlotEngineExportOptions = {},
): PlotEnginePayload {
  if (!isValidDataset(ds)) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.WRONG_KIND,
      'exportForPlotEngine',
      'Expected a valid faststats Dataset.',
    );
  }
  assertPlainObject(opts, 'exportForPlotEngine');
  rejectUnknownKeys(
    opts as Record<string, unknown>,
    ['theme', 'width', 'height', 'title', 'grid', 'showAxes'],
    'exportForPlotEngine',
  );

  const viewport = fitViewport(
    { x: [0, 10], y: [0, 10] },
    {
      width: opts.width,
      height: opts.height,
      grid: opts.grid,
    },
  );
  const layer = chartLayer(ds, kind, viewport, opts.theme ?? 'sgk-vietnam');
  const scene = buildScene(layer, {
    theme: opts.theme ?? 'sgk-vietnam',
    title: opts.title ?? `${ds.id} (${kind})`,
    width: viewport.width,
    height: viewport.height,
    bounds: viewport.bounds,
    grid: viewport.grid,
    showAxes: opts.showAxes,
  });

  return deepFreeze({
    kind: 'plot-engine-export',
    chartKind: kind,
    datasetId: ds.id,
    datasetKind: ds.kind,
    scene,
  });
}
