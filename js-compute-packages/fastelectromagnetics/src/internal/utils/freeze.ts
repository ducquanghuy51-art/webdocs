/**
 * Deeply freezes an object graph so all public outputs are strictly immutable at runtime.
 */
export function deepFreeze<T>(value: T): Readonly<T> {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (Object.isFrozen(value)) {
    return value;
  }
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      deepFreeze(value[i]);
    }
    return Object.freeze(value);
  }
  const keys = Object.keys(value as Record<string, unknown>);
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    if (key !== undefined) {
      deepFreeze((value as Record<string, unknown>)[key]);
    }
  }
  return Object.freeze(value);
}
