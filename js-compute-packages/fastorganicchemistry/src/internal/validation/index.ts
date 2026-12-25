import { FastOrganicChemistryError } from '../../errors/index.js';

const IDENTIFIER_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

export function assertPlainObject(
  value: unknown,
  operation: string,
  field = 'input',
): void {
  if (
    value === null ||
    typeof value !== 'object' ||
    Array.isArray(value) ||
    Object.prototype.toString.call(value) !== '[object Object]'
  ) {
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      operation,
      `Expected plain object for "${field}".`,
      { field, expected: 'plain object', received: value },
    );
  }
}

export function rejectUnknownKeys(
  obj: Record<string, unknown>,
  allowedKeys: readonly string[],
  operation: string,
): void {
  const allowed = new Set(allowedKeys);
  for (const key of Object.keys(obj)) {
    if (!allowed.has(key)) {
      throw new FastOrganicChemistryError(
        'INVALID_OPTION',
        operation,
        `Unknown option key "${key}".`,
        { field: key, expected: `one of [${allowedKeys.join(', ')}]`, received: key },
      );
    }
  }
}

export function validateIdentifier(id: unknown, operation: string): string {
  if (typeof id !== 'string' || !IDENTIFIER_PATTERN.test(id)) {
    throw new FastOrganicChemistryError(
      'INVALID_ID',
      operation,
      `Identifier "${String(id)}" must match /^[A-Za-z][A-Za-z0-9_-]*$/.`,
      { field: 'id', expected: '/^[A-Za-z][A-Za-z0-9_-]*$/', received: id },
    );
  }
  return id;
}

export function validateFinite(
  value: unknown,
  operation: string,
  field: string,
): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" must be a finite number.`,
      { field, expected: 'finite number', received: value },
    );
  }
  return value;
}

export function validateRange(
  value: unknown,
  min: number,
  max: number,
  operation: string,
  field: string,
): number {
  const num = validateFinite(value, operation, field);
  if (num < min || num > max) {
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" must be within [${min}, ${max}], received ${num}.`,
      { field, expected: `[${min}, ${max}]`, received: num },
    );
  }
  return num;
}

export function validatePositive(
  value: unknown,
  operation: string,
  field: string,
): number {
  const num = validateFinite(value, operation, field);
  if (num <= 0) {
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" must be strictly positive (> 0).`,
      { field, expected: '> 0', received: num },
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
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      operation,
      `Field "${field}" must be non-negative (>= 0).`,
      { field, expected: '>= 0', received: num },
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
    throw new FastOrganicChemistryError(
      'MISSING_FIELD',
      operation,
      `Field "${field}" must be a non-empty string.`,
      { field, expected: 'non-empty string', received: value },
    );
  }
  return value.trim();
}
