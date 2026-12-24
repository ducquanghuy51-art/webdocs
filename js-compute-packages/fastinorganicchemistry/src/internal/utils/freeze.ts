// Pure deepFreeze utility — ensures absolute runtime immutability (zero deps)

export function deepFreeze<T>(value: T, seen: WeakSet<object> = new WeakSet()): T {
  if (value === null || typeof value !== 'object') {
    return value;
  }

  const obj = value as unknown as object;
  if (seen.has(obj) || Object.isFrozen(obj)) {
    return value;
  }

  seen.add(obj);

  if (Array.isArray(obj)) {
    for (let i = 0; i < obj.length; i += 1) {
      deepFreeze(obj[i], seen);
    }
  } else {
    const keys = Reflect.ownKeys(obj);
    for (const key of keys) {
      const descriptor = Object.getOwnPropertyDescriptor(obj, key);
      if (descriptor && 'value' in descriptor) {
        deepFreeze(descriptor.value, seen);
      }
    }
  }

  return Object.freeze(value);
}
