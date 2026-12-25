import type { ErrorCode, ErrorDetails } from '../types/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';

export const FASTINORGANICCHEMISTRY_ERROR_CODES = deepFreeze([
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
] as const satisfies readonly ErrorCode[]);

const ERROR_CODE_SET = new Set<string>(FASTINORGANICCHEMISTRY_ERROR_CODES);

export class FastInorganicChemistryError extends Error {
  public readonly code: ErrorCode;
  public readonly operation: string;
  public readonly details: ErrorDetails | undefined;

  constructor(
    code: ErrorCode,
    operation: string,
    message: string,
    details?: ErrorDetails,
  ) {
    super(`[${code}] ${operation}: ${message}`);
    this.name = 'FastInorganicChemistryError';
    this.code = code;
    this.operation = operation;
    this.details = details !== undefined ? deepFreeze({ ...details }) : undefined;
    Object.setPrototypeOf(this, new.target.prototype);
    Object.freeze(this);
  }
}

export function isFastInorganicChemistryError(
  value: unknown,
): value is FastInorganicChemistryError {
  return value instanceof FastInorganicChemistryError;
}

export function isFastInorganicChemistryErrorCode(
  value: unknown,
): value is ErrorCode {
  return typeof value === 'string' && ERROR_CODE_SET.has(value);
}
