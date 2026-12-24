import type { ErrorCode, ErrorDetails } from '../types/index.js';

/** Unified 12 error codes for fastgraph. */
export const FASTGRAPH_ERROR_CODES: Readonly<Record<ErrorCode, ErrorCode>> = Object.freeze({
  INVALID_OPTION: 'INVALID_OPTION',
  INVALID_SCENE: 'INVALID_SCENE',
  SCHEMA_VERSION_UNSUPPORTED: 'SCHEMA_VERSION_UNSUPPORTED',
  PACKAGE_ID_MISMATCH: 'PACKAGE_ID_MISMATCH',
  INVALID_CANVAS_TARGET: 'INVALID_CANVAS_TARGET',
  UNSUPPORTED_LAYER: 'UNSUPPORTED_LAYER',
  RENDER_FAILED: 'RENDER_FAILED',
  INVALID_ID: 'INVALID_ID',
  MISSING_FIELD: 'MISSING_FIELD',
  NOT_FOUND: 'NOT_FOUND',
  DUPLICATE_ID: 'DUPLICATE_ID',
  WRONG_KIND: 'WRONG_KIND',
  INVALID_INPUT: 'INVALID_INPUT',
  PARSE_ERROR: 'PARSE_ERROR',
  COMPUTATION_FAILED: 'COMPUTATION_FAILED',
  LIMIT_EXCEEDED: 'LIMIT_EXCEEDED',
  ABORTED: 'ABORTED',
  IO_ERROR: 'IO_ERROR',
});

const CODE_SET = new Set<string>(Object.values(FASTGRAPH_ERROR_CODES));

/** Standardized fail-fast error class for fastgraph. */
export class FastGraphError extends Error {
  readonly code: ErrorCode;
  readonly operation: string;
  readonly details: ErrorDetails | undefined;

  constructor(code: ErrorCode, operation: string, message: string, details?: ErrorDetails) {
    super(`[${code}] ${operation}: ${message}`);
    this.name = 'FastGraphError';
    this.code = code;
    this.operation = operation;
    this.details = details ? Object.freeze({ ...details }) : undefined;
  }
}

/** Type guard checking if a value is a FastGraphError instance. */
export function isFastGraphError(value: unknown): value is FastGraphError {
  return value instanceof FastGraphError;
}

/** Type guard checking if a value is a valid FASTGRAPH_ERROR_CODES member. */
export function isFastGraphErrorCode(value: unknown): value is ErrorCode {
  return typeof value === 'string' && CODE_SET.has(value);
}
