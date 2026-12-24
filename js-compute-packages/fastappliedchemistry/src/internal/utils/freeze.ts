/**
 * Deeply freezes objects and arrays so every entity, result, SceneIR,
 * ThemeSpec, and ErrorDetails returned by fastappliedchemistry is immutable.
 */
export function deepFreeze<T>(value: T): Readonly<T> {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  const seen = new WeakSet<object>();

  const freezeRec = (target: unknown): void => {
    if (target === null || typeof target !== 'object') {
      return;
    }
    if (seen.has(target)) {
      return;
    }
    seen.add(target);
    if (Array.isArray(target)) {
      for (let i = 0; i < target.length; i += 1) {
        freezeRec(target[i]);
      }
    } else {
      const keys = Reflect.ownKeys(target);
      for (const key of keys) {
        const desc = Object.getOwnPropertyDescriptor(target, key);
        if (desc && 'value' in desc) {
          freezeRec(desc.value);
        }
      }
    }
    if (!Object.isFrozen(target)) {
      Object.freeze(target);
    }
  };

  freezeRec(value);
  return value as Readonly<T>;
}
