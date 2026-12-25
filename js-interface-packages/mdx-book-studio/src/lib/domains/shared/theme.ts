"use client";

import type { BookThemeId } from "../../../schema/document.ts";
import { useBookStyle } from "../../core/runtime/book-style-context.tsx";
import { BOOK_TO_DOMAIN_THEME } from "../dispatcher/domain-figure-view.tsx";

export interface BookDomainBaseProps {
  bookTheme?: BookThemeId;
}

export function useResolvedBookDomainTheme(bookTheme?: BookThemeId) {
  const ctx = useBookStyle();
  return BOOK_TO_DOMAIN_THEME[bookTheme ?? ctx] ?? "book-classic";
}
