/**
 * Recursively freeze plain objects and arrays to enforce deep immutability.
 */
export function deepFreeze(value, seen = new WeakSet()) {
    if (value === null || typeof value !== 'object') {
        return value;
    }
    const obj = value;
    if (seen.has(obj)) {
        return value;
    }
    seen.add(obj);
    if (Array.isArray(value)) {
        for (let i = 0; i < value.length; i += 1) {
            deepFreeze(value[i], seen);
        }
    }
    else {
        const record = value;
        const keys = Object.keys(record);
        for (let i = 0; i < keys.length; i += 1) {
            const k = keys[i];
            if (k !== undefined) {
                deepFreeze(record[k], seen);
            }
        }
    }
    return Object.freeze(value);
}
