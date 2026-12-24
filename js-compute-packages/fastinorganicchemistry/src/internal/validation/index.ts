import { FastInorganicChemistryError } from '../../errors/index.js';
import type { Identifier } from '../../types/index.js';

const IDENTIFIER_REGEX = /^[A-Za-z][A-Za-z0-9_-]*$/;

export function assertPlainObject(
  value: unknown,
  operation: string,
  field = 'input',
): Record<string, unknown> {
  if (
    value === null ||
    typeof value !== 'object' ||
    Array.isArray(value) ||
    Object.prototype.toString.call(value) !== '[object Object]'
  ) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      operation,
      `Expected a plain object for "${field}".`,
      { field, expected: 'plain object', received: value },
    );
  }
  return value as Record<string, unknown>;
}

export function rejectUnknownKeys(
  obj: Record<string, unknown>,
  allowedKeys: readonly string[],
  operation: string,
): void {
  const allowed = new Set(allowedKeys);
  for (const key of Object.keys(obj)) {
    if (!allowed.has(key)) {
      throw new FastInorganicChemistryError(
        'INVALID_OPTION',
        operation,
        `Unknown property "${key}". Allowed keys: ${allowedKeys.join(', ')}.`,
        { field: key, expected: allowedKeys.join(', '), received: obj[key] },
      );
    }
  }
}

export function validateIdentifier(
  value: unknown,
  operation: string,
  field = 'id',
): Identifier {
  if (typeof value !== 'string' || !IDENTIFIER_REGEX.test(value)) {
    throw new FastInorganicChemistryError(
      'INVALID_ID',
      operation,
      `Identifier "${String(value)}" must match /^[A-Za-z][A-Za-z0-9_-]*$/.`,
      { field, expected: '/^[A-Za-z][A-Za-z0-9_-]*$/', received: value },
    );
  }
  return value;
}

export function validateFinite(
  value: unknown,
  operation: string,
  field: string,
): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" must be a finite number.`,
      { field, expected: 'finite number', received: value },
    );
  }
  return value;
}

export function validateRange(
  value: number,
  min: number,
  max: number,
  operation: string,
  field: string,
): number {
  validateFinite(value, operation, field);
  if (value < min || value > max) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" (${value}) must be within [${min}, ${max}].`,
      { field, expected: `[${min}, ${max}]`, received: value },
    );
  }
  return value;
}

export function validatePositive(
  value: unknown,
  operation: string,
  field: string,
): number {
  const num = validateFinite(value, operation, field);
  if (num <= 0) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" (${num}) must be strictly greater than 0.`,
      { field, expected: '> 0', received: value },
    );
  }
  return num;
}

export function validateNonNegative(
  value: unknown,
  operation: string,
  field: string,
): number {
  const num = validateFinite(value, operation, field);
  if (num < 0) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" (${num}) must be >= 0.`,
      { field, expected: '>= 0', received: value },
    );
  }
  return num;
}

export function validateNonEmptyString(
  value: unknown,
  operation: string,
  field: string,
): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new FastInorganicChemistryError(
      'MISSING_FIELD',
      operation,
      `Field "${field}" must be a non-empty string.`,
      { field, expected: 'non-empty string', received: value },
    );
  }
  return value.trim();
}

export function assertKind<K extends string>(
  value: unknown,
  expectedKind: K,
  operation: string,
  field = 'entity',
): asserts value is { readonly kind: K } {
  if (
    value === null ||
    typeof value !== 'object' ||
    (value as { kind?: unknown }).kind !== expectedKind
  ) {
    throw new FastInorganicChemistryError(
      'WRONG_KIND',
      operation,
      `Expected "${field}" to have kind "${expectedKind}".`,
      { field, expected: expectedKind, received: (value as { kind?: unknown } | null)?.kind },
    );
  }
}

export function roundTo(value: number, precision = 4): number {
  const factor = Math.pow(10, precision);
  return Math.round((value + Number.EPSILON) * factor) / factor;
}
