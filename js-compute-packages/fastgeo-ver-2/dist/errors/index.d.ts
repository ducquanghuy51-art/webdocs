import type { ErrorCode, ErrorDetails } from '../types/index.js';
/** Unified 12 error codes for fastgeo. */
export declare const FASTGEO_ERROR_CODES: Readonly<Record<ErrorCode, ErrorCode>>;
/** Standardized fail-fast error class for fastgeo. */
export declare class FastGeoError extends Error {
    readonly code: ErrorCode;
    readonly operation: string;
    readonly details: ErrorDetails | undefined;
    constructor(code: ErrorCode, operation: string, message: string, details?: ErrorDetails);
}
/** Type guard checking if a value is a FastGeoError instance. */
export declare function isFastGeoError(value: unknown): value is FastGeoError;
/** Type guard checking if a value is a valid FASTGEO_ERROR_CODES member. */
export declare function isFastGeoErrorCode(value: unknown): value is ErrorCode;
