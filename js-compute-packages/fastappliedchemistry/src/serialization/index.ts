import { FastAppliedChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import type { DataTable, DataTableColumn, SerializedEnvelope } from '../types/index.js';

const SCHEMA_VERSION = '2.0' as const;
const PACKAGE_NAME = 'fastappliedchemistry' as const;

function serializeValue(val: unknown): unknown {
  if (typeof val === 'bigint') {
    return { __type: 'bigint', value: val.toString() };
  }
  if (typeof val === 'number') {
    if (Number.isNaN(val)) {
      return { __type: 'special-number', value: 'NaN' };
    }
    if (val === Number.POSITIVE_INFINITY) {
      return { __type: 'special-number', value: 'Infinity' };
    }
    if (val === Number.NEGATIVE_INFINITY) {
      return { __type: 'special-number', value: '-Infinity' };
    }
    return val;
  }
  if (Array.isArray(val)) {
    return val.map((item) => serializeValue(item));
  }
  if (val !== null && typeof val === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val)) {
      out[k] = serializeValue(v);
    }
    return out;
  }
  return val;
}

function reviveValue(val: unknown): unknown {
  if (Array.isArray(val)) {
    return val.map((item) => reviveValue(item));
  }
  if (val !== null && typeof val === 'object') {
    const record = val as Record<string, unknown>;
    if (record.__type === 'bigint' && typeof record.value === 'string') {
      try {
        return BigInt(record.value);
      } catch {
        throw new FastAppliedChemistryError(
          'PARSE_ERROR',
          'decodeJson',
          `Giá trị bigint không hợp lệ: "${record.value}".`,
          { field: 'value', received: record.value }
        );
      }
    }
    if (record.__type === 'special-number' && typeof record.value === 'string') {
      if (record.value === 'NaN') return Number.NaN;
      if (record.value === 'Infinity') return Number.POSITIVE_INFINITY;
      if (record.value === '-Infinity') return Number.NEGATIVE_INFINITY;
      throw new FastAppliedChemistryError(
        'PARSE_ERROR',
        'decodeJson',
        `Số đặc biệt không hợp lệ: "${record.value}".`,
        { field: 'value', received: record.value }
      );
    }
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(record)) {
      out[k] = reviveValue(v);
    }
    return out;
  }
  return val;
}

/**
 * Encodes any fastappliedchemistry value into a versioned JSON envelope,
 * preserving bigint and NaN/Infinity/-Infinity faithfully.
 */
export function encodeJson(target: unknown, pretty = true): string {
  const envelope: SerializedEnvelope = {
    schemaVersion: SCHEMA_VERSION,
    package: PACKAGE_NAME,
    data: serializeValue(target),
  };
  try {
    return JSON.stringify(envelope, null, pretty ? 2 : 0);
  } catch (cause) {
    throw new FastAppliedChemistryError(
      'IO_ERROR',
      'encodeJson',
      'Không thể tuần tự hóa dữ liệu sang JSON.',
      { cause }
    );
  }
}

/**
 * Decodes a fastappliedchemistry JSON envelope back into frozen runtime data.
 */
export function decodeJson<T = unknown>(json: string): Readonly<T> {
  if (typeof json !== 'string' || json.trim().length === 0) {
    throw new FastAppliedChemistryError(
      'PARSE_ERROR',
      'decodeJson',
      'Chuỗi JSON đầu vào phải khác rỗng.',
      { field: 'json', received: json }
    );
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch (cause) {
    throw new FastAppliedChemistryError(
      'PARSE_ERROR',
      'decodeJson',
      'Cú pháp JSON không hợp lệ.',
      { cause }
    );
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new FastAppliedChemistryError(
      'PARSE_ERROR',
      'decodeJson',
      'Gói JSON phải là một đối tượng envelope hợp lệ.',
      { received: parsed }
    );
  }
  const env = parsed as Record<string, unknown>;
  if (env.schemaVersion !== SCHEMA_VERSION || env.package !== PACKAGE_NAME) {
    throw new FastAppliedChemistryError(
      'WRONG_KIND',
      'decodeJson',
      `Envelope không đúng chuẩn (${PACKAGE_NAME} v${SCHEMA_VERSION}).`,
      {
        expected: `${PACKAGE_NAME}@${SCHEMA_VERSION}`,
        received: `${String(env.package)}@${String(env.schemaVersion)}`,
      }
    );
  }
  return deepFreeze(reviveValue(env.data) as T);
}

/**
 * Constructs an immutable structured DataTable for metrics, distillation yields,
 * fertilizer schedules, or titration datasets.
 */
export function createDataTable(
  title: string,
  columns: readonly DataTableColumn[],
  rows: readonly Readonly<Record<string, string | number | boolean | null>>[]
): DataTable {
  if (typeof title !== 'string' || title.trim().length === 0) {
    throw new FastAppliedChemistryError(
      'MISSING_FIELD',
      'createDataTable',
      'Tiêu đề bảng dữ liệu không được để trống.',
      { field: 'title' }
    );
  }
  if (!Array.isArray(columns) || columns.length === 0) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      'createDataTable',
      'Bảng dữ liệu cần ít nhất 1 cột.',
      { field: 'columns' }
    );
  }
  return deepFreeze({
    kind: 'data-table',
    title: title.trim(),
    columns: columns.map((c) => ({ ...c })),
    rows: rows.map((r) => ({ ...r })),
  });
}

function escapeCsvCell(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Exports a DataTable to standard RFC-4180 CSV text.
 */
export function toCsv(table: DataTable): string {
  if (table === null || typeof table !== 'object' || table.kind !== 'data-table') {
    throw new FastAppliedChemistryError(
      'WRONG_KIND',
      'toCsv',
      'Đối tượng truyền vào toCsv phải có kind="data-table".',
      { field: 'table', expected: 'data-table' }
    );
  }
  const header = table.columns
    .map((c) => escapeCsvCell(c.unit ? `${c.label} (${c.unit})` : c.label))
    .join(',');
  const body = table.rows.map((row) =>
    table.columns.map((c) => escapeCsvCell(row[c.key])).join(',')
  );
  return [header, ...body].join('\n');
}
