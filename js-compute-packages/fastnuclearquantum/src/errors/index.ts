import type { ErrorCode, ErrorDetails } from '../types/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';

export const FASTNUCLEARQUANTUM_ERROR_CODES = deepFreeze([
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

const ERROR_CODE_SET: ReadonlySet<string> = new Set(FASTNUCLEARQUANTUM_ERROR_CODES);

export class FastNuclearQuantumError extends Error {
  readonly code: ErrorCode;
  readonly operation: string;
  readonly details: ErrorDetails | undefined;

  constructor(
    code: ErrorCode,
    operation: string,
    message: string,
    details?: ErrorDetails,
  ) {
    super(`[${code}] ${operation}: ${message}`);
    this.name = 'FastNuclearQuantumError';
    this.code = code;
    this.operation = operation;
    this.details = details !== undefined ? deepFreeze({ ...details }) : undefined;
    Object.setPrototypeOf(this, FastNuclearQuantumError.prototype);
  }
}

export function isFastNuclearQuantumError(value: unknown): value is FastNuclearQuantumError {
  return value instanceof FastNuclearQuantumError;
}

export function isFastNuclearQuantumErrorCode(value: unknown): value is ErrorCode {
  return typeof value === 'string' && ERROR_CODE_SET.has(value);
}
