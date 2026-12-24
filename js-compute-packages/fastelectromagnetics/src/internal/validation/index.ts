import { FastElectromagneticsError } from '../../errors/index.js';
import type { Identifier, Vector2D, Vector3D } from '../../types/index.js';

const IDENTIFIER_REGEX = /^[A-Za-z][A-Za-z0-9_-]*$/;

export function assertPlainObject(
  value: unknown,
  operation: string,
  field = 'options',
): asserts value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new FastElectromagneticsError(
      'INVALID_OPTION',
      operation,
      `Expected plain object for "${field}".`,
      { field, receivedType: value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value },
    );
  }
  const proto = Object.getPrototypeOf(value) as unknown;
  if (proto !== Object.prototype && proto !== null) {
    throw new FastElectromagneticsError(
      'INVALID_OPTION',
      operation,
      `Expected plain object for "${field}".`,
      { field },
    );
  }
}

export function rejectUnknownKeys(
  obj: Record<string, unknown>,
  allowedKeys: readonly string[],
  operation: string,
): void {
  const allowed = new Set<string>(allowedKeys);
  for (const key of Object.keys(obj)) {
    if (!allowed.has(key)) {
      throw new FastElectromagneticsError(
        'INVALID_OPTION',
        operation,
        `Unknown option key "${key}".`,
        { key, allowedKeys: [...allowedKeys] },
      );
    }
  }
}

export function validateIdentifier(value: unknown, operation: string, field = 'id'): Identifier {
  if (typeof value !== 'string' || !IDENTIFIER_REGEX.test(value)) {
    throw new FastElectromagneticsError(
      'INVALID_ID',
      operation,
      `Invalid identifier for "${field}". Must match /^[A-Za-z][A-Za-z0-9_-]*$/.`,
      { field, value: typeof value === 'string' ? value : String(value) },
    );
  }
  return value;
}

export function validateFinite(value: unknown, operation: string, field: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new FastElectromagneticsError(
      'INVALID_INPUT',
      operation,
      `Expected a finite number for "${field}".`,
      { field, value },
    );
  }
  return value;
}

export function validatePositive(value: unknown, operation: string, field: string): number {
  const num = validateFinite(value, operation, field);
  if (num <= 0) {
    throw new FastElectromagneticsError(
      'INVALID_INPUT',
      operation,
      `Expected a positive number (> 0) for "${field}".`,
      { field, value: num },
    );
  }
  return num;
}

export function validateNonNegative(value: unknown, operation: string, field: string): number {
  const num = validateFinite(value, operation, field);
  if (num < 0) {
    throw new FastElectromagneticsError(
      'INVALID_INPUT',
      operation,
      `Expected a non-negative number (>= 0) for "${field}".`,
      { field, value: num },
    );
  }
  return num;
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
    throw new FastElectromagneticsError(
      'INVALID_INPUT',
      operation,
      `Expected "${field}" to be within [${min}, ${max}], received ${num}.`,
      { field, value: num, min, max },
    );
  }
  return num;
}

export function validateNonEmptyArray<T>(
  value: unknown,
  operation: string,
  field: string,
): readonly T[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new FastElectromagneticsError(
      'INVALID_INPUT',
      operation,
      `Expected a non-empty array for "${field}".`,
      { field },
    );
  }
  return value as readonly T[];
}

export function validateVector2(value: unknown, operation: string, field: string): Vector2D {
  if (
    !Array.isArray(value) ||
    value.length !== 2 ||
    typeof value[0] !== 'number' ||
    typeof value[1] !== 'number' ||
    !Number.isFinite(value[0]) ||
    !Number.isFinite(value[1])
  ) {
    throw new FastElectromagneticsError(
      'INVALID_INPUT',
      operation,
      `Expected a finite 2D vector [x, y] for "${field}".`,
      { field },
    );
  }
  return [value[0], value[1]] as const;
}

export function validateVector3(value: unknown, operation: string, field: string): Vector3D {
  if (
    !Array.isArray(value) ||
    value.length !== 3 ||
    typeof value[0] !== 'number' ||
    typeof value[1] !== 'number' ||
    typeof value[2] !== 'number' ||
    !Number.isFinite(value[0]) ||
    !Number.isFinite(value[1]) ||
    !Number.isFinite(value[2])
  ) {
    throw new FastElectromagneticsError(
      'INVALID_INPUT',
      operation,
      `Expected a finite 3D vector [x, y, z] for "${field}".`,
      { field },
    );
  }
  return [value[0], value[1], value[2]] as const;
}

export function assertEntityKind<K extends string>(
  entity: unknown,
  expectedKind: K,
  operation: string,
  field = 'entity',
): asserts entity is { readonly kind: K } {
  if (typeof entity !== 'object' || entity === null || !('kind' in entity)) {
    throw new FastElectromagneticsError(
      'MISSING_FIELD',
      operation,
      `Expected valid entity object with "kind" for "${field}".`,
      { field, expectedKind },
    );
  }
  const actualKind = (entity as { kind: unknown }).kind;
  if (actualKind !== expectedKind) {
    throw new FastElectromagneticsError(
      'WRONG_KIND',
      operation,
      `Expected entity kind "${expectedKind}" for "${field}", received "${String(actualKind)}".`,
      { field, expectedKind, actualKind: String(actualKind) },
    );
  }
}
