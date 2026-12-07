/** Unified 12 error codes for faststats. */
export const FASTSTATS_ERROR_CODES = Object.freeze({
    INVALID_OPTION: 'INVALID_OPTION',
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
const CODE_SET = new Set(Object.values(FASTSTATS_ERROR_CODES));
/** Standardized fail-fast error class for faststats. */
export class FastStatsError extends Error {
    code;
    operation;
    details;
    constructor(code, operation, message, details) {
        super(`[${code}] ${operation}: ${message}`);
        this.name = 'FastStatsError';
        this.code = code;
        this.operation = operation;
        this.details = details ? Object.freeze({ ...details }) : undefined;
    }
}
/** Type guard checking if a value is a FastStatsError instance. */
export function isFastStatsError(value) {
    return value instanceof FastStatsError;
}
/** Type guard checking if a value is a valid FASTSTATS_ERROR_CODES member. */
export function isFastStatsErrorCode(value) {
    return typeof value === 'string' && CODE_SET.has(value);
}
