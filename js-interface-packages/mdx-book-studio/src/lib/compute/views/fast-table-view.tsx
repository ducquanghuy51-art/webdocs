"use client";

import {
  FastTableView as UnifiedFastTableView,
  type FastTableData,
  type InterfaceThemeName,
} from "@webdocs/scene-renderer";

import type { BookThemeId } from "../../../schema/document.ts";
import { useBookStyle } from "../../core/runtime/book-style-context.tsx";

const BOOK_TO_UNIFIED_THEME: Record<BookThemeId, InterfaceThemeName> = {
  editorial: "book-classic",
  modern: "book-modern",
  blueprint: "book-notebook",
  chalkboard: "book-chalkboard",
};

export interface FastTableViewProps {
  data: FastTableData;
  bookTheme?: BookThemeId;
  compact?: boolean;
  className?: string;
}

export function FastTableView({
  data,
  bookTheme,
  compact = false,
  className,
}: FastTableViewProps) {
  const contextStyle = useBookStyle();
  const activeStyle = bookTheme ?? contextStyle;
  return (
    <UnifiedFastTableView
      data={data}
      theme={BOOK_TO_UNIFIED_THEME[activeStyle] ?? "book-classic"}
      compact={compact}
      className={className}
    />
  );
}
