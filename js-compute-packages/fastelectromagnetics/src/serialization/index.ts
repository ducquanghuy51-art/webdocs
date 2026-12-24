import { FastElectromagneticsError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import type { SerializedEnvelope, TableColumn, TableData } from '../types/index.js';

interface BigIntMarker {
  readonly __type: 'bigint';
  readonly value: string;
}

interface SpecialNumberMarker {
  readonly __type: 'special-number';
  readonly value: 'NaN' | 'Infinity' | '-Infinity';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function encodeValue(value: unknown): unknown {
  if (typeof value === 'bigint') {
    const marker: BigIntMarker = { __type: 'bigint', value: value.toString() };
    return marker;
  }
  if (typeof value === 'number') {
    if (Number.isNaN(value)) {
      const marker: SpecialNumberMarker = { __type: 'special-number', value: 'NaN' };
      return marker;
    }
    if (value === Number.POSITIVE_INFINITY) {
      const marker: SpecialNumberMarker = { __type: 'special-number', value: 'Infinity' };
      return marker;
    }
    if (value === Number.NEGATIVE_INFINITY) {
      const marker: SpecialNumberMarker = { __type: 'special-number', value: '-Infinity' };
      return marker;
    }
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => encodeValue(item));
  }
  if (isRecord(value)) {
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
  if (isRecord(value)) {
    if (value['__type'] === 'bigint' && typeof value['value'] === 'string') {
      return BigInt(value['value']);
    }
    if (value['__type'] === 'special-number' && typeof value['value'] === 'string') {
      if (value['value'] === 'NaN') return Number.NaN;
      if (value['value'] === 'Infinity') return Number.POSITIVE_INFINITY;
      if (value['value'] === '-Infinity') return Number.NEGATIVE_INFINITY;
    }
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = decodeValue(v);
    }
    return out;
  }
  return value;
}

export function encodeJson(target: unknown): string {
  try {
    const envelope: SerializedEnvelope = {
      schemaVersion: '2.0',
      package: 'fastelectromagnetics',
      data: encodeValue(target),
    };
    return JSON.stringify(envelope, null, 2);
  } catch (err) {
    throw new FastElectromagneticsError(
      'IO_ERROR',
      'encodeJson',
      `Failed to serialize target to JSON: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}

export function decodeJsonEnvelope<T = unknown>(json: string): SerializedEnvelope<T> {
  if (typeof json !== 'string' || json.trim().length === 0) {
    throw new FastElectromagneticsError(
      'PARSE_ERROR',
      'decodeJson',
      'Expected a non-empty JSON string.',
    );
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(json) as unknown;
  } catch (err) {
    throw new FastElectromagneticsError(
      'PARSE_ERROR',
      'decodeJson',
      `Malformed JSON input: ${err instanceof Error ? err.message : String(err)}`,
    );
  }

  if (
    !isRecord(parsed) ||
    parsed['schemaVersion'] !== '2.0' ||
    parsed['package'] !== 'fastelectromagnetics' ||
    !('data' in parsed)
  ) {
    throw new FastElectromagneticsError(
      'PARSE_ERROR',
      'decodeJson',
      'Invalid envelope schema. Expected { schemaVersion: "2.0", package: "fastelectromagnetics", data }.',
    );
  }

  return deepFreeze({
    schemaVersion: '2.0',
    package: 'fastelectromagnetics',
    data: decodeValue(parsed['data']) as T,
  });
}

export function decodeJson<T = unknown>(json: string): Readonly<T> {
  return deepFreeze(decodeJsonEnvelope<T>(json).data);
}

export function toTable(
  rows: readonly Record<string, string | number | boolean | null>[],
  options?: { readonly title?: string | undefined; readonly columns?: readonly TableColumn[] | undefined },
): TableData {
  if (!Array.isArray(rows)) {
    throw new FastElectromagneticsError('INVALID_INPUT', 'toTable', 'Expected rows array.');
  }
  let columns: readonly TableColumn[];
  if (options?.columns !== undefined) {
    columns = options.columns.map((c) => ({ ...c }));
  } else {
    const first = rows[0];
    const keys = first !== undefined ? Object.keys(first) : [];
    columns = keys.map((key) => {
      const sample = first?.[key];
      return {
        key,
        label: key,
        align: typeof sample === 'number' ? 'right' : 'left',
      };
    });
  }

  const normalizedRows = rows.map((row) => {
    const out: Record<string, string | number | boolean | null> = {};
    for (const col of columns) {
      const val = row[col.key];
      out[col.key] = val === undefined ? null : val;
    }
    return out;
  });

  return deepFreeze({
    kind: 'table',
    title: options?.title,
    columns,
    rows: normalizedRows,
  });
}

function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) {
    return '';
  }
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function toCsv(table: TableData): string {
  if (typeof table !== 'object' || table === null || table.kind !== 'table') {
    throw new FastElectromagneticsError('WRONG_KIND', 'toCsv', 'Expected a TableData object with kind "table".');
  }
  const header = table.columns.map((col) => escapeCsvCell(col.unit ? `${col.label} (${col.unit})` : col.label)).join(',');
  const lines = table.rows.map((row) =>
    table.columns.map((col) => escapeCsvCell(row[col.key])).join(','),
  );
  return [header, ...lines].join('\n');
}
