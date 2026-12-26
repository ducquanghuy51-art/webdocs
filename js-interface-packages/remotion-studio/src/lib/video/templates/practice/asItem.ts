/** Chuỗi viết gọn coi là lời giải thích của mục. */
export const asItem = <T extends object>(entry: string | T): T =>
  typeof entry === 'string' ? ({detail: entry} as unknown as T) : entry;
