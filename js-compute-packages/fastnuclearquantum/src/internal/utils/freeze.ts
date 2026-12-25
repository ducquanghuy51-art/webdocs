/**
 * Deeply freezes objects and arrays so every entity, result, theme, and SceneIR
 * returned by fastnuclearquantum is strictly immutable at runtime.
 */
export function deepFreeze<T>(value: T, seen: WeakSet<object> = new WeakSet()): Readonly<T> {
  if (value === null || typeof value !== 'object') {
    return value;
  }

  const obj = value as unknown as object;
  if (seen.has(obj) || Object.isFrozen(obj)) {
    return value;
  }
  seen.add(obj);

  const keys = Reflect.ownKeys(obj);
  for (const key of keys) {
    const desc = Object.getOwnPropertyDescriptor(obj, key);
    if (desc && 'value' in desc) {
      deepFreeze(desc.value, seen);
    }
  }

  return Object.freeze(value);
}
