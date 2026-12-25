"use client";

import { createContext, useContext, type ReactNode } from "react";

import { BOOK_THEMES, type BookDocument, type BookThemeId } from "../../../schema/document.ts";
import { BOOK_THEME_TOKENS, DEFAULT_READING_MODE, type ReadingMode } from "../../core/tokens/index.ts";
import { BookStyleProvider } from "../../core/runtime/book-style-context.tsx";
import { ReadingModeProvider } from "../../core/runtime/reading-mode-context.tsx";

export const CANONICAL_THEME_IDS = BOOK_THEMES;
export type CanonicalThemeId = BookThemeId;

/** Theme của vùng đang vẽ. Màu và phông là tham chiếu biến CSS, đổi theo kiểu đọc. */
export type BookCanonicalThemeSpec = { readonly id: CanonicalThemeId } & typeof BOOK_THEME_TOKENS;

const specOf = (id: CanonicalThemeId): BookCanonicalThemeSpec => ({ id, ...BOOK_THEME_TOKENS });

export const BOOK_CANONICAL_THEMES: Readonly<Record<CanonicalThemeId, BookCanonicalThemeSpec>> = {
  editorial: specOf("editorial"),
  modern: specOf("modern"),
  blueprint: specOf("blueprint"),
  chalkboard: specOf("chalkboard"),
};

/** Mã lạ (dữ liệu do bản mới hơn tạo ra) dùng Editorial để bài vẫn đọc được; `book.yaml` sai thì build đã báo lỗi. */
export function resolveBookTheme(input?: string): BookCanonicalThemeSpec {
  return BOOK_CANONICAL_THEMES[BOOK_THEMES.find((id) => id === input) ?? "editorial"];
}

const BookThemeContext = createContext<BookCanonicalThemeSpec>(BOOK_CANONICAL_THEMES.editorial);

export interface BookThemeProviderProps {
  theme?: CanonicalThemeId;
  /** Kiểu đọc khi người đọc chưa chọn. Mặc định: bản màn hình của theme. */
  mode?: ReadingMode;
  children: ReactNode;
}

/** Vùng áp một theme. Nhớ nạp CSS của theme, ví dụ "mdx-books/themes/modern.css". */
export function BookThemeProvider({ theme, mode = DEFAULT_READING_MODE, children }: BookThemeProviderProps) {
  const resolved = resolveBookTheme(theme);
  return (
    <BookThemeContext.Provider value={resolved}>
      <div data-style={resolved.id} data-theme={mode}>
        <ReadingModeProvider mode={mode}>
          <BookStyleProvider style={resolved.id}>{children}</BookStyleProvider>
        </ReadingModeProvider>
      </div>
    </BookThemeContext.Provider>
  );
}

export function useBookTheme(): BookCanonicalThemeSpec {
  return useContext(BookThemeContext);
}

/**
 * Vùng áp giao diện mà cuốn sách khai (`theme` trong `book.yaml`), ở kiểu đọc web chọn.
 * Mọi giao diện có cùng bốn kiểu đọc. Nhớ nạp CSS của giao diện: "mdx-books/themes/editorial.css"
 * và, nếu có sách dùng giao diện khác, "mdx-books/themes/modern.css", "mdx-books/themes/blueprint.css", "mdx-books/themes/chalkboard.css".
 */
export function BookTheme({
  book,
  theme,
  children,
}: {
  book: Pick<BookDocument, "theme">;
  theme?: ReadingMode;
  children: ReactNode;
}) {
  return (
    <BookThemeProvider theme={book.theme} mode={theme}>
      {children}
    </BookThemeProvider>
  );
}
