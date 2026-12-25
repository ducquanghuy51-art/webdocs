"use client";

import type { BookThemeId } from "../../../schema/document.ts";
import { useBookStyle } from "../../core/runtime/book-style-context.tsx";

export interface BookDomainBaseProps {
  bookTheme?: BookThemeId;
}

export function useResolvedBookDomainTheme(bookTheme?: BookThemeId) {
  const ctx = useBookStyle();
  return bookTheme ?? ctx;
}
