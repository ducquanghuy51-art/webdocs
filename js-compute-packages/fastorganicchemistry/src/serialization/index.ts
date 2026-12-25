import { FastOrganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import type { DataTable, DataTableColumn } from '../types/index.js';

interface SerializedEnvelope {
  readonly schemaVersion: '2.0';
  readonly package: 'fastorganicchemistry';
  readonly data: unknown;
}

function encodeValue(value: unknown): unknown {
  if (typeof value === 'bigint') {
    return { __type: 'bigint', value: value.toString() };
  }
  if (typeof value === 'number') {
    if (Number.isNaN(value)) {
      return { __type: 'special-number', value: 'NaN' };
    }
    if (value === Number.POSITIVE_INFINITY) {
      return { __type: 'special-number', value: 'Infinity' };
    }
    if (value === Number.NEGATIVE_INFINITY) {
      return { __type: 'special-number', value: '-Infinity' };
    }
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => encodeValue(item));
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (v !== undefined) {
        out[k] = encodeValue(v);
      }
    }
    return out;
  }
  return value;
}

function decodeValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => decodeValue(item));
  }
  if (value !== null && typeof value === 'object') {
    const rec = value as Record<string, unknown>;
    if (rec['__type'] === 'bigint' && typeof rec['value'] === 'string') {
      try {
        return BigInt(rec['value']);
      } catch {
        throw new FastOrganicChemistryError(
          'PARSE_ERROR',
          'decodeJson',
          `Invalid encoded bigint value "${rec['value']}".`,
        );
      }
    }
    if (rec['__type'] === 'special-number' && typeof rec['value'] === 'string') {
      if (rec['value'] === 'NaN') return Number.NaN;
      if (rec['value'] === 'Infinity') return Number.POSITIVE_INFINITY;
      if (rec['value'] === '-Infinity') return Number.NEGATIVE_INFINITY;
      throw new FastOrganicChemistryError(
        'PARSE_ERROR',
        'decodeJson',
        `Unknown special-number token "${rec['value']}".`,
      );
    }
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(rec)) {
      out[k] = decodeValue(v);
    }
    return out;
  }
  return value;
}

export function encodeJson(target: unknown): string {
  const envelope: SerializedEnvelope = {
    schemaVersion: '2.0',
    package: 'fastorganicchemistry',
    data: encodeValue(target),
  };
  return JSON.stringify(envelope, null, 2);
}

export function decodeJson<T = unknown>(json: string): Readonly<T> {
  if (typeof json !== 'string' || json.trim().length === 0) {
    throw new FastOrganicChemistryError(
      'PARSE_ERROR',
      'decodeJson',
      'Expected non-empty JSON string.',
    );
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch (err) {
    throw new FastOrganicChemistryError(
      'PARSE_ERROR',
      'decodeJson',
      `Malformed JSON input: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new FastOrganicChemistryError(
      'PARSE_ERROR',
      'decodeJson',
      'Expected serialized FastOrganicChemistry envelope object.',
    );
  }
  const env = parsed as Record<string, unknown>;
  if (env['schemaVersion'] !== '2.0' || env['package'] !== 'fastorganicchemistry') {
    throw new FastOrganicChemistryError(
      'PARSE_ERROR',
      'decodeJson',
      `Invalid schema envelope: expected schemaVersion="2.0" and package="fastorganicchemistry".`,
      { received: { schemaVersion: env['schemaVersion'], package: env['package'] } },
    );
  }
  const restored = decodeValue(env['data']) as T;
  return deepFreeze(restored);
}

export function createDataTable(
  title: string,
  columns: readonly DataTableColumn[],
  rows: readonly Readonly<Record<string, string | number | boolean | null>>[],
): DataTable {
  return deepFreeze({
    kind: 'data-table',
    title,
    columns: columns.map((c) => ({ ...c })),
    rows: rows.map((r) => ({ ...r })),
  });
}

function escapeCsvCell(value: unknown): string {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

export function toCsv(table: DataTable): string {
  if (table.kind !== 'data-table') {
    throw new FastOrganicChemistryError(
      'WRONG_KIND',
      'toCsv',
      'Expected a DataTable created by createDataTable().',
    );
  }
  const header = table.columns.map((c) => escapeCsvCell(c.label)).join(',');
  const body = table.rows.map((row) =>
    table.columns.map((c) => escapeCsvCell(row[c.key])).join(','),
  );
  return [header, ...body].join('\n');
}

export function toMarkdownTable(table: DataTable): string {
  if (table.kind !== 'data-table') {
    throw new FastOrganicChemistryError(
      'WRONG_KIND',
      'toMarkdownTable',
      'Expected a DataTable created by createDataTable().',
    );
  }
  const header = `| ${table.columns.map((c) => c.label).join(' | ')} |`;
  const sep = `| ${table.columns
    .map((c) => (c.align === 'right' ? '---:' : c.align === 'center' ? ':---:' : '---'))
    .join(' | ')} |`;
  const body = table.rows.map(
    (row) => `| ${table.columns.map((c) => String(row[c.key] ?? '')).join(' | ')} |`,
  );
  return [header, sep, ...body].join('\n');
}
