import type { ReadingMode } from "@webdocs/scene-renderer/theme";

export type { ReadingMode };

/**
 * Bốn kiểu đọc của sách, theo thứ tự nút trong "Tùy chọn đọc". `screen` là bản gốc của theme
 * (Modern, Blueprint, Chalkboard nền tối; Editorial nền sáng). Bản in luôn dùng `paper`.
 */
export const BOOK_READING_MODES = [
  { id: "screen", label: "Màn hình" },
  { id: "paper", label: "Giấy" },
  { id: "sepia", label: "Sepia" },
  { id: "night", label: "Đêm" },
] as const satisfies readonly { id: ReadingMode; label: string }[];

export const DEFAULT_READING_MODE: ReadingMode = "screen";

export function isReadingMode(value: unknown): value is ReadingMode {
  return BOOK_READING_MODES.some((mode) => mode.id === value);
}
