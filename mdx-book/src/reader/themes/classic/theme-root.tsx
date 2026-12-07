import type { ReactNode } from "react";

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

/** Vùng áp theme. Web quyết định vùng này lớn đến đâu, ví dụ cả trang. */
export function ClassicTheme({ theme, children }: { theme: ClassicThemeId; children: ReactNode }) {
  return (
    <div data-style="classic" data-theme={theme}>
      {children}
    </div>
  );
}
