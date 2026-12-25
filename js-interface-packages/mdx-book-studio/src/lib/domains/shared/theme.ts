"use client";

import type { BookThemeId } from "../../../schema/document.ts";
import { useBookStyle } from "../../core/runtime/book-style-context.tsx";
import { useReadingMode } from "../../core/runtime/reading-mode-context.tsx";

export interface BookDomainBaseProps {
  bookTheme?: BookThemeId;
}

export function useResolvedBookDomainTheme(bookTheme?: BookThemeId) {
  const ctx = useBookStyle();
  // Kèm cỡ chữ của sách và công thức KaTeX để vỏ hình nào cũng truyền đủ.
  return {
    theme: bookTheme ?? ctx,
    edition: useReadingMode(),
    medium: "book",
    latexMode: "svg-foreign-object",
  } as const;
}
