import type { ErrorCode, ErrorDetails } from '../types/index.js';
/** Unified 12 error codes for fastgraph. */
export declare const FASTGRAPH_ERROR_CODES: Readonly<Record<ErrorCode, ErrorCode>>;
/** Standardized fail-fast error class for fastgraph. */
export declare class FastGraphError extends Error {
    readonly code: ErrorCode;
    readonly operation: string;
    readonly details: ErrorDetails | undefined;
    constructor(code: ErrorCode, operation: string, message: string, details?: ErrorDetails);
}
/** Type guard checking if a value is a FastGraphError instance. */
export declare function isFastGraphError(value: unknown): value is FastGraphError;
/** Type guard checking if a value is a valid FASTGRAPH_ERROR_CODES member. */
export declare function isFastGraphErrorCode(value: unknown): value is ErrorCode;
