/** Bỏ dấu và chữ hoa để gõ "dinh nghia" vẫn thấy "Định nghĩa". */
export function foldText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();
}

/** Mọi từ trong `query` đều phải có mặt ở một trong các chuỗi. */
export function matchesQuery(query: string, texts: readonly (string | undefined)[]): boolean {
  const words = foldText(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = foldText(texts.filter(Boolean).join(' '));
  return words.every((word) => haystack.includes(word));
}
