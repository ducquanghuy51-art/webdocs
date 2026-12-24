import { FastNuclearQuantumError } from '../../errors/index.js';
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
    Object.getPrototypeOf(value) !== Object.prototype
  ) {
    throw new FastNuclearQuantumError(
      'INVALID_INPUT',
      operation,
      `Expected plain object for "${field}".`,
      { field, expected: 'plain object', received: typeof value },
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
      throw new FastNuclearQuantumError(
        'INVALID_OPTION',
        operation,
        `Unknown option key "${key}". Allowed keys: ${allowedKeys.join(', ')}.`,
        { field: key, expected: allowedKeys.join(', '), received: key },
      );
    }
  }
}

export function validateIdentifier(id: unknown, operation: string, field = 'id'): Identifier {
  if (typeof id !== 'string' || !IDENTIFIER_REGEX.test(id)) {
    throw new FastNuclearQuantumError(
      'INVALID_ID',
      operation,
      `Identifier "${String(id)}" must match /^[A-Za-z][A-Za-z0-9_-]*$/.`,
      { field, expected: '/^[A-Za-z][A-Za-z0-9_-]*$/', received: id },
    );
  }
  return id;
}

export function validateFinite(value: unknown, operation: string, field: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new FastNuclearQuantumError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" must be a finite number.`,
      { field, expected: 'finite number', received: value },
    );
  }
  return value;
}

export function validatePositive(value: unknown, operation: string, field: string): number {
  const n = validateFinite(value, operation, field);
  if (n <= 0) {
    throw new FastNuclearQuantumError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" must be strictly positive (> 0).`,
      { field, expected: '> 0', received: n },
    );
  }
  return n;
}

export function validateNonNegative(value: unknown, operation: string, field: string): number {
  const n = validateFinite(value, operation, field);
  if (n < 0) {
    throw new FastNuclearQuantumError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" must be non-negative (>= 0).`,
      { field, expected: '>= 0', received: n },
    );
  }
  return n;
}

export function validateInteger(
  value: unknown,
  operation: string,
  field: string,
  min?: number,
  max?: number,
): number {
  const n = validateFinite(value, operation, field);
  if (!Number.isInteger(n)) {
    throw new FastNuclearQuantumError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" must be an integer.`,
      { field, expected: 'integer', received: n },
    );
  }
  if (min !== undefined && n < min) {
    throw new FastNuclearQuantumError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" must be >= ${min}.`,
      { field, expected: `>= ${min}`, received: n },
    );
  }
  if (max !== undefined && n > max) {
    throw new FastNuclearQuantumError(
      'LIMIT_EXCEEDED',
      operation,
      `Field "${field}" must be <= ${max}.`,
      { field, expected: `<= ${max}`, received: n },
    );
  }
  return n;
}

export function validateRange(
  value: unknown,
  min: number,
  max: number,
  operation: string,
  field: string,
): number {
  const n = validateFinite(value, operation, field);
  if (n < min || n > max) {
    throw new FastNuclearQuantumError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" must lie within [${min}, ${max}].`,
      { field, expected: `[${min}, ${max}]`, received: n },
    );
  }
  return n;
}

export function assertKind<K extends string>(
  entity: unknown,
  expectedKind: K,
  operation: string,
  field = 'entity',
): void {
  if (
    entity === null ||
    typeof entity !== 'object' ||
    (entity as { kind?: unknown }).kind !== expectedKind
  ) {
    throw new FastNuclearQuantumError(
      'WRONG_KIND',
      operation,
      `Expected entity of kind "${expectedKind}" for "${field}".`,
      { field, expected: expectedKind, received: (entity as { kind?: unknown } | null)?.kind },
    );
  }
}
