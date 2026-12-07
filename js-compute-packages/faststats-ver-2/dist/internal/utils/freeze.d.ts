/**
 * Recursively freeze plain objects and arrays to enforce deep immutability.
 */
export declare function deepFreeze<T>(value: T, seen?: WeakSet<object>): Readonly<T>;
