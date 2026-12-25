import { FastAppliedChemistryError } from '../../errors/index.js';
import type { Identifier } from '../../types/index.js';

const IDENTIFIER_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

export function assertPlainObject(
  value: unknown,
  operation: string,
  field = 'input'
): Record<string, unknown> {
  if (
    value === null ||
    typeof value !== 'object' ||
    Array.isArray(value) ||
    Object.prototype.toString.call(value) !== '[object Object]'
  ) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      operation,
      `Trường "${field}" phải là đối tượng thuần (plain object).`,
      { field, expected: 'plain object', received: value }
    );
  }
  return value as Record<string, unknown>;
}

export function rejectUnknownKeys(
  obj: Record<string, unknown>,
  allowedKeys: readonly string[],
  operation: string
): void {
  const allowed = new Set(allowedKeys);
  const unknownKeys = Object.keys(obj).filter((k) => !allowed.has(k));
  if (unknownKeys.length > 0) {
    throw new FastAppliedChemistryError(
      'INVALID_OPTION',
      operation,
      `Phát hiện khóa cấu hình không hợp lệ: ${unknownKeys.join(', ')}.`,
      { unknownKeys, expected: allowedKeys.join(', ') }
    );
  }
}

export function assertIdentifier(
  value: unknown,
  operation: string,
  field = 'id'
): Identifier {
  if (typeof value !== 'string' || !IDENTIFIER_PATTERN.test(value)) {
    throw new FastAppliedChemistryError(
      'INVALID_ID',
      operation,
      `Định danh "${field}" phải khớp mẫu /^[A-Za-z][A-Za-z0-9_-]*$/.`,
      { field, expected: '/^[A-Za-z][A-Za-z0-9_-]*$/', received: value }
    );
  }
  return value;
}

export function requireField<T>(
  obj: Record<string, unknown>,
  field: string,
  operation: string
): T {
  const val = obj[field];
  if (val === undefined || val === null) {
    throw new FastAppliedChemistryError(
      'MISSING_FIELD',
      operation,
      `Thiếu trường bắt buộc "${field}".`,
      { field }
    );
  }
  return val as T;
}

export function validateFinite(
  value: unknown,
  operation: string,
  field: string
): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      operation,
      `Trường "${field}" phải là số hữu hạn.`,
      { field, expected: 'finite number', received: value }
    );
  }
  return value;
}

export function validateRange(
  value: unknown,
  min: number,
  max: number,
  operation: string,
  field: string
): number {
  const n = validateFinite(value, operation, field);
  if (n < min || n > max) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      operation,
      `Trường "${field}" phải nằm trong đoạn [${min}, ${max}], nhận được ${n}.`,
      { field, expected: `[${min}, ${max}]`, received: n }
    );
  }
  return n;
}

export function validatePositive(
  value: unknown,
  operation: string,
  field: string
): number {
  const n = validateFinite(value, operation, field);
  if (n <= 0) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      operation,
      `Trường "${field}" phải là số dương (> 0), nhận được ${n}.`,
      { field, expected: '> 0', received: n }
    );
  }
  return n;
}

export function assertEntityKind<K extends string>(
  entity: unknown,
  expectedKind: K,
  operation: string,
  field = 'entity'
): void {
  if (
    entity === null ||
    typeof entity !== 'object' ||
    !('kind' in entity) ||
    (entity as { kind?: unknown }).kind !== expectedKind
  ) {
    throw new FastAppliedChemistryError(
      'WRONG_KIND',
      operation,
      `Trường "${field}" yêu cầu thực thể kind="${expectedKind}".`,
      {
        field,
        expected: expectedKind,
        received:
          entity !== null && typeof entity === 'object' && 'kind' in entity
            ? (entity as { kind?: unknown }).kind
            : typeof entity,
      }
    );
  }
}
