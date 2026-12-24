import { FastInorganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import type { DataTable, DataTableColumn, SerializedEnvelope } from '../types/index.js';

function encodeValue(val: unknown): unknown {
  if (typeof val === 'bigint') {
    return { __type: 'bigint', value: val.toString() };
  }
  if (typeof val === 'number') {
    if (Number.isNaN(val)) return { __type: 'special-number', value: 'NaN' };
    if (val === Number.POSITIVE_INFINITY) return { __type: 'special-number', value: 'Infinity' };
    if (val === Number.NEGATIVE_INFINITY) return { __type: 'special-number', value: '-Infinity' };
    return val;
  }
  if (Array.isArray(val)) {
    return val.map((item) => encodeValue(item));
  }
  if (val !== null && typeof val === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = encodeValue(v);
      }
    }
    return out;
  }
  return val;
}

function decodeValue(val: unknown): unknown {
  if (Array.isArray(val)) {
    return val.map((item) => decodeValue(item));
  }
  if (val !== null && typeof val === 'object') {
    const rec = val as Record<string, unknown>;
    if (rec.__type === 'bigint' && typeof rec.value === 'string') {
      return BigInt(rec.value);
    }
    if (rec.__type === 'special-number' && typeof rec.value === 'string') {
      if (rec.value === 'NaN') return Number.NaN;
      if (rec.value === 'Infinity') return Number.POSITIVE_INFINITY;
      if (rec.value === '-Infinity') return Number.NEGATIVE_INFINITY;
    }
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(rec)) {
      out[k] = decodeValue(v);
    }
    return out;
  }
  return val;
}

export function encodeJson<T>(target: T): string {
  const op = 'encodeJson';
  try {
    const envelope: SerializedEnvelope<unknown> = {
      schemaVersion: '2.0',
      package: 'fastinorganicchemistry',
      data: encodeValue(target),
    };
    return JSON.stringify(envelope, null, 2);
  } catch (err) {
    throw new FastInorganicChemistryError(
      'IO_ERROR',
      op,
      `Failed to serialize value to JSON: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}

export function decodeJson<T = unknown>(json: string): T {
  const op = 'decodeJson';
  if (typeof json !== 'string' || json.trim().length === 0) {
    throw new FastInorganicChemistryError(
      'PARSE_ERROR',
      op,
      'Expected a non-empty JSON string.',
      { field: 'json' },
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch (err) {
    throw new FastInorganicChemistryError(
      'PARSE_ERROR',
      op,
      `Invalid JSON syntax: ${err instanceof Error ? err.message : String(err)}`,
    );
  }

  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new FastInorganicChemistryError(
      'PARSE_ERROR',
      op,
      'Serialized envelope must be a JSON object.',
    );
  }

  const env = parsed as Record<string, unknown>;
  if (env.schemaVersion !== '2.0' || env.package !== 'fastinorganicchemistry' || !('data' in env)) {
    throw new FastInorganicChemistryError(
      'PARSE_ERROR',
      op,
      'Invalid envelope metadata. Expected schemaVersion="2.0" and package="fastinorganicchemistry".',
      { received: { schemaVersion: env.schemaVersion, package: env.package } },
    );
  }

  return deepFreeze(decodeValue(env.data) as T);
}

function escapeCsvCell(value: unknown): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function toTable(
  rows: readonly Readonly<Record<string, unknown>>[],
  columns?: readonly DataTableColumn[],
  title?: string,
): DataTable {
  const op = 'toTable';
  if (!Array.isArray(rows)) {
    throw new FastInorganicChemistryError('INVALID_INPUT', op, 'Expected an array of row objects.');
  }

  const resolvedCols: DataTableColumn[] =
    columns && columns.length > 0
      ? [...columns]
      : rows.length > 0
        ? Object.keys(rows[0]!).map((key) => ({
            key,
            label: key,
            align: typeof rows[0]![key] === 'number' ? 'right' : 'left',
          }))
        : [];

  const normalizedRows = rows.map((row) => {
    const out: Record<string, string | number | boolean | null> = {};
    for (const col of resolvedCols) {
      const raw = row[col.key];
      if (raw === null || raw === undefined) {
        out[col.key] = null;
      } else if (typeof raw === 'string' || typeof raw === 'number' || typeof raw === 'boolean') {
        out[col.key] = raw;
      } else {
        out[col.key] = JSON.stringify(raw);
      }
    }
    return out;
  });

  return deepFreeze({
    kind: 'DataTable',
    title,
    columns: resolvedCols,
    rows: normalizedRows,
  });
}

export function toCsv(source: DataTable | readonly Readonly<Record<string, unknown>>[]): string {
  const isTable =
    !Array.isArray(source) &&
    typeof source === 'object' &&
    source !== null &&
    'kind' in source &&
    source.kind === 'DataTable';
  const table: DataTable = isTable
    ? (source as DataTable)
    : toTable(source as readonly Readonly<Record<string, unknown>>[]);

  const headerLine = table.columns.map((c) => escapeCsvCell(c.label)).join(',');
  const dataLines = table.rows.map((row) =>
    table.columns.map((c) => escapeCsvCell(row[c.key])).join(','),
  );
  return [headerLine, ...dataLines].join('\n');
}
