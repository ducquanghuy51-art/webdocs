/** So tên mục với mẫu của --only; dấu * thay cho đoạn chữ bất kỳ. */
export function matches(pattern, value) {
  if (pattern instanceof RegExp) return pattern.test(value);
  return new RegExp(`^${pattern.split('*').map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*')}$`).test(value);
}

export const selected = (only, item) => !only || matches(only, item);
/** Mẫu này có thể chạm tới phần đó không, để khỏi mở phần thừa. */
export const selectsPart = (only, part) => !only || only.startsWith('*') || only.startsWith(`${part}:`);
