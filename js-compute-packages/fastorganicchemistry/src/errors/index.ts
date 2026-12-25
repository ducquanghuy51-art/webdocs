import { deepFreeze } from '../internal/utils/freeze.js';
import type { ErrorCode, ErrorDetails } from '../types/index.js';

export const FAST_ORGANIC_CHEMISTRY_ERROR_CODES: readonly ErrorCode[] = deepFreeze([
  'INVALID_OPTION',
  'INVALID_SCENE',
  'SCHEMA_VERSION_UNSUPPORTED',
  'PACKAGE_ID_MISMATCH',
  'INVALID_CANVAS_TARGET',
  'UNSUPPORTED_LAYER',
  'RENDER_FAILED',
  'INVALID_ID',
  'MISSING_FIELD',
  'NOT_FOUND',
  'DUPLICATE_ID',
  'WRONG_KIND',
  'INVALID_INPUT',
  'PARSE_ERROR',
  'COMPUTATION_FAILED',
  'LIMIT_EXCEEDED',
  'ABORTED',
  'IO_ERROR',
] as const);

const ERROR_CODE_SET: ReadonlySet<string> = new Set(FAST_ORGANIC_CHEMISTRY_ERROR_CODES);

export class FastOrganicChemistryError extends Error {
  public readonly code: ErrorCode;
  public readonly operation: string;
  public readonly details: ErrorDetails | undefined;

  public constructor(
    code: ErrorCode,
    operation: string,
    message: string,
    details?: ErrorDetails,
  ) {
    super(`[${code}] ${operation}: ${message}`);
    this.name = 'FastOrganicChemistryError';
    this.code = code;
    this.operation = operation;
    this.details = details !== undefined ? deepFreeze({ ...details }) : undefined;
    Object.setPrototypeOf(this, new.target.prototype);
    Object.freeze(this);
  }
}

export function isFastOrganicChemistryError(
  value: unknown,
): value is FastOrganicChemistryError {
  return value instanceof FastOrganicChemistryError;
}

export function isFastOrganicChemistryErrorCode(
  value: unknown,
): value is ErrorCode {
  return typeof value === 'string' && ERROR_CODE_SET.has(value);
}
