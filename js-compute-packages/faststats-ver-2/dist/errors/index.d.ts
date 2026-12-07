import type { ErrorCode, ErrorDetails } from '../types/index.js';
/** Unified 12 error codes for faststats. */
export declare const FASTSTATS_ERROR_CODES: Readonly<Record<ErrorCode, ErrorCode>>;
/** Standardized fail-fast error class for faststats. */
export declare class FastStatsError extends Error {
    readonly code: ErrorCode;
    readonly operation: string;
    readonly details: ErrorDetails | undefined;
    constructor(code: ErrorCode, operation: string, message: string, details?: ErrorDetails);
}
/** Type guard checking if a value is a FastStatsError instance. */
export declare function isFastStatsError(value: unknown): value is FastStatsError;
/** Type guard checking if a value is a valid FASTSTATS_ERROR_CODES member. */
export declare function isFastStatsErrorCode(value: unknown): value is ErrorCode;
