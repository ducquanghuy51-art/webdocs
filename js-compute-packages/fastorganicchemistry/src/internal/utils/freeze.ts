/**
 * Recursive runtime immutability helper (deepFreeze).
 */

export function deepFreeze<T>(value: T): Readonly<T> {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (Object.isFrozen(value)) {
    return value;
  }

  const propNames = Reflect.ownKeys(value);
  for (const name of propNames) {
    const record = value as Record<PropertyKey, unknown>;
    const prop = record[name];
    if (prop !== null && typeof prop === 'object') {
      deepFreeze(prop);
    }
  }

  return Object.freeze(value);
}
