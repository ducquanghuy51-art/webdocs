import type { AbortSignalLike, BaseEntity } from '../../types/index.js';
export declare function assertPlainObject(value: unknown, operation: string): asserts value is object;
export declare function rejectUnknownKeys(obj: object, allowedKeys: readonly string[], operation: string): void;
export declare function validateId(id: unknown, operation: string, reserved?: readonly string[]): string;
export declare function validateEntityKind<K extends string>(entity: unknown, allowedKinds: readonly K[], operation: string): asserts entity is BaseEntity<K>;
export declare function validateFinite(value: unknown, operation: string, field?: string): number;
export declare function validateRange(range: unknown, operation: string): readonly [number, number];
export declare function checkAborted(signal: AbortSignalLike | undefined, operation: string): void;
export declare function enforceLimit(value: number, max: number, operation: string, field: string): void;
