/** Ba chủ đề màu của theme classic. Nhớ nạp thêm "mdx-books/themes/classic.css". */
export const CLASSIC_THEMES = [
  { id: "paper", label: "Giấy" },
  { id: "sepia", label: "Sepia" },
  { id: "night", label: "Đêm" },
] as const;

export type ClassicThemeId = (typeof CLASSIC_THEMES)[number]["id"];

export function isClassicThemeId(value: unknown): value is ClassicThemeId {
  return CLASSIC_THEMES.some((theme) => theme.id === value);
}
