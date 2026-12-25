"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { CanonicalThemeId } from "@webdocs/scene-renderer";

import { BOOK_THEMES, type BookDocument, type BookThemeId } from "../../../schema/document.ts";
import { buildBookThemeCssVars } from "../../core/tokens/index.ts";
import { BookStyleProvider } from "../../core/runtime/book-style-context.tsx";
import type { ClassicThemeId } from "./editorial/theme-root.tsx";
import { BOOK_EDITORIAL_THEME, type BookCanonicalThemeSpec } from "./editorial/editorial.ts";
import { BOOK_MODERN_THEME } from "./modern/modern.ts";
import { BOOK_BLUEPRINT_THEME } from "./blueprint/blueprint.ts";
import { BOOK_CHALKBOARD_THEME } from "./chalkboard/chalkboard.ts";

export const CANONICAL_THEME_IDS: readonly CanonicalThemeId[] = [
  "editorial",
  "modern",
  "blueprint",
  "chalkboard",
] as const;

export const BOOK_CANONICAL_THEMES: Record<CanonicalThemeId, BookCanonicalThemeSpec> = {
  editorial: BOOK_EDITORIAL_THEME,
  modern: BOOK_MODERN_THEME,
  blueprint: BOOK_BLUEPRINT_THEME,
  chalkboard: BOOK_CHALKBOARD_THEME,
};

export function resolveBookTheme(
  input?: CanonicalThemeId | BookThemeId | string,
): BookCanonicalThemeSpec {
  if (input && input in BOOK_CANONICAL_THEMES) {
    return BOOK_CANONICAL_THEMES[input as CanonicalThemeId];
  }
  return BOOK_EDITORIAL_THEME;
}

const BookThemeContext = createContext<BookCanonicalThemeSpec>(BOOK_EDITORIAL_THEME);

export interface BookThemeProviderProps {
  theme?: CanonicalThemeId | BookThemeId;
  children: ReactNode;
}

export function BookThemeProvider({ theme, children }: BookThemeProviderProps) {
  const resolved = resolveBookTheme(theme);
  return (
    <BookThemeContext.Provider value={resolved}>
      <div
        data-style={resolved.dataStyle}
        data-theme={resolved.colorScheme === "dark" ? "night" : "paper"}
        style={buildBookThemeCssVars(resolved.id)}
      >
        <BookStyleProvider style={resolved.id}>{children}</BookStyleProvider>
      </div>
    </BookThemeContext.Provider>
  );
}

export function useBookTheme(): BookCanonicalThemeSpec {
  return useContext(BookThemeContext);
}

/**
 * Vùng áp giao diện mà cuốn sách khai (`theme` trong `book.yaml`), ở chế độ màu web chọn.
 * Các giao diện dùng cùng ba chế độ màu. Nhớ nạp CSS của giao diện: "mdx-books/themes/editorial.css"
 * và, nếu có sách dùng giao diện khác, "mdx-books/themes/modern.css", "mdx-books/themes/blueprint.css", "mdx-books/themes/chalkboard.css".
 */
export function BookTheme({
  book,
  theme,
  children,
}: {
  book: Pick<BookDocument, "theme">;
  theme: ClassicThemeId;
  children: ReactNode;
}) {
  const style = BOOK_THEMES.find((id) => id === book.theme) ?? "editorial";
  const resolved = resolveBookTheme(style);
  return (
    <BookThemeContext.Provider value={resolved}>
      <div data-style={style} data-theme={theme}>
        <BookStyleProvider style={style}>{children}</BookStyleProvider>
      </div>
    </BookThemeContext.Provider>
  );
}

export type { BookCanonicalThemeSpec, CanonicalThemeId };
