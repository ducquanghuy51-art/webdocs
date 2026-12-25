import type { ErrorCode, ErrorDetails } from '../types/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';

export const FASTAPPLIEDCHEMISTRY_ERROR_CODES: readonly ErrorCode[] = deepFreeze([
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

const ERROR_CODE_SET = new Set<string>(FASTAPPLIEDCHEMISTRY_ERROR_CODES);

export function isFastAppliedChemistryErrorCode(value: unknown): value is ErrorCode {
  return typeof value === 'string' && ERROR_CODE_SET.has(value);
}

export class FastAppliedChemistryError extends Error {
  readonly code: ErrorCode;
  readonly operation: string;
  readonly details: ErrorDetails | undefined;

  constructor(
    code: ErrorCode,
    operation: string,
    message: string,
    details?: ErrorDetails
  ) {
    super(`[${code}] ${operation}: ${message}`);
    this.name = 'FastAppliedChemistryError';
    this.code = code;
    this.operation = operation;
    this.details = details !== undefined ? deepFreeze({ ...details }) : undefined;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export function isFastAppliedChemistryError(
  value: unknown
): value is FastAppliedChemistryError {
  return value instanceof FastAppliedChemistryError;
}

export function createError(
  code: ErrorCode,
  operation: string,
  message: string,
  details?: ErrorDetails
): FastAppliedChemistryError {
  return new FastAppliedChemistryError(code, operation, message, details);
}
