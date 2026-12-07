/** Unified 12 error codes for fastcalc. */
export const FASTCALC_ERROR_CODES = Object.freeze({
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
const CODE_SET = new Set(Object.values(FASTCALC_ERROR_CODES));
/** Standardized fail-fast error class for fastcalc. */
export class FastCalcError extends Error {
    code;
    operation;
    details;
    constructor(code, operation, message, details) {
        super(`[${code}] ${operation}: ${message}`);
        this.name = 'FastCalcError';
        this.code = code;
        this.operation = operation;
        this.details = details ? Object.freeze({ ...details }) : undefined;
    }
}
/** Type guard checking if a value is a FastCalcError instance. */
export function isFastCalcError(value) {
    return value instanceof FastCalcError;
}
/** Type guard checking if a value is a valid FASTCALC_ERROR_CODES member. */
export function isFastCalcErrorCode(value) {
    return typeof value === 'string' && CODE_SET.has(value);
}
