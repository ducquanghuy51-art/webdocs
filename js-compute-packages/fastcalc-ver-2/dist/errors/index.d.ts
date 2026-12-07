import type { ErrorCode, ErrorDetails } from '../types/index.js';
/** Unified 12 error codes for fastcalc. */
export declare const FASTCALC_ERROR_CODES: Readonly<Record<ErrorCode, ErrorCode>>;
/** Standardized fail-fast error class for fastcalc. */
export declare class FastCalcError extends Error {
    readonly code: ErrorCode;
    readonly operation: string;
    readonly details: ErrorDetails | undefined;
    constructor(code: ErrorCode, operation: string, message: string, details?: ErrorDetails);
}
/** Type guard checking if a value is a FastCalcError instance. */
export declare function isFastCalcError(value: unknown): value is FastCalcError;
/** Type guard checking if a value is a valid FASTCALC_ERROR_CODES member. */
export declare function isFastCalcErrorCode(value: unknown): value is ErrorCode;
